# The rooms of src/three/stage.js, made from Poly Haven's panoramas (CC0): turned so that the chosen side lies behind the
# board, moved up or down so that it shows above the table's edge, and toned so that white pieces stay white.
#   python3 scripts/rooms.py <folder with the 1k .hdr files>        (needs numpy)
import sys
from pathlib import Path
import numpy as np

# out: panorama, its middle column behind the board (0..1), degrees up, colour kept (0..1; lamps and fire keep theirs),
# tint, brightness, and the brightest a lamp may be: hotter ones are white blots behind the board and on the polished table
ROOMS = {
    'fireside': ('fireplace', 0.553, 23, 0.35, (1.1, 0.98, 0.72), 1.1, 2.2),
    'cafe': ('warm_restaurant_night', 0.75, -8, 0.35, (1, 1, 1), 0.7, 40),
    'garden': ('pond', 0.56, 0, 0.85, (1.3, 1.05, 0.66), 0.8, 2.5),
}


def read(path):
    raw = path.read_bytes()
    size = raw.index(b'\n', raw.index(b'\n\n') + 2)
    _, h, _, w = raw[raw.index(b'\n\n') + 2:size].split()
    h, w, d, k = int(h), int(w), np.frombuffer(raw, np.uint8, offset=size + 1), 0
    img = np.empty((h, w, 4), np.uint8)
    for y in range(h):  # every line: 2, 2, its width, then the four channels run-length coded
        assert d[k] == 2 and d[k + 1] == 2, 'not a run-length coded .hdr'
        k += 4
        for c in range(4):
            x = 0
            while x < w:
                n = int(d[k])
                run = n > 128
                n -= 128 * run
                img[y, x:x + n, c] = d[k + 1] if run else d[k + 1:k + 1 + n]
                k += 2 if run else 1 + n
                x += n
    return img[..., :3] * np.ldexp(1.0, img[..., 3].astype(int) - 136)[..., None]


def write(path, img):
    m, e = np.frexp(img.max(-1))
    out = np.concatenate([img * np.ldexp(1.0, 8 - e)[..., None], (e + 128)[..., None]], -1).clip(0, 255).astype(np.uint8)
    h, w, _ = out.shape
    with open(path, 'wb') as f:
        f.write(b'#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n-Y %d +X %d\n' % (h, w))
        for line in out:
            f.write(bytes([2, 2, w >> 8, w & 255]))
            for c in line.T:
                x = 0
                while x < w:
                    n = 1
                    while x + n < w and n < 127 and c[x + n] == c[x]:
                        n += 1
                    if n > 2:
                        f.write(bytes([128 + n, c[x]]))
                    else:  # single values up to the next run of three
                        n = 1
                        while x + n < w and n < 128 and not (x + n + 2 < w and c[x + n] == c[x + n + 1] == c[x + n + 2]):
                            n += 1
                        f.write(bytes([n]) + c[x:x + n].tobytes())
                    x += n


for name, (src, middle, up, keep, tint, bright, top) in ROOMS.items():
    a = read(Path(sys.argv[1]) / f'{src}.hdr')
    h, w, _ = a.shape
    a = np.roll(a, round((0.25 - middle) * w), 1)  # three.js shows a panorama's first quarter towards -z, behind the board
    e = 90 - (np.arange(h) + 0.5) * 180 / h
    y = ((90 - (e - up * (1 - abs(e) / 90))) * h / 180 - 0.5).clip(0, h - 1)  # by `up` at the horizon, less towards the poles
    lo = np.floor(y).astype(int)
    f = (y - lo)[:, None, None]
    a = a[lo] * (1 - f) + a[np.minimum(lo + 1, h - 1)] * f
    lum = (a @ [0.2126, 0.7152, 0.0722])[..., None]
    keep = np.maximum(keep, ((lum - 3) / 10).clip(0, 1))
    a = (a * keep + lum * (1 - keep)) * tint * bright
    a *= np.minimum(1, top / np.maximum(a.max(-1), 1e-6))[..., None]
    out = Path(__file__).parent.parent / 'public/models/rooms' / f'{name}.hdr'
    write(out, a)
    assert abs(read(out) - a).max() <= a.max() / 100, 'the file does not read back as written'
    weight = np.cos(np.radians(e))[:, None]
    print(name, 'mean light', ((a * weight[..., None]).sum((0, 1)) / (weight.sum() * w)).round(2), out.stat().st_size)
