import os
import math
import random
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance

random.seed(101)
np.random.seed(101)

BASE_DIR = r"c:\Invitation_project\1st_birthday\public\assets"

# Premium Princess Storybook Palette
BLUSH_PINK = (253, 228, 235)
DEEP_BLUSH = (245, 185, 202)
DUSTY_ROSE = (230, 148, 172)
WARM_IVORY = (255, 252, 247)
CREAM = (252, 246, 237)
SOFT_PEACH = (255, 224, 212)
BUTTER_YELLOW = (255, 246, 215)
PASTEL_PURPLE = (238, 226, 246)
SAGE_GREEN = (195, 218, 190)
CHAMPAGNE_GOLD = (212, 175, 55)
GOLD_LIGHT = (250, 238, 195)
GOLD_DARK = (165, 125, 25)

def draw_paper_texture(w, h, base_color):
    """Creates a luxurious storybook parchment canvas with organic fiber grain."""
    base = Image.new("RGB", (w, h), base_color)
    arr = np.array(base, dtype=np.int16)
    noise = np.random.normal(0, 5.5, (h, w, 3)).astype(np.int16)
    arr = np.clip(arr + noise, 0, 255).astype(np.uint8)
    return Image.fromarray(arr).convert("RGBA")

def draw_butterfly(draw, cx, cy, size, color, angle=0):
    """Draws an elegant storybook butterfly with translucent wings and golden details."""
    rad = math.radians(angle)
    cos_a, sin_a = math.cos(rad), math.sin(rad)
    
    def rotate_pt(x, y):
        rx = cx + (x * cos_a - y * sin_a)
        ry = cy + (x * sin_a + y * cos_a)
        return (int(rx), int(ry))

    # Upper wings
    uw_w, uw_h = size * 0.85, size * 0.65
    draw.polygon([
        rotate_pt(0, 0),
        rotate_pt(-uw_w, -uw_h * 0.8),
        rotate_pt(-uw_w * 0.7, -uw_h * 1.2),
        rotate_pt(0, -uw_h * 0.4)
    ], fill=color + (210,), outline=CHAMPAGNE_GOLD)
    
    draw.polygon([
        rotate_pt(0, 0),
        rotate_pt(uw_w, -uw_h * 0.8),
        rotate_pt(uw_w * 0.7, -uw_h * 1.2),
        rotate_pt(0, -uw_h * 0.4)
    ], fill=color + (210,), outline=CHAMPAGNE_GOLD)

    # Lower wings
    lw_w, lw_h = size * 0.55, size * 0.55
    draw.polygon([
        rotate_pt(0, 0),
        rotate_pt(-lw_w, lw_h * 0.7),
        rotate_pt(-lw_w * 0.3, lw_h),
        rotate_pt(0, lw_h * 0.3)
    ], fill=color + (190,), outline=CHAMPAGNE_GOLD)

    draw.polygon([
        rotate_pt(0, 0),
        rotate_pt(lw_w, lw_h * 0.7),
        rotate_pt(lw_w * 0.3, lw_h),
        rotate_pt(0, lw_h * 0.3)
    ], fill=color + (190,), outline=CHAMPAGNE_GOLD)

    # Golden body and antennae
    top_body = rotate_pt(0, -size * 0.5)
    bot_body = rotate_pt(0, size * 0.4)
    draw.line([top_body, bot_body], fill=CHAMPAGNE_GOLD, width=3)
    draw.ellipse([top_body[0]-3, top_body[1]-3, top_body[0]+3, top_body[1]+3], fill=GOLD_LIGHT)
    
    # Antennae
    draw.line([top_body, rotate_pt(-size * 0.3, -size * 0.7)], fill=CHAMPAGNE_GOLD, width=2)
    draw.line([top_body, rotate_pt(size * 0.3, -size * 0.7)], fill=CHAMPAGNE_GOLD, width=2)

