import os
from PIL import Image, ImageOps, ImageColor

# Settings
logo_path = 'public/images/cafe-logo.png'
out_dir = 'src/app'
bg_color = (255, 245, 224, 255)  # cream-soft #FFF5E0

def process():
    if not os.path.exists(logo_path):
        print(f"Error: Could not find {logo_path}")
        return

    # Open logo
    logo = Image.open(logo_path).convert("RGBA")
    
    # 1. Trim transparency
    bbox = logo.getbbox()
    if bbox:
        logo = logo.crop(bbox)
        
    # Scale helper
    def create_padded_image(base, target_size, scale_factor=0.6):
        # Create background
        bg = Image.new('RGBA', target_size, bg_color)
        
        # Calculate new size for logo (fit inside standard bounds)
        target_w, target_h = target_size
        max_w = int(target_w * scale_factor)
        max_h = int(target_h * scale_factor)
        
        aspect = base.width / base.height
        new_w = min(max_w, int(max_h * aspect))
        new_h = min(max_h, int(max_w / aspect))
        
        resized_logo = base.resize((new_w, new_h), Image.LANCZOS)
        
        # Paste centered
        offset = ((target_w - new_w) // 2, (target_h - new_h) // 2)
        bg.paste(resized_logo, offset, resized_logo)
        
        return bg.convert("RGB") # Return as opaque RGB for OG and Icons

    # 1. Favicon (icon.png) - Next.js supports png for icon out of the box in App router
    icon = create_padded_image(logo, (512, 512), scale_factor=0.8)
    icon.save(os.path.join(out_dir, 'icon.png'))
    print("Created src/app/icon.png")

    # 2. Apple Touch Icon (apple-icon.png)
    apple = create_padded_image(logo, (180, 180), scale_factor=0.7)
    apple.save(os.path.join(out_dir, 'apple-icon.png'))
    print("Created src/app/apple-icon.png")
    
    # 3. OpenGraph Image (opengraph-image.png)
    og = create_padded_image(logo, (1200, 630), scale_factor=0.5)
    og.save(os.path.join(out_dir, 'opengraph-image.png'))
    print("Created src/app/opengraph-image.png")
    
    # 4. Twitter Image 
    og.save(os.path.join(out_dir, 'twitter-image.png'))
    print("Created src/app/twitter-image.png")

if __name__ == "__main__":
    process()
