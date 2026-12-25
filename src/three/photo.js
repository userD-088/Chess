// Photo mode. The picture is exposed like a photograph: look after look, each through another point of the lens, past
// another corner of the pixel and with the lamp moved a little, and all of them averaged. So what lies out of focus, the
// edges and the shadows soften the way they do in a real picture, on every material and in the board's mirror alike.
import * as THREE from 'three';
import { OutputShader } from 'three/addons/shaders/OutputShader.js';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { sqToWorld, TABLE_Y } from './stage.js';
import { BLACK } from '../engine/chess.js';

const LOOKS = [64, 128, 160, 160]; // how many, by the quality set
const TURN = Math.PI * (3 - Math.sqrt(5)); // they wind outwards from the middle of the lens
const SQUARE = 58; // mm: a square of a real board, so that focal length and f-number mean what they say on a camera
const HEIGHT = 0.9; // of what is looked at, over the board: about the middle of a tall piece
const rad = THREE.MathUtils.degToRad;

// The perspectives to choose from. turn, up: where the camera stands around what it looks at, in degrees from the
// player's seat; dist: how far away; lens: focal length in mm; f: the aperture; on: what it is about (see aim()).
export const VIEWS = {
  gloss: { turn: 17, up: 11, dist: 17, lens: 75, f: 1.8, on: 'piece', part: 0.45 },
  duel: { turn: 7, up: 8, dist: 15, lens: 60, f: 1.6, on: 'king', part: 0.6 },
  macro: { turn: 26, up: 14, dist: 8, lens: 90, f: 2.8, on: 'piece', part: 1 },
  profile: { turn: 90, up: 5, dist: 20, lens: 75, f: 2, on: 'board', part: 1 },
  top: { turn: 0, up: 90, dist: 24, lens: 50, f: 16, on: 'board', part: 1 },
  wide: { turn: -36, up: 13, dist: 14, lens: 30, f: 4, on: 'board', part: 1 },
};

