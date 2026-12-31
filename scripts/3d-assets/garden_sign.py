"""新生公園的「臺北玫瑰園」立牌貼圖。用法：python3 garden_sign.py <NotoSansTC-Bold.ttf> <輸出.png>"""
import math, sys
from PIL import Image, ImageDraw, ImageFont
F = lambda s: ImageFont.truetype(sys.argv[1], s)
W, H = 1024, 400
im = Image.new('RGB', (W, H)); d = ImageDraw.Draw(im, 'RGBA')
for y in range(H):
    t = y / (H - 1)
    d.line([(0, y), (W, y)], fill=(int(36 - 13 * t), int(80 - 25 * t), int(58 - 20 * t)))
d.rectangle([18, 18, W - 18, H - 18], outline=(230, 214, 160, 216), width=6)
cx, cy = 150, 170
d.ellipse([cx - 78, cy + 48, cx - 10, cy + 76], fill=(79, 138, 58)); d.ellipse([cx + 10, cy + 48, cx + 78, cy + 76], fill=(79, 138, 58))
for i in range(5):
    a = i / 5 * math.pi * 2 - math.pi / 2
    x, y = cx + math.cos(a) * 34, cy + math.sin(a) * 34
    d.ellipse([x - 40, y - 40, x + 40, y + 40], fill=(214, 31, 60) if i % 2 else (232, 54, 90))
d.ellipse([cx - 30, cy - 30, cx + 30, cy + 30], fill=(179, 18, 47))
d.arc([cx - 16, cy - 16, cx + 16, cy + 16], 20, 300, fill=(243, 122, 147), width=5)
d.text((270, 142), '臺北玫瑰園', font=F(124), fill=(255, 255, 255), anchor='lm')
d.text((276, 254), 'TAIPEI ROSE GARDEN', font=F(48), fill=(230, 214, 160, 242), anchor='lm')
d.text((278, 326), '新生公園　羽毛球場', font=F(36), fill=(255, 255, 255, 191), anchor='lm')
im.save(sys.argv[2])
