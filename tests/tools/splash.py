# 시작 화면 그림 만들기: 음식 사진 → splash/bowl.webp(세로 화면용), 김 질감 → splash/steam-*.webp
# 사용: python3 tests/tools/splash.py 사진.png   (Pillow, numpy 필요)
import os, sys
import numpy as np
from PIL import Image, ImageFilter
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
OUT = os.path.join(ROOT, 'splash'); os.makedirs(OUT, exist_ok=True)
W, H, PW = 1080, 2160, 1390            # 세로 화면, 사진을 놓을 폭

def bowl(src):
    im = Image.open(src).convert('RGB'); k = PW / im.width
    ph = im.resize((PW, round(im.height * k)), Image.LANCZOS)
    x = round(648 * k - W / 2); ph = ph.crop((x, 0, x + W, ph.height)); top = H - ph.height
    # 사진 위쪽은 같은 사진을 흐리게 늘려 이어 붙이고, 글자가 보이도록 어둡게
    ext = ph.crop((0, 0, W, 260)).resize((W, top + 260), Image.BICUBIC).filter(ImageFilter.GaussianBlur(90))
    a = np.asarray(ext).astype(float); a = a * .3 + a.mean(axis=(0, 1)) * np.array([1.06, .97, .86]) * .7; g = np.linspace(.20, .62, a.shape[0])[:, None, None]
    base = np.zeros((H, W, 3)); base[:top + 260] = a * g + np.array([26, 15, 6]) * (1 - g) * .8
    p = np.asarray(ph).astype(float); m = np.clip(np.arange(ph.height) / 250, 0, 1); m = (m * m * (3 - 2 * m))[:, None, None]
    base[top:] = np.where(np.arange(ph.height)[:, None, None] < 260, base[top:] * (1 - m) + p * m, p)
    Image.fromarray(base.clip(0, 255).astype('uint8')).save(os.path.join(OUT, 'bowl.webp'), quality=80, method=6)

def noise(w, h, fx, fy, octaves, seed):   # 위아래·양옆이 이어지는 구름 무늬
    r = np.random.default_rng(seed); out = np.zeros((h, w)); amp = 1.; tot = 0
    for o in range(octaves):
        gx, gy = fx * 2 ** o, fy * 2 ** o; g = r.random((gy, gx))
        xs, ys = np.arange(w) * gx / w, np.arange(h) * gy / h; xi, yi = xs.astype(int), ys.astype(int)
        sx, sy = xs - xi, ys - yi; sx = sx * sx * (3 - 2 * sx); sy = (sy * sy * (3 - 2 * sy))[:, None]
        q = lambda a, b: g[(yi + a) % gy][:, (xi + b) % gx]
        out += amp * ((q(0, 0) * (1 - sx) + q(0, 1) * sx) * (1 - sy) + (q(1, 0) * (1 - sx) + q(1, 1) * sx) * sy); tot += amp; amp *= .52
    return out / tot

def warp(n, dx, dy):
    h, w = n.shape; y, x = np.mgrid[0:h, 0:w]
    return n[(y + dy).astype(int) % h, (x + dx).astype(int) % w]

def save(a, name):
    a = (a.clip(0, 1) * 255).astype('uint8'); im = Image.new('RGBA', a.shape[::-1], (255, 255, 255, 0)); im.putalpha(Image.fromarray(a).filter(ImageFilter.GaussianBlur(2.6)))
    im.save(os.path.join(OUT, name), quality=60, alpha_quality=96, method=6)

def steam():
    w, h = 400, 640
    for i, s in enumerate((3, 21)):
        n = noise(w, h, 5, 2, 4, s); n = warp(n, (noise(w, h, 3, 3, 3, s + 1) - .5) * 230, (noise(w, h, 3, 2, 3, s + 2) - .5) * 200)
        ridge = (1 - np.abs(n - .5) * 5.5).clip(0, 1) ** 1.5   # 가느다란 결
        soft = ((noise(w, h, 4, 3, 3, s + 5) - .34) * 2.6).clip(0, 1)   # 뭉게뭉게한 덩어리
        save(ridge * soft * .72 + soft * .16, f'steam-{i + 1}.webp')

if len(sys.argv) > 1: bowl(sys.argv[1])
steam()
