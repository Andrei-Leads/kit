"""Genera public/mapa.webp: imagen fija de OpenStreetMap centrada en unas coordenadas (zoom 17).

Uso (desde la carpeta de la web): python3 scripts/mapa-estatico.py 41.42925 2.160571 [salida]
(salida por defecto: public/mapa.webp)
Necesita Pillow (pip install pillow). Descarga 20 teselas una sola vez (política de uso de OSM:
https://operations.osmfoundation.org/policies/tiles/); la web luego no pide nada a terceros.
"""

import io
import math
import sys
import urllib.request

from PIL import Image

lat, lng = float(sys.argv[1]), float(sys.argv[2])
salida = sys.argv[3] if len(sys.argv) > 3 else "public/mapa.webp"
z = 17
n = 2**z
xt = (lng + 180) / 360 * n
yt = (1 - math.log(math.tan(math.radians(lat)) + 1 / math.cos(math.radians(lat))) / math.pi) / 2 * n
x0, y0 = int(xt) - 2, int(yt) - 2
W, H = 5, 4
lienzo = Image.new("RGB", (256 * W, 256 * H))
for i in range(W):
    for j in range(H):
        url = f"https://tile.openstreetmap.org/{z}/{x0 + i}/{y0 + j}.png"
        req = urllib.request.Request(url, headers={"User-Agent": "mapa-estatico/1.0"})
        tesela = Image.open(io.BytesIO(urllib.request.urlopen(req, timeout=20).read())).convert("RGB")
        lienzo.paste(tesela, (i * 256, j * 256))
px, py = (xt - x0) * 256, (yt - y0) * 256
ancho, alto = 1000, 600
lienzo.crop((int(px - ancho / 2), int(py - alto / 2), int(px + ancho / 2), int(py + alto / 2))).save(salida, quality=85)
print(f"{salida} listo (centro = coordenadas)")
