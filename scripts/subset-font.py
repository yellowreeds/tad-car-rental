"""Builds one small Pretendard file with only the characters this site uses (about 110 KB instead of the 14+ downloads the full dynamic-subset CSS makes).
Run again after adding new Korean text:  python3 scripts/subset-font.py
A character missing from it still renders, in the system Korean font, until this is run again."""
import glob
from fontTools import subset

SRC = "node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2"
OUT = "src/app/fonts/PretendardSubset.woff2"

text = {chr(c) for c in range(0x20, 0x7F)} | set("·•‹›»«₩—–…“”‘’×≥≤→↑↓©®°±↗")
for pattern in ("src/**/*.ts", "src/**/*.tsx", "src/i18n/*.json", "data/*.json"):
    for path in glob.glob(pattern, recursive=True):
        text |= {c for c in open(path, encoding="utf8").read() if ord(c) > 0x7F}

opts = subset.Options()
opts.flavor = "woff2"
opts.layout_features = ["*"]
font = subset.load_font(SRC, opts)
sub = subset.Subsetter(opts)
sub.populate(text="".join(sorted(text)))
sub.subset(font)
subset.save_font(font, OUT, opts)
import os
print(f"{len(text)} characters -> {os.path.getsize(OUT) // 1024} KB")
