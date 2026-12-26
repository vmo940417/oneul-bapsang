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
