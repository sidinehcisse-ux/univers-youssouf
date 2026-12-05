#!/usr/bin/env python3
"""À lancer depuis la racine du dépôt après chaque amélioration :
recalcule version.json (empreintes SHA-1) pour que l'appli Android se mette à jour toute seule."""
import hashlib,json,os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SKIP=("version.json","README.md","CLAUDE.md")
files=[]
for root,dirs,fs in os.walk(R):
    dirs[:]=[d for d in dirs if not d.startswith(".") and d not in("outils","android")]
    for f in fs:
        rel=os.path.relpath(os.path.join(root,f),R).replace(os.sep,"/")
        if rel in SKIP or rel.startswith("."):continue
        files.append(rel)
files.sort()
old=json.load(open(os.path.join(R,"version.json")))["v"] if os.path.exists(os.path.join(R,"version.json")) else 0
man={"v":old+1,"files":{f:hashlib.sha1(open(os.path.join(R,f),"rb").read()).hexdigest() for f in files}}
json.dump(man,open(os.path.join(R,"version.json"),"w"),ensure_ascii=False)
print("version",man["v"],"-",len(files),"fichiers")