def draw_peony_flower(draw, cx, cy, radius, base_col=DUSTY_ROSE):
    """Draws a multi-layered watercolor peony / cherry blossom bloom."""
    # Outer petals
    for deg in range(0, 360, 45):
        rad = math.radians(deg)
        px = cx + math.cos(rad) * (radius * 0.65)
        py = cy + math.sin(rad) * (radius * 0.65)
        pr = radius * 0.55
        draw.ellipse([px - pr, py - pr, px + pr, py + pr], fill=base_col + (220,), outline=(255, 255, 255, 170), width=1)
        
    # Inner petals
    for deg in range(22, 382, 45):
        rad = math.radians(deg)
        px = cx + math.cos(rad) * (radius * 0.35)
        py = cy + math.sin(rad) * (radius * 0.35)
        pr = radius * 0.4
        draw.ellipse([px - pr, py - pr, px + pr, py + pr], fill=DEEP_BLUSH + (240,), outline=(255, 255, 255, 200), width=1)

    # Golden core
    draw.ellipse([cx - radius * 0.22, cy - radius * 0.22, cx + radius * 0.22, cy + radius * 0.22], fill=GOLD_LIGHT + (255,), outline=CHAMPAGNE_GOLD, width=2)
    for _ in range(8):
        ox = random.randint(int(cx - radius * 0.15), int(cx + radius * 0.15))
        oy = random.randint(int(cy - radius * 0.15), int(cy + radius * 0.15))
        draw.ellipse([ox-2, oy-2, ox+2, oy+2], fill=CHAMPAGNE_GOLD)

def draw_floral_corner(draw, origin_x, origin_y, span_w, span_h, is_top=True, is_left=True):
    """Draws lush cherry blossom and rose floral arrangements anchored at a corner."""
    dx = 1 if is_left else -1
    dy = 1 if is_top else -1

    # Sage & eucalyptus leaves
    for _ in range(16):
        lx = origin_x + dx * random.randint(10, span_w)
        ly = origin_y + dy * random.randint(10, span_h)
        lw = random.randint(30, 65)
        lh = random.randint(15, 30)
        draw.ellipse([lx - lw, ly - lh, lx + lw, ly + lh], fill=SAGE_GREEN + (210,), outline=(145, 175, 140, 230), width=1)
        draw.line([lx - lw, ly, lx + lw, ly], fill=(130, 160, 125, 240), width=2)

    # Large and medium blooms
    flower_palette = [DUSTY_ROSE, DEEP_BLUSH, BLUSH_PINK, SOFT_PEACH, PASTEL_PURPLE]
    for _ in range(12):
        fx = origin_x + dx * random.randint(25, span_w - 30)
        fy = origin_y + dy * random.randint(25, span_h - 30)
        fr = random.randint(28, 62)
        col = random.choice(flower_palette)
        draw_peony_flower(draw, fx, fy, fr, col)

    # Drifting cherry blossom petals
    for _ in range(14):
        px = origin_x + dx * random.randint(40, span_w + 80)
        py = origin_y + dy * random.randint(40, span_h + 80)
        pr = random.randint(8, 16)
        draw.ellipse([px - pr, py - pr * 0.7, px + pr, py + pr * 0.7], fill=DEEP_BLUSH + (200,), outline=(255, 255, 255, 160))

