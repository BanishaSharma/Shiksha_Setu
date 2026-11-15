# -*- coding: utf-8 -*-
import os
import shutil
import svg_gen
import drawio_gen

OUT_DIR = r"d:\software project\dfd_diagrams"
ASSETS_DIR = r"d:\software project\ucs503p-202627_Student_Learning_Platform\assets\dfd"

SHIKSHA_DIAGRAMS = {
    "ShikshaSetu_Level_0": {
        "title": "ShikshaSetu Educational Portal — DFD Level 0 (Context Diagram)",
        "subtitle": "System boundary, human actors & authorized platform exchanges",
        "width": 980, "height": 620,
        "nodes": [
            {"id": "E_Student", "type": "entity", "label": "Student Candidate\n(Class 8-10)", "x": 80, "y": 240, "w": 160, "h": 70},
            {"id": "P_System", "type": "process", "label": "ShikshaSetu\nSystem (0.0)", "x": 425, "y": 215, "w": 130, "h": 130},
            {"id": "E_Teacher", "type": "entity", "label": "Subject Teacher\n(Faculty Member)", "x": 740, "y": 140, "w": 160, "h": 70},
            {"id": "E_Admin", "type": "entity", "label": "School / Directorate\nAdministrator", "x": 740, "y": 380, "w": 160, "h": 70}
        ],
        "edges": [
            {"id": "s1", "source": "E_Student", "target": "P_System", "label": "Registration & Answers", "exitY": 0.3, "entryY": 0.3, "curve": -0.3},
            {"id": "s2", "source": "P_System", "target": "E_Student", "label": "Scorecard & Solutions", "exitY": 0.7, "entryY": 0.7, "curve": 0.3},
            {"id": "s3", "source": "E_Teacher", "target": "P_System", "label": "Quizzes & Excel Sheets", "exitY": 0.6, "entryY": 0.2, "curve": 0.2},
            {"id": "s4", "source": "P_System", "target": "E_Teacher", "label": "Class Analytics & Scores", "exitY": 0.4, "entryY": 0.4, "curve": -0.2},
            {"id": "s5", "source": "E_Admin", "target": "P_System", "label": "Allocations & Credentials", "exitY": 0.3, "entryY": 0.8, "curve": -0.2},
            {"id": "s6", "source": "P_System", "target": "E_Admin", "label": "Audit Logs & Metrics", "exitY": 0.9, "entryY": 0.6, "curve": 0.2}
        ]
    },
    "ShikshaSetu_Level_1": {
        "title": "ShikshaSetu Educational Portal — DFD Level 1 (System Decomposition)",
        "subtitle": "5 core processes (1.0 - 5.0) and 8 persistent database stores (D1 - D8)",
        "width": 1120, "height": 820,
        "nodes": [
            {"id": "E_Student", "type": "entity", "label": "Student", "x": 60, "y": 140, "w": 120, "h": 60},
            {"id": "E_Teacher", "type": "entity", "label": "Teacher", "x": 60, "y": 380, "w": 120, "h": 60},
            {"id": "E_Admin", "type": "entity", "label": "Administrator", "x": 60, "y": 620, "w": 120, "h": 60},

            {"id": "P1", "type": "process", "label": "Auth & Lifecycle\n(1.0)", "x": 280, "y": 120, "w": 110, "h": 110},
            {"id": "P2", "type": "process", "label": "Institutional Admin\n(2.0)", "x": 280, "y": 595, "w": 110, "h": 110},
            {"id": "P3", "type": "process", "label": "Assessment Authoring\n(3.0)", "x": 520, "y": 280, "w": 110, "h": 110},
            {"id": "P4", "type": "process", "label": "Quiz Execution\n(4.0)", "x": 750, "y": 120, "w": 110, "h": 110},
            {"id": "P5", "type": "process", "label": "Academic Doubts\n(5.0)", "x": 750, "y": 440, "w": 110, "h": 110},

            {"id": "D1", "type": "datastore", "label": "D1: users & profiles", "x": 480, "y": 145, "w": 170, "h": 45},
            {"id": "D3", "type": "datastore", "label": "D3: curriculum classes", "x": 480, "y": 450, "w": 170, "h": 45},
            {"id": "D5", "type": "datastore", "label": "D5: quizzes & questions", "x": 920, "y": 240, "w": 170, "h": 45},
            {"id": "D6", "type": "datastore", "label": "D6: attempts & answers", "x": 920, "y": 120, "w": 170, "h": 45},
            {"id": "D7", "type": "datastore", "label": "D7: doubts & replies", "x": 920, "y": 460, "w": 170, "h": 45},
            {"id": "D8", "type": "datastore", "label": "D8: audit_logs", "x": 480, "y": 625, "w": 170, "h": 45}
        ],
        "edges": [
            {"id": "e1", "source": "E_Student", "target": "P1", "label": "Credentials"},
            {"id": "e2", "source": "P1", "target": "D1", "label": "Insert user"},
            {"id": "e3", "source": "E_Teacher", "target": "P3", "label": "Excel upload"},
            {"id": "e4", "source": "P3", "target": "D5", "label": "Save Quiz"},
            {"id": "e5", "source": "D5", "target": "P4", "label": "Stream Qs"},
            {"id": "e6", "source": "P4", "target": "D6", "label": "Score & Answers"},
            {"id": "e7", "source": "E_Admin", "target": "P2", "label": "Provision Teacher"},
            {"id": "e8", "source": "P2", "target": "D8", "label": "Log event"}
        ]
    },
    "ShikshaSetu_Level_2_Quiz": {
        "title": "ShikshaSetu — DFD Level 2 (Process 4.0: Quiz Execution & Scoring)",
        "subtitle": "Subprocesses: Scoping (4.1), Delivery (4.2), Scoring (4.3), Gradebook (4.4)",
        "width": 1040, "height": 660,
        "nodes": [
            {"id": "E_Student", "type": "entity", "label": "Enrolled Student", "x": 60, "y": 160, "w": 140, "h": 65},
            {"id": "E_Teacher", "type": "entity", "label": "Subject Teacher", "x": 840, "y": 440, "w": 140, "h": 65},

            {"id": "P41", "type": "process", "label": "Quiz Discovery\n(4.1)", "x": 300, "y": 140, "w": 110, "h": 110},
            {"id": "P42", "type": "process", "label": "Sanitized Stream\n(4.2)", "x": 540, "y": 140, "w": 110, "h": 110},
            {"id": "P43", "type": "process", "label": "Scoring Engine\n(4.3)", "x": 540, "y": 380, "w": 110, "h": 110},
            {"id": "P44", "type": "process", "label": "Gradebook\n(4.4)", "x": 300, "y": 380, "w": 110, "h": 110},

            {"id": "D5", "type": "datastore", "label": "D5: quizzes & questions", "x": 780, "y": 170, "w": 180, "h": 45},
            {"id": "D6", "type": "datastore", "label": "D6: attempts & answers", "x": 780, "y": 330, "w": 180, "h": 45}
        ],
        "edges": [
            {"id": "q1", "source": "E_Student", "target": "P41", "label": "Select chapter"},
            {"id": "q2", "source": "P41", "target": "P42", "label": "Start quiz (P-P)"},
            {"id": "q3", "source": "D5", "target": "P42", "label": "Omit answer key"},
            {"id": "q4", "source": "P42", "target": "E_Student", "label": "Questions A-D"},
            {"id": "q5", "source": "E_Student", "target": "P43", "label": "Submit answers"},
            {"id": "q6", "source": "D5", "target": "P43", "label": "Verify keys"},
            {"id": "q7", "source": "P43", "target": "D6", "label": "Save score"},
            {"id": "q8", "source": "D6", "target": "P44", "label": "Read scores"},
            {"id": "q9", "source": "P44", "target": "E_Teacher", "label": "Class Gradebook"}
        ]
    }
}

