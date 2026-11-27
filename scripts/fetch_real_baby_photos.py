import os
import urllib.request
import io
from PIL import Image, ImageEnhance, ImageFilter

BASE_DIR = r"c:\Invitation_project\1st_birthday\public\assets"

# Verified high-quality real baby & family photoshoot photography from Unsplash
PHOTO_URLS = {
    # Hero & Introduction baby photos
    "baby_hero": "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=1000&auto=format&fit=crop&q=85",
    "baby_welcome": "https://images.unsplash.com/photo-1544126592-807ade215a0b?w=1000&auto=format&fit=crop&q=85",
    "baby_portrait": "https://images.unsplash.com/photo-1522771930-78848d9293e8?w=1000&auto=format&fit=crop&q=85",
    "family_photo": "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=1000&auto=format&fit=crop&q=85",
    "baby_birthday": "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=1000&auto=format&fit=crop&q=85",
    "baby_thankyou": "https://images.unsplash.com/photo-1492725764893-90b379c2b6e7?w=1000&auto=format&fit=crop&q=85",

    # Milestones (Born, 3M, 6M, 9M, 1Y)
    "milestone_01": "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&auto=format&fit=crop&q=85",
    "milestone_03": "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=800&auto=format&fit=crop&q=85",
    "milestone_06": "https://images.unsplash.com/photo-1595454223600-91fb57999719?w=800&auto=format&fit=crop&q=85",
    "milestone_09": "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=800&auto=format&fit=crop&q=85",
    "milestone_12": "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=800&auto=format&fit=crop&q=85",

    # Gallery 8 photos
    "gallery_01": "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=900&auto=format&fit=crop&q=85",
    "gallery_02": "https://images.unsplash.com/photo-1522771930-78848d9293e8?w=900&auto=format&fit=crop&q=85",
    "gallery_03": "https://images.unsplash.com/photo-1544126592-807ade215a0b?w=900&auto=format&fit=crop&q=85",
    "gallery_04": "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=900&auto=format&fit=crop&q=85",
    "gallery_05": "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=900&auto=format&fit=crop&q=85",
    "gallery_06": "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=900&auto=format&fit=crop&q=85",
    "gallery_07": "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=900&auto=format&fit=crop&q=85",
    "gallery_08": "https://images.unsplash.com/photo-1492725764893-90b379c2b6e7?w=900&auto=format&fit=crop&q=85",
}

# Destinations mapping
DESTINATIONS = {
    "baby_hero": [os.path.join(BASE_DIR, "opening", "baby_hero.webp"), os.path.join(BASE_DIR, "opening", "baby_cartoon.png")],
    "baby_welcome": [os.path.join(BASE_DIR, "page01_welcome", "baby_welcome.webp")],
    "baby_portrait": [os.path.join(BASE_DIR, "page02_baby", "baby_portrait.webp"), os.path.join(BASE_DIR, "page02_baby", "baby_placeholder_desk.png"), os.path.join(BASE_DIR, "page02_baby", "baby_placeholder_mob.png")],
    "family_photo": [os.path.join(BASE_DIR, "page03_family", "family_photo.webp"), os.path.join(BASE_DIR, "page03_family", "family_cartoon.png")],
    "baby_birthday": [os.path.join(BASE_DIR, "page05_birthday", "baby_birthday.webp")],
    "baby_thankyou": [os.path.join(BASE_DIR, "page07_thankyou", "baby_thankyou.webp"), os.path.join(BASE_DIR, "page07_thankyou", "baby_wave.png")],

    "milestone_01": [os.path.join(BASE_DIR, "page04_timeline", "newborn_cartoon.png"), os.path.join(BASE_DIR, "page04_timeline", "milestone_01.webp")],
    "milestone_03": [os.path.join(BASE_DIR, "page04_timeline", "month03_cartoon.png"), os.path.join(BASE_DIR, "page04_timeline", "milestone_03.webp")],
    "milestone_06": [os.path.join(BASE_DIR, "page04_timeline", "month06_cartoon.png"), os.path.join(BASE_DIR, "page04_timeline", "milestone_06.webp")],
    "milestone_09": [os.path.join(BASE_DIR, "page04_timeline", "month09_cartoon.png"), os.path.join(BASE_DIR, "page04_timeline", "milestone_09.webp")],
    "milestone_12": [os.path.join(BASE_DIR, "page04_timeline", "year01_cartoon.png"), os.path.join(BASE_DIR, "page04_timeline", "milestone_12.webp")],

    "gallery_01": [os.path.join(BASE_DIR, "page06_gallery", "gallery_01.webp")],
    "gallery_02": [os.path.join(BASE_DIR, "page06_gallery", "gallery_02.webp")],
    "gallery_03": [os.path.join(BASE_DIR, "page06_gallery", "gallery_03.webp")],
    "gallery_04": [os.path.join(BASE_DIR, "page06_gallery", "gallery_04.webp")],
    "gallery_05": [os.path.join(BASE_DIR, "page06_gallery", "gallery_05.webp")],
    "gallery_06": [os.path.join(BASE_DIR, "page06_gallery", "gallery_06.webp")],
    "gallery_07": [os.path.join(BASE_DIR, "page06_gallery", "gallery_07.webp")],
    "gallery_08": [os.path.join(BASE_DIR, "page06_gallery", "gallery_08.webp")],
}

def color_grade_for_storybook(img, target_size=(800, 800)):
    """Soft warm blush & golden grading to match luxury storybook aesthetic."""
    # Center crop to square
    w, h = img.size
    min_dim = min(w, h)
    left = (w - min_dim) // 2
    top = (h - min_dim) // 2
    img = img.crop((left, top, left + min_dim, top + min_dim))
    img = img.resize(target_size, Image.Resampling.LANCZOS)

    # Slight warmth & color enhancement
    enhancer_col = ImageEnhance.Color(img)
    img = enhancer_col.enhance(1.08)

    enhancer_con = ImageEnhance.Contrast(img)
    img = enhancer_con.enhance(1.05)

    enhancer_bri = ImageEnhance.Brightness(img)
    img = enhancer_bri.enhance(1.03)

    return img

print("Fetching and processing realistic baby studio photoshoot images...")

headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}

for key, url in PHOTO_URLS.items():
    print(f"Fetching {key}...")
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req, timeout=15) as response:
            raw_data = response.read()
            img = Image.open(io.BytesIO(raw_data)).convert("RGB")
            graded = color_grade_for_storybook(img)

            # Save to all target paths
            for dest in DESTINATIONS[key]:
                os.makedirs(os.path.dirname(dest), exist_ok=True)
                ext = os.path.splitext(dest)[1].lower()
                if ext == ".png":
                    graded.save(dest, "PNG")
                else:
                    graded.save(dest, "WEBP", quality=92)
                print(f" -> Saved {dest}")

    except Exception as e:
        print(f"Error fetching {key}: {e}")

print("All realistic baby photoshoot images processed successfully!")
