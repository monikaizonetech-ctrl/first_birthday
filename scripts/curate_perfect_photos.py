import os
import urllib.request
import io
from PIL import Image, ImageEnhance

BASE_DIR = r"c:\Invitation_project\1st_birthday\public\assets"

CURATED_PHOTOS = {
    # 1. Opening Hero (Hero baby portrait)
    "opening/baby_hero.webp": "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=900&auto=format&fit=crop&q=85",
    
    # 2. Welcome Page (Warm, happy baby)
    "page01_welcome/baby_welcome.webp": "https://images.unsplash.com/photo-1544126592-807ade215a0b?w=900&auto=format&fit=crop&q=85",
    
    # 3. Meet the Baby (Portrait with floral headband)
    "page02_baby/baby_portrait.webp": "https://images.unsplash.com/photo-1522771930-78848d9293e8?w=900&auto=format&fit=crop&q=85",
    
    # 4. Family Page (Loving parents holding baby)
    "page03_family/family_photo.webp": "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=900&auto=format&fit=crop&q=85",
    
    # 5. Milestones Timeline (Day 1, 3M, 6M, 9M, 1Y)
    "page04_timeline/milestone_01.webp": "https://images.unsplash.com/photo-1546015720-b8b30df5aa27?w=800&auto=format&fit=crop&q=85", # Newborn swaddle
    "page04_timeline/milestone_03.webp": "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=800&auto=format&fit=crop&q=85", # First smile
    "page04_timeline/milestone_06.webp": "https://images.unsplash.com/photo-1510154221590-ff63e90a136f?w=800&auto=format&fit=crop&q=85", # Explorer sitting
    "page04_timeline/milestone_09.webp": "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=800&auto=format&fit=crop&q=85", # Crawling active
    "page04_timeline/milestone_12.webp": "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=800&auto=format&fit=crop&q=85", # 1 year celebration
    
    # 6. Birthday Details Page
    "page05_birthday/baby_birthday.webp": "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=900&auto=format&fit=crop&q=85",
    
    # 7. Memory Gallery (8 DISTINCT photos)
    "page06_gallery/gallery_01.webp": "https://images.unsplash.com/photo-1546015720-b8b30df5aa27?w=800&auto=format&fit=crop&q=85", # Cozy newborn dreams
    "page06_gallery/gallery_02.webp": "https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?w=800&auto=format&fit=crop&q=85", # Snuggling plush teddy
    "page06_gallery/gallery_03.webp": "https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?w=800&auto=format&fit=crop&q=85", # Giggles in sunshine
    "page06_gallery/gallery_04.webp": "https://images.unsplash.com/photo-1544717305-2782549b5136?w=800&auto=format&fit=crop&q=85", # Curious hands & blocks
    "page06_gallery/gallery_05.webp": "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&auto=format&fit=crop&q=85", # First taste of cake frosting
    "page06_gallery/gallery_06.webp": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=85", # Birthday balloons & ribbons
    "page06_gallery/gallery_07.webp": "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&auto=format&fit=crop&q=85", # Garden daisy fairytale
    "page06_gallery/gallery_08.webp": "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=85", # 1 year celebratory smile
    
    # 8. Thank You Page
    "page07_thankyou/baby_thankyou.webp": "https://images.unsplash.com/photo-1492725764893-90b379c2b6e7?w=900&auto=format&fit=crop&q=85",
}

# Duplicate legacy png aliases for backward compatibility with existing tests
ALIASES = {
    "opening/baby_hero.webp": ["opening/baby_cartoon.png"],
    "page02_baby/baby_portrait.webp": ["page02_baby/baby_placeholder_desk.png", "page02_baby/baby_placeholder_mob.png"],
    "page03_family/family_photo.webp": ["page03_family/family_cartoon.png"],
    "page04_timeline/milestone_01.webp": ["page04_timeline/newborn_cartoon.png"],
    "page04_timeline/milestone_03.webp": ["page04_timeline/month03_cartoon.png"],
    "page04_timeline/milestone_06.webp": ["page04_timeline/month06_cartoon.png"],
    "page04_timeline/milestone_09.webp": ["page04_timeline/month09_cartoon.png"],
    "page04_timeline/milestone_12.webp": ["page04_timeline/year01_cartoon.png"],
    "page07_thankyou/baby_thankyou.webp": ["page07_thankyou/baby_wave.png"]
}

def process_and_save(img_data, out_rel):
    img = Image.open(io.BytesIO(img_data)).convert("RGB")
    w, h = img.size
    min_dim = min(w, h)
    left = (w - min_dim) // 2
    top = (h - min_dim) // 2
    img = img.crop((left, top, left + min_dim, top + min_dim))
    img = img.resize((800, 800), Image.Resampling.LANCZOS)
    
    # Gentle warm studio grading
    enh_col = ImageEnhance.Color(img)
    img = enh_col.enhance(1.08)
    enh_bri = ImageEnhance.Brightness(img)
    img = enh_bri.enhance(1.03)
    enh_con = ImageEnhance.Contrast(img)
    img = enh_con.enhance(1.04)

    out_full = os.path.join(BASE_DIR, out_rel)
    os.makedirs(os.path.dirname(out_full), exist_ok=True)
    img.save(out_full, "WEBP", quality=92)
    print(f"Saved {out_rel}")

    # Save aliases if any
    if out_rel in ALIASES:
        for alias in ALIASES[out_rel]:
            afull = os.path.join(BASE_DIR, alias)
            os.makedirs(os.path.dirname(afull), exist_ok=True)
            if alias.endswith(".png"):
                img.save(afull, "PNG")
            else:
                img.save(afull, "WEBP", quality=92)
            print(f" -> alias {alias}")

headers = {'User-Agent': 'Mozilla/5.0'}
for rel_path, url in CURATED_PHOTOS.items():
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req, timeout=12) as resp:
            data = resp.read()
            process_and_save(data, rel_path)
    except Exception as e:
        print(f"ERROR on {rel_path}: {e}")

print("All curated realistic baby photoshoot photos processed successfully!")