shiksha_drawio_xmls = []
for key, spec in SHIKSHA_DIAGRAMS.items():
    svg_content = svg_gen.generate_svg(key, spec["title"], spec["subtitle"], spec["width"], spec["height"], spec["nodes"], spec["edges"])
    svg_path = os.path.join(OUT_DIR, f"{key}.svg")
    with open(svg_path, "w", encoding="utf-8") as f:
        f.write(svg_content)
    shutil.copy2(svg_path, os.path.join(ASSETS_DIR, f"{key}.svg"))
    print(f"Generated ShikshaSetu SVG: {key}.svg")

    diag_xml = drawio_gen.create_drawio_diagram(key, spec["title"], spec["nodes"], spec["edges"], page_w=spec["width"]+100, page_h=spec["height"]+100)
    single_drawio = drawio_gen.make_drawio_file([diag_xml])
    drawio_path = os.path.join(OUT_DIR, f"{key}.drawio")
    with open(drawio_path, "w", encoding="utf-8") as f:
        f.write(single_drawio)
    shutil.copy2(drawio_path, os.path.join(ASSETS_DIR, f"{key}.drawio"))
    shiksha_drawio_xmls.append(diag_xml)

multi_path = os.path.join(OUT_DIR, "ShikshaSetu_DFD_Proper_Conventions.drawio")
multi_content = drawio_gen.make_drawio_file(shiksha_drawio_xmls)
with open(multi_path, "w", encoding="utf-8") as f:
    f.write(multi_content)
shutil.copy2(multi_path, os.path.join(ASSETS_DIR, "ShikshaSetu_DFD_Proper_Conventions.drawio"))
print("Generated Master ShikshaSetu Draw.io file!")