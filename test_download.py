#!/usr/bin/env python3
"""Quick test for the download-project endpoint."""
import sys
sys.path.insert(0, '/home/bebeto/Projetos/TESTES/captacao-lead')
sys.path.insert(0, '/home/bebeto/Projetos/TESTES/captacao-lead/venv/lib/python3.12/site-packages')

import requests
import zipfile
import io

r = requests.post('http://127.0.0.1:5000/api/templates/paloma-correa/download-project',
    json={'company_name': 'MX Arquitetos', 'phone': '5516999887766', 'location': 'Campinas'})

print(f'Status: {r.status_code}, Size: {len(r.content)} bytes')

if r.status_code == 200:
    z = zipfile.ZipFile(io.BytesIO(r.content))
    names = z.namelist()
    print(f'Files in ZIP: {len(names)}')
    for n in names[:20]:
        print(f'  {n}')
    
    for n in names:
        if 'Hero.jsx' in n:
            content = z.read(n).decode('utf-8')
            if 'MX' in content:
                print(f'\n✅ Client name "MX" found in {n}')
            if 'Paloma' in content:
                print(f'⚠️  Original name "Paloma" still in {n}')
            break
else:
    print(f'Error: {r.text}')
