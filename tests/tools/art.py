# 아이콘, 바로가기 아이콘, 시작 화면 그림
R='#b24a3b'
# 새싹 연두 바탕, '바' + 받침 'ㅂ' 아래에 상
BG,IC,IG,IR='#7fb23c','#fffdf2','#ffd65c','#1f5a2c'
def icon():
    L=lambda d,c,w:f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"/>'
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="{BG}"/><g transform="translate(256 256) scale(.93) translate(-256 -256)">
{L('M160 98V204H272V98M160 148H272',IC,24)}<ellipse cx="330" cy="112" rx="22" ry="32" fill="{IG}"/>{L('M330 130V224',IG,22)}<path d="M342 154q34-12 62 8q-30-2-62 14z" fill="{IC}"/>
{L('M196 252V346H302V252M196 296H302',IR,26)}<path d="M308 302q6-34 42-34t42 34z" fill="#fffaf0"/><path d="M300 300h100q-4 44-34 54v8h-32v-8q-30-10-34-54z" fill="{IC}" stroke="{BG}" stroke-width="6" stroke-linejoin="round"/><path d="M318 316h64" stroke="{IR}" stroke-width="7" stroke-linecap="round"/>
<g fill="{IG}"><rect x="132" y="382" width="248" height="22" rx="5"/><rect x="150" y="404" width="212" height="12"/><path d="M164 416h24l-8 30h-24zM348 416h-24l8 30h24z"/></g></g></svg>'''
def short(kind):
    p={'user':'<circle cx="48" cy="38" r="13"/><path d="M24 74c3-13 13-19 24-19s21 6 24 19"/>','fridge':'<rect x="29" y="18" width="38" height="60" rx="7"/><path d="M29 43h38M39 27v8M39 52v9"/>'}[kind]
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><circle cx="48" cy="48" r="48" fill="#4a8a24"/><g fill="none" stroke="#fffdf2" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">{p}</g></svg>'
def dish(x,y,r,food,extra=''):
    return f'<g transform="translate({x} {y})"><ellipse cy="{r*.2:.0f}" rx="{r}" ry="{r*.56:.0f}" fill="#5a3a18" opacity=".22"/><ellipse rx="{r}" ry="{r*.54:.0f}" fill="#b8924e"/><ellipse rx="{r*.86:.0f}" ry="{r*.44:.0f}" fill="#6d5128"/><ellipse cy="{r*.05:.0f}" rx="{r*.68:.0f}" ry="{r*.32:.0f}" fill="{food}"/>{extra}</g>'
def dots(n,c,w,h,rad):
    import random;rnd=random.Random(n+w)
    return ''.join(f'<ellipse cx="{rnd.uniform(-w,w):.0f}" cy="{rnd.uniform(-h,h):.0f}" rx="{rad}" ry="{rad*.6:.0f}" fill="{c}" transform="rotate({rnd.randint(-40,40)})"/>' for _ in range(n))
def scene():
    o='''<svg viewBox="0 0 1080 1795" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="spW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6c593"/><stop offset="1" stop-color="#c69660"/></linearGradient><radialGradient id="spL"><stop offset="0" stop-color="#fff0a8" stop-opacity=".75"/><stop offset="1" stop-color="#fff0a8" stop-opacity="0"/></radialGradient></defs>
<rect width="1080" height="1795" fill="#eef6df"/><g opacity=".7" stroke="#bcd394" stroke-width="14" fill="#fffef6"><rect x="90" y="330" width="330" height="540"/><path d="M200 330V870M310 330V870M90 465H420M90 600H420M90 735H420" fill="none"/></g>
<ellipse cx="540" cy="1150" rx="640" ry="520" fill="url(#spL)"/><path d="M-60 940H1140L1220 1795H-140z" fill="url(#spW)"/><g stroke="#a97a45" stroke-width="5" opacity=".55"><path d="M-70 1070H1150M-90 1300H1170M-110 1570H1190"/></g>'''
    # 밥그릇
    o+=f'<g transform="translate(330 1360)"><ellipse cy="96" rx="210" ry="56" fill="#5a3a18" opacity=".25"/><path d="M-182 -8Q-170 130 -70 150H70Q170 130 182 -8z" fill="#e9e2d2"/><path d="M-140 80q140 46 280 0" stroke="{R}" stroke-width="12" fill="none"/><ellipse cy="-8" rx="182" ry="62" fill="#cfc5b0"/><path d="M-164 -10C-150 -110 -60 -138 0 -136S154 -108 164 -10Q90 40 0 40T-164 -10z" fill="#fbf7ec"/><g transform="translate(0 -70)">{dots(46,"#e3dac6",104,40,10)}</g></g>'
    # 된장찌개 뚝배기
    o+=f'<g transform="translate(740 1190)"><ellipse cy="112" rx="240" ry="62" fill="#5a3a18" opacity=".25"/><path d="M-214 -4Q-196 122 -110 140H110Q196 122 214 -4z" fill="#241a17"/><ellipse cy="-4" rx="214" ry="86" fill="#3a2b25"/><ellipse cy="0" rx="184" ry="68" fill="#a5602a"/><g>{dots(8,"#f3ead2",130,38,30)}{dots(12,"#6fa04a",130,40,17)}{dots(9,"#d9482f",120,36,10)}{dots(7,"#e8c25a",120,36,15)}</g></g>'
    o+=dish(190,1130,128,'#b3341f',dots(16,'#e0603a',60,22,20))+dish(472,1045,96,'#3f6b2c',dots(20,'#6d9b3f',48,16,15))+dish(895,1450,132,'#d8a94a',dots(12,'#f2cf6e',62,22,24))+dish(690,1590,112,'#5b3a22',dots(18,'#8a5a30',54,19,16))+dish(125,1590,120,'#e6dcc3',dots(16,'#fbf6e6',56,20,18))
    # 수저
    o+=f'<g transform="translate(470 1650) rotate(-8)"><ellipse cx="-90" cy="0" rx="62" ry="34" fill="#c9a866"/><rect x="-36" y="-9" width="330" height="18" rx="9" fill="#c9a866"/><rect x="-120" y="52" width="420" height="12" rx="6" fill="#b8924e"/><rect x="-120" y="76" width="420" height="12" rx="6" fill="#b8924e"/></g></svg>'
    return o
