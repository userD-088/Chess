"""Builds public/voices: what blindfold chess and the coordinate trainer say, in every language with a male and a female
voice. One Opus file per voice with all its phrases one after the other, and index.json with where each of them lies.

The voices are made by a computer, with VoxCPM2 (OpenBMB, Apache 2.0). None is a copy of a person: each was made up from
a description, "(A woman in her thirties, warm clear voice, calm and natural, close to the microphone in a quiet studio)"
or "(A man in his forties, warm deep voice, …)" before HELLO, the best of twelve. What it said then is kept in
scripts/voices, and the model goes on from there in the same voice. So short a phrase now and then loses a syllable or
gains some, so each is said several times: a recogniser of phonemes hears whether it is right, and DistillMOS, which
knows the marks of many listeners, how natural it sounds.

shortcut: a square said wrongly can slip through, as the recogniser tells only how far off it sounds. For the voices of
1.26 Whisper was asked as well which of the 64 squares it hears, and 73 squares that no take said well were put
together from two others, the letter from one and the number from the other. Do the same when new ones are made.

  python3 -m venv venv && venv/bin/pip install voxcpm distillmos phonemizer-fork espeakng-loader onnxruntime
  venv/bin/python scripts/voices.py [voices such as de-f, all without any]
  (ffmpeg with libopus has to be on the path; hours for all of them without a graphics card)
"""
import json, pathlib, subprocess, sys
import numpy as np

RATE, GAP, TAKES = 48000, 0.06, 5
HERE = pathlib.Path(__file__).resolve().parent
OUT = HERE.parent / 'public' / 'voices'
HELLO = {
    'de': 'Springer f drei. Läufer schlägt c vier, Schach. Eine schöne Partie, und jetzt geht der Turm nach e eins.',
    'en': 'Knight F three. Bishop takes C four, check. What a lovely game, and now the rook goes to E one.',
    'fr': 'Cavalier f trois. Fou prend c quatre, échec. Quelle belle partie, et maintenant la tour va en e un.',
    'es': 'Caballo f tres. Alfil por c cuatro, jaque. Qué partida tan bonita, y ahora la torre va a e uno.',
    'it': 'Cavallo f tre. Alfiere prende c quattro, scacco. Una bella partita, e adesso la torre va in e uno.',
    'pt': 'Cavalo f três. Bispo captura c quatro, xeque. Que bela partida, e agora a torre vai para e um.',
    'pl': 'Skoczek f trzy. Goniec bije na c cztery, szach. Piękna partia, a teraz wieża idzie na e jeden.',
    'tr': 'At f üç. Fil alır c dört, şah çekti. Çok güzel bir oyun, ve şimdi kale e bire gidiyor.',
    'ru': 'Конь эф три. Слон бьёт цэ четыре, шах. Красивая партия, и теперь ладья идёт на е один.',
    'nl': 'Paard f drie. Loper slaat c vier, schaak. Een mooie partij, en nu gaat de toren naar e één.',
}

