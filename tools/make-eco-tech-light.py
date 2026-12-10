# Sinh ảnh nền SÁNG cho phần Hệ sinh thái (trang chủ): cùng họa tiết lục giác + tia sáng như eco-tech.svg
# nhưng nền trắng ngà, nét đỏ đô mảnh và nhạt, tâm sáng đặt bên phải (sau sơ đồ), vùng tiêu đề bên trái gần như trắng
# để chữ luôn dễ đọc. Chạy: python tools/make-eco-tech-light.py
import math, random, pathlib
random.seed(11)
W, H = 1600, 1000
CX, CY = 1120, 420  # tâm sáng (sau sơ đồ)
RED = '#8f1d28'
out = []; A = out.append
A(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice">')
A(f'''<defs>
<radialGradient id="bg" cx="{CX}" cy="{CY}" r="1100" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#fbeef0"/><stop offset=".6" stop-color="#f8f4f5"/><stop offset="1" stop-color="#fdfdfd"/></radialGradient>
<radialGradient id="glow" cx="{CX}" cy="{CY}" r="260" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset=".5" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<linearGradient id="fadeL" x1="0" y1="0" x2="1" y2="0">
<stop offset="0" stop-color="#fdfdfd" stop-opacity="1"/><stop offset=".3" stop-color="#fdfdfd" stop-opacity=".92"/><stop offset=".5" stop-color="#fdfdfd" stop-opacity="0"/></linearGradient>
</defs>''')
A(f'<rect width="{W}" height="{H}" fill="url(#bg)"/>')
def hexpts(cx, cy, r, rot=0):
    return ' '.join(f'{cx + r*math.cos(math.radians(60*i+rot)):.1f},{cy + r*math.sin(math.radians(60*i+rot)):.1f}' for i in range(6))
# Tia sáng đỏ nhạt tỏa từ tâm
for k in range(28):
    a = math.radians(random.uniform(0, 360)); L = random.uniform(600, 1300); w = math.radians(random.uniform(.3, 1.2))
    x1, y1 = CX + L*math.cos(a-w), CY + L*math.sin(a-w); x2, y2 = CX + L*math.cos(a+w), CY + L*math.sin(a+w)
    A(f'<polygon points="{CX},{CY} {x1:.0f},{y1:.0f} {x2:.0f},{y2:.0f}" fill="{RED}" opacity="{random.uniform(.03,.08):.3f}"/>')
# Lục giác đặc rất nhạt
for cx, cy, r, op in [(900, 640, 150, .06), (1300, 260, 120, .05), (1420, 720, 170, .05), (760, 300, 90, .05), (1180, 820, 110, .06)]:
    A(f'<polygon points="{hexpts(cx, cy, r)}" fill="{RED}" opacity="{op}"/>')
# Lục giác viền nhiều lớp, nét mảnh
for cx, cy, r, n, op in [(1000, 460, 230, 8, .22), (1340, 300, 160, 6, .18), (860, 760, 180, 7, .16), (1450, 720, 150, 6, .14), (700, 260, 130, 5, .12)]:
    for i in range(n):
        A(f'<polygon points="{hexpts(cx + i*6, cy - i*4, r - i*10)}" fill="none" stroke="{RED}" stroke-width="1" opacity="{op * (1 - i/(n+2)):.3f}"/>')
# Lục giác nhỏ rải rác (chỉ nửa phải)
for _ in range(18):
    cx, cy = random.uniform(650, 1560), random.uniform(60, 960)
    if math.hypot(cx-CX, cy-CY) < 160: continue
    r = random.uniform(8, 24)
    A(f'<polygon points="{hexpts(cx, cy, r)}" fill="{RED if random.random() < .35 else "none"}" fill-opacity=".12" stroke="{RED}" stroke-width="1" opacity="{random.uniform(.15,.35):.2f}"/>')
A(f'<circle cx="{CX}" cy="{CY}" r="260" fill="url(#glow)"/>')
A(f'<rect width="{W}" height="{H}" fill="url(#fadeL)"/>')  # nửa trái gần như trắng cho tiêu đề
A('</svg>')
p = pathlib.Path(__file__).resolve().parent.parent / 'public/images/eco-tech-light.svg'
p.write_text('\n'.join(out), encoding='utf-8'); print(p, p.stat().st_size)
