#!/usr/bin/env python3
"""Check bundled assets without Figma or network access."""
import argparse
import hashlib
import json
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent
def check(require_complete=False):
    manifest=json.loads((ROOT/'assets/manifest.json').read_text())
    counts={'color':0,'frost':0};ids=set()
    for t in manifest['templates']:
        assert t['id'] not in ids, 'Duplicate template';ids.add(t['id'])
        counts[t['product']]+=1
        for kind,digest in t['hashes'].items():
            p=ROOT/t[kind];assert p.is_file(),str(p)
            assert hashlib.sha256(p.read_bytes()).hexdigest()==digest,str(p)
    assert counts==manifest['bundledCounts']
    print('Available local bases:',counts,'Required full library:',manifest['expectedCounts'])
    if require_complete and counts!=manifest['expectedCounts']:
        raise SystemExit('INCOMPLETE: do not distribute as the complete 33-template library')
    print('PASS: bundled file integrity; no network access used')
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--require-complete',action='store_true');check(p.parse_args().require_complete)
