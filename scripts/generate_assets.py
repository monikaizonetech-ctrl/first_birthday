import os
import math
import random
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance

# Set random seed for reproducible, elegant patterns
random.seed(42)
np.random.seed(42)

BASE_DIR = r"c:\Invitation_project\1st_birthday\public\assets"

DIRECTORIES = [
    os.path.join(BASE_DIR, "opening"),
    os.path.join(BASE_DIR, "page01_welcome"),
    os.path.join(BASE_DIR, "page02_baby"),
    os.path.join(BASE_DIR, "page03_family"),
    os.path.join(BASE_DIR, "page04_timeline"),
    os.path.join(BASE_DIR, "page05_birthday"),
    os.path.join(BASE_DIR, "page06_gallery"),
    os.path.join(BASE_DIR, "page07_thankyou"),
    os.path.join(BASE_DIR, "shared"),
]

for d in DIRECTORIES:
    os.makedirs(d, exist_ok=True)

# Palette
CREAM = (253, 250, 243)
SOFT_PEACH = (255, 232, 223)
DUSTY_PINK = (249, 209, 218)
SKY_BLUE = (225, 239, 251)
SAGE_GREEN = (207, 222, 192)
GOLD = (212, 175, 55)
GOLD_LIGHT = (249, 236, 193)
WARM_WHITE = (255, 253, 249)

def create_watercolor_texture(w, h, base_color, accent_colors, grain_strength=12):
    """Creates a luxurious storybook watercolor wash background with subtle paper grain."""
    # Base array
    img = Image.new("RGB", (w, h), base_color)
    draw = ImageDraw.Draw(img)
    
    # Soft watercolor blooms
    bloom_layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    bdraw = ImageDraw.Draw(bloom_layer)
    
    for _ in range(18):
        cx = random.randint(0, w)
        cy = random.randint(0, h)
        rad_x = random.randint(w // 4, w // 2)
        rad_y = random.randint(h // 4, h // 2)
        color = random.choice(accent_colors)
        alpha = random.randint(25, 60)
        
        # Soft multi-step gradient for watercolor bloom
        steps = 6
        for s in range(steps, 0, -1):
            cur_rx = int(rad_x * (s / steps))
            cur_ry = int(rad_y * (s / steps))
            cur_alpha = int(alpha * ((steps - s + 1) / steps) * 0.4)
            bdraw.ellipse(
                [cx - cur_rx, cy - cur_ry, cx + cur_rx, cy + cur_ry],
                fill=(color[0], color[1], color[2], cur_alpha)
            )
            
    bloom_layer = bloom_layer.filter(ImageFilter.GaussianBlur(radius=random.randint(40, 70)))
    img.paste(bloom_layer, (0, 0), bloom_layer)
    
    # Paper grain noise
    arr = np.array(img, dtype=np.int16)
    noise = np.random.normal(0, grain_strength, (h, w, 3)).astype(np.int16)
    arr = np.clip(arr + noise, 0, 255).astype(np.uint8)
    res = Image.fromarray(arr)
    return res

def add_storybook_border(img, color=GOLD, width=1920, height=1080, is_mobile=False):
    """Draws a delicate storybook frame with scalloped or dotted gold foil accents."""
    draw = ImageDraw.Draw(img)
    margin = 32 if not is_mobile else 20
    # Outer thin border
    draw.rectangle([margin, margin, width - margin, height - margin], outline=color, width=2)
    # Inner subtle border
    draw.rectangle([margin + 12, margin + 12, width - margin - 12, height - margin - 12], outline=(235, 215, 160), width=1)
    
    # Corner flourishes
    corner_size = 28 if not is_mobile else 18
    corners = [
        (margin, margin),
        (width - margin, margin),
        (margin, height - margin),
        (width - margin, height - margin)
    ]
    for cx, cy in corners:
        draw.ellipse([cx - 5, cy - 5, cx + 5, cy + 5], fill=color)
    return img

def add_celestial_decor(img, count=40, width=1920, height=1080):
    """Adds soft golden stars, diamond sparkles, and dreamy twinkle dots."""
    draw = ImageDraw.Draw(img)
    for _ in range(count):
        x = random.randint(40, width - 40)
        y = random.randint(40, height - 40)
        size = random.choice([2, 3, 4, 6])
        alpha_color = random.choice([(212, 175, 55), (249, 236, 193), (255, 215, 0)])
        if size == 6:
            # Diamond sparkle
            draw.line([x - 6, y, x + 6, y], fill=alpha_color, width=1)
            draw.line([x, y - 6, x, y + 6], fill=alpha_color, width=1)
            draw.ellipse([x - 1, y - 1, x + 1, y + 1], fill=(255, 255, 255))
        else:
            draw.ellipse([x - size // 2, y - size // 2, x + size // 2, y + size // 2], fill=alpha_color)
    return img

print("Initializing background asset generation...")

# Generate Desktop (1920x1080) and Mobile (1080x1920) for all pages
bg_configs = [
    ("opening/opening_bg", CREAM, [SOFT_PEACH, SKY_BLUE, DUSTY_PINK]),
    ("page01_welcome/bg", CREAM, [SOFT_PEACH, DUSTY_PINK]),
    ("page02_baby/bg", CREAM, [SKY_BLUE, SOFT_PEACH]),
    ("page03_family/bg", CREAM, [DUSTY_PINK, SAGE_GREEN, SOFT_PEACH]),
    ("page04_timeline/bg", CREAM, [SKY_BLUE, SAGE_GREEN, SOFT_PEACH]),
    ("page05_birthday/bg", CREAM, [SOFT_PEACH, DUSTY_PINK, GOLD_LIGHT]),
    ("page06_gallery/bg", CREAM, [DUSTY_PINK, SKY_BLUE]),
    ("page07_thankyou/bg", CREAM, [SOFT_PEACH, GOLD_LIGHT, DUSTY_PINK]),
]

for name, base, accents in bg_configs:
    # Desktop 16:9
    desk_path = os.path.join(BASE_DIR, f"{name}_desk.webp")
    desk_img = create_watercolor_texture(1920, 1080, base, accents)
    desk_img = add_storybook_border(desk_img, width=1920, height=1080, is_mobile=False)
    desk_img = add_celestial_decor(desk_img, count=45, width=1920, height=1080)
    desk_img.save(desk_path, "WEBP", quality=92)
    print(f"Generated {desk_path}")

    # Mobile 9:16
    mob_path = os.path.join(BASE_DIR, f"{name}_mob.webp")
    mob_img = create_watercolor_texture(1080, 1920, base, accents)
    mob_img = add_storybook_border(mob_img, width=1080, height=1920, is_mobile=True)
    mob_img = add_celestial_decor(mob_img, count=35, width=1080, height=1920)
    mob_img.save(mob_path, "WEBP", quality=92)
    print(f"Generated {mob_path}")

print("Background assets generated successfully!")
