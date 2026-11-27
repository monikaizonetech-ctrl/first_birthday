import os

src_dir = os.path.abspath("src")
print("Scanning:", src_dir)

exts_to_replace = ['.webp', '.jpg', '.jpeg']
files_changed = 0

for root, dirs, files in os.walk(src_dir):
    for f in files:
        if f.endswith(('.js', '.jsx', '.html', '.css')):
            filepath = os.path.join(root, f)
            with open(filepath, 'r', encoding='utf-8') as fp:
                content = fp.read()
            
            modified = content
            for ext in exts_to_replace:
                # Replace e.g. .webp" or .webp' or .webp? or .webp`
                modified = modified.replace(ext, '.png')
                modified = modified.replace(ext.upper(), '.png')
            
            if modified != content:
                with open(filepath, 'w', encoding='utf-8') as fp:
                    fp.write(modified)
                print(f"Updated: {f}")
                files_changed += 1

print(f"Total files updated: {files_changed}")
