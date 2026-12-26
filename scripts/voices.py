"""Builds public/voices: what blindfold chess and the coordinate trainer say, in every language with a male and a female
voice. One Opus file per voice with all its phrases one after the other, and index.json with where each of them lies.

The voices are made by a computer: Supertonic 3 (Supertone, OpenRAIL-M), run here on the CPU. So short a phrase now and
then loses a syllable or gains some, so each take is heard by a recogniser of phonemes and said again until it is right.

  python3 -m venv venv && venv/bin/pip install supertonic phonemizer-fork espeakng-loader
  venv/bin/python scripts/voices.py [languages, all without any]        (ffmpeg with libopus has to be on the path)
"""
import json, pathlib, subprocess, sys
import numpy as np

RATE, GAP = 44100, 0.06
STYLES = {'m': 'M2', 'f': 'F1'}  # deep and calm, both
OUT = pathlib.Path(__file__).resolve().parent.parent / 'public' / 'voices'

# files a to h, ranks 1 to 8, "takes <square>", knight to king, check, mate, castling short and long, promoted to knight
# to queen, white wins, black wins, draw, not possible. Letters are spelled out where the plain letter would be misread:
# a lone G makes the voice babble, and the French "eux" would tie itself to the "un" behind it.
WORDS = {
    'en': ('Ay B C D E F G aitch', 'one two three four five six seven eight', 'takes {}', 'Knight|Bishop|Rook|Queen|King', 'Check|Checkmate',
           'Castles kingside|Castles queenside', 'becomes a knight|becomes a bishop|becomes a rook|becomes a queen', 'White wins|Black wins|Draw|Not possible'),
    'de': ('Ah Beh Zeh Deh Eh Eff Geh Hah', 'eins zwei drei vier fünf sechs sieben acht', 'schlägt {}', 'Springer|Läufer|Turm|Dame|König', 'Schach|Schachmatt',
           'Kurze Rochade|Lange Rochade', 'wird zum Springer|wird zum Läufer|wird zum Turm|wird zur Dame', 'Weiß gewinnt|Schwarz gewinnt|Remis|Das geht nicht'),
    'fr': ('ah bé cé dé euh effe gé ache', 'un deux trois quatre cinq six sept huit', 'prend {}', 'Cavalier|Fou|Tour|Dame|Roi', 'Échec|Échec et mat',
           'Petit roque|Grand roque', 'devient cavalier|devient fou|devient tour|devient dame', 'Les Blancs gagnent|Les Noirs gagnent|Partie nulle|Coup impossible'),
    'es': ('a be ce de e efe ge hache', 'uno dos tres cuatro cinco seis siete ocho', 'por {}', 'Caballo|Alfil|Torre|Dama|Rey', 'Jaque|Jaque mate',
           'Enroque corto|Enroque largo', 'corona caballo|corona alfil|corona torre|corona dama', 'Ganan las blancas|Ganan las negras|Tablas|No es posible'),
    'it': ('a bi ci di e effe gi acca', 'uno due tre quattro cinque sei sette otto', 'prende {}', 'Cavallo|Alfiere|Torre|Donna|Re', 'Scacco|Scacco matto',
           'Arrocco corto|Arrocco lungo', 'promuove a cavallo|promuove ad alfiere|promuove a torre|promuove a donna', 'Vince il Bianco|Vince il Nero|Patta|Non è possibile'),
    'pt': ('a bê cê dê é efe gê agá', 'um dois três quatro cinco seis sete oito', 'captura {}', 'Cavalo|Bispo|Torre|Dama|Rei', 'Xeque|Xeque-mate',
           'Roque pequeno|Roque grande', 'vira cavalo|vira bispo|vira torre|vira dama', 'As brancas vencem|As pretas vencem|Empate|Não é possível'),
    'pl': ('a be ce de e ef gie ha', 'jeden dwa trzy cztery pięć sześć siedem osiem', 'bije na {}', 'Skoczek|Goniec|Wieża|Hetman|Król', 'Szach|Szach i mat',
           'Krótka roszada|Długa roszada', 'zmienia się w skoczka|zmienia się w gońca|zmienia się w wieżę|zmienia się w hetmana', 'Wygrywają białe|Wygrywają czarne|Remis|Tak się nie da'),
    'tr': ('a be ce de e fe ge he', 'bir iki üç dört beş altı yedi sekiz', 'alır {}', 'At|Fil|Kale|Vezir|Şah', 'Şah çekti|Şah mat',
           'Kısa rok|Uzun rok', 'at oldu|fil oldu|kale oldu|vezir oldu', 'Beyaz kazandı|Siyah kazandı|Berabere|Bu hamle olmaz'),
    'ru': ('а бэ цэ дэ е эф жэ аш', 'один два три четыре пять шесть семь восемь', 'бьёт {}', 'Конь|Слон|Ладья|Ферзь|Король', 'Шах|Шах и мат',
           'Короткая рокировка|Длинная рокировка', 'становится конём|становится слоном|становится ладьёй|становится ферзём', 'Белые выиграли|Чёрные выиграли|Ничья|Так нельзя'),
    'nl': ('Aa Bee Cee Dee Ee Ef Gee Haa', 'één twee drie vier vijf zes zeven acht', 'slaat {}', 'Paard|Loper|Toren|Dame|Koning', 'Schaak|Schaakmat',
           'Korte rokade|Lange rokade', 'wordt paard|wordt loper|wordt toren|wordt dame', 'Wit wint|Zwart wint|Remise|Dat kan niet'),
}
# the phrases' names in the order they lie in the file: a1 … h8, xa1 … xh8, then these (src/voice.js puts moves together from them)
NAMES = ['N', 'B', 'R', 'Q', 'K', '+', '#', 'O-O', 'O-O-O', '=N', '=B', '=R', '=Q', '1-0', '0-1', '1/2-1/2', 'no']


