"""D3 — buste équilibré : tête ronde, cou marqué, épaules larges et arrondies, base à plat.
Tout le dessin tient dans le cercle de sécurité Android (rayon 40 %)."""
from PIL import Image, ImageDraw
BG, BLUE = (15, 17, 22), (124, 156, 224)
S = 4096
u = lambda v: v * S
img = Image.new("RGB", (S, S), BG)
d = ImageDraw.Draw(img)
hr, hy = u(0.105), u(0.36)                       # tête
d.ellipse([u(0.5) - hr, hy - hr, u(0.5) + hr, hy + hr], fill=BLUE)
a, top, cut = u(0.27), u(0.50), u(0.74)          # épaules : demi-largeur, haut, base plate
d.ellipse([u(0.5) - a, top, u(0.5) + a, top + u(0.52)], fill=BLUE)
d.rectangle([0, cut, S, S], fill=BG)
img.resize((1024, 1024), Image.LANCZOS).save("D3_buste.png")
