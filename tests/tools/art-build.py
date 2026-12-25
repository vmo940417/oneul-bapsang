# 아이콘과 바로가기 그림 다시 만들기: python3 tests/tools/art-build.py (Pillow 불필요)
# 시작 화면 그림은 art.scene()의 결과가 index.html 안에 들어 있다
import subprocess,sys,json
from pathlib import Path
H=Path(__file__).resolve().parent;R=H.parents[1];sys.path.insert(0,str(H));sys.dont_write_bytecode=True;import art
J=[[art.icon(),'icon-512.png',512],[art.icon(),'icon-192.png',192],[art.icon(),'apple-touch-icon.png',180],[art.short('user'),'sc-user.png',96],[art.short('fridge'),'sc-fridge.png',96]]
JS='''const {chromium}=require('playwright');let d='';process.stdin.on('data',x=>d+=x).on('end',async()=>{const [R,J]=JSON.parse(d),b=await chromium.launch(),p=await b.newPage();
for(const [svg,f,s] of J){await p.setViewportSize({width:s,height:s});await p.setContent('<style>body{margin:0}svg{display:block;width:100vw;height:100vh}</style>'+svg);await p.screenshot({path:R+'/'+f,omitBackground:true})}await b.close()})'''
subprocess.run(['node','-e',JS],input=json.dumps([str(R),J]),text=True,check=True,timeout=60)
