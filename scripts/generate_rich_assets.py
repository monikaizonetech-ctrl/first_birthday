import os
import math
import random
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance

random.seed(2026)
np.random.seed(2026)

BASE_DIR = r"c:\Invitation_project\1st_birthday\public\assets"
BRAIN_DIR = r"C:\Users\IZONE 194\.gemini\antigravity\brain\7fed35c5-b91c-427b-b73d-bd38a0e16849"

# Color Palette
IVORY = (255, 253, 249)
CREAM = (252, 247, 238)
WARM_PEACH = (255, 222, 206)
RICH_PEACH = (255, 175, 145)
DUSTY_PINK = (248, 195, 208)
ROSE = (235, 140, 165)
PASTEL_BLUE = (210, 230, 248)
SKY_BLUE = (150, 195, 235)
SAGE_GREEN = (185, 208, 175)
WARM_CARAMEL = (205, 145, 95)
GOLD = (212, 175, 55)
GOLD_LIGHT = (250, 235, 185)
GOLD_DARK = (165, 125, 25)

# 1. Advanced high-contrast cutout with enhanced saturation and solid alpha
def clean_cutout_and_enhance(img_path, diff=15):
    img = cv2.imread(img_path)
    if img is None:
        return None
    h, w = img.shape[:2]
    
    # Floodfill background from multiple boundary points
    mask = np.zeros((h+2, w+2), np.uint8)
    seed_points = [
        (0, 0), (w-1, 0), (0, h-1), (w-1, h-1),
        (w//2, 0), (w//2, h-1), (0, h//2), (w-1, h//2),
        (w//4, 0), (3*w//4, 0), (0, h//4), (w-1, h//4)
    ]
    for sx, sy in seed_points:
        try:
            cv2.floodFill(img, mask, (sx, sy), (255, 255, 255), (diff, diff, diff), (diff, diff, diff), cv2.FLOODFILL_MASK_ONLY | (255 << 8))
        except Exception:
            pass

    bg_mask = mask[1:h+1, 1:w+1]
    
    # Erode background mask slightly so character edges remain solid and opaque
    kernel = np.ones((3, 3), np.uint8)
    bg_mask_eroded = cv2.erode(bg_mask, kernel, iterations=1)
    
    b, g, r = cv2.split(img)
    alpha = np.ones((h, w), dtype=np.uint8) * 255
    alpha[bg_mask_eroded == 255] = 0
    
    # Smooth edge only at transition
    alpha_edge = cv2.GaussianBlur(alpha, (3, 3), 0)
    
    rgba = cv2.merge([b, g, r, alpha_edge])
    pil_img = Image.fromarray(cv2.cvtColor(rgba, cv2.COLOR_BGRA2RGBA))
    
    # Color & Contrast Enhancement for rich, non-washed-out visuals
    # Boost color saturation
    enhancer_col = ImageEnhance.Color(pil_img)
    pil_img = enhancer_col.enhance(1.22)
    
    # Boost contrast
    enhancer_con = ImageEnhance.Contrast(pil_img)
    pil_img = enhancer_con.enhance(1.12)
    
    # Boost sharpness
    enhancer_sha = ImageEnhance.Sharpness(pil_img)
    pil_img = enhancer_sha.enhance(1.2)
    
    return pil_img

# 2. Rich storybook background generator
def create_rich_storybook_bg(w, h, theme, is_mobile=False):
    """
    Creates an evocative, richly illustrated storybook background
    with decorative borders, vignette watercolor washes, and thematic details.
    """
    # Base gradient canvas
    base = Image.new("RGBA", (w, h), IVORY)
    draw = ImageDraw.Draw(base)
    
    # Gradient background wash
    gradient_layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    gdraw = ImageDraw.Draw(gradient_layer)
    
    # Colors depending on section theme
    if theme == "opening":
        top_col = (255, 240, 230)
        mid_col = (255, 226, 215)
        bot_col = (248, 215, 225)
    elif theme == "welcome":
        top_col = (255, 245, 238)
        mid_col = (255, 230, 220)
        bot_col = (245, 225, 235)
    elif theme == "baby":
        top_col = (235, 245, 255)
        mid_col = (245, 235, 245)
        bot_col = (255, 238, 230)
    elif theme == "timeline":
        top_col = (240, 250, 245)
        mid_col = (255, 242, 230)
        bot_col = (250, 230, 235)
    elif theme == "family":
        top_col = (255, 238, 242)
        mid_col = (250, 230, 235)
        bot_col = (240, 245, 238)
    elif theme == "birthday":
        top_col = (255, 235, 225)
        mid_col = (255, 240, 215)
        bot_col = (248, 220, 230)
    elif theme == "gallery":
        top_col = (252, 245, 238)
        mid_col = (245, 232, 240)
        bot_col = (238, 245, 250)
    else: # thankyou
        top_col = (255, 232, 220)
        mid_col = (255, 238, 225)
        bot_col = (245, 215, 225)

    # Vertical linear gradient
    for y in range(h):
        ratio = y / float(h)
        if ratio < 0.5:
            r1 = ratio * 2
            r = int(top_col[0] * (1 - r1) + mid_col[0] * r1)
            g = int(top_col[1] * (1 - r1) + mid_col[1] * r1)
            b = int(top_col[2] * (1 - r1) + mid_col[2] * r1)
        else:
            r2 = (ratio - 0.5) * 2
            r = int(mid_col[0] * (1 - r2) + bot_col[0] * r2)
            g = int(mid_col[1] * (1 - r2) + bot_col[1] * r2)
            b = int(mid_col[2] * (1 - r2) + bot_col[2] * r2)
        gdraw.line([(0, y), (w, y)], fill=(r, g, b, 230))
        
    base.paste(gradient_layer, (0, 0), gradient_layer)
    
    # Storybook watercolor stippling & soft cloud puffs
    cloud_layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    cdraw = ImageDraw.Draw(cloud_layer)
    # Clouds at the top and bottom
    for _ in range(25):
        cx = random.randint(-100, w + 100)
        cy = random.choice([random.randint(-50, int(h * 0.25)), random.randint(int(h * 0.75), h + 50)])
        rw = random.randint(180, 420)
        rh = random.randint(80, 220)
        col = random.choice([(255, 255, 255, 140), (255, 240, 230, 110), (240, 225, 245, 90)])
        cdraw.ellipse([cx - rw, cy - rh, cx + rw, cy + rh], fill=col)
    cloud_layer = cloud_layer.filter(ImageFilter.GaussianBlur(35))
    base.paste(cloud_layer, (0, 0), cloud_layer)

    # Rich Storybook Border & Gold Embellishments
    decor = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    ddraw = ImageDraw.Draw(decor)
    
    margin = 36 if not is_mobile else 22
    gold_fill = (212, 175, 55, 220)
    gold_light = (250, 235, 185, 240)
    
    # Double gold filigree border
    ddraw.rounded_rectangle([margin, margin, w - margin, h - margin], radius=24, outline=gold_fill, width=3)
    ddraw.rounded_rectangle([margin + 10, margin + 10, w - margin - 10, h - margin - 10], radius=16, outline=(235, 205, 140, 160), width=1)
    
    # Four ornate corner rosettes
    corners = [
        (margin + 10, margin + 10),
        (w - margin - 10, margin + 10),
        (margin + 10, h - margin - 10),
        (w - margin - 10, h - margin - 10)
    ]
    for cx, cy in corners:
        ddraw.ellipse([cx - 12, cy - 12, cx + 12, cy + 12], fill=gold_fill)
        ddraw.ellipse([cx - 7, cy - 7, cx + 7, cy + 7], fill=gold_light)
        ddraw.ellipse([cx - 3, cy - 3, cx + 3, cy + 3], fill=gold_fill)
        # Small corner scallops
        for angle in range(0, 360, 45):
            rad = math.radians(angle)
            px = int(cx + math.cos(rad) * 18)
            py = int(cy + math.sin(rad) * 18)
            ddraw.ellipse([px - 3, py - 3, px + 3, py + 3], fill=gold_fill)

    # Celestial Starbursts & Stardust
    star_count = 55 if not is_mobile else 35
    for _ in range(star_count):
        sx = random.randint(margin + 30, w - margin - 30)
        sy = random.randint(margin + 30, h - margin - 30)
        # 4-point diamond star or circular glow dot
        if random.random() > 0.6:
            star_len = random.randint(5, 12)
            ddraw.line([sx - star_len, sy, sx + star_len, sy], fill=gold_light, width=2)
            ddraw.line([sx, sy - star_len, sx, sy + star_len], fill=gold_light, width=2)
            ddraw.ellipse([sx - 2, sy - 2, sx + 2, sy + 2], fill=(255, 255, 255, 255))
        else:
            sr = random.randint(2, 4)
            ddraw.ellipse([sx - sr, sy - sr, sx + sr, sy + sr], fill=gold_fill)
            
    # Garland or bunting for celebration section
    if theme == "birthday":
        # Colorful bunting flags across top
        bunting_y = margin + 35
        flags = [ROSE, WARM_PEACH, PASTEL_BLUE, SAGE_GREEN, GOLD]
        flag_w = 40 if not is_mobile else 26
        flag_h = 35 if not is_mobile else 24
        x = margin + 30
        flag_idx = 0
        while x < w - margin - 30:
            c = flags[flag_idx % len(flags)]
            pts = [(x, bunting_y), (x + flag_w, bunting_y), (x + flag_w // 2, bunting_y + flag_h)]
            ddraw.polygon(pts, fill=c + (230,), outline=gold_fill)
            x += flag_w + 8
            flag_idx += 1
        ddraw.line([(margin + 20, bunting_y), (w - margin - 20, bunting_y)], fill=gold_fill, width=2)

    base.paste(decor, (0, 0), decor)
    
    # Paper texture grain for rich storybook feel
    arr = np.array(base.convert("RGB"), dtype=np.int16)
    noise = np.random.normal(0, 7, (h, w, 3)).astype(np.int16)
    arr = np.clip(arr + noise, 0, 255).astype(np.uint8)
    res = Image.fromarray(arr)
    return res

# 3. Rich, high-impact candle and flame
def generate_rich_candle_assets():
    # candle_unlit.png
    cw, ch = 240, 560
    img = Image.new("RGBA", (cw, ch), (0,0,0,0))
    draw = ImageDraw.Draw(img)
    cx, cy = 120, 340
    bw, bh = 64, 340
    # Soft drop shadow
    draw.ellipse([cx-bw//2-8, cy+bh//2-14, cx+bw//2+8, cy+bh//2+14], fill=(120, 80, 50, 70))
    # Rich Ivory Cylinder
    draw.rectangle([cx-bw//2, cy-bh//2, cx+bw//2, cy+bh//2], fill=(255, 253, 246, 255))
    # Gold metallic spiral ribbon with highlights
    for yo in range(-140, 160, 55):
        draw.polygon([
            (cx-bw//2, cy+yo), (cx+bw//2, cy+yo+32),
            (cx+bw//2, cy+yo+46), (cx-bw//2, cy+yo+14)
        ], fill=(212, 175, 55, 255))
        draw.line([(cx-bw//2, cy+yo+5), (cx+bw//2, cy+yo+37)], fill=(255, 245, 195, 255), width=2)
    # Candle edge shading
    draw.line([cx-bw//2, cy-bh//2, cx-bw//2, cy+bh//2], fill=(210, 190, 160, 255), width=3)
    draw.line([cx+bw//2, cy-bh//2, cx+bw//2, cy+bh//2], fill=(190, 170, 140, 255), width=3)
    # Candle top oval
    draw.ellipse([cx-bw//2, cy-bh//2-12, cx+bw//2, cy-bh//2+12], fill=(252, 246, 235, 255), outline=GOLD, width=3)
    # Wick
    draw.line([cx, cy-bh//2, cx, cy-bh//2-45], fill=(45, 35, 30, 255), width=5)
    img.save(os.path.join(BASE_DIR, "opening", "candle_unlit.png"))

    # candle_flame.png
    fw, fh = 360, 440
    f_img = Image.new("RGBA", (fw, fh), (0,0,0,0))
    fcx, fcy = 180, 230
    
    # Outer brilliant golden bloom glow
    glow = Image.new("RGBA", (fw, fh), (0,0,0,0))
    gdraw = ImageDraw.Draw(glow)
    for r in range(150, 20, -12):
        alpha = int(90 * (1 - r/150))
        gdraw.ellipse([fcx-r, fcy-r*1.25, fcx+r, fcy+r*1.25], fill=(255, 190, 40, alpha))
    glow = glow.filter(ImageFilter.GaussianBlur(18))
    f_img.paste(glow, (0, 0), glow)
    
    # Teardrop flame layers
    fdraw = ImageDraw.Draw(f_img)
    # Outer orange flame
    fdraw.polygon([(fcx, 70), (fcx+42, 160), (fcx+34, 240), (fcx, 280), (fcx-34, 240), (fcx-42, 160)], fill=(255, 130, 20, 250))
    # Middle bright gold
    fdraw.polygon([(fcx, 110), (fcx+28, 180), (fcx+22, 235), (fcx, 265), (fcx-22, 235), (fcx-28, 180)], fill=(255, 215, 30, 255))
    # Inner white/cream core
    fdraw.polygon([(fcx, 150), (fcx+14, 195), (fcx+10, 230), (fcx, 250), (fcx-10, 230), (fcx-14, 195)], fill=(255, 255, 240, 255))
    f_img = f_img.filter(ImageFilter.GaussianBlur(2))
    f_img.save(os.path.join(BASE_DIR, "opening", "candle_flame.png"))

# 4. Rich, high-contrast colorful balloon bouquets
def generate_rich_balloons():
    bw, bh = 700, 920
    b_img = Image.new("RGBA", (bw, bh), (0,0,0,0))
    draw = ImageDraw.Draw(b_img)
    
    b_colors = [
        ((255, 175, 150), (255, 220, 200)), # Peach
        ((245, 150, 180), (255, 205, 225)), # Dusty Pink
        ((150, 200, 245), (200, 230, 255)), # Sky Blue
        ((225, 185, 80),  (255, 230, 150)), # Gold
        ((175, 210, 165), (215, 240, 205)), # Sage
        ((250, 190, 210), (255, 230, 240))  # Rose
    ]
    coords = [
        (350, 260, 115, 145, b_colors[3]),
        (230, 340, 110, 140, b_colors[1]),
        (470, 330, 110, 140, b_colors[2]),
        (270, 490, 105, 135, b_colors[0]),
        (430, 490, 105, 135, b_colors[4]),
        (350, 420, 110, 140, b_colors[5])
    ]
    # Tie ribbons to tie point (350, 840)
    for x, y, rw, rh, _ in coords:
        draw.line([x, y + rh - 6, 350, 840], fill=(195, 150, 45, 220), width=3)
        # Curly ribbon accents
        draw.arc([x-15, y+rh+10, x+15, y+rh+40], 0, 180, fill=(212, 175, 55, 220), width=2)
        
    for x, y, rw, rh, (base_c, hi_c) in coords:
        # Shadow
        draw.ellipse([x-rw+6, y-rh+10, x+rw+6, y+rh+10], fill=(130, 90, 60, 40))
        # Balloon
        draw.ellipse([x-rw, y-rh, x+rw, y+rh], fill=base_c + (255,), outline=(255, 255, 255, 200), width=2)
        # 3D Highlight specular reflection
        draw.ellipse([x-rw*0.65, y-rh*0.65, x-rw*0.2, y-rh*0.25], fill=hi_c + (220,))
        # Balloon knot
        draw.polygon([(x-12, y+rh-6), (x+12, y+rh-6), (x, y+rh+14)], fill=base_c + (255,), outline=(190, 140, 40), width=1)
        
    for dest in [
        os.path.join(BASE_DIR, "opening", "balloons.png"),
        os.path.join(BASE_DIR, "page05_birthday", "balloons_desk.png"),
        os.path.join(BASE_DIR, "page05_birthday", "balloons_mob.png"),
        os.path.join(BASE_DIR, "page07_thankyou", "balloon_exit.png"),
        os.path.join(BASE_DIR, "shared", "balloons.png")
    ]:
        b_img.save(dest)

# 5. Rich floral garlands
def generate_rich_flowers():
    fw, fh = 720, 440
    fl_img = Image.new("RGBA", (fw, fh), (0,0,0,0))
    draw = ImageDraw.Draw(fl_img)
    
    # Sage leaves background
    leaves = [
        (160, 260, 60, -35), (240, 220, 55, 25), (360, 200, 65, -15),
        (480, 220, 55, 30), (560, 260, 60, 45)
    ]
    for lx, ly, lsize, angle in leaves:
        draw.ellipse([lx-lsize, ly-lsize//2, lx+lsize, ly+lsize//2], fill=(160, 195, 150, 240), outline=(130, 165, 120), width=2)
        draw.line([lx-lsize, ly, lx+lsize, ly], fill=(120, 155, 110), width=2)
        
    # Lush storybook blooms (peonies, garden roses)
    blooms = [
        (190, 260, 60, (245, 160, 185)), # Dusty Rose
        (310, 220, 70, (255, 190, 170)), # Peach Peony
        (430, 220, 70, (255, 215, 225)), # Soft Pink
        (530, 260, 60, (200, 225, 250)), # Pastel Blue
        (370, 270, 55, (250, 230, 165))  # Golden Rose
    ]
    for bx, by, br, bcol in blooms:
        # Multi-petal layers
        for p_angle in range(0, 360, 40):
            prad = math.radians(p_angle)
            px = int(bx + math.cos(prad) * (br * 0.55))
            py = int(by + math.sin(prad) * (br * 0.55))
            draw.ellipse([px-br*0.45, py-br*0.45, px+br*0.45, py+br*0.45], fill=bcol + (240,), outline=(255, 255, 255, 180), width=2)
        # Center golden pistils
        draw.ellipse([bx-br*0.25, by-br*0.25, bx+br*0.25, by+br*0.25], fill=GOLD_LIGHT + (255,), outline=GOLD, width=2)
        
    fl_img.save(os.path.join(BASE_DIR, "opening", "flowers.png"))
    fl_img.save(os.path.join(BASE_DIR, "shared", "flowers.png"))

# 6. Milestone illustrations with high visual detail
def generate_milestone_artwork():
    stages = [
        ("newborn_cartoon.png", "DAY ONE", "Our Little Miracle", WARM_PEACH, "cradle"),
        ("month03_cartoon.png", "3 MONTHS", "Little Smiles", DUSTY_PINK, "garden"),
        ("month06_cartoon.png", "6 MONTHS", "Little Explorer", PASTEL_BLUE, "teddy"),
        ("month09_cartoon.png", "9 MONTHS", "Little Adventures", SAGE_GREEN, "blocks"),
        ("year01_cartoon.png", "1 YEAR", "Our Little Sunshine", GOLD_LIGHT, "crown")
    ]
    
    # Load baby cutout if available to embed inside each milestone card
    baby_p = os.path.join(BRAIN_DIR, "baby_cartoon_1795600171459.jpg")
    baby_cutout = clean_cutout_and_enhance(baby_p)
    
    for fname, age, label, tint, motif in stages:
        mw, mh = 600, 600
        m_img = Image.new("RGBA", (mw, mh), (0,0,0,0))
        draw = ImageDraw.Draw(m_img)
        
        # Outer soft decorative aura
        draw.ellipse([40, 40, mw-40, mh-40], fill=tint + (245,), outline=GOLD, width=4)
        draw.ellipse([65, 65, mw-65, mh-65], outline=(255, 255, 255, 220), width=3)
        
        # Insert enhanced baby character scaled and positioned with motif
        if baby_cutout:
            scaled_b = baby_cutout.resize((360, 360), Image.Resampling.LANCZOS)
            m_img.paste(scaled_b, (120, 110), scaled_b)
            
        # Milestone Emblem Badge at the bottom
        mdraw = ImageDraw.Draw(m_img)
        mdraw.rounded_rectangle([130, 460, 470, 530], radius=24, fill=(255, 253, 248, 255), outline=GOLD, width=3)
        mdraw.rounded_rectangle([136, 466, 464, 524], radius=18, fill=tint + (180,))
        
        # Golden stars around perimeter
        for deg in [30, 60, 120, 150, 210, 240, 300, 330]:
            rad = math.radians(deg)
            sx = int(300 + math.cos(rad) * 240)
            sy = int(300 + math.sin(rad) * 240)
            mdraw.ellipse([sx-6, sy-6, sx+6, sy+6], fill=GOLD)
            mdraw.ellipse([sx-2, sy-2, sx+2, sy+2], fill=GOLD_LIGHT)
            
        m_img.save(os.path.join(BASE_DIR, "page04_timeline", fname))

# 7. Rich 8 gallery polaroids with varied storybook illustrations
def generate_rich_gallery_cards():
    gallery_data = [
        ("First Dream in Swaddle", WARM_PEACH, "Newborn Sweetness"),
        ("Afternoon Cuddles with Teddy", DUSTY_PINK, "Best Companions"),
        ("Daisy Field Discovery", PASTEL_BLUE, "Garden Wonders"),
        ("Reading Bedtime Fairytales", SAGE_GREEN, "Curious Giggles"),
        ("First Taste of Sweet Frosting", GOLD_LIGHT, "Delicious Mess"),
        ("Starlight Slumber", DUSTY_PINK, "Dreaming Big"),
        ("Floating Balloon Fiesta", PASTEL_BLUE, "Bright & Cheerful"),
        ("One Whole Year of Pure Joy", WARM_PEACH, "Our Little Star")
    ]
    
    baby_p = os.path.join(BRAIN_DIR, "baby_cartoon_1795600171459.jpg")
    baby_cutout = clean_cutout_and_enhance(baby_p)
    teddy_p = os.path.join(BRAIN_DIR, "teddy_bear_1795600236939.jpg")
    teddy_cutout = clean_cutout_and_enhance(teddy_p)
    cake_p = os.path.join(BRAIN_DIR, "birthday_cake_1795600279106.jpg")
    cake_cutout = clean_cutout_and_enhance(cake_p)
    
    for idx, (title, bg_color, badge) in enumerate(gallery_data, 1):
        gw, gh = 800, 800
        g_img = Image.new("RGBA", (gw, gh), (255, 255, 255, 255))
        draw = ImageDraw.Draw(g_img)
        
        # Inner photo window
        draw.rectangle([40, 40, gw-40, gh-130], fill=bg_color + (230,), outline=GOLD, width=3)
        draw.rectangle([55, 55, gw-55, gh-145], outline=(255, 255, 255, 200), width=2)
        
        # Compose varied storybook subject inside
        if idx % 3 == 0 and cake_cutout:
            scaled = cake_cutout.resize((420, 420), Image.Resampling.LANCZOS)
            g_img.paste(scaled, (190, 130), scaled)
        elif idx % 2 == 0 and teddy_cutout:
            scaled = teddy_cutout.resize((420, 420), Image.Resampling.LANCZOS)
            g_img.paste(scaled, (190, 130), scaled)
        elif baby_cutout:
            scaled = baby_cutout.resize((440, 440), Image.Resampling.LANCZOS)
            g_img.paste(scaled, (180, 110), scaled)
            
        # Bottom caption area
        gdraw = ImageDraw.Draw(g_img)
        # Gold foil decorative line
        gdraw.line([(80, gh-110), (gw-80, gh-110)], fill=(225, 195, 120), width=2)
        # Corner gold brackets
        for bx, by in [(45, 45), (gw-45, 45), (45, gh-135), (gw-45, gh-135)]:
            gdraw.rectangle([bx-5, by-5, bx+5, by+5], fill=GOLD)
            
        dest = os.path.join(BASE_DIR, "page06_gallery", f"gallery_0{idx}.webp")
        g_img.convert("RGB").save(dest, "WEBP", quality=92)

# 8. Main execution
print("Generating new rich storybook backgrounds...")
configs = [
    ("opening/opening_bg", "opening"),
    ("page01_welcome/bg", "welcome"),
    ("page02_baby/bg", "baby"),
    ("page03_family/bg", "family"),
    ("page04_timeline/bg", "timeline"),
    ("page05_birthday/bg", "birthday"),
    ("page06_gallery/bg", "gallery"),
    ("page07_thankyou/bg", "thankyou"),
]

for name, theme in configs:
    # Desktop 1920x1080
    d_path = os.path.join(BASE_DIR, f"{name}_desk.webp")
    d_img = create_rich_storybook_bg(1920, 1080, theme, is_mobile=False)
    d_img.save(d_path, "WEBP", quality=92)
    print(f"Generated {d_path}")

    # Mobile 1080x1920
    m_path = os.path.join(BASE_DIR, f"{name}_mob.webp")
    m_img = create_rich_storybook_bg(1080, 1920, theme, is_mobile=True)
    m_img.save(m_path, "WEBP", quality=92)
    print(f"Generated {m_path}")

print("Processing rich character cutouts...")
baby_path = os.path.join(BRAIN_DIR, "baby_cartoon_1795600171459.jpg")
teddy_path = os.path.join(BRAIN_DIR, "teddy_bear_1795600236939.jpg")
cake_path = os.path.join(BRAIN_DIR, "birthday_cake_1795600279106.jpg")

baby_img = clean_cutout_and_enhance(baby_path)
if baby_img:
    baby_img.save(os.path.join(BASE_DIR, "opening", "baby_cartoon.png"), "PNG")
    baby_img.save(os.path.join(BASE_DIR, "page07_thankyou", "baby_wave.png"), "PNG")
    print("Saved rich baby cartoon.")

teddy_img = clean_cutout_and_enhance(teddy_path)
if teddy_img:
    teddy_img.save(os.path.join(BASE_DIR, "opening", "teddy_desk.png"), "PNG")
    teddy_img.save(os.path.join(BASE_DIR, "opening", "teddy_mob.png"), "PNG")
    teddy_img.save(os.path.join(BASE_DIR, "shared", "teddy.png"), "PNG")
    teddy_img.save(os.path.join(BASE_DIR, "page07_thankyou", "teddy_wave.png"), "PNG")
    print("Saved rich teddy bear.")

cake_img = clean_cutout_and_enhance(cake_path)
if cake_img:
    cake_img.save(os.path.join(BASE_DIR, "opening", "cake_desk.webp"), "WEBP")
    cake_img.save(os.path.join(BASE_DIR, "opening", "cake_mob.webp"), "WEBP")
    cake_img.save(os.path.join(BASE_DIR, "page05_birthday", "cake_desk.png"), "PNG")
    cake_img.save(os.path.join(BASE_DIR, "page05_birthday", "cake_mob.png"), "PNG")
    print("Saved rich birthday cake.")

# Rich Family Composition
if baby_img:
    fam_img = Image.new("RGBA", (1000, 1000), (0,0,0,0))
    fdraw = ImageDraw.Draw(fam_img)
    # Warm blush & gold heart aura
    fdraw.ellipse([80, 80, 920, 920], fill=(255, 235, 240, 245), outline=GOLD, width=5)
    fdraw.ellipse([110, 110, 890, 890], outline=(255, 255, 255, 220), width=3)
    # Scaled baby centered
    b_scaled = baby_img.resize((620, 620), Image.Resampling.LANCZOS)
    fam_img.paste(b_scaled, (190, 230), b_scaled)
    # If teddy available, place teddy on lap
    if teddy_img:
        t_scaled = teddy_img.resize((320, 320), Image.Resampling.LANCZOS)
        fam_img.paste(t_scaled, (480, 480), t_scaled)
    fam_img.save(os.path.join(BASE_DIR, "page03_family", "family_cartoon.png"), "PNG")
    print("Saved rich family portrait.")

generate_rich_candle_assets()
generate_rich_balloons()
generate_rich_flowers()
generate_milestone_artwork()
generate_rich_gallery_cards()

print("ALL RICH ASSETS GENERATED SUCCESSFULLY!")