def phrases(lang):
    files, ranks, takes, *rest = WORDS[lang]
    squares = [(f + r, f'{fn} {rn}') for f, fn in zip('abcdefgh', files.split()) for r, rn in zip('12345678', ranks.split())]
    # a piece's name goes on to its square: the comma keeps the voice up
    named = [(k, x + (',' if k in 'NBRQK' else '.')) for k, x in zip(NAMES, '|'.join(rest).split('|'), strict=True)]
    return [(k, x + '.') for k, x in squares] + [('x' + k, takes.format(x) + '.') for k, x in squares] + named


def trimmed(wav):
    """Without the silence around it, at one loudness, its ends faded."""
    w = np.asarray(wav, dtype=np.float32).squeeze()
    n = RATE // 100
    level = np.sqrt(np.convolve(w ** 2, np.ones(n) / n, 'same'))
    loud = np.flatnonzero(level > level.max() * 0.03)
    w = w[max(0, loud[0] - n):loud[-1] + 3 * n].copy()
    voiced = level[loud[0]:loud[-1]]
    w *= 0.11 / np.sqrt(np.mean(voiced[voiced > level.max() * 0.1] ** 2))
    w *= min(1, 0.95 / np.abs(w).max())
    w[:n] *= np.linspace(0, 1, n)
    w[-2 * n:] *= np.linspace(1, 0, 2 * n)
    return w


ESPEAK = {'en': 'en-us', 'fr': 'fr-fr', 'pt': 'pt-br'}
# phonemes told apart too finely, for the recogniser as for the comparison (to it the French nasals are an a, or onɡ5)
ALIKE = {'s': 's z θ ð ts dz', 'S': 'ʃ ʒ tʃ dʒ ɕ ʑ tɕ dʑ ʂ ʐ tʂ dʐ', 'r': 'r ɾ ɹ ʁ', 'i': 'i ɪ ɨ j y ʏ', 'e': 'e ɛ ø œ ə ɜ eɪ', 'a': 'a ɑ ɐ ʌ æ onɡ5 ɛ\u0303 œ\u0303',
         'o': 'o ɔ oʊ', 'u': 'u ʊ', 'v': 'v w ʋ β ɥ f', 'b': 'b p', 'd': 'd t', 'k': 'k ɡ g x h χ ç ɣ', 'n': 'n m ŋ ɲ', 'l': 'l ɫ ʎ'}
SOUND = {p: k for k, ps in ALIKE.items() for p in ps.split()}


