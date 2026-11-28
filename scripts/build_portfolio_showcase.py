from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os

canvas_w, canvas_h = 1600, 1000
canvas = Image.new('RGB', (canvas_w, canvas_h), (11, 19, 30))
draw = ImageDraw.Draw(canvas)

# Add a subtle radial gradient glow in the center
for r in range(500, 0, -20):
    alpha = int((1 - r / 500) * 40)
    color = (25, 45, 70)
    draw.ellipse([800 - r * 1.6, 500 - r, 800 + r * 1.6, 500 + r], fill=color)

# Browser window dimensions
win_x1 = 50
win_y1 = 70
win_x2 = 1550
win_y2 = 930
win_w = win_x2 - win_x1
win_h = win_y2 - win_y1
header_h = 60

# Window shadow
shadow_box = Image.new('RGBA', (canvas_w, canvas_h), (0, 0, 0, 0))
s_draw = ImageDraw.Draw(shadow_box)
s_draw.rounded_rectangle([win_x1 - 10, win_y1 - 5, win_x2 + 10, win_y2 + 25], radius=24, fill=(0, 0, 0, 180))
shadow_box = shadow_box.filter(ImageFilter.GaussianBlur(25))
canvas.paste(shadow_box, (0, 0), shadow_box)

# Window container
win_img = Image.new('RGB', (win_w, win_h), (255, 255, 255))
win_draw = ImageDraw.Draw(win_img)

# Header bar (macOS browser chrome)
win_draw.rectangle([0, 0, win_w, header_h], fill=(30, 41, 59))
win_draw.line([0, header_h, win_w, header_h], fill=(51, 65, 85), width=1)

# Traffic lights
win_draw.ellipse([24, 23, 38, 37], fill=(255, 95, 86))   # Red
win_draw.ellipse([46, 23, 60, 37], fill=(255, 189, 46))  # Yellow
win_draw.ellipse([68, 23, 82, 37], fill=(39, 201, 63))   # Green

# URL bar in center
url_w = 460
url_h = 34
url_x = (win_w - url_w) // 2
url_y = (header_h - url_h) // 2
win_draw.rounded_rectangle([url_x, url_y, url_x + url_w, url_y + url_h], radius=8, fill=(15, 23, 42), outline=(51, 65, 85))

# URL text
try:
    font = ImageFont.truetype('arial.ttf', 13)
    btn_font = ImageFont.truetype('arialbd.ttf', 12)
except:
    font = ImageFont.load_default()
    btn_font = font

# Lock icon + URL text
win_draw.text((url_x + 35, url_y + 9), 'https://risna.dev', fill=(203, 213, 225), font=font)
# Tiny lock symbol representation
win_draw.rectangle([url_x + 18, url_y + 14, url_x + 28, url_y + 23], fill=(148, 163, 184))
win_draw.arc([url_x + 19, url_y + 9, url_x + 27, url_y + 17], 180, 0, fill=(148, 163, 184), width=2)

# Visit Button on right
btn_w = 75
btn_h = 30
btn_x = win_w - btn_w - 24
btn_y = (header_h - btn_h) // 2
win_draw.rounded_rectangle([btn_x, btn_y, btn_x + btn_w, btn_y + btn_h], radius=15, fill=(15, 23, 42), outline=(51, 65, 85))
win_draw.text((btn_x + 16, btn_y + 8), 'VISIT ↗', fill=(255, 255, 255), font=btn_font)

# Content area: Load the exact UI screenshot
ui_path = r'C:\Users\risna\.gemini\antigravity\brain\6da73dd7-8d87-4eec-aafa-1b6176b5765f\.user_uploaded\media_1795856155215_b7a45c13.jpg'
ui_img = Image.open(ui_path)

# Viewport area inside window
viewport_w = win_w
viewport_h = win_h - header_h

# Scale UI to fit viewport while maintaining crisp aspect
ui_fitted = ui_img.resize((viewport_w, viewport_h), Image.Resampling.LANCZOS)
win_img.paste(ui_fitted, (0, header_h))

# Create rounded mask for the entire window
mask = Image.new('L', (win_w, win_h), 0)
mask_draw = ImageDraw.Draw(mask)
mask_draw.rounded_rectangle([0, 0, win_w, win_h], radius=16, fill=255)

# Paste window onto canvas with mask
canvas.paste(win_img, (win_x1, win_y1), mask)

# Save to public/images/portfolio-showcase.jpg
out_path = 'public/images/portfolio-showcase.jpg'
canvas.save(out_path, 'JPEG', quality=95)
print('Successfully generated exact UI portfolio-showcase.jpg, size:', os.path.getsize(out_path))