export class Photo {
  constructor(stage) {
    this.stage = stage;
    this.focus = new THREE.Vector3();
    this.quad = new FullScreenQuad();
    this.blend = new THREE.ShaderMaterial({
      uniforms: { look: { value: null }, share: { value: 1 } }, transparent: true, depthTest: false, depthWrite: false,
      vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      // a glint out of focus is a disc of as many dots as there are looks: not so bright that the dots show
      fragmentShader: 'uniform sampler2D look; uniform float share; varying vec2 vUv; void main() { gl_FragColor = vec4(min(texture2D(look, vUv).rgb, 3.0), share); }',
    });
    // the tones the screen shows, a touch of noise against bands in the dark
    this.print = new THREE.RawShaderMaterial({
      uniforms: THREE.UniformsUtils.clone(OutputShader.uniforms), defines: { ACES_FILMIC_TONE_MAPPING: '', SRGB_TRANSFER: '' }, depthTest: false, depthWrite: false,
      vertexShader: OutputShader.vertexShader,
      fragmentShader: OutputShader.fragmentShader.replace(/\}\s*$/, 'gl_FragColor = vec4(gl_FragColor.rgb + (fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.0671, 0.00584)))) - 0.5) / 255.0, 1.0); }'),
    });
  }

  // square: the piece the pictures are about; king: the opponent's; things: what stands on the table beside the board
  open(square, king, things) {
    const { camera, controls: c } = this.stage;
    Object.assign(this, { square, king, things, looks: 0, all: LOOKS[this.stage.quality], pace: 1, film: this.load(4, 4), lens: 12 / Math.tan(rad(camera.fov / 2)), f: 5.6 });
    this.was = { fov: camera.fov, controls: { minDistance: c.minDistance, maxDistance: c.maxDistance, minPolarAngle: c.minPolarAngle, maxPolarAngle: c.maxPolarAngle, enablePan: c.enablePan, enabled: c.enabled }, right: c.mouseButtons.RIGHT };
    Object.assign(c, { minDistance: 1.5, maxDistance: 45, minPolarAngle: 0, maxPolarAngle: 1.75, enablePan: true, enabled: true });
    c.mouseButtons.RIGHT = THREE.MOUSE.PAN;
    sqToWorld(square, this.focus).setY(HEIGHT);
    Object.assign(this.stage, { photo: this, held: true }); // held: a new window size leaves the camera where it is
    this.stage.invalidate();
  }

  close() {
    const { stage } = this, { camera, controls } = stage;
    Object.assign(controls, this.was.controls);
    controls.mouseButtons.RIGHT = this.was.right;
    camera.fov = this.was.fov;
    camera.updateProjectionMatrix();
    Object.values(this.film).forEach((t) => t.dispose());
    Object.assign(stage, { photo: null, held: false });
    stage.invalidate();
  }

  set(o) {
    Object.assign(this, o);
    this.stage.camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(12 / this.lens)); // a picture 24 mm high
    this.stage.camera.updateProjectionMatrix();
    this.stage.invalidate();
  }

  // what a perspective is about, and the point it looks at: `part` of the way from the middle of the board to that
  aim({ on, part }) {
    const at = on === 'board' ? new THREE.Vector3(0, HEIGHT / 2, 0) : sqToWorld(on === 'king' ? this.king : this.square).setY(HEIGHT);
    return { at, look: at.clone().multiply(new THREE.Vector3(part, 1, part)) };
  }

  view(name) {
    const v = VIEWS[name], { stage } = this, { at, look } = this.aim(v), seat = stage.viewColor === BLACK ? 180 : 0, from = { lens: this.lens, f: this.f, focus: this.focus.clone() };
    const wide = Math.max(1, 1.5 / stage.camera.aspect); // a narrow window steps back
    const pos = new THREE.Vector3().setFromSphericalCoords(v.dist * wide, Math.max(0.001, rad(90 - v.up)), rad(v.turn + seat)).add(look);
    stage.cancelTweens();
    stage.tween(1100, (k) => {
      const mix = (a, b) => a * (b / a) ** k;
      this.focus.lerpVectors(from.focus, at, k);
      this.set({ lens: mix(from.lens, v.lens), f: mix(from.f, v.f) });
    });
    stage.flyTo(pos, look, 1100);
    return v;
  }

  // a click puts what lies there into focus: a piece, one of the things on the table, or the board
  focusAt(x, y) {
    const { stage } = this, ray = new THREE.Raycaster(), from = this.focus.clone();
    ray.setFromCamera(stage.ndc(x, y), stage.camera);
    const to = ray.intersectObjects([...stage.pieces.values(), ...stage.captured, ...this.things], true)[0]?.point
      ?? ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0)), new THREE.Vector3());
    if (to) stage.tween(350, (k) => { this.focus.lerpVectors(from, to, k); });
  }

  load(w, h) {
    const film = (depthBuffer) => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer });
    return { look: film(true), sum: film(false) };
  }

  // In the stage's place, each frame: anything moved starts the picture anew, else a few more looks go into it, as many
  // as the graphics card manages without stutter.
  frame(dt) {
    const { stage } = this, { camera, controls } = stage;
    if (this.shooting) return;
    controls.target.clamp(new THREE.Vector3(-14, TABLE_Y, -14), new THREE.Vector3(14, 8, 14));
    if (camera.position.y < TABLE_Y + 0.35) { camera.position.y = TABLE_Y + 0.35; camera.lookAt(controls.target); } // not into the table
    const { x: w, y: h } = stage.renderer.getDrawingBufferSize(new THREE.Vector2());
    if (this.film.sum.width !== w || this.film.sum.height !== h) { for (const t of Object.values(this.film)) t.setSize(w, h); stage.dirty = true; }
    if (stage.dirty) { stage.dirty = false; this.looks = 0; }
    if (this.looks >= this.all) return;
    this.pace = dt < 0.022 ? Math.min(8, this.pace + 1) : Math.max(1, this.pace - 1);
    for (let k = 0; k < this.pace && this.looks < this.all; k++) this.expose(this.film, this.looks++);
    this.develop(this.film, null);
  }

  // One look: the camera a little beside its place, turned so that what is in focus stays where it is.
  expose({ look, sum }, i) {
    const { camera, key, renderer, scene } = this.stage, P = camera.projectionMatrix.elements;
    const at = camera.position.clone(), lamp = key.position.clone(), axis = (n) => new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, n);
    const r = (Math.sqrt(i / this.all) * this.lens) / (2 * this.f * SQUARE), x = r * Math.cos(i * TURN), y = r * Math.sin(i * TURN);
    camera.updateMatrixWorld();
    const depth = Math.max(0.3, at.clone().sub(this.focus).dot(axis(2)));
    camera.position.addScaledVector(axis(0), x).addScaledVector(axis(1), y);
    P[8] -= (P[0] * x) / depth + (2 * ((0.7548777 * i + 0.5) % 1) - 1) / sum.width;
    P[9] -= (P[5] * y) / depth + (2 * ((0.5698403 * i + 0.5) % 1) - 1) / sum.height;
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    const s = 0.8 * Math.sqrt((0.618034 * i) % 1);
    key.position.x += s * Math.cos(i * 4.1);
    key.position.z += s * Math.sin(i * 4.1);
    renderer.setRenderTarget(look);
    renderer.render(scene, camera);
    camera.position.copy(at);
    camera.updateMatrixWorld();
    camera.updateProjectionMatrix();
    key.position.copy(lamp);
    Object.assign(this.blend.uniforms, { look: { value: look.texture }, share: { value: 1 / (i + 1) } });
    this.draw(this.blend, sum);
  }

  develop({ sum }, target) {
    this.print.uniforms.tDiffuse.value = sum.texture;
    this.print.uniforms.toneMappingExposure.value = this.stage.renderer.toneMappingExposure;
    this.draw(this.print, target);
  }

  draw(material, target) {
    const { renderer } = this.stage;
    renderer.setRenderTarget(target);
    renderer.autoClear = false;
    this.quad.material = material;
    this.quad.render(renderer);
    renderer.autoClear = true;
    renderer.setRenderTarget(null);
  }

  // The finished picture as a PNG, up to 4K wide and never smaller than on the screen. onStep(share) on the way.
  async shoot(onStep) {
    const { renderer, camera, quality } = this.stage, w = Math.max(this.film.sum.width, [1920, 2560, 3840, 3840][quality]), h = Math.round(w / camera.aspect);
    const film = this.load(w, h), out = new THREE.WebGLRenderTarget(w, h, { depthBuffer: false });
    this.shooting = true;
    try {
      for (let i = 0; i < this.all; i++) {
        this.expose(film, i);
        if (i % 4 === 3) { onStep(i / this.all); await new Promise(requestAnimationFrame); }
      }
      this.develop(film, out);
      const px = new Uint8ClampedArray(w * h * 4);
      await renderer.readRenderTargetPixelsAsync(out, 0, 0, w, h, px);
      const page = new OffscreenCanvas(w, h);
      page.getContext('2d').drawImage(await createImageBitmap(new ImageData(px, w, h), { imageOrientation: 'flipY' }), 0, 0); // the card counts rows from below
      return await page.convertToBlob({ type: 'image/png' });
    } finally {
      this.shooting = false;
      [film.look, film.sum, out].forEach((t) => t.dispose());
    }
  }
}
