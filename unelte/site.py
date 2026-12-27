#!/usr/bin/env python3
"""Face site-ul din dosarul jocului: python3 unelte/site.py <dosarul jocului>. Rezultatul ajunge în site/."""
import sys,os,shutil,hashlib,json,glob,re
j=sys.argv[1];r=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));s=r+'/site'
for f in glob.glob(s+'/voce-*.mp3'):os.remove(f)
for f in os.listdir(j):
    p=os.path.join(j,f)
    if f.endswith(('.js','.mp3')) and os.path.getsize(p)>1:shutil.copy(p,s)
h=open(j+'/index.html',encoding='utf8').read()
h,n=re.subn(r'<link rel="stylesheet" href="https://fonts.googleapis.com[^>]*>','<link rel="stylesheet" href="litere/baloo.css"><link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icoane/192.png"><link rel="apple-touch-icon" href="icoane/192.png"><meta name="theme-color" content="#8fdcf5"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="description" content="KidsTrivia, joc de trivia pentru copii și părinți, în română.">',h);assert n==1
h=h.replace('width=device-width,initial-scale=1','width=device-width,initial-scale=1,viewport-fit=cover')
i=h.index('<script src="intrebari.js">');h=h[:i]+'<script src="config.js"></script>'+h[i:]
open(s+'/index.html','w',encoding='utf8').write(h)
import datetime,zoneinfo
c=open(s+'/config.js',encoding='utf8').read();c=re.sub(r"\n// Versiunea.*",'',c,flags=re.S).rstrip()
luni='ian feb mar apr mai iun iul aug sep oct nov dec'.split();t=datetime.datetime.now(zoneinfo.ZoneInfo('Europe/Bucharest'))
open(s+'/config.js','w',encoding='utf8').write(c+f"\n// Versiunea arătată jos, în meniu\nKIDSTRIVIA.v='{t.day} {luni[t.month-1]}, {t:%H:%M}';\n")
F={}
for d,_,fs in os.walk(s):
    for f in fs:
        p=os.path.relpath(os.path.join(d,f),s)
        if p in('versiune.json','sw.js','.nojekyll'):continue
        F[p]=hashlib.sha256(open(os.path.join(s,p),'rb').read()).hexdigest()[:20]
v=hashlib.sha256(json.dumps(F,sort_keys=True).encode()).hexdigest()[:12]
json.dump({'v':v,'fisiere':F},open(s+'/versiune.json','w'),sort_keys=True,indent=0)
print(v,len(F),'fișiere',sum(os.path.getsize(s+'/'+p) for p in F)//1024,'KB')
