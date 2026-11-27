import os
import math
import random
import numpy as np
import cv2
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance

random.seed(42)
np.random.seed(42)

BASE_DIR = r"c:\Invitation_project\1st_birthday\public\assets"
BRAIN_DIR = r"C:\Users\IZONE 194\.gemini\antigravity\brain\7fed35c5-b91c-427b-b73d-bd38a0e16849"

# Ensure all subdirectories exist
for sub in [
    "opening", "page01_welcome", "page02_baby", "page03_family",
    "page04_timeline", "page05_birthday", "page06_gallery",
    "page07_thankyou", "shared"
]:
    os.makedirs(os.path.join(BASE_DIR, sub), exist_ok=True)

# Helper for transparent PNG extraction from solid white/off-white background
def extract_alpha_from_white(img_path, diff=22, blur_radius=3):
    img = cv2.imread(img_path)
    if img is None:
        return None
    h, w = img.shape[:2]
    mask = np.zeros((h+2, w+2), np.uint8)
    
    # Floodfill from four corners
    corners = [(0, 0), (w-1, 0), (0, h-1), (w-1, h-1), (w//2, 0), (w//2, h-1)]
    for cx, cy in corners:
        try:
            cv2.floodFill(img, mask, (cx, cy), (255, 255, 255), (diff, diff, diff), (diff, diff, diff), cv2.FLOODFILL_MASK_ONLY | (255 << 8))
        except Exception:
            pass
            
    bg_mask = mask[1:h+1, 1:w+1]
    b, g, r = cv2.split(img)
    alpha = np.ones((h, w), dtype=np.uint8) * 255
    alpha[bg_mask == 255] = 0
    if blur_radius > 0:
        alpha = cv2.GaussianBlur(alpha, (blur_radius*2+1, blur_radius*2+1), 0)
    rgba = cv2.merge([b, g, r, alpha])
    return Image.fromarray(cv2.cvtColor(rgba, cv2.COLOR_BGRA2RGBA))

# Palette
CREAM = (253, 250, 243)
SOFT_PEACH = (255, 232, 223)
DUSTY_PINK = (249, 209, 218)
SKY_BLUE = (225, 239, 251)
SAGE_GREEN = (207, 222, 192)
GOLD = (212, 175, 55)
GOLD_LIGHT = (249, 236, 193)
GOLD_DARK = (184, 146, 37)

def create_backgrounds():
    configs = [
        ("opening/opening_bg", CREAM, [SOFT_PEACH, SKY_BLUE, DUSTY_PINK]),
        ("page01_welcome/bg", CREAM, [SOFT_PEACH, DUSTY_PINK]),
        ("page02_baby/bg", CREAM, [SKY_BLUE, SOFT_PEACH]),
        ("page03_family/bg", CREAM, [DUSTY_PINK, SAGE_GREEN, SOFT_PEACH]),
        ("page04_timeline/bg", CREAM, [SKY_BLUE, SAGE_GREEN, SOFT_PEACH]),
        ("page05_birthday/bg", CREAM, [SOFT_PEACH, DUSTY_PINK, GOLD_LIGHT]),
        ("page06_gallery/bg", CREAM, [DUSTY_PINK, SKY_BLUE]),
        ("page07_thankyou/bg", CREAM, [SOFT_PEACH, GOLD_LIGHT, DUSTY_PINK]),
    ]
    for name, base, accents in configs:
        # Desktop 1920x1080
        desk_path = os.path.join(BASE_DIR, f"{name}_desk.webp")
        d_img = Image.new("RGB", (1920, 1080), base)
        b_layer = Image.new("RGBA", (1920, 1080), (0,0,0,0))
        bdraw = ImageDraw.Draw(b_layer)
        for _ in range(16):
            cx, cy = random.randint(0, 1920), random.randint(0, 1080)
            rx, ry = random.randint(450, 900), random.randint(300, 600)
            c = random.choice(accents)
            bdraw.ellipse([cx-rx, cy-ry, cx+rx, cy+ry], fill=(c[0], c[1], c[2], 40))
        b_layer = b_layer.filter(ImageFilter.GaussianBlur(65))
        d_img.paste(b_layer, (0,0), b_layer)
        
        # Draw delicate golden border & sparkles
        draw = ImageDraw.Draw(d_img)
        draw.rectangle([32, 32, 1920-32, 1080-32], outline=GOLD, width=2)
        draw.rectangle([44, 44, 1920-44, 1080-44], outline=(235, 215, 160), width=1)
        for _ in range(40):
            sx, sy = random.randint(50, 1870), random.randint(50, 1030)
            draw.ellipse([sx-2, sy-2, sx+2, sy+2], fill=GOLD)
            if random.random() > 0.6:
                draw.line([sx-5, sy, sx+5, sy], fill=GOLD_LIGHT, width=1)
                draw.line([sx, sy-5, sx, sy+5], fill=GOLD_LIGHT, width=1)
        d_img.save(desk_path, "WEBP", quality=90)
        
        # Mobile 1080x1920
        mob_path = os.path.join(BASE_DIR, f"{name}_mob.webp")
        m_img = Image.new("RGB", (1080, 1920), base)
        mb_layer = Image.new("RGBA", (1080, 1920), (0,0,0,0))
        mbdraw = ImageDraw.Draw(mb_layer)
        for _ in range(16):
            cx, cy = random.randint(0, 1080), random.randint(0, 1920)
            rx, ry = random.randint(300, 600), random.randint(450, 900)
            c = random.choice(accents)
            mbdraw.ellipse([cx-rx, cy-ry, cx+rx, cy+ry], fill=(c[0], c[1], c[2], 40))
        mb_layer = mb_layer.filter(ImageFilter.GaussianBlur(65))
        m_img.paste(mb_layer, (0,0), mb_layer)
        
        mdraw = ImageDraw.Draw(m_img)
        mdraw.rectangle([20, 20, 1080-20, 1920-20], outline=GOLD, width=2)
        mdraw.rectangle([30, 30, 1080-30, 1920-30], outline=(235, 215, 160), width=1)
        for _ in range(35):
            sx, sy = random.randint(35, 1045), random.randint(35, 1885)
            mdraw.ellipse([sx-2, sy-2, sx+2, sy+2], fill=GOLD)
        m_img.save(mob_path, "WEBP", quality=90)

def generate_candle_assets():
    # candle_unlit.png (ivory candle with gold spiral and unlit wick)
    img = Image.new("RGBA", (200, 500), (0,0,0,0))
    draw = ImageDraw.Draw(img)
    # Candle body
    cx, cy, cw, ch = 100, 280, 56, 320
    # Soft shadow
    draw.ellipse([cx-cw//2-4, cy+ch//2-10, cx+cw//2+4, cy+ch//2+10], fill=(210, 195, 180, 80))
    # Cylinder body
    draw.rectangle([cx-cw//2, cy-ch//2, cx+cw//2, cy+ch//2], fill=(255, 252, 245, 255))
    # Top ellipse
    draw.ellipse([cx-cw//2, cy-ch//2-10, cx+cw//2, cy-ch//2+10], fill=(250, 245, 235, 255), outline=GOLD, width=2)
    # Gold spiral stripes
    for y_offset in range(-120, 140, 50):
        draw.line([cx-cw//2, cy+y_offset, cx+cw//2, cy+y_offset+30], fill=GOLD, width=6)
    # Unlit wick
    draw.line([cx, cy-ch//2, cx, cy-ch//2-35], fill=(50, 45, 45, 255), width=4)
    # Candle outline
    draw.line([cx-cw//2, cy-ch//2, cx-cw//2, cy+ch//2], fill=(225, 215, 200), width=2)
    draw.line([cx+cw//2, cy-ch//2, cx+cw//2, cy+ch//2], fill=(225, 215, 200), width=2)
    draw.ellipse([cx-cw//2, cy+ch//2-10, cx+cw//2, cy+ch//2+10], fill=(245, 238, 225), outline=(225, 215, 200), width=2)
    img.save(os.path.join(BASE_DIR, "opening", "candle_unlit.png"))

    # candle_flame.png (radiant flame with inner white/gold core and outer glowing aura)
    f_img = Image.new("RGBA", (300, 360), (0,0,0,0))
    glow = Image.new("RGBA", (300, 360), (0,0,0,0))
    gdraw = ImageDraw.Draw(glow)
    # Outer ambient glow
    for r in range(120, 20, -15):
        alpha = int(45 * (1 - r/120))
        gdraw.ellipse([150-r, 180-r*1.3, 150+r, 180+r*1.3], fill=(255, 200, 80, alpha))
    glow = glow.filter(ImageFilter.GaussianBlur(15))
    f_img.paste(glow, (0,0), glow)
    
    fdraw = ImageDraw.Draw(f_img)
    # Teardrop flame outer
    outer_flame = [(150, 60), (175, 130), (170, 190), (150, 215), (130, 190), (125, 130)]
    fdraw.polygon(outer_flame, fill=(255, 160, 40, 240))
    # Mid flame
    mid_flame = [(150, 90), (165, 140), (160, 185), (150, 205), (140, 185), (135, 140)]
    fdraw.polygon(mid_flame, fill=(255, 220, 60, 255))
    # Core flame
    core_flame = [(150, 120), (158, 155), (155, 180), (150, 195), (145, 180), (142, 155)]
    fdraw.polygon(core_flame, fill=(255, 255, 230, 255))
    
    f_img = f_img.filter(ImageFilter.GaussianBlur(2))
    f_img.save(os.path.join(BASE_DIR, "opening", "candle_flame.png"))

def generate_balloons():
    # Balloons cluster
    img = Image.new("RGBA", (600, 800), (0,0,0,0))
    draw = ImageDraw.Draw(img)
    colors = [
        ((255, 200, 180), (255, 225, 210)), # Peach
        ((240, 180, 200), (250, 210, 225)), # Dusty Pink
        ((190, 220, 245), (220, 235, 255)), # Sky Blue
        ((235, 205, 120), (250, 230, 170)), # Gold
        ((195, 215, 185), (220, 235, 210))  # Sage
    ]
    balloon_coords = [
        (300, 260, 100, 125, colors[3]),
        (210, 310, 95, 120, colors[1]),
        (390, 310, 95, 120, colors[2]),
        (240, 430, 90, 115, colors[0]),
        (360, 430, 90, 115, colors[4]),
    ]
    # Draw strings to common tie point at (300, 720)
    for bx, by, bw, bh, _ in balloon_coords:
        knot_y = by + bh - 5
        draw.line([bx, knot_y, 300, 720], fill=(212, 175, 55, 180), width=2)
        
    for bx, by, bw, bh, (base_col, hi_col) in balloon_coords:
        # Balloon body
        draw.ellipse([bx-bw, by-bh, bx+bw, by+bh], fill=base_col + (240,))
        # Highlight gloss
        draw.ellipse([bx-bw*0.6, by-bh*0.65, bx-bw*0.2, by-bh*0.25], fill=hi_col + (200,))
        # Knot
        draw.polygon([(bx-8, by+bh-5), (bx+8, by+bh-5), (bx, by+bh+10)], fill=base_col + (255,))
        
    img.save(os.path.join(BASE_DIR, "opening", "balloons.png"))
    img.save(os.path.join(BASE_DIR, "page05_birthday", "balloons_desk.png"))
    img.save(os.path.join(BASE_DIR, "page05_birthday", "balloons_mob.png"))
    img.save(os.path.join(BASE_DIR, "page07_thankyou", "balloon_exit.png"))
    img.save(os.path.join(BASE_DIR, "shared", "balloons.png"))

def generate_decorative_elements():
    # clouds.png
    c_img = Image.new("RGBA", (800, 400), (0,0,0,0))
    cdraw = ImageDraw.Draw(c_img)
    circles = [
        (280, 260, 120), (380, 210, 150), (510, 240, 130), (620, 280, 100), (400, 270, 140)
    ]
    for cx, cy, cr in circles:
        cdraw.ellipse([cx-cr, cy-cr, cx+cr, cy+cr], fill=(255, 255, 255, 230))
    c_img = c_img.filter(ImageFilter.GaussianBlur(10))
    c_img.save(os.path.join(BASE_DIR, "shared", "clouds.png"))

    # stars.png & sparkles.png
    s_img = Image.new("RGBA", (500, 500), (0,0,0,0))
    sdraw = ImageDraw.Draw(s_img)
    star_positions = [(250, 250, 40), (120, 150, 25), (380, 130, 20), (150, 380, 18), (360, 390, 28)]
    for sx, sy, sr in star_positions:
        # 4-point star
        pts = [
            (sx, sy-sr), (sx+sr*0.25, sy-sr*0.25),
            (sx+sr, sy), (sx+sr*0.25, sy+sr*0.25),
            (sx, sy+sr), (sx-sr*0.25, sy+sr*0.25),
            (sx-sr, sy), (sx-sr*0.25, sy-sr*0.25)
        ]
        sdraw.polygon(pts, fill=(249, 215, 75, 255))
        sdraw.ellipse([sx-sr*0.2, sy-sr*0.2, sx+sr*0.2, sy+sr*0.2], fill=(255, 255, 240, 255))
    s_img.save(os.path.join(BASE_DIR, "shared", "stars.png"))
    s_img.save(os.path.join(BASE_DIR, "shared", "sparkle.png"))
    s_img.save(os.path.join(BASE_DIR, "opening", "sparkles.png"))

    # flowers.png
    fl_img = Image.new("RGBA", (600, 400), (0,0,0,0))
    fldraw = ImageDraw.Draw(fl_img)
    # Pastel roses & daisies
    for fx, fy, fcol in [(180, 220, DUSTY_PINK), (300, 180, SOFT_PEACH), (420, 220, SKY_BLUE)]:
        # Petals
        for deg in range(0, 360, 45):
            rad = math.radians(deg)
            px = fx + math.cos(rad) * 35
            py = fy + math.sin(rad) * 35
            fldraw.ellipse([px-22, py-22, px+22, py+22], fill=fcol + (230,))
        # Center
        fldraw.ellipse([fx-18, fy-18, fx+18, fy+18], fill=GOLD_LIGHT + (255,), outline=GOLD, width=2)
    fl_img.save(os.path.join(BASE_DIR, "opening", "flowers.png"))
    fl_img.save(os.path.join(BASE_DIR, "shared", "flowers.png"))

def generate_frames():
    # gold_frame.png, photo_frame_desk.png, photo_frame_mob.png
    for fname, (w, h) in [
        ("gold_frame.png", (800, 1000)),
        ("photo_frame_desk.png", (900, 1100)),
        ("photo_frame_mob.png", (700, 900)),
        ("family_frame_desk.png", (1100, 800)),
        ("family_frame_mob.png", (800, 1000)),
        ("gallery_frame_desk.png", (600, 750)),
        ("gallery_frame_mob.png", (500, 650)),
    ]:
        img = Image.new("RGBA", (w, h), (0,0,0,0))
        draw = ImageDraw.Draw(img)
        # Soft outer card
        draw.rounded_rectangle([30, 30, w-30, h-30], radius=32, fill=(255, 254, 250, 245), outline=GOLD, width=4)
        # Inner photo window
        border_inset = 60
        draw.rounded_rectangle([border_inset, border_inset, w-border_inset, h-border_inset], radius=20, fill=(245, 240, 230, 220), outline=(225, 205, 160), width=2)
        # Decorative corners
        for cx, cy in [(45, 45), (w-45, 45), (45, h-45), (w-45, h-45)]:
            draw.ellipse([cx-10, cy-10, cx+10, cy+10], fill=GOLD)
            draw.ellipse([cx-4, cy-4, cx+4, cy+4], fill=GOLD_LIGHT)
            
        subfolder = "shared"
        if "photo" in fname:
            subfolder = "page02_baby"
        elif "family" in fname:
            subfolder = "page03_family"
        elif "gallery" in fname:
            subfolder = "page06_gallery"
            
        img.save(os.path.join(BASE_DIR, subfolder, fname))
        if subfolder != "shared":
            img.save(os.path.join(BASE_DIR, "shared", fname if fname == "gold_frame.png" else "gold_frame.png"))

def generate_timeline_and_icons():
    # venue_icon.png
    v_img = Image.new("RGBA", (300, 300), (0,0,0,0))
    vdraw = ImageDraw.Draw(v_img)
    # Pavilion / gazebo icon with gold crown roof
    vdraw.polygon([(150, 40), (260, 120), (40, 120)], fill=GOLD)
    vdraw.polygon([(150, 55), (245, 115), (55, 115)], fill=GOLD_LIGHT)
    # Pillars
    for px in [70, 120, 180, 230]:
        vdraw.rectangle([px-6, 120, px+6, 230], fill=(245, 235, 220), outline=GOLD, width=2)
    # Base
    vdraw.rounded_rectangle([30, 230, 270, 260], radius=8, fill=GOLD)
    v_img.save(os.path.join(BASE_DIR, "page05_birthday", "venue_icon.png"))

    # calendar_decor.png
    cal = Image.new("RGBA", (300, 300), (0,0,0,0))
    cdraw = ImageDraw.Draw(cal)
    cdraw.rounded_rectangle([40, 50, 260, 260], radius=24, fill=(255, 253, 248), outline=GOLD, width=4)
    # Header bar
    cdraw.rounded_rectangle([40, 50, 260, 110], radius=24, fill=DUSTY_PINK)
    cdraw.rectangle([40, 90, 260, 110], fill=DUSTY_PINK)
    # Golden ring binders
    for rx in [90, 150, 210]:
        cdraw.rounded_rectangle([rx-8, 30, rx+8, 70], radius=6, fill=GOLD)
    # Number "1" inside
    cdraw.rectangle([142, 135, 158, 235], fill=GOLD_DARK)
    cdraw.polygon([(115, 160), (145, 135), (145, 160)], fill=GOLD_DARK)
    cal.save(os.path.join(BASE_DIR, "page05_birthday", "calendar_decor.png"))

    # cartoon_stickers.png
    stk = Image.new("RGBA", (600, 600), (0,0,0,0))
    sdraw = ImageDraw.Draw(stk)
    # Heart sticker
    sdraw.polygon([(150, 170), (100, 110), (100, 70), (130, 50), (150, 80), (170, 50), (200, 70), (200, 110)], fill=(245, 170, 185), outline=(255, 255, 255), width=4)
    # Star sticker
    sdraw.polygon([(450, 70), (470, 120), (520, 120), (480, 150), (500, 200), (450, 170), (400, 200), (420, 150), (380, 120), (430, 120)], fill=GOLD, outline=(255,255,255), width=4)
    # Cute smiling cloud
    sdraw.rounded_rectangle([100, 380, 300, 470], radius=30, fill=(225, 239, 251), outline=(255,255,255), width=4)
    # Cute party hat
    sdraw.polygon([(450, 350), (510, 470), (390, 470)], fill=SOFT_PEACH, outline=(255,255,255), width=4)
    stk.save(os.path.join(BASE_DIR, "page06_gallery", "cartoon_stickers.png"))
    stk.save(os.path.join(BASE_DIR, "page06_gallery", "gallery_decor.png"))
    stk.save(os.path.join(BASE_DIR, "page07_thankyou", "thankyou_decor.png"))
    stk.save(os.path.join(BASE_DIR, "page01_welcome", "decor_desk.png"))
    stk.save(os.path.join(BASE_DIR, "page01_welcome", "decor_mob.png"))
    stk.save(os.path.join(BASE_DIR, "page04_timeline", "timeline_decor_desk.png"))
    stk.save(os.path.join(BASE_DIR, "page04_timeline", "timeline_decor_mob.png"))
    stk.save(os.path.join(BASE_DIR, "opening", "opening_decor.png"))
    stk.save(os.path.join(BASE_DIR, "shared", "page_transition_decor.png"))

def generate_gallery_and_milestones():
    # 8 storybook gallery photos
    gallery_themes = [
        ("Cozy Little Dreams", SOFT_PEACH, "Newborn Snuggles"),
        ("Afternoon Teddy Hugs", DUSTY_PINK, "Best Companions"),
        ("Daisies & Sunshine", SKY_BLUE, "Garden Adventures"),
        ("First Crinkly Storybook", SAGE_GREEN, "Curious Explorer"),
        ("Sweet Birthday Frosting", GOLD_LIGHT, "Delicious Moments"),
        ("Naptime Among Stars", DUSTY_PINK, "Peaceful Slumber"),
        ("Pastel Balloon Magic", SKY_BLUE, "Floating Smiles"),
        ("Our Shining One-Year Star", SOFT_PEACH, "Pure Joy"),
    ]
    for idx, (title, tint, badge) in enumerate(gallery_themes, 1):
        g_img = Image.new("RGB", (700, 700), tint)
        gdraw = ImageDraw.Draw(g_img)
        # Soft vignette / inner card
        gdraw.rectangle([25, 25, 675, 675], fill=(255, 253, 249), outline=GOLD, width=3)
        # Inner decorative circle
        gdraw.ellipse([150, 130, 550, 530], fill=tint, outline=(235, 215, 170), width=2)
        # Storybook emblem (Star / Heart / Moon)
        emblem_col = GOLD_DARK
        gdraw.ellipse([320, 290, 380, 350], fill=emblem_col)
        # Title text area placeholder
        gdraw.rounded_rectangle([160, 560, 540, 615], radius=16, fill=(250, 245, 235), outline=GOLD, width=2)
        
        g_path = os.path.join(BASE_DIR, "page06_gallery", f"gallery_0{idx}.webp")
        g_img.save(g_path, "WEBP", quality=90)

    # 5 Milestones cartoon baby stage illustrations
    stages = [
        ("newborn_cartoon.png", "DAY ONE", "Little Miracle", SOFT_PEACH),
        ("month03_cartoon.png", "3 MONTHS", "Little Smiles", DUSTY_PINK),
        ("month06_cartoon.png", "6 MONTHS", "Little Explorer", SKY_BLUE),
        ("month09_cartoon.png", "9 MONTHS", "Little Adventures", SAGE_GREEN),
        ("year01_cartoon.png", "1 YEAR", "Our Little Sunshine", GOLD_LIGHT),
    ]
    for fname, age, label, bg_col in stages:
        m_img = Image.new("RGBA", (500, 500), (0,0,0,0))
        mdraw = ImageDraw.Draw(m_img)
        # Soft decorative circle backdrop
        mdraw.ellipse([40, 40, 460, 460], fill=bg_col + (230,), outline=GOLD, width=4)
        # Inner circle
        mdraw.ellipse([65, 65, 435, 435], outline=(255, 255, 255, 200), width=3)
        # Cute milestone badge
        mdraw.rounded_rectangle([110, 380, 390, 440], radius=16, fill=(255, 253, 249, 255), outline=GOLD, width=2)
        m_img.save(os.path.join(BASE_DIR, "page04_timeline", fname))

    # Baby placeholders
    for p_name in ["baby_placeholder_desk.png", "baby_placeholder_mob.png"]:
        p_img = Image.new("RGBA", (600, 800), (0,0,0,0))
        pdraw = ImageDraw.Draw(p_img)
        pdraw.rounded_rectangle([40, 40, 560, 760], radius=28, fill=(253, 250, 243, 240), outline=GOLD, width=3)
        pdraw.ellipse([180, 260, 420, 500], fill=SOFT_PEACH + (200,), outline=(235, 215, 170), width=2)
        p_img.save(os.path.join(BASE_DIR, "page02_baby", p_name))

def process_characters():
    print("Processing AI characters to transparent PNGs...")
    baby_path = os.path.join(BRAIN_DIR, "baby_cartoon_1795600171459.jpg")
    teddy_path = os.path.join(BRAIN_DIR, "teddy_bear_1795600236939.jpg")
    cake_path = os.path.join(BRAIN_DIR, "birthday_cake_1795600279106.jpg")

    # Baby
    baby_img = extract_alpha_from_white(baby_path, diff=20, blur_radius=2)
    if baby_img:
        baby_img.save(os.path.join(BASE_DIR, "opening", "baby_cartoon.png"), "PNG")
        baby_img.save(os.path.join(BASE_DIR, "page07_thankyou", "baby_wave.png"), "PNG")
        print("Processed baby cartoon.")

    # Teddy
    teddy_img = extract_alpha_from_white(teddy_path, diff=22, blur_radius=2)
    if teddy_img:
        teddy_img.save(os.path.join(BASE_DIR, "opening", "teddy_desk.png"), "PNG")
        teddy_img.save(os.path.join(BASE_DIR, "opening", "teddy_mob.png"), "PNG")
        teddy_img.save(os.path.join(BASE_DIR, "shared", "teddy.png"), "PNG")
        teddy_img.save(os.path.join(BASE_DIR, "page07_thankyou", "teddy_wave.png"), "PNG")
        print("Processed teddy bear.")

    # Cake
    cake_img = extract_alpha_from_white(cake_path, diff=20, blur_radius=2)
    if cake_img:
        cake_img.save(os.path.join(BASE_DIR, "opening", "cake_desk.webp"), "WEBP")
        cake_img.save(os.path.join(BASE_DIR, "opening", "cake_mob.webp"), "WEBP")
        cake_img.save(os.path.join(BASE_DIR, "page05_birthday", "cake_desk.png"), "PNG")
        cake_img.save(os.path.join(BASE_DIR, "page05_birthday", "cake_mob.png"), "PNG")
        print("Processed birthday cake.")

    # Family illustration: heartwarming storybook composition with baby and family frame
    fam_img = Image.new("RGBA", (800, 800), (0,0,0,0))
    fdraw = ImageDraw.Draw(fam_img)
    # Cozy pastel aura
    fdraw.ellipse([80, 80, 720, 720], fill=(255, 240, 230, 220), outline=GOLD, width=4)
    # If baby image exists, place baby in the center warmly
    if baby_img:
        baby_scaled = baby_img.resize((480, 480), Image.Resampling.LANCZOS)
        fam_img.paste(baby_scaled, (160, 200), baby_scaled)
    # Mother and Father protective heart aura & stars
    fdraw.polygon([(400, 160), (370, 110), (330, 110), (310, 140), (330, 180), (400, 220), (470, 180), (490, 140), (470, 110), (430, 110)], fill=(245, 170, 185, 230))
    fam_img.save(os.path.join(BASE_DIR, "page03_family", "family_cartoon.png"), "PNG")
    print("Generated family cartoon.")

create_backgrounds()
process_characters()
generate_candle_assets()
generate_balloons()
generate_decorative_elements()
generate_frames()
generate_timeline_and_icons()
generate_gallery_and_milestones()


print("All base storybook assets generated successfully!")
