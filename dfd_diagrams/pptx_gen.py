# -*- coding: utf-8 -*-
import os
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.enum.shapes import MSO_SHAPE
from pptx.dml.color import RGBColor

def build_pptx(out_path):
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank_layout = prs.slide_layouts[6]

    c_blue_bg = RGBColor(224, 242, 254)
    c_blue_border = RGBColor(2, 132, 199)
    c_blue_text = RGBColor(3, 105, 161)

    c_purple_bg = RGBColor(243, 232, 255)
    c_purple_border = RGBColor(126, 34, 206)
    c_purple_text = RGBColor(88, 28, 135)

    c_amber_bg = RGBColor(254, 243, 199)
    c_amber_border = RGBColor(217, 119, 6)
    c_amber_text = RGBColor(146, 64, 14)

    def add_header(slide, title, category="DFD ARCHITECTURE", subtitle="Conforms strictly to standard DFD conventions"):
        tb = slide.shapes.add_textbox(Inches(0.8), Inches(0.45), Inches(11.7), Inches(1.1))
        tf = tb.text_frame
        tf.word_wrap = True
        tf.margin_left = tf.margin_top = tf.margin_right = tf.margin_bottom = 0
        p0 = tf.paragraphs[0]
        p0.text = category.upper()
        p0.font.size = Pt(10)
        p0.font.bold = True
        p0.font.color.rgb = RGBColor(37, 99, 235)

        p1 = tf.add_paragraph()
        p1.text = title
        p1.font.size = Pt(19)
        p1.font.bold = True
        p1.font.color.rgb = RGBColor(15, 23, 42)

        p2 = tf.add_paragraph()
        p2.text = subtitle
        p2.font.size = Pt(11)
        p2.font.color.rgb = RGBColor(100, 116, 139)

    def add_legend(slide, left_in=7.8, top_in=0.45):
        leg = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(left_in), Inches(top_in), Inches(4.7), Inches(0.75))
        leg.fill.solid()
        leg.fill.fore_color.rgb = RGBColor(248, 250, 252)
        leg.line.color.rgb = RGBColor(203, 213, 225)
        leg.line.width = Pt(1)

        e = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(left_in + 0.15), Inches(top_in + 0.15), Inches(0.4), Inches(0.45))
        e.fill.solid()
        e.fill.fore_color.rgb = c_blue_bg
        e.line.color.rgb = c_blue_border
        e.text_frame.text = "E"
        e.text_frame.paragraphs[0].font.size = Pt(9)
        e.text_frame.paragraphs[0].font.bold = True
        e.text_frame.paragraphs[0].font.color.rgb = c_blue_text

        tb_e = slide.shapes.add_textbox(Inches(left_in + 0.6), Inches(top_in + 0.15), Inches(0.9), Inches(0.45))
        tb_e.text_frame.text = "Entity\n[Square]"
        tb_e.text_frame.paragraphs[0].font.size = Pt(9)

        p = slide.shapes.add_shape(MSO_SHAPE.OVAL, Inches(left_in + 1.55), Inches(top_in + 0.15), Inches(0.45), Inches(0.45))
        p.fill.solid()
        p.fill.fore_color.rgb = c_purple_bg
        p.line.color.rgb = c_purple_border
        p.text_frame.text = "P"
        p.text_frame.paragraphs[0].font.size = Pt(9)
        p.text_frame.paragraphs[0].font.bold = True
        p.text_frame.paragraphs[0].font.color.rgb = c_purple_text

        tb_p = slide.shapes.add_textbox(Inches(left_in + 2.05), Inches(top_in + 0.15), Inches(0.9), Inches(0.45))
        tb_p.text_frame.text = "Process\n((Circle))"
        tb_p.text_frame.paragraphs[0].font.size = Pt(9)

        s = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(left_in + 3.0), Inches(top_in + 0.15), Inches(0.6), Inches(0.45))
        s.fill.solid()
        s.fill.fore_color.rgb = c_amber_bg
        s.line.color.rgb = c_amber_border
        s.text_frame.text = "D"
        s.text_frame.paragraphs[0].font.size = Pt(9)
        s.text_frame.paragraphs[0].font.bold = True
        s.text_frame.paragraphs[0].font.color.rgb = c_amber_text

        tb_s = slide.shapes.add_textbox(Inches(left_in + 3.65), Inches(top_in + 0.15), Inches(0.95), Inches(0.45))
        tb_s.text_frame.text = "Store\n= Tracked ="
        tb_s.text_frame.paragraphs[0].font.size = Pt(9)

    # ---------------------------------------------
    # SLIDE 1: DFD Conventions & Validation Rules
    # ---------------------------------------------
    s1 = prs.slides.add_slide(blank_layout)
    add_header(s1, "DFD NOTATION CONVENTIONS & VALIDATION RULES", "THEORY & RULES (PDF PAGE 1)", "Official rules for process transformations, external boundaries, and storage pipelines")

    symbols = [
        ("Process (P)", "Circle Shape", "Transforms input data into output data. Must have at least one input and output flow.", c_purple_bg, c_purple_border, c_purple_text, MSO_SHAPE.OVAL),
        ("External Entity (E)", "Square / Rectangle", "Source or sink of data existing outside system boundary (e.g. Customer, Kitchen, Manager).", c_blue_bg, c_blue_border, c_blue_text, MSO_SHAPE.RECTANGLE),
        ("Data Storage (D)", "Tracked (Parallel Lines)", "Repository of records at rest (e.g. Orders, Inventory). Connects only to processes.", c_amber_bg, c_amber_border, c_amber_text, MSO_SHAPE.RECTANGLE),
        ("Data Flow", "Directional Arrow", "Represents data packets or structures in motion along communication pipelines.", RGBColor(241, 245, 249), RGBColor(148, 163, 184), RGBColor(15, 23, 42), MSO_SHAPE.RIGHT_ARROW)
    ]

    card_w = Inches(2.7)
    card_h = Inches(2.2)
    card_top = Inches(1.8)

    for i, (name, shape_name, desc, bg, border, txt_c, mso_shp) in enumerate(symbols):
        cx = Inches(0.8 + i * 2.95)
        box = s1.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, cx, card_top, card_w, card_h)
        box.fill.solid()
        box.fill.fore_color.rgb = RGBColor(255, 255, 255)
        box.line.color.rgb = border
        box.line.width = Pt(1.5)

        ic = s1.shapes.add_shape(mso_shp, cx + Inches(0.2), card_top + Inches(0.2), Inches(0.55), Inches(0.55))
        ic.fill.solid()
        ic.fill.fore_color.rgb = bg
        ic.line.color.rgb = border

        tf = box.text_frame
        tf.word_wrap = True
        tf.margin_left = Inches(0.2)
        tf.margin_top = Inches(0.85)
        tf.margin_right = Inches(0.2)
        p = tf.paragraphs[0]
        p.text = name
        p.font.bold = True
        p.font.size = Pt(13)
        p.font.color.rgb = txt_c

        p_sub = tf.add_paragraph()
        p_sub.text = shape_name
        p_sub.font.bold = True
        p_sub.font.size = Pt(9)
        p_sub.font.color.rgb = RGBColor(100, 116, 139)

        p_desc = tf.add_paragraph()
        p_desc.text = desc
        p_desc.font.size = Pt(10)
        p_desc.font.color.rgb = RGBColor(71, 85, 105)

    tbl_shape = s1.shapes.add_table(5, 2, Inches(0.8), Inches(4.3), Inches(11.55), Inches(2.4))
    table = tbl_shape.table
    table.columns[0].width = Inches(5.77)
    table.columns[1].width = Inches(5.77)

    headers = [("CORRECT DATA FLOW CONNECTIONS (ALLOWED)", RGBColor(220, 252, 231), RGBColor(22, 101, 52)),
               ("INCORRECT DATA FLOW CONNECTIONS (FORBIDDEN)", RGBColor(254, 226, 226), RGBColor(153, 27, 27))]
    for col_idx, (hdr_text, bg_c, txt_c) in enumerate(headers):
        cell = table.cell(0, col_idx)
        cell.fill.solid()
        cell.fill.fore_color.rgb = bg_c
        p = cell.text_frame.paragraphs[0]
        p.text = hdr_text
        p.font.bold = True
        p.font.size = Pt(11)
        p.font.color.rgb = txt_c

    rules_correct = [
        ("P - P  (Process to Process)", "Valid: A process outputs processed data as input into another downstream process."),
        ("E - P  (Entity to Process)", "Valid: External entity provides input data to be processed by business logic."),
        ("P - E  (Process to Entity)", "Valid: Process produces formatted results, bills, or reports delivered to external actors."),
        ("P - D / D - P  (Process <-> Data Store)", "Valid: Process writes new records into persistent storage or queries records.")
    ]
    rules_incorrect = [
        ("D - D  (Data Store to Data Store)", "FORBIDDEN: Data cannot move between storage repositories without an intervening process."),
        ("E - E  (Entity to Entity)", "FORBIDDEN: Communications between external entities occur outside system boundary."),
        ("E - D  (Entity to Data Store)", "FORBIDDEN: External actors cannot directly read or write tables without business validation."),
        ("Black Hole / Miracle Process", "FORBIDDEN: Process cannot only receive inputs (black hole) or only produce outputs (miracle).")
    ]

    for row_idx in range(4):
        c_l = table.cell(row_idx + 1, 0)
        c_l.fill.solid()
        c_l.fill.fore_color.rgb = RGBColor(248, 250, 252)
        p1 = c_l.text_frame.paragraphs[0]
        p1.text = "✔ " + rules_correct[row_idx][0]
        p1.font.bold = True
        p1.font.size = Pt(10)
        p1.font.color.rgb = RGBColor(21, 128, 61)
        p2 = c_l.text_frame.add_paragraph()
        p2.text = rules_correct[row_idx][1]
        p2.font.size = Pt(9)
        p2.font.color.rgb = RGBColor(71, 85, 105)

        c_r = table.cell(row_idx + 1, 1)
        c_r.fill.solid()
        c_r.fill.fore_color.rgb = RGBColor(248, 250, 252)
        p3 = c_r.text_frame.paragraphs[0]
        p3.text = "✖ " + rules_incorrect[row_idx][0]
        p3.font.bold = True
        p3.font.size = Pt(10)
        p3.font.color.rgb = RGBColor(185, 28, 28)
        p4 = c_r.text_frame.add_paragraph()
        p4.text = rules_incorrect[row_idx][1]
        p4.font.size = Pt(9)
        p4.font.color.rgb = RGBColor(71, 85, 105)

    # ---------------------------------------------
    # SLIDE 2: General DFD Levels Template (PDF Page 1)
    # ---------------------------------------------
    s2 = prs.slides.add_slide(blank_layout)
    add_header(s2, "GENERAL DFD LEVELS HIERARCHICAL TEMPLATE", "DECOMPOSITION PATTERN (PDF PAGE 1)", "Standard top-down breakdown: Level 0 (Context) -> Level 1 (Subsystems) -> Level 2 (Subprocesses)")
    add_legend(s2)

    panels = [
        ("DFD LEVEL-0 (CONTEXT)", "Single System process, external boundary entities", Inches(0.8)),
        ("DFD LEVEL-1 (SYSTEM)", "Decomposition into numbered processes 1, 2, 3 & D1", Inches(4.8)),
        ("DFD LEVEL-2 (DETAILED)", "Decomposition of Process 1 into 1.1, 1.2, 1.3 & D1", Inches(8.8))
    ]
    for p_title, p_sub, p_left in panels:
        pbox = s2.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, p_left, Inches(1.8), Inches(3.7), Inches(5.0))
        pbox.fill.solid()
        pbox.fill.fore_color.rgb = RGBColor(255, 255, 255)
        pbox.line.color.rgb = RGBColor(203, 213, 225)
        pbox.line.width = Pt(1)

        tb = s2.shapes.add_textbox(p_left + Inches(0.15), Inches(1.9), Inches(3.4), Inches(0.6))
        tf = tb.text_frame
        p = tf.paragraphs[0]
        p.text = p_title
        p.font.bold = True
        p.font.size = Pt(11)
        p.font.color.rgb = RGBColor(15, 23, 42)
        p2 = tf.add_paragraph()
        p2.text = p_sub
        p2.font.size = Pt(8.5)
        p2.font.color.rgb = RGBColor(100, 116, 139)

    # Level 0 inside Panel 1
    e1_0 = s2.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(1.1), Inches(3.8), Inches(0.8), Inches(0.55))
    e1_0.fill.solid()
    e1_0.fill.fore_color.rgb = c_blue_bg
    e1_0.line.color.rgb = c_blue_border
    e1_0.text_frame.text = "E1"
    e1_0.text_frame.paragraphs[0].font.bold = True

    p_0 = s2.shapes.add_shape(MSO_SHAPE.OVAL, Inches(2.2), Inches(3.6), Inches(0.9), Inches(0.9))
    p_0.fill.solid()
    p_0.fill.fore_color.rgb = c_purple_bg
    p_0.line.color.rgb = c_purple_border
    p_0.text_frame.text = "System"
    p_0.text_frame.paragraphs[0].font.bold = True

    e2_0 = s2.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(3.4), Inches(3.8), Inches(0.8), Inches(0.55))
    e2_0.fill.solid()
    e2_0.fill.fore_color.rgb = c_blue_bg
    e2_0.line.color.rgb = c_blue_border
    e2_0.text_frame.text = "E2"
    e2_0.text_frame.paragraphs[0].font.bold = True

    # Level 1 inside Panel 2
    d1_1 = s2.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(6.0), Inches(2.7), Inches(1.3), Inches(0.4))
    d1_1.fill.solid()
    d1_1.fill.fore_color.rgb = c_amber_bg
    d1_1.line.color.rgb = c_amber_border
    d1_1.text_frame.text = "= D1 ="
    d1_1.text_frame.paragraphs[0].font.bold = True

    e1_1 = s2.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(5.0), Inches(3.5), Inches(0.7), Inches(0.5))
    e1_1.fill.solid()
    e1_1.fill.fore_color.rgb = c_blue_bg
    e1_1.line.color.rgb = c_blue_border
    e1_1.text_frame.text = "E1"
    e1_1.text_frame.paragraphs[0].font.bold = True

    p1_1 = s2.shapes.add_shape(MSO_SHAPE.OVAL, Inches(6.1), Inches(3.4), Inches(0.7), Inches(0.7))
    p1_1.fill.solid()
    p1_1.fill.fore_color.rgb = c_purple_bg
    p1_1.line.color.rgb = c_purple_border
    p1_1.text_frame.text = "1"
    p1_1.text_frame.paragraphs[0].font.bold = True

    p2_1 = s2.shapes.add_shape(MSO_SHAPE.OVAL, Inches(7.1), Inches(3.4), Inches(0.7), Inches(0.7))
    p2_1.fill.solid()
    p2_1.fill.fore_color.rgb = c_purple_bg
    p2_1.line.color.rgb = c_purple_border
    p2_1.text_frame.text = "2"
    p2_1.text_frame.paragraphs[0].font.bold = True

    e2_1 = s2.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(8.1), Inches(3.5), Inches(0.7), Inches(0.5))
    e2_1.fill.solid()
    e2_1.fill.fore_color.rgb = c_blue_bg
    e2_1.line.color.rgb = c_blue_border
    e2_1.text_frame.text = "E2"
    e2_1.text_frame.paragraphs[0].font.bold = True

    p3_1 = s2.shapes.add_shape(MSO_SHAPE.OVAL, Inches(6.6), Inches(4.5), Inches(0.7), Inches(0.7))
    p3_1.fill.solid()
    p3_1.fill.fore_color.rgb = c_purple_bg
    p3_1.line.color.rgb = c_purple_border
    p3_1.text_frame.text = "3"
    p3_1.text_frame.paragraphs[0].font.bold = True

    # Level 2 inside Panel 3
    e1_2 = s2.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(9.0), Inches(3.5), Inches(0.7), Inches(0.5))
    e1_2.fill.solid()
    e1_2.fill.fore_color.rgb = c_blue_bg
    e1_2.line.color.rgb = c_blue_border
    e1_2.text_frame.text = "E1"
    e1_2.text_frame.paragraphs[0].font.bold = True

    p11_2 = s2.shapes.add_shape(MSO_SHAPE.OVAL, Inches(10.0), Inches(3.4), Inches(0.7), Inches(0.7))
    p11_2.fill.solid()
    p11_2.fill.fore_color.rgb = c_purple_bg
    p11_2.line.color.rgb = c_purple_border
    p11_2.text_frame.text = "1.1"
    p11_2.text_frame.paragraphs[0].font.bold = True

    p12_2 = s2.shapes.add_shape(MSO_SHAPE.OVAL, Inches(11.0), Inches(3.4), Inches(0.7), Inches(0.7))
    p12_2.fill.solid()
    p12_2.fill.fore_color.rgb = c_purple_bg
    p12_2.line.color.rgb = c_purple_border
    p12_2.text_frame.text = "1.2"
    p12_2.text_frame.paragraphs[0].font.bold = True

    e2_2 = s2.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(12.0), Inches(3.5), Inches(0.7), Inches(0.5))
    e2_2.fill.solid()
    e2_2.fill.fore_color.rgb = c_blue_bg
    e2_2.line.color.rgb = c_blue_border
    e2_2.text_frame.text = "E2"
    e2_2.text_frame.paragraphs[0].font.bold = True

    p13_2 = s2.shapes.add_shape(MSO_SHAPE.OVAL, Inches(10.0), Inches(4.5), Inches(0.7), Inches(0.7))
    p13_2.fill.solid()
    p13_2.fill.fore_color.rgb = c_purple_bg
    p13_2.line.color.rgb = c_purple_border
    p13_2.text_frame.text = "1.3"
    p13_2.text_frame.paragraphs[0].font.bold = True

    d1_2 = s2.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(11.0), Inches(4.6), Inches(1.1), Inches(0.4))
    d1_2.fill.solid()
    d1_2.fill.fore_color.rgb = c_amber_bg
    d1_2.line.color.rgb = c_amber_border
    d1_2.text_frame.text = "= D1 ="
    d1_2.text_frame.paragraphs[0].font.bold = True

    # ---------------------------------------------
    # SLIDE 3: Food Ordering System — Level-0 Context Diagram
    # ---------------------------------------------
    s3 = prs.slides.add_slide(blank_layout)
    add_header(s3, "FOOD ORDERING SYSTEM (FOS) — LEVEL-0 CONTEXT DIAGRAM", "RESTAURANT CASE STUDY (PDF PAGE 2)", "Single high-level process (FOS 0.0) interfacing with Customer, Kitchen, and Manager actors")
    add_legend(s3)

    cust3 = s3.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(1.2), Inches(3.2), Inches(2.0), Inches(1.0))
    cust3.fill.solid()
    cust3.fill.fore_color.rgb = c_blue_bg
    cust3.line.color.rgb = c_blue_border
    cust3.line.width = Pt(2)
    cust3.text_frame.text = "Customer"
    cust3.text_frame.paragraphs[0].font.bold = True
    cust3.text_frame.paragraphs[0].font.size = Pt(14)
    cust3.text_frame.paragraphs[0].font.color.rgb = c_blue_text

    fos3 = s3.shapes.add_shape(MSO_SHAPE.OVAL, Inches(5.4), Inches(2.8), Inches(1.8), Inches(1.8))
    fos3.fill.solid()
    fos3.fill.fore_color.rgb = c_purple_bg
    fos3.line.color.rgb = c_purple_border
    fos3.line.width = Pt(2.5)
    fos3.text_frame.text = "FOS\n(0.0)"
    fos3.text_frame.paragraphs[0].font.bold = True
    fos3.text_frame.paragraphs[0].font.size = Pt(16)
    fos3.text_frame.paragraphs[0].font.color.rgb = c_purple_text

    kit3 = s3.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(9.8), Inches(2.7), Inches(2.0), Inches(1.0))
    kit3.fill.solid()
    kit3.fill.fore_color.rgb = c_blue_bg
    kit3.line.color.rgb = c_blue_border
    kit3.line.width = Pt(2)
    kit3.text_frame.text = "Kitchen"
    kit3.text_frame.paragraphs[0].font.bold = True
    kit3.text_frame.paragraphs[0].font.size = Pt(14)
    kit3.text_frame.paragraphs[0].font.color.rgb = c_blue_text

    mgr3 = s3.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(5.3), Inches(5.5), Inches(2.0), Inches(1.0))
    mgr3.fill.solid()
    mgr3.fill.fore_color.rgb = c_blue_bg
    mgr3.line.color.rgb = c_blue_border
    mgr3.line.width = Pt(2)
    mgr3.text_frame.text = "Manager"
    mgr3.text_frame.paragraphs[0].font.bold = True
    mgr3.text_frame.paragraphs[0].font.size = Pt(14)
    mgr3.text_frame.paragraphs[0].font.color.rgb = c_blue_text

    flows3 = [
        ("Customer -> FOS", "Order", Inches(3.3), Inches(3.1)),
        ("FOS -> Customer", "Bill", Inches(3.3), Inches(4.1)),
        ("FOS -> Kitchen", "food order", Inches(7.5), Inches(3.2)),
        ("FOS -> Manager", "Report", Inches(6.4), Inches(4.8))
    ]
    for _, fl_name, lx, ly in flows3:
        tb = s3.shapes.add_textbox(lx, ly, Inches(1.8), Inches(0.45))
        tb.text_frame.text = f"▶ {fl_name}"
        tb.text_frame.paragraphs[0].font.bold = True
        tb.text_frame.paragraphs[0].font.size = Pt(11)
        tb.text_frame.paragraphs[0].font.color.rgb = RGBColor(15, 23, 42)

    # ---------------------------------------------
    # SLIDE 4: Food Ordering System — Level-1 System Decomposition
    # ---------------------------------------------
    s4 = prs.slides.add_slide(blank_layout)
    add_header(s4, "FOOD ORDERING SYSTEM (FOS) — LEVEL-1 SYSTEM DECOMPOSITION", "DETAILED ARCHITECTURE (PDF PAGE 2)", "Processes 1 & 2, persistent data stores (Inventory, Orders), and multi-actor flows")
    add_legend(s4)

    cust4 = s4.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(1.0), Inches(2.0), Inches(1.8), Inches(0.9))
    cust4.fill.solid()
    cust4.fill.fore_color.rgb = c_blue_bg
    cust4.line.color.rgb = c_blue_border
    cust4.text_frame.text = "Customer"
    cust4.text_frame.paragraphs[0].font.bold = True

    kit4 = s4.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(10.2), Inches(2.0), Inches(1.8), Inches(0.9))
    kit4.fill.solid()
    kit4.fill.fore_color.rgb = c_blue_bg
    kit4.line.color.rgb = c_blue_border
    kit4.text_frame.text = "Kitchen"
    kit4.text_frame.paragraphs[0].font.bold = True

    mgr4 = s4.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(5.6), Inches(6.0), Inches(2.0), Inches(0.9))
    mgr4.fill.solid()
    mgr4.fill.fore_color.rgb = c_blue_bg
    mgr4.line.color.rgb = c_blue_border
    mgr4.text_frame.text = "Manager"
    mgr4.text_frame.paragraphs[0].font.bold = True

    p1_4 = s4.shapes.add_shape(MSO_SHAPE.OVAL, Inches(5.7), Inches(1.8), Inches(1.8), Inches(1.8))
    p1_4.fill.solid()
    p1_4.fill.fore_color.rgb = c_purple_bg
    p1_4.line.color.rgb = c_purple_border
    p1_4.text_frame.text = "Order Processing\n(1)"
    p1_4.text_frame.paragraphs[0].font.bold = True

    p2_4 = s4.shapes.add_shape(MSO_SHAPE.OVAL, Inches(5.7), Inches(4.2), Inches(1.8), Inches(1.8))
    p2_4.fill.solid()
    p2_4.fill.fore_color.rgb = c_purple_bg
    p2_4.line.color.rgb = c_purple_border
    p2_4.text_frame.text = "Generate Report\n(2)"
    p2_4.text_frame.paragraphs[0].font.bold = True

    inv4 = s4.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(2.4), Inches(3.4), Inches(2.2), Inches(0.7))
    inv4.fill.solid()
    inv4.fill.fore_color.rgb = c_amber_bg
    inv4.line.color.rgb = c_amber_border
    inv4.line.width = Pt(2.5)
    inv4.text_frame.text = "= Inventory ="
    inv4.text_frame.paragraphs[0].font.bold = True
    inv4.text_frame.paragraphs[0].font.color.rgb = c_amber_text

    ord4 = s4.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(8.6), Inches(3.4), Inches(2.2), Inches(0.7))
    ord4.fill.solid()
    ord4.fill.fore_color.rgb = c_amber_bg
    ord4.line.color.rgb = c_amber_border
    ord4.line.width = Pt(2.5)
    ord4.text_frame.text = "= Orders ="
    ord4.text_frame.paragraphs[0].font.bold = True
    ord4.text_frame.paragraphs[0].font.color.rgb = c_amber_text

    flows4 = [
        ("Customer -> Process 1", "Order", Inches(3.0), Inches(1.8)),
        ("Process 1 -> Customer", "Bill", Inches(3.0), Inches(2.5)),
        ("Process 1 -> Kitchen", "food order", Inches(7.8), Inches(2.0)),
        ("Process 1 -> Orders", "Order", Inches(7.8), Inches(2.9)),
        ("Process 1 -> Inventory", "Inventory details", Inches(4.4), Inches(2.9)),
        ("Inventory -> Process 2", "Inventory Details", Inches(3.8), Inches(4.3)),
        ("Orders -> Process 2", "Order details", Inches(7.8), Inches(4.3)),
        ("Process 2 -> Manager", "Report", Inches(6.7), Inches(5.6))
    ]
    for _, fl_name, lx, ly in flows4:
        tb = s4.shapes.add_textbox(lx, ly, Inches(1.6), Inches(0.35))
        tb.text_frame.text = f"▶ {fl_name}"
        tb.text_frame.paragraphs[0].font.bold = True
        tb.text_frame.paragraphs[0].font.size = Pt(10)

    # ---------------------------------------------
    # SLIDE 5: Food Ordering System — Level-2 Subsystem Detailed Diagram
    # ---------------------------------------------
    s5 = prs.slides.add_slide(blank_layout)
    add_header(s5, "FOOD ORDERING SYSTEM (FOS) — LEVEL-2 DETAILED FLOW", "PROCESS 1 DECOMPOSITION (PDF PAGE 2)", "Subprocesses: Receive Order (1.1) and Generate Bill (1.2) with Process-to-Process pipeline")
    add_legend(s5)

    cust5 = s5.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(1.2), Inches(2.8), Inches(2.0), Inches(1.0))
    cust5.fill.solid()
    cust5.fill.fore_color.rgb = c_blue_bg
    cust5.line.color.rgb = c_blue_border
    cust5.text_frame.text = "Customer"
    cust5.text_frame.paragraphs[0].font.bold = True

    p11_5 = s5.shapes.add_shape(MSO_SHAPE.OVAL, Inches(5.3), Inches(2.2), Inches(1.8), Inches(1.8))
    p11_5.fill.solid()
    p11_5.fill.fore_color.rgb = c_purple_bg
    p11_5.line.color.rgb = c_purple_border
    p11_5.text_frame.text = "Receive Order\n(1.1)"
    p11_5.text_frame.paragraphs[0].font.bold = True

    kit5 = s5.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(9.8), Inches(2.2), Inches(2.0), Inches(1.0))
    kit5.fill.solid()
    kit5.fill.fore_color.rgb = c_blue_bg
    kit5.line.color.rgb = c_blue_border
    kit5.text_frame.text = "Kitchen"
    kit5.text_frame.paragraphs[0].font.bold = True

    p12_5 = s5.shapes.add_shape(MSO_SHAPE.OVAL, Inches(5.3), Inches(4.7), Inches(1.8), Inches(1.8))
    p12_5.fill.solid()
    p12_5.fill.fore_color.rgb = c_purple_bg
    p12_5.line.color.rgb = c_purple_border
    p12_5.text_frame.text = "Generate Bill\n(1.2)"
    p12_5.text_frame.paragraphs[0].font.bold = True

    flows5 = [
        ("Customer -> 1.1", "order", Inches(3.3), Inches(2.3)),
        ("1.1 -> Kitchen", "food order", Inches(7.4), Inches(2.3)),
        ("1.1 -> 1.2", "food order (P-P)", Inches(6.3), Inches(4.1)),
        ("1.2 -> Customer", "Bill", Inches(3.3), Inches(4.8))
    ]
    for _, fl_name, lx, ly in flows5:
        tb = s5.shapes.add_textbox(lx, ly, Inches(1.8), Inches(0.4))
        tb.text_frame.text = f"▶ {fl_name}"
        tb.text_frame.paragraphs[0].font.bold = True
        tb.text_frame.paragraphs[0].font.size = Pt(11)

    # ---------------------------------------------
    # SLIDE 6: Food Ordering System — Level-2 Extended (With Stores)
    # ---------------------------------------------
    s6 = prs.slides.add_slide(blank_layout)
    add_header(s6, "FOOD ORDERING SYSTEM (FOS) — LEVEL-2 EXTENDED", "FULL PERSISTENT STORAGE VIEW", "Integrates Orders and Inventory data stores for end-to-end academic consistency")
    add_legend(s6)

    cust6 = s6.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(1.0), Inches(2.0), Inches(1.8), Inches(0.9))
    cust6.fill.solid()
    cust6.fill.fore_color.rgb = c_blue_bg
    cust6.line.color.rgb = c_blue_border
    cust6.text_frame.text = "Customer"
    cust6.text_frame.paragraphs[0].font.bold = True

    kit6 = s6.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(10.2), Inches(2.0), Inches(1.8), Inches(0.9))
    kit6.fill.solid()
    kit6.fill.fore_color.rgb = c_blue_bg
    kit6.line.color.rgb = c_blue_border
    kit6.text_frame.text = "Kitchen"
    kit6.text_frame.paragraphs[0].font.bold = True

    p11_6 = s6.shapes.add_shape(MSO_SHAPE.OVAL, Inches(5.7), Inches(1.8), Inches(1.8), Inches(1.8))
    p11_6.fill.solid()
    p11_6.fill.fore_color.rgb = c_purple_bg
    p11_6.line.color.rgb = c_purple_border
    p11_6.text_frame.text = "Receive Order\n(1.1)"
    p11_6.text_frame.paragraphs[0].font.bold = True

    p12_6 = s6.shapes.add_shape(MSO_SHAPE.OVAL, Inches(5.7), Inches(4.7), Inches(1.8), Inches(1.8))
    p12_6.fill.solid()
    p12_6.fill.fore_color.rgb = c_purple_bg
    p12_6.line.color.rgb = c_purple_border
    p12_6.text_frame.text = "Generate Bill\n(1.2)"
    p12_6.text_frame.paragraphs[0].font.bold = True

    inv6 = s6.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(2.4), Inches(3.5), Inches(2.2), Inches(0.7))
    inv6.fill.solid()
    inv6.fill.fore_color.rgb = c_amber_bg
    inv6.line.color.rgb = c_amber_border
    inv6.line.width = Pt(2.5)
    inv6.text_frame.text = "= Inventory ="
    inv6.text_frame.paragraphs[0].font.bold = True
    inv6.text_frame.paragraphs[0].font.color.rgb = c_amber_text

    ord6 = s6.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(8.6), Inches(3.5), Inches(2.2), Inches(0.7))
    ord6.fill.solid()
    ord6.fill.fore_color.rgb = c_amber_bg
    ord6.line.color.rgb = c_amber_border
    ord6.line.width = Pt(2.5)
    ord6.text_frame.text = "= Orders ="
    ord6.text_frame.paragraphs[0].font.bold = True
    ord6.text_frame.paragraphs[0].font.color.rgb = c_amber_text

    flows6 = [
        ("Customer -> 1.1", "order", Inches(3.0), Inches(1.8)),
        ("1.1 -> Kitchen", "food order", Inches(7.8), Inches(2.0)),
        ("1.1 -> 1.2", "food order", Inches(6.6), Inches(3.8)),
        ("1.1 -> Orders", "Store Order", Inches(7.8), Inches(3.0)),
        ("1.1 -> Inventory", "Deduct Stock", Inches(4.4), Inches(3.0)),
        ("Orders -> 1.2", "Pricing Details", Inches(7.8), Inches(4.8)),
        ("1.2 -> Customer", "Bill", Inches(3.0), Inches(5.0))
    ]
    for _, fl_name, lx, ly in flows6:
        tb = s6.shapes.add_textbox(lx, ly, Inches(1.6), Inches(0.35))
        tb.text_frame.text = f"▶ {fl_name}"
        tb.text_frame.paragraphs[0].font.bold = True
        tb.text_frame.paragraphs[0].font.size = Pt(10)

    prs.save(out_path)
    print(f"PPTX successfully generated at {out_path}")