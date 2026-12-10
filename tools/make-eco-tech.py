# Sinh ảnh nền đồ họa công nghệ cho phần Hệ sinh thái (trang chủ): lục giác viền nhiều lớp + tia sáng
# tỏa từ một tâm sáng, tông đỏ đô / đỏ son của thương hiệu. Chạy: python tools/make-eco-tech.py
import math, random, pathlib
random.seed(7)
W, H = 1600, 1000
CX, CY = 330, 330  # tâm sáng (sau tiêu đề)
out = []
A = out.append
A(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice">')
A('''<defs>
<radialGradient id="bg" cx="%d" cy="%d" r="1250" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="#fff6f6"/><stop offset=".09" stop-color="#f6c9cd"/><stop offset=".24" stop-color="#d23a47"/>
<stop offset=".5" stop-color="#a3202c"/><stop offset="1" stop-color="#5a0810"/></radialGradient>
<radialGradient id="glow" cx="%d" cy="%d" r="330" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset=".35" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<linearGradient id="ray" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
</defs>''' % (CX, CY, CX, CY))
A(f'<rect width="{W}" height="{H}" fill="url(#bg)"/>')

def hexpts(cx, cy, r, rot=0):
    return ' '.join(f'{cx + r*math.cos(math.radians(60*i+rot)):.1f},{cy + r*math.sin(math.radians(60*i+rot)):.1f}' for i in range(6))

# Tia sáng: các tam giác mảnh tỏa từ tâm
for k in range(26):
    a = math.radians(random.uniform(-10, 100) if k % 3 else random.uniform(100, 260))
    L = random.uniform(700, 1500); w = math.radians(random.uniform(.4, 1.6))
    x1, y1 = CX + L*math.cos(a-w), CY + L*math.sin(a-w); x2, y2 = CX + L*math.cos(a+w), CY + L*math.sin(a+w)
    A(f'<polygon points="{CX},{CY} {x1:.0f},{y1:.0f} {x2:.0f},{y2:.0f}" fill="#fff" opacity="{random.uniform(.12,.35):.2f}"/>')

# Lục giác đặc mờ (khối đỏ đậm hơn nền)
for cx, cy, r, op in [(720, 520, 150, .28), (560, 760, 120, .22), (900, 300, 110, .2), (980, 700, 170, .18), (420, 600, 70, .25), (1250, 480, 140, .14)]:
    A(f'<polygon points="{hexpts(cx, cy, r)}" fill="#4a070d" opacity="{op}"/>')

# Lục giác viền nhiều lớp (như các tấm lưới chồng nhau)
for cx, cy, r, n, op in [(640, 430, 230, 9, .55), (470, 230, 150, 7, .5), (860, 640, 200, 8, .4), (300, 720, 170, 7, .45), (1120, 330, 190, 8, .3), (1350, 760, 160, 6, .25)]:
    for i in range(n):
        A(f'<polygon points="{hexpts(cx + i*6, cy - i*4, r - i*9)}" fill="none" stroke="#fff" stroke-width="1.2" opacity="{op * (1 - i/(n+2)):.2f}"/>')

# Lục giác nhỏ rải rác
for _ in range(16):
    cx, cy = random.uniform(80, 1500), random.uniform(80, 940)
    if math.hypot(cx-CX, cy-CY) < 200: continue
    r = random.uniform(10, 28)
    A(f'<polygon points="{hexpts(cx, cy, r)}" fill="{"#fff" if random.random() < .4 else "none"}" stroke="#fff" stroke-width="1" opacity="{random.uniform(.2,.5):.2f}"/>')

# Tâm sáng
A(f'<circle cx="{CX}" cy="{CY}" r="330" fill="url(#glow)"/>')
A('</svg>')
p = pathlib.Path(__file__).resolve().parent.parent / 'public/images/eco-tech.svg'
p.write_text('\n'.join(out), encoding='utf-8')
print(p, p.stat().st_size)
