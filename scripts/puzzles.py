"""Picks public/puzzles.csv out of the Lichess puzzle database (CC0, https://database.lichess.org/#puzzles): the same
number for every hundred points of rating, only puzzles that many have played, liked, and that have a settled rating.

  pip install zstandard && python3 scripts/puzzles.py lichess_db_puzzle.csv.zst
"""
import csv, hashlib, io, pathlib, sys
import zstandard

LOW, HIGH, EACH = 400, 2800, 200
OUT = pathlib.Path(__file__).resolve().parent.parent / 'public' / 'puzzles.csv'

steps = {r: [] for r in range(LOW, HIGH, 100)}
with open(sys.argv[1], 'rb') as f:
    for p in csv.DictReader(io.TextIOWrapper(zstandard.ZstdDecompressor().stream_reader(f), 'utf-8')):
        rating = int(p['Rating'])
        if LOW <= rating < HIGH and int(p['Popularity']) >= 90 and int(p['NbPlays']) >= 800 and int(p['RatingDeviation']) <= 85:
            steps[rating // 100 * 100].append((p['PuzzleId'], ' '.join(p['FEN'].split()[:4]), p['Moves'], rating))

rows = []
for r, found in steps.items():
    found.sort(key=lambda x: hashlib.sha1(x[0].encode()).digest())  # any order will do, but the same one every time
    rows += sorted(found[:EACH], key=lambda x: x[3])
    print(r, len(found))
OUT.write_text(''.join(','.join(map(str, x)) + '\n' for x in rows))
print(len(rows), 'puzzles,', OUT.stat().st_size // 1024, 'KB')