def draw_luxury_storybook_background(w, h, theme, is_mobile=False):
    """
    Renders a complete, finished-looking luxury birthday invitation artwork.
    Includes rich floral corner bouquets, golden ornamental frames, butterflies,
    clouds, balloons, and sparkling starlight.
    """
    # 1. Base parchment
    canvas = draw_paper_texture(w, h, WARM_IVORY)
    
    # 2. Rich watercolor wash gradient
    wash = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    wdraw = ImageDraw.Draw(wash)
    
    # Distinct pastel themes
    theme_colors = {
        "opening": [BLUSH_PINK, SOFT_PEACH, BUTTER_YELLOW, PASTEL_PURPLE],
        "welcome": [BLUSH_PINK, SOFT_PEACH, CREAM, DUSTY_ROSE],
        "baby": [PASTEL_PURPLE, BLUSH_PINK, BUTTER_YELLOW, SOFT_PEACH],
        "timeline": [SOFT_PEACH, SAGE_GREEN, BLUSH_PINK, BUTTER_YELLOW],
        "family": [DUSTY_ROSE, BLUSH_PINK, SAGE_GREEN, WARM_IVORY],
        "birthday": [DEEP_BLUSH, SOFT_PEACH, BUTTER_YELLOW, GOLD_LIGHT],
        "gallery": [BLUSH_PINK, PASTEL_PURPLE, SOFT_PEACH, CREAM],
        "thankyou": [SOFT_PEACH, BUTTER_YELLOW, DUSTY_ROSE, BLUSH_PINK]
    }
    cols = theme_colors.get(theme, [BLUSH_PINK, SOFT_PEACH, BUTTER_YELLOW])

    for y in range(h):
        r_ratio = y / float(h)
        idx = int(r_ratio * (len(cols) - 1))
        next_idx = min(idx + 1, len(cols) - 1)
        sub_ratio = (r_ratio * (len(cols) - 1)) - idx
        
        c1 = cols[idx]
        c2 = cols[next_idx]
        r = int(c1[0] * (1 - sub_ratio) + c2[0] * sub_ratio)
        g = int(c1[1] * (1 - sub_ratio) + c2[1] * sub_ratio)
        b = int(c1[2] * (1 - sub_ratio) + c2[2] * sub_ratio)
        wdraw.line([(0, y), (w, y)], fill=(r, g, b, 175))

    canvas.paste(wash, (0, 0), wash)

    # 3. Watercolor cloud puffs along top and base
    clouds = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    cdraw = ImageDraw.Draw(clouds)
    for _ in range(24):
        cx = random.randint(-50, w + 50)
        cy = random.choice([random.randint(-40, int(h * 0.22)), random.randint(int(h * 0.8), h + 40)])
        rx = random.randint(150, 360)
        ry = random.randint(70, 180)
        c_col = random.choice([(255, 255, 255, 160), (255, 245, 235, 140), (250, 230, 245, 120)])
        cdraw.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=c_col)
    clouds = clouds.filter(ImageFilter.GaussianBlur(30))
    canvas.paste(clouds, (0, 0), clouds)

    # 4. Gold filigree frame & storybook border
    frame = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    fdraw = ImageDraw.Draw(frame)
    margin = 38 if not is_mobile else 24
    
    # Outer gold border
    fdraw.rounded_rectangle([margin, margin, w - margin, h - margin], radius=28, outline=CHAMPAGNE_GOLD, width=3)
    # Inner gold filigree
    fdraw.rounded_rectangle([margin + 12, margin + 12, w - margin - 12, h - margin - 12], radius=20, outline=(235, 215, 150, 180), width=1)
    
    # Gold rosettes at 4 corners
    for cx, cy in [(margin + 12, margin + 12), (w - margin - 12, margin + 12), (margin + 12, h - margin - 12), (w - margin - 12, h - margin - 12)]:
        fdraw.ellipse([cx - 10, cy - 10, cx + 10, cy + 10], fill=CHAMPAGNE_GOLD)
        fdraw.ellipse([cx - 5, cy - 5, cx + 5, cy + 5], fill=GOLD_LIGHT)
        # Ribbon loops
        for ang in range(0, 360, 60):
            rad = math.radians(ang)
            px = int(cx + math.cos(rad) * 16)
            py = int(cy + math.sin(rad) * 16)
            fdraw.ellipse([px-3, py-3, px+3, py+3], fill=CHAMPAGNE_GOLD)

    # 5. Lush floral corners (All 4 corners framing the canvas)
    corner_w = 420 if not is_mobile else 280
    corner_h = 320 if not is_mobile else 220
    
    # Top-Left
    draw_floral_corner(fdraw, margin + 5, margin + 5, corner_w, corner_h, is_top=True, is_left=True)
    # Top-Right
    draw_floral_corner(fdraw, w - margin - 5, margin + 5, corner_w, corner_h, is_top=True, is_left=False)
    # Bottom-Left
    draw_floral_corner(fdraw, margin + 5, h - margin - 5, corner_w, corner_h, is_top=False, is_left=True)
    # Bottom-Right
    draw_floral_corner(fdraw, w - margin - 5, h - margin - 5, corner_w, corner_h, is_top=False, is_left=False)

    # 6. Floating Storybook Butterflies
    b_count = 10 if not is_mobile else 6
    for i in range(b_count):
        bx = random.randint(margin + 50, w - margin - 50)
        # Keep middle mostly clear for text, place butterflies around edges & corners
        if random.random() > 0.5:
            by = random.randint(margin + 40, int(h * 0.35))
        else:
            by = random.randint(int(h * 0.65), h - margin - 40)
        bsize = random.randint(18, 34)
        bcol = random.choice([DUSTY_ROSE, PASTEL_PURPLE, DEEP_BLUSH, SOFT_PEACH])
        bangle = random.randint(-40, 40)
        draw_butterfly(fdraw, bx, by, bsize, bcol, bangle)
        
        # Golden sparkle trail behind butterfly
        for _ in range(4):
            tx = bx + random.randint(-25, 25)
            ty = by + random.randint(15, 45)
            fdraw.ellipse([tx-2, ty-2, tx+2, ty+2], fill=GOLD_LIGHT)

    # 7. Golden Stardust & Constellations
    star_count = 60 if not is_mobile else 35
    for _ in range(star_count):
        sx = random.randint(margin + 20, w - margin - 20)
        sy = random.randint(margin + 20, h - margin - 20)
        if random.random() > 0.5:
            # 4-point diamond sparkle
            slen = random.randint(6, 14)
            fdraw.line([sx - slen, sy, sx + slen, sy], fill=GOLD_LIGHT, width=2)
            fdraw.line([sx, sy - slen, sx, sy + slen], fill=GOLD_LIGHT, width=2)
            fdraw.ellipse([sx - 2, sy - 2, sx + 2, sy + 2], fill=(255, 255, 255, 255))
        else:
            sr = random.randint(2, 4)
            fdraw.ellipse([sx - sr, sy - sr, sx + sr, sy + sr], fill=CHAMPAGNE_GOLD)

    # Celebration bunting on birthday section
    if theme == "birthday":
        bunting_y = margin + 35
        flags = [DEEP_BLUSH, SOFT_PEACH, PASTEL_PURPLE, SAGE_GREEN, GOLD_LIGHT]
        fw_size = 42 if not is_mobile else 26
        fh_size = 36 if not is_mobile else 24
        x = margin + 40
        f_idx = 0
        while x < w - margin - 40:
            c = flags[f_idx % len(flags)]
            pts = [(x, bunting_y), (x + fw_size, bunting_y), (x + fw_size // 2, bunting_y + fh_size)]
            fdraw.polygon(pts, fill=c + (235,), outline=CHAMPAGNE_GOLD, width=1)
            x += fw_size + 8
            f_idx += 1
        fdraw.line([(margin + 25, bunting_y), (w - margin - 25, bunting_y)], fill=CHAMPAGNE_GOLD, width=2)

    canvas.paste(frame, (0, 0), frame)
    return canvas.convert("RGB")

print("Generating 16 new rich luxury storybook backgrounds (Desktop 1920x1080 & Mobile 1080x1920)...")

sections = [
    ("opening/opening_bg", "opening"),
    ("page01_welcome/bg", "welcome"),
    ("page02_baby/bg", "baby"),
    ("page03_family/bg", "family"),
    ("page04_timeline/bg", "timeline"),
    ("page05_birthday/bg", "birthday"),
    ("page06_gallery/bg", "gallery"),
    ("page07_thankyou/bg", "thankyou")
]

for name, theme in sections:
    # Desktop 1920x1080
    d_path = os.path.join(BASE_DIR, f"{name}_desk.webp")
    os.makedirs(os.path.dirname(d_path), exist_ok=True)
    d_img = draw_luxury_storybook_background(1920, 1080, theme, is_mobile=False)
    d_img.save(d_path, "WEBP", quality=92)
    print(f"Generated {d_path}")

    # Mobile 1080x1920
    m_path = os.path.join(BASE_DIR, f"{name}_mob.webp")
    m_img = draw_luxury_storybook_background(1080, 1920, theme, is_mobile=True)
    m_img.save(m_path, "WEBP", quality=92)
    print(f"Generated {m_path}")

# Generate dedicated butterflies overlay for interactive animation
bf_img = Image.new("RGBA", (800, 600), (0,0,0,0))
bdraw = ImageDraw.Draw(bf_img)
draw_butterfly(bdraw, 240, 260, 52, DUSTY_ROSE, 15)
draw_butterfly(bdraw, 560, 220, 44, PASTEL_PURPLE, -25)
draw_butterfly(bdraw, 380, 420, 40, SOFT_PEACH, 30)
bf_img.save(os.path.join(BASE_DIR, "shared", "butterflies.png"))
bf_img.save(os.path.join(BASE_DIR, "opening", "butterflies.png"))
print("Saved butterflies overlays.")

print("All storybook wallpapers and floral artwork generated successfully!")
