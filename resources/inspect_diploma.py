"""Inspect table structure of diploma and certificate PDFs."""
import pathlib as _pl
_ROOT = _pl.Path(__file__).resolve().parents[1]
import pdfplumber, sys

for key, path in [
    ("diploma",     str(_ROOT / "data" / "DIPLOMA_PROGRAMMES.pdf")),
    ("certificate", str(_ROOT / "resources" / "CERTIFICATE_PROGRAMMES.pdf")),
]:
    sys.stdout.write(f'\n=== {key.upper()} page 1 ===\n')
    with pdfplumber.open(path) as pdf:
        page = pdf.pages[0]
        tables = page.extract_tables()
        sys.stdout.write(f'Total tables on page 1: {len(tables)}\n')
        for ti, t in enumerate(tables):
            sys.stdout.write(f'\n  Table {ti} ({len(t)} rows):\n')
            for row in t[:4]:
                sys.stdout.write('    ' + repr(row) + '\n')