# files a to h, ranks 1 to 8, "takes <square>", knight to king, check, mate, castling short and long, promoted to knight
# to queen, white wins, black wins, draw, not possible. The letters by their names, or as capitals where the model says
# those better.
WORDS = {
    'en': ('Ay B C D E F G aitch', 'one two three four five six seven eight', 'takes {}', 'Knight|Bishop|Rook|Queen|King', 'Check|Checkmate',
           'Castles kingside|Castles queenside', 'becomes a knight|becomes a bishop|becomes a rook|becomes a queen', 'White wins|Black wins|Draw|Not possible'),
    'de': ('A B C D E F G H', 'eins zwei drei vier fünf sechs sieben acht', 'schlägt {}', 'Springer|Läufer|Turm|Dame|König', 'Schach|Schachmatt',
           'Kurze Rochade|Lange Rochade', 'wird zum Springer|wird zum Läufer|wird zum Turm|wird zur Dame', 'Weiß gewinnt|Schwarz gewinnt|Remis|Das geht nicht'),
    'fr': ('ah bé cé dé euh effe gé ache', 'un deux trois quatre cinq six sept huit', 'prend {}', 'Cavalier|Fou|Tour|Dame|Roi', 'Échec|Échec et mat',
           'Petit roque|Grand roque', 'devient cavalier|devient fou|devient tour|devient dame', 'Les Blancs gagnent|Les Noirs gagnent|Partie nulle|Coup impossible'),
    'es': ('A B C D E F G H', 'uno dos tres cuatro cinco seis siete ocho', 'por {}', 'Caballo|Alfil|Torre|Dama|Rey', 'Jaque|Jaque mate',
           'Enroque corto|Enroque largo', 'corona caballo|corona alfil|corona torre|corona dama', 'Ganan las blancas|Ganan las negras|Tablas|No es posible'),
    'it': ('a bi ci di e effe gi acca', 'uno due tre quattro cinque sei sette otto', 'prende {}', 'Cavallo|Alfiere|Torre|Donna|Re', 'Scacco|Scacco matto',
           'Arrocco corto|Arrocco lungo', 'promuove a cavallo|promuove ad alfiere|promuove a torre|promuove a donna', 'Vince il Bianco|Vince il Nero|Patta|Non è possibile'),
    'pt': ('a bê cê dê é efe gê agá', 'um dois três quatro cinco seis sete oito', 'captura {}', 'Cavalo|Bispo|Torre|Dama|Rei', 'Xeque|Xeque-mate',
           'Roque pequeno|Roque grande', 'vira cavalo|vira bispo|vira torre|vira dama', 'As brancas vencem|As pretas vencem|Empate|Não é possível'),
    'pl': ('A B C D E F G H', 'jeden dwa trzy cztery pięć sześć siedem osiem', 'bije na {}', 'Skoczek|Goniec|Wieża|Hetman|Król', 'Szach|Szach i mat',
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
    """Without the silence around it and with pauses of 0.1 s at most, at one loudness, its ends faded."""
    n = RATE // 100
    w = np.pad(np.asarray(wav, dtype=np.float32).squeeze(), 6 * n)
    level = np.sqrt(np.convolve(w ** 2, np.ones(n) / n, 'same'))
    heard = np.flatnonzero(level > level.max() * 0.004)  # as soft as the last f of "fünf"
    runs = [r for r in np.split(heard, np.flatnonzero(np.diff(heard) > 10 * n) + 1) if level[r].max() > level.max() * 0.03]  # no breaths
    w = np.concatenate([w[r[0] - 5 * n:r[-1] + 5 * n] for r in runs])[4 * n:-2 * n]
    w *= 0.11 / np.sqrt(np.mean(level[level > level.max() * 0.1] ** 2))
    w *= min(1, 0.95 / np.abs(w).max())
    w[:n] *= np.linspace(0, 1, n)
    w[-2 * n:] *= np.linspace(1, 0, 2 * n)
    return w


def to16(wav):
    """At 16 kHz with silence around it, as both listeners want it."""
    n, spec = int(len(wav) * 16000 / RATE), np.fft.rfft(wav)
    return np.pad(np.fft.irfft(spec[:n // 2 + 1], n) * n / len(wav), 4000)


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
        x = to16(wav)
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


class Taste:
    """How natural listeners would call a clip, 1 to 5."""
    def __init__(self):
        import distillmos
        self.net = distillmos.ConvTransformerSQAModel().eval()

    def mark(self, wav):
        import torch
        with torch.inference_mode():
            return float(self.net(torch.from_numpy(to16(wav).astype(np.float32))[None]).ravel()[0])


def build(vox, ear, taste, voice):
    lang, said, parts, at, where = voice[:2], str(HERE / 'voices' / f'{voice}.ogg'), [], 0.0, []
    texts = [text for _, text in phrases(lang)]
    # English letters are read by their names from "A1" only
    wanted = ear.written(lang, [k.upper() + '.' if i < 64 else 'takes ' + k[1:].upper() + '.' if i < 128 else x for i, (k, x) in enumerate(phrases(lang))] if lang == 'en' else texts)
    for text, want in zip(texts, wanted):
        # without the space behind HELLO, "uno.b" would be read "uno punto b"
        takes = [vox.generate(text=text, prompt_wav_path=said, prompt_text=HELLO[lang] + ' ', reference_wav_path=said) for _ in range(TAKES)]
        # now and then it says nothing at all
        _, _, w = min((ear.off(w, want) - taste.mark(w) / 2, n, w) for n, w in enumerate(trimmed(w) for w in takes if np.abs(w).max() > 0.01))
        where.append([round(at, 3), round(len(w) / RATE, 3)])
        parts += [w, np.zeros(int(GAP * RATE), np.float32)]
        at += (len(w) + int(GAP * RATE)) / RATE
    save(voice, parts, where)


def save(voice, parts, where):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(RATE), '-ac', '1', '-i', '-', '-c:a', 'libopus', '-b:a', '32k', str(OUT / f'{voice}.ogg')],
                   input=np.concatenate(parts).tobytes(), check=True)
    index = OUT / 'index.json'
    index.write_text(json.dumps({**json.loads(index.read_text()), voice: where}, separators=(',', ':')))


if __name__ == '__main__':
    from voxcpm import VoxCPM
    vox, ear, taste = VoxCPM.from_pretrained('openbmb/VoxCPM2', load_denoiser=False), Ear(), Taste()
    for voice in sys.argv[1:] or [f'{lang}-{sex}' for lang in WORDS for sex in 'mf']:
        build(vox, ear, taste, voice)
        print(voice, flush=True)
