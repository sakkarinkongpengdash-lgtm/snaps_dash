"""อ่านขนาดรูปทุกใบใน assets/images/albums แล้วเขียน js/sizes.js"""
import glob, json, os
from PIL import Image
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
sizes = {}
for path in sorted(glob.glob("assets/images/albums/*/*.jpg")):
    folder = path.split("/")[-2]
    with Image.open(path) as im:
        sizes.setdefault(folder, []).append(list(im.size))
with open("js/sizes.js", "w") as out:
    out.write("window.SIZES = " + json.dumps(sizes, separators=(",", ":")) + ";\n")
print(sum(map(len, sizes.values())), "photos")
