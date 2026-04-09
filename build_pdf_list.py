#!/usr/bin/env python3
"""Generate a static JSON index of all PDFs inside the pdf/ folder."""

import json
import os

OUTPUT_FILE = 'pdf-list.json'
PDF_ROOT = os.path.join(os.getcwd(), 'pdf')

pdf_files = []
if os.path.isdir(PDF_ROOT):
    for root, _, filenames in os.walk(PDF_ROOT):
        for filename in filenames:
            if filename.lower().endswith('.pdf'):
                full_path = os.path.join(root, filename)
                rel_path = os.path.relpath(full_path, os.getcwd()).replace('\\', '/')
                pdf_files.append(rel_path)

pdf_files.sort()

with open(OUTPUT_FILE, 'w', encoding='utf-8') as f:
    json.dump({'files': pdf_files}, f, indent=2)

print(f'Generated {OUTPUT_FILE} with {len(pdf_files)} PDF entries.')
