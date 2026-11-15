# -*- coding: utf-8 -*-
import os
import shutil
import defs
import svg_gen
import drawio_gen
import pptx_gen

OUT_DIR = r"d:\software project\dfd_diagrams"
ASSETS_DIR = r"d:\software project\ucs503p-202627_Student_Learning_Platform\assets\dfd"
os.makedirs(OUT_DIR, exist_ok=True)
os.makedirs(ASSETS_DIR, exist_ok=True)

multi_drawio_diagrams = []

for key, spec in defs.DIAGRAMS.items():
    # 1. Generate SVG
    svg_content = svg_gen.generate_svg(key, spec["title"], spec["subtitle"], spec["width"], spec["height"], spec["nodes"], spec["edges"])
    svg_path = os.path.join(OUT_DIR, f"{key}.svg")
    with open(svg_path, "w", encoding="utf-8") as f:
        f.write(svg_content)
    shutil.copy2(svg_path, os.path.join(ASSETS_DIR, f"{key}.svg"))
    print(f"Generated SVG: {key}.svg")

    # 2. Generate individual Draw.io XML
    diag_xml = drawio_gen.create_drawio_diagram(key, spec["title"], spec["nodes"], spec["edges"], page_w=spec["width"]+100, page_h=spec["height"]+100)
    single_drawio = drawio_gen.make_drawio_file([diag_xml])
    drawio_path = os.path.join(OUT_DIR, f"{key}.drawio")
    with open(drawio_path, "w", encoding="utf-8") as f:
        f.write(single_drawio)
    shutil.copy2(drawio_path, os.path.join(ASSETS_DIR, f"{key}.drawio"))
    print(f"Generated Draw.io: {key}.drawio")

    multi_drawio_diagrams.append(diag_xml)

# 3. Master Multi-Tab Draw.io File
multi_drawio_path = os.path.join(OUT_DIR, "Food_Ordering_System_DFD.drawio")
multi_drawio_content = drawio_gen.make_drawio_file(multi_drawio_diagrams)
with open(multi_drawio_path, "w", encoding="utf-8") as f:
    f.write(multi_drawio_content)
shutil.copy2(multi_drawio_path, os.path.join(ASSETS_DIR, "Food_Ordering_System_DFD.drawio"))
print("Generated Master Multi-Tab Draw.io: Food_Ordering_System_DFD.drawio")

# 4. Generate PPTX
pptx_path = os.path.join(OUT_DIR, "Food_Ordering_System_DFD_Editable.pptx")
pptx_gen.build_pptx(pptx_path)
shutil.copy2(pptx_path, os.path.join(ASSETS_DIR, "Food_Ordering_System_DFD_Editable.pptx"))

print("All Core DFD artifacts built and synchronized successfully!")