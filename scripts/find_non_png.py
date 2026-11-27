import os

src_dir = os.path.abspath("src")
for root, dirs, files in os.walk(src_dir):
    for f in files:
        filepath = os.path.join(root, f)
        with open(filepath, 'r', encoding='utf-8', errors='ignore') as fp:
            c = fp.read()
            if '.webp' in c:
                print(f"Found .webp in {filepath}")
            if '.jpg' in c:
                print(f"Found .jpg in {filepath}")