class Ear:
    """How far what a clip sounds like is from how espeak pronounces the text, 0 (the same) to 1, and 1 more when it babbles on."""
    def __init__(self):
        import espeakng_loader, onnxruntime
        from huggingface_hub import hf_hub_download
        from phonemizer.backend.espeak.wrapper import EspeakWrapper
        EspeakWrapper.set_library(espeakng_loader.get_library_path())
        EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
        get = lambda name: hf_hub_download('onnx-community/wav2vec2-lv-60-espeak-cv-ft-ONNX', name)
        self.net = onnxruntime.InferenceSession(get('onnx/model_int8.onnx'))
        self.names = {v: k for k, v in json.load(open(get('vocab.json'))).items()}

    def written(self, lang, texts):
        from phonemizer.backend import EspeakBackend
        from phonemizer.separator import Separator
        espeak = EspeakBackend(ESPEAK.get(lang, lang), language_switch='remove-flags')
        return [self.plain(x.split()) for x in espeak.phonemize(texts, separator=Separator(phone=' ', word='  ', syllable=''), strip=True)]

    def plain(self, phones):
        out = []
        for p in phones:
            p = p.replace('ː', '').replace('ʲ', '')
            for x in ([p] if p in SOUND else p):  # a diphthong as its vowels, other nasals as the plain ones
                if x in SOUND and out[-1:] != [SOUND[x]]:
                    out.append(SOUND[x])
        return out

    def heard(self, wav):
        n, spec = int(len(wav) * 16000 / RATE), np.fft.rfft(wav)
        x = np.pad(np.fft.irfft(spec[:n // 2 + 1], n), 4000)
        ids = self.net.run(None, {'input_values': ((x - x.mean()) / x.std()).astype(np.float32)[None]})[0][0].argmax(-1)
        return self.plain([self.names[i] for i, before in zip(ids.tolist(), [-1, *ids.tolist()]) if i != before and self.names[i][0] not in '<|'])

    def off(self, wav, want):
        far = 0
        for shift in (0, RATE // 100):  # heard twice, 10 ms apart: with clips this short the recogniser is fickle
            got, row = self.heard(np.pad(wav, (shift, 0))), list(range(len(want) + 1))
            for i, g in enumerate(got, 1):
                last, row[0] = row[0], i
                for j, w in enumerate(want, 1):
                    last, row[j] = row[j], min(row[j] + 1, row[j - 1] + 1, last + (g != w))
            far += row[-1] / max(len(want), len(got), 1) / 2
        return far + (len(wav) / RATE > 0.45 + 0.08 * len(want))  # seconds a good clip never needs


def build(tts, ear, lang, sex):
    style, parts, at, where = tts.get_voice_style(voice_name=STYLES[sex]), [], 0.0, []
    texts = [text for _, text in phrases(lang)]
    # English letters are read by their names from "A1" only
    wanted = ear.written(lang, [k.upper() + '.' if i < 64 else 'takes ' + k[1:].upper() + '.' if i < 128 else x for i, (k, x) in enumerate(phrases(lang))] if lang == 'en' else texts)
    for text, want in zip(texts, wanted):
        best = (3, None)
        for n in range(20):
            w = trimmed(tts.synthesize(text, voice_style=style, lang=lang)[0])
            best = min(best, (ear.off(w, want), w), key=lambda x: x[0])
            if best[0] <= 0.25 + 0.03 * n:  # the longer it takes, the less we ask
                break
        else:
            print(f'  {lang}-{sex} "{text}" is {best[0]:.2f} off: {"".join(ear.heard(best[1]))} for {"".join(want)}', flush=True)
        w = best[1]
        where.append([round(at, 3), round(len(w) / RATE, 3)])
        parts += [w, np.zeros(int(GAP * RATE), np.float32)]
        at += (len(w) + int(GAP * RATE)) / RATE
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(RATE), '-ac', '1', '-i', '-', '-c:a', 'libopus', '-b:a', '32k', str(OUT / f'{lang}-{sex}.ogg')],
                   input=np.concatenate(parts).tobytes(), check=True)
    return where


if __name__ == '__main__':
    from supertonic import TTS
    tts, ear, index = TTS(auto_download=True), Ear(), OUT / 'index.json'
    for lang in sys.argv[1:] or WORDS:
        for sex in STYLES:
            where = build(tts, ear, lang, sex)
            data = json.loads(index.read_text()) if index.exists() else {}
            data[f'{lang}-{sex}'] = where
            index.write_text(json.dumps(data, separators=(',', ':')))
            print(lang, sex, round(sum(d for _, d in where)), 's', flush=True)
