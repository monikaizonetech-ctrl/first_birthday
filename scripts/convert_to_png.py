import os
import re
from PIL import Image

def convert_assets_to_png():
    print("=== 1. CONVERTING ALL ASSET FILES TO PNG ===")
    converted_count = 0
    asset_dir = os.path.abspath("public/assets")
    
    for root, dirs, files in os.walk(asset_dir):
        for f in files:
            ext = os.path.splitext(f)[1].lower()
            if ext in ['.webp', '.jpg', '.jpeg']:
                src_path = os.path.join(root, f)
                png_name = os.path.splitext(f)[0] + '.png'
                dest_path = os.path.join(root, png_name)
                
                try:
                    with Image.open(src_path) as im:
                        im.save(dest_path, 'PNG')
                    print(f"  ✓ Converted: {f} -> {png_name}")
                    converted_count += 1
                except Exception as e:
                    print(f"  ✗ Error converting {src_path}: {e}")

    print(f"Total converted to PNG: {converted_count}")

def update_source_code_references():
    print("\n=== 2. UPDATING SOURCE CODE REFERENCES TO .png ===")
    src_dir = os.path.abspath("src")
    updated_files = 0

    for root, dirs, files in os.walk(src_dir):
        for f in files:
            if f.endswith(('.js', '.jsx', '.css', '.html')):
                filepath = os.path.join(root, f)
                with open(filepath, 'r', encoding='utf-8') as fp:
                    original_content = fp.read()
                
                # Replace .webp and .jpg/.jpeg in asset paths with .png
                # e.g. /assets/.../bg_desk.webp -> /assets/.../bg_desk.png
                # e.g. first_mobile.jpg -> first_mobile.png
                new_content = re.sub(r'(/assets/[^\s"\'`]+?)\.(webp|jpg|jpeg)', r'\1.png', original_content, flags=re.IGNORECASE)
                
                if new_content != original_content:
                    with open(filepath, 'w', encoding='utf-8') as fp:
                        fp.write(new_content)
                    print(f"  ✓ Updated references in: {os.path.relpath(filepath, os.getcwd())}")
                    updated_files += 1

    print(f"Total source files updated: {updated_files}")

if __name__ == '__main__':
    convert_assets_to_png()
    update_source_code_references()
