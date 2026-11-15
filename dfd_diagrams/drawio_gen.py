# -*- coding: utf-8 -*-
import html

def escape_xml(s):
    return html.escape(s).replace("\n", "&#xa;")

def create_drawio_diagram(diagram_id, name, nodes, edges, page_w=1100, page_h=850):
    xml = [f'  <diagram id="{diagram_id}" name="{escape_xml(name)}">']
    xml.append(f'    <mxGraphModel dx="1200" dy="800" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="{page_w}" pageHeight="{page_h}" math="0" shadow="0">')
    xml.append('      <root>')
    xml.append('        <mxCell id="0" />')
    xml.append('        <mxCell id="1" parent="0" />')

    for n in nodes:
        nid = n["id"]
        lbl = escape_xml(n["label"])
        x, y, w, h = n["x"], n["y"], n["w"], n["h"]
        ntype = n.get("type", "entity")

        if ntype == "entity":
            style = "rounded=0;whiteSpace=wrap;html=1;fillColor=#DAE8FC;strokeColor=#6C8EBF;strokeWidth=2;fontFamily=Helvetica;fontSize=13;fontStyle=1;fontColor=#1E3A8A;"
        elif ntype == "process":
            style = "ellipse;whiteSpace=wrap;html=1;aspect=fixed;fillColor=#F3E8FF;strokeColor=#7E22CE;strokeWidth=2;fontFamily=Helvetica;fontSize=13;fontStyle=1;fontColor=#581C87;"
        elif ntype == "datastore":
            style = "shape=partialRectangle;top=1;bottom=1;left=0;right=0;fillColor=#FEF3C7;strokeColor=#D97706;strokeWidth=2.5;whiteSpace=wrap;html=1;fontFamily=Helvetica;fontSize=13;fontStyle=1;fontColor=#92400E;"
        else:
            style = "rounded=0;whiteSpace=wrap;html=1;"

        xml.append(f'        <mxCell id="{nid}" value="{lbl}" style="{style}" vertex="1" parent="1">')
        xml.append(f'          <mxGeometry x="{x}" y="{y}" width="{w}" height="{h}" as="geometry" />')
        xml.append('        </mxCell>')

    for idx, e in enumerate(edges):
        eid = e.get("id", f"edge_{idx}")
        lbl = escape_xml(e.get("label", ""))
        src = e["source"]
        tgt = e["target"]
        style = "edgeStyle=orthogonalEdgeStyle;rounded=1;orthogonalLoop=1;jettySize=auto;html=1;strokeWidth=2;strokeColor=#334155;endArrow=classic;endFill=1;fontSize=11;fontColor=#0F172A;fontFamily=Helvetica;labelBackgroundColor=#FFFFFF;"
        if "exitX" in e and "exitY" in e:
            style += f"exitX={e['exitX']};exitY={e['exitY']};"
        if "entryX" in e and "entryY" in e:
            style += f"entryX={e['entryX']};entryY={e['entryY']};"

        xml.append(f'        <mxCell id="{eid}" value="{lbl}" style="{style}" edge="1" parent="1" source="{src}" target="{tgt}">')
        xml.append('          <mxGeometry relative="1" as="geometry" />')
        xml.append('        </mxCell>')

    xml.append('      </root>')
    xml.append('    </mxGraphModel>')
    xml.append('  </diagram>')
    return "\n".join(xml)

def make_drawio_file(diagram_xml_list):
    res = ['<?xml version="1.0" encoding="UTF-8"?>']
    res.append('<mxfile host="app.diagrams.net" modified="2026-09-07T14:00:00.000Z" agent="Antigravity DFD Engine" version="24.0.0" type="device">')
    res.extend(diagram_xml_list)
    res.append('</mxfile>')
    return "\n".join(res)