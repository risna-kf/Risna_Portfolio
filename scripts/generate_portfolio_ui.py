from PIL import Image, ImageDraw
import os

hero_path = r'C:\Users\risna\.gemini\antigravity\brain\6da73dd7-8d87-4eec-aafa-1b6176b5765f\.user_uploaded\media_1795856155215_b7a45c13.jpg'
marquee_path = r'C:\Users\risna\.gemini\antigravity\brain\6da73dd7-8d87-4eec-aafa-1b6176b5765f\.user_uploaded\media_1795861214835_9806378e.png'

canvas_w, canvas_h = 1600, 1000
canvas = Image.new('RGB', (canvas_w, canvas_h), (255, 255, 255))

hero = Image.open(hero_path)
hero = hero.crop((0, 0, hero.width - 2, hero.height))

# Target height for hero: 810px so it occupies the primary view
target_h = 810
scale = target_h / hero.height
scaled_w = int(hero.width * scale) # approx 1718
hero_scaled = hero.resize((scaled_w, target_h), Image.Resampling.LANCZOS)

# Center crop to 1600 width
crop_x = (scaled_w - canvas_w) // 2
hero_cropped = hero_scaled.crop((crop_x, 0, crop_x + canvas_w, target_h))
canvas.paste(hero_cropped, (0, 0))

# Bottom marquee: height = 190px (from y = 810 to 1000)
# Create a subtle border at transition
draw = ImageDraw.Draw(canvas)
draw.line([0, target_h, canvas_w, target_h], fill=(234, 230, 225), width=1)

marquee = Image.open(marquee_path)
# Scale marquee to 1600 width
mq_scale = canvas_w / marquee.width
mq_w = canvas_w
mq_h = int(marquee.height * mq_scale) # approx 136px
mq_scaled = marquee.resize((mq_w, mq_h), Image.Resampling.LANCZOS)

# Center marquee vertically in the 190px space
mq_y = target_h + (190 - mq_h) // 2
canvas.paste(mq_scaled, (0, mq_y))

# Save both to portfolio-ui.jpg and portfolio-showcase.jpg
out1 = r'c:\Users\risna\Desktop\Risna_KF\public\images\portfolio-ui.jpg'
out2 = r'c:\Users\risna\Desktop\Risna_KF\public\images\portfolio-showcase.jpg'

canvas.save(out1, 'JPEG', quality=96)
canvas.save(out2, 'JPEG', quality=96)

print(f'Successfully generated {out1} ({os.path.getsize(out1)} bytes)')
print(f'Successfully generated {out2} ({os.path.getsize(out2)} bytes)')
