# -*- coding: utf-8 -*-
import html

def generate_svg(diag_key, title, subtitle, width, height, nodes, edges):
    node_map = {n["id"]: n for n in nodes}
    svg = []
    svg.append(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" width="100%" height="100%" style="background:#ffffff; font-family:-apple-system,BlinkMacSystemFont,\'Segoe UI\',Roboto,Helvetica,Arial,sans-serif;">')
    svg.append('  <defs>')
    svg.append('    <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">')
    svg.append('      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#334155"/>')
    svg.append('    </marker>')
    svg.append('    <filter id="shadow" x="-5%" y="-5%" width="110%" height="110%">')
    svg.append('      <feDropShadow dx="0" dy="2" stdDeviation="3" flood-opacity="0.08"/>')
    svg.append('    </filter>')
    svg.append('  </defs>')

    svg.append('  <rect width="100%" height="100%" fill="#fafafa"/>')
    svg.append(f'  <rect x="15" y="15" width="{width-30}" height="{height-30}" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" filter="url(#shadow)"/>')

    svg.append('  <g id="header">')
    svg.append(f'    <text x="35" y="48" font-size="18" font-weight="700" fill="#0f172a">{html.escape(title)}</text>')
    svg.append(f'    <text x="35" y="68" font-size="12" fill="#64748b">{html.escape(subtitle)}</text>')
    svg.append('  </g>')

    leg_x = width - 490
    svg.append(f'  <g id="legend" transform="translate({leg_x}, 28)">')
    svg.append('    <rect x="0" y="0" width="460" height="42" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>')
    svg.append('    <rect x="12" y="12" width="18" height="18" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>')
    svg.append('    <text x="36" y="25" font-size="11" font-weight="600" fill="#0369a1">Square = Entity (E)</text>')
    svg.append('    <circle cx="165" cy="21" r="9" fill="#f3e8ff" stroke="#7e22ce" stroke-width="1.5"/>')
    svg.append('    <text x="180" y="25" font-size="11" font-weight="600" fill="#6b21a8">Circle = Process (P)</text>')
    svg.append('    <line x1="300" y1="14" x2="320" y2="14" stroke="#d97706" stroke-width="2"/>')
    svg.append('    <line x1="300" y1="28" x2="320" y2="28" stroke="#d97706" stroke-width="2"/>')
    svg.append('    <text x="326" y="25" font-size="11" font-weight="600" fill="#92400e">Tracked = Data Store (D)</text>')
    svg.append('  </g>')

    # Edges
    svg.append('  <g id="edges">')
    for idx, e in enumerate(edges):
        src = node_map[e["source"]]
        tgt = node_map[e["target"]]
        label = e.get("label", "")

        if src.get("type") == "process":
            scx = src["x"] + src["w"]/2
            scy = src["y"] + src["h"]/2
            tcx = tgt["x"] + tgt["w"]/2
            tcy = tgt["y"] + tgt["h"]/2
            dx = tcx - scx
            dy = tcy - scy
            dist = max(1, (dx*dx + dy*dy)**0.5)
            r = src["w"]/2
            x1 = scx + (dx/dist)*r
            y1 = scy + (dy/dist)*r
        else:
            exit_x = e.get("exitX", 0.5)
            exit_y = e.get("exitY", 0.5)
            x1 = src["x"] + src["w"] * exit_x
            y1 = src["y"] + src["h"] * exit_y

        if tgt.get("type") == "process":
            tcx = tgt["x"] + tgt["w"]/2
            tcy = tgt["y"] + tgt["h"]/2
            dx = x1 - tcx
            dy = y1 - tcy
            dist = max(1, (dx*dx + dy*dy)**0.5)
            r = tgt["w"]/2
            x2 = tcx + (dx/dist)*r
            y2 = tcy + (dy/dist)*r
        else:
            entry_x = e.get("entryX", 0.5)
            entry_y = e.get("entryY", 0.5)
            x2 = tgt["x"] + tgt["w"] * entry_x
            y2 = tgt["y"] + tgt["h"] * entry_y

        midx = (x1 + x2) / 2
        midy = (y1 + y2) / 2
        curve = e.get("curve", 0)

        if curve != 0:
            cpx = midx - (y2 - y1) * curve
            cpy = midy + (x2 - x1) * curve
            d = f"M {x1:.1f} {y1:.1f} Q {cpx:.1f} {cpy:.1f} {x2:.1f} {y2:.1f}"
            lbl_x = cpx
            lbl_y = cpy
        else:
            d = f"M {x1:.1f} {y1:.1f} L {x2:.1f} {y2:.1f}"
            lbl_x = midx
            lbl_y = midy

        svg.append(f'    <path d="{d}" fill="none" stroke="#334155" stroke-width="2" marker-end="url(#arrow)"/>')

        if label:
            lbl_w = max(50, len(label) * 7.2 + 16)
            svg.append(f'    <rect x="{lbl_x - lbl_w/2:.1f}" y="{lbl_y - 11:.1f}" width="{lbl_w:.1f}" height="22" rx="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>')
            svg.append(f'    <text x="{lbl_x:.1f}" y="{lbl_y + 4:.1f}" font-size="11" font-weight="600" fill="#0f172a" text-anchor="middle">{html.escape(label)}</text>')
    svg.append('  </g>')

    # Nodes
    svg.append('  <g id="nodes">')
    for n in nodes:
        nid = n["id"]
        ntype = n.get("type", "entity")
        x, y, w, h = n["x"], n["y"], n["w"], n["h"]
        lines = n["label"].split("\n")

        if ntype == "entity":
            svg.append(f'    <g id="{nid}">')
            svg.append(f'      <rect x="{x}" y="{y}" width="{w}" height="{h}" rx="0" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>')
            for i, line in enumerate(lines):
                line_y = y + h/2 + (i - (len(lines)-1)/2) * 16 + 5
                svg.append(f'      <text x="{x + w/2}" y="{line_y}" font-size="13" font-weight="700" fill="#0369a1" text-anchor="middle">{html.escape(line)}</text>')
            svg.append('    </g>')

        elif ntype == "process":
            cx = x + w/2
            cy = y + h/2
            r = w/2
            svg.append(f'    <g id="{nid}">')
            svg.append(f'      <circle cx="{cx}" cy="{cy}" r="{r}" fill="#f3e8ff" stroke="#7e22ce" stroke-width="2.5"/>')
            for i, line in enumerate(lines):
                line_y = cy + (i - (len(lines)-1)/2) * 16 + 4
                weight = "700" if i == 0 else "600"
                svg.append(f'      <text x="{cx}" y="{line_y}" font-size="13" font-weight="{weight}" fill="#581c87" text-anchor="middle">{html.escape(line)}</text>')
            svg.append('    </g>')

        elif ntype == "datastore":
            cx = x + w/2
            cy = y + h/2
            svg.append(f'    <g id="{nid}">')
            svg.append(f'      <rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#fef3c7" stroke="none"/>')
            svg.append(f'      <line x1="{x}" y1="{y}" x2="{x+w}" y2="{y}" stroke="#d97706" stroke-width="3"/>')
            svg.append(f'      <line x1="{x}" y1="{y+h}" x2="{x+w}" y2="{y+h}" stroke="#d97706" stroke-width="3"/>')
            for i, line in enumerate(lines):
                line_y = cy + (i - (len(lines)-1)/2) * 16 + 4
                svg.append(f'      <text x="{cx}" y="{line_y}" font-size="13" font-weight="700" fill="#92400e" text-anchor="middle">{html.escape(line)}</text>')
            svg.append('    </g>')
    svg.append('  </g>')

    if diag_key == "DFD_Template":
        svg.append('  <g id="rules_box" transform="translate(640, 100)">')
        svg.append('    <rect x="0" y="0" width="370" height="230" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>')
        svg.append('    <text x="185" y="28" font-size="14" font-weight="700" fill="#0f172a" text-anchor="middle">DFD Validation Rules (PDF Page 1)</text>')
        svg.append('    <line x1="20" y1="42" x2="350" y2="42" stroke="#cbd5e1" stroke-width="1"/>')
        svg.append('    <text x="80" y="68" font-size="13" font-weight="700" fill="#16a34a">Correct Flows</text>')
        svg.append('    <text x="80" y="94" font-size="12" font-weight="600" fill="#15803d">&#x2714; P - P (Process to Process)</text>')
        svg.append('    <text x="80" y="118" font-size="12" font-weight="600" fill="#15803d">&#x2714; E - P (Entity to Process)</text>')
        svg.append('    <text x="80" y="142" font-size="12" font-weight="600" fill="#15803d">&#x2714; P - D (Process to Data Store)</text>')
        svg.append('    <text x="260" y="68" font-size="13" font-weight="700" fill="#dc2626">Incorrect Flows</text>')
        svg.append('    <text x="260" y="94" font-size="12" font-weight="600" fill="#b91c1c">&#x2718; D - D (Store to Store)</text>')
        svg.append('    <text x="260" y="118" font-size="12" font-weight="600" fill="#b91c1c">&#x2718; E - E (Entity to Entity)</text>')
        svg.append('    <text x="260" y="142" font-size="12" font-weight="600" fill="#b91c1c">&#x2718; E - D (Entity to Store)</text>')
        svg.append('    <line x1="20" y1="162" x2="350" y2="162" stroke="#cbd5e1" stroke-width="1"/>')
        svg.append('    <text x="185" y="185" font-size="11" font-weight="600" fill="#475569" text-anchor="middle">Data must be transformed through a Process</text>')
        svg.append('    <text x="185" y="205" font-size="11" fill="#64748b" text-anchor="middle">Entities cannot read/write directly to Stores</text>')
        svg.append('  </g>')

    svg.append(f'  <text x="35" y="{height - 25}" font-size="11" fill="#94a3b8">Conforms to Gane &amp; Sarson / Yourdon DFD Conventions: Circle (P), Square (E), Tracked (D). Allowed: P-P, E-P, P-D.</text>')
    svg.append('</svg>')
    return "\n".join(svg)