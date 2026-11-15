# -*- coding: utf-8 -*-
import os
import shutil

OUT_DIR = r"d:\software project\dfd_diagrams"
ASSETS_DIR = r"d:\software project\ucs503p-202627_Student_Learning_Platform\assets\dfd"

md_content = """# Data Flow Diagrams (DFD) — Specification & Editable Artifacts

This repository contains the complete set of **Data Flow Diagrams (DFDs)** generated in full compliance with standard **Gane & Sarson / Yourdon & DeMarco conventions** as specified in the reference study materials.

---

## 1. DFD Notation Standards & Validation Rules (PDF Page 1)

Every diagram in this suite strictly enforces the geometric standards and connection rules outlined in the specification:

### 1.1 Fundamental Symbols
| Symbol Type | Geometric Shape | Description & Academic Meaning |
| :--- | :--- | :--- |
| **Process (P)** | **Pure Circle** `(( P ))` | Transforms input data into output data. Every process must have at least one incoming and one outgoing data flow. Numbered systematically (e.g., `0.0`, `1`, `2`, `1.1`, `1.2`). |
| **External Entity (E)** | **Square / Rectangle** `[ E ]` | Source (producer) or sink (consumer) of information outside the system boundary (e.g., `Customer`, `Kitchen`, `Manager`). |
| **Data Storage (D)** | **Tracked (Two Parallel Horizontal Lines)** `[= D =]` | Persistent storage repository of records at rest (e.g., `Orders`, `Inventory`). Only accessible by processes. |
| **Data Flow** | **Directional Arrow** `-->` | Directed pipeline representing data packets or structures in motion. Must be labeled with a noun phrase. |

### 1.2 Data Flow Connection Rules Matrix
| Connection Pair | Status | Rule Explanation |
| :--- | :---: | :--- |
| **P — P (Process to Process)** | <span style="color:green;font-weight:bold;">✔ VALID</span> | A process can directly output intermediate transformed data into another process. |
| **E — P (Entity to Process)** | <span style="color:green;font-weight:bold;">✔ VALID</span> | External actors supply inputs (credentials, orders, forms) to system processes. |
| **P — E (Process to Entity)** | <span style="color:green;font-weight:bold;">✔ VALID</span> | System processes return formatted results (receipts, bills, reports) to external actors. |
| **P — D / D — P (Process <-> Store)** | <span style="color:green;font-weight:bold;">✔ VALID</span> | Processes can query records from data stores or write newly processed records into them. |
| **D — D (Store to Store)** | <span style="color:red;font-weight:bold;">✖ FORBIDDEN</span> | Data cannot spontaneously move between databases without business logic or a transformation process. |
| **E — E (Entity to Entity)** | <span style="color:red;font-weight:bold;">✖ FORBIDDEN</span> | Direct communication between external actors occurs outside the system boundary. |
| **E — D / D — E (Entity <-> Store)** | <span style="color:red;font-weight:bold;">✖ FORBIDDEN</span> | External actors cannot directly read/write data tables; every access must be validated through a Process. |

---

## 2. Food Ordering System (FOS) — Level 0 (Context Diagram)

The Level 0 Context Diagram establishes the boundary of the Food Ordering System, treating the entire application as a single central process interacting with external human and departmental actors.

```mermaid
flowchart LR
    Customer[Customer]
    FOS((FOS<br/>0.0))
    Kitchen[Kitchen]
    Manager[Manager]

    Customer -->|Order| FOS
    FOS -->|Bill| Customer
    FOS -->|food order| Kitchen
    FOS -->|Report| Manager

    classDef entity fill:#e0f2fe,stroke:#0284c7,stroke-width:2px,color:#0369a1,font-weight:bold;
    classDef process fill:#f3e8ff,stroke:#7e22ce,stroke-width:2px,color:#581c87,font-weight:bold;

    class Customer,Kitchen,Manager entity;
    class FOS process;
```

### Data Dictionary — Level 0
| Flow Name | Source | Destination | Description |
| :--- | :--- | :--- | :--- |
| **Order** | Customer (E) | FOS (P 0.0) | Customer item choices, quantities, and table/order preferences. |
| **Bill** | FOS (P 0.0) | Customer (E) | Itemized bill statement with taxes, discounts, and total payable amount. |
| **food order** | FOS (P 0.0) | Kitchen (E) | Kitchen order ticket (KOT) listing dishes to prepare and instructions. |
| **Report** | FOS (P 0.0) | Manager (E) | Sales summary, revenue analytics, inventory depletion, and daily metrics. |

---

## 3. Food Ordering System (FOS) — Level 1 (System Decomposition)

Level 1 breaks down the central FOS process into two major operational subsystems: **Order Processing (1)** and **Generate Report (2)**, introducing two persistent data stores: **Orders** and **Inventory**.

```mermaid
flowchart TB
    subgraph Entities [External Entities]
        Customer[Customer]
        Kitchen[Kitchen]
        Manager[Manager]
    end

    subgraph Processes [Core Processes]
        P1((Order Processing<br/>1))
        P2((Generate Report<br/>2))
    end

    subgraph DataStores [Tracked Data Stores]
        D_Inv[= Inventory =]
        D_Ord[= Orders =]
    end

    Customer -->|Order| P1
    P1 -->|Bill| Customer
    P1 -->|food order| Kitchen
    P1 -->|Order| D_Ord
    P1 -->|Inventory details| D_Inv

    D_Inv -->|Inventory Details| P2
    D_Ord -->|Order details| P2
    P2 -->|Report| Manager

    classDef entity fill:#e0f2fe,stroke:#0284c7,stroke-width:2px,color:#0369a1,font-weight:bold;
    classDef process fill:#f3e8ff,stroke:#7e22ce,stroke-width:2px,color:#581c87,font-weight:bold;
    classDef store fill:#fef3c7,stroke:#d97706,stroke-width:2.5px,color:#92400e,font-weight:bold;

    class Customer,Kitchen,Manager entity;
    class P1,P2 process;
    class D_Inv,D_Ord store;
```

### Data Dictionary — Level 1
| Flow Name | Source | Destination | Flow Type | Description |
| :--- | :--- | :--- | :---: | :--- |
| **Order** | Customer (E) | Order Processing (1) | E-P | Customer request to place a new food order. |
| **Bill** | Order Processing (1) | Customer (E) | P-E | Computed invoice and payment receipt. |
| **food order** | Order Processing (1) | Kitchen (E) | P-E | Kitchen preparation slip dispatched to chefs. |
| **Order** | Order Processing (1) | Orders (D) | P-D | Appending new order record, order lines, and timestamp. |
| **Inventory details** | Order Processing (1) | Inventory (D) | P-D | Stock deduction / ingredients allocated for the order. |
| **Inventory Details** | Inventory (D) | Generate Report (2) | D-P | Current stock balances, shortages, and waste metrics. |
| **Order details** | Orders (D) | Generate Report (2) | D-P | Aggregated sales volume, revenue, and item rankings. |
| **Report** | Generate Report (2) | Manager (E) | P-E | Executive performance and operational report. |

---

## 4. Food Ordering System (FOS) — Level 2 (Detailed Subsystem Flow)

Level 2 zooms directly into **Process 1 (Order Processing)**, decomposing it into:
- **1.1: Receive Order**
- **1.2: Generate Bill**

### 4.1 Handwritten Diagram Equivalent (PDF Page 2)
Shows the direct process-to-process data pipeline:

```mermaid
flowchart TD
    Customer[Customer]
    Kitchen[Kitchen]
    P11((Receive Order<br/>1.1))
    P12((Generate Bill<br/>1.2))

    Customer -->|order| P11
    P11 -->|food order| Kitchen
    P11 -->|food order| P12
    P12 -->|Bill| Customer

    classDef entity fill:#e0f2fe,stroke:#0284c7,stroke-width:2px,color:#0369a1,font-weight:bold;
    classDef process fill:#f3e8ff,stroke:#7e22ce,stroke-width:2px,color:#581c87,font-weight:bold;

    class Customer,Kitchen entity;
    class P11,P12 process;
```

### 4.2 Extended Academic Level 2 (With Data Stores)
Incorporates the persistent stores `Orders` and `Inventory` that were linked to Process 1 in Level 1:

```mermaid
flowchart TD
    Customer[Customer]
    Kitchen[Kitchen]
    P11((Receive Order<br/>1.1))
    P12((Generate Bill<br/>1.2))
    D_Inv[= Inventory =]
    D_Ord[= Orders =]

    Customer -->|order| P11
    P11 -->|food order| Kitchen
    P11 -->|food order| P12
    P11 -->|Record Order| D_Ord
    P11 -->|Deduct Stock| D_Inv
    D_Ord -->|Pricing details| P12
    P12 -->|Bill| Customer

    classDef entity fill:#e0f2fe,stroke:#0284c7,stroke-width:2px,color:#0369a1,font-weight:bold;
    classDef process fill:#f3e8ff,stroke:#7e22ce,stroke-width:2px,color:#581c87,font-weight:bold;
    classDef store fill:#fef3c7,stroke:#d97706,stroke-width:2.5px,color:#92400e,font-weight:bold;

    class Customer,Kitchen entity;
    class P11,P12 process;
    class D_Inv,D_Ord store;
```

---

## 5. Editable Formats Provided in this Package

All diagrams are available in four editable formats:

1. **Draw.io Multi-Tab File (`Food_Ordering_System_DFD.drawio`)**:
   - Open directly in [app.diagrams.net](https://app.diagrams.net) or VS Code using the Draw.io extension.
   - Contains all diagrams organized into distinct tabs: Level 0, Level 1, Level 2, Extended Level 2, and DFD Template.
   - 100% editable vector shapes, customizable labels, and re-routable arrows.

2. **PowerPoint Presentation (`Food_Ordering_System_DFD_Editable.pptx`)**:
   - 6 widescreen (16:9) slides.
   - Built with native PowerPoint vector shapes (circles, squares, tracked data stores, text frames).
   - Double-click any element to edit text, change colors, or copy into documentation reports.

3. **Scalable Vector Graphics (`.svg`)**:
   - Pixel-perfect vector files for every diagram.
   - Editable in Figma, Adobe Illustrator, Inkscape, or any web browser.

4. **Interactive HTML Dashboard (`index.html`)**:
   - Standalone web app allowing instant preview, zoom/pan, one-click file downloads, and code copying.

---

## 6. File Directory Summary

| File Name | Format | Description |
| :--- | :---: | :--- |
| `Food_Ordering_System_DFD.drawio` | Draw.io XML | Master multi-tab editable file containing all FOS levels and templates. |
| `Food_Ordering_System_DFD_Editable.pptx` | PowerPoint | 6 fully editable widescreen slides with native vector shapes. |
| `FOS_Level_0.svg` / `.drawio` | SVG / Draw.io | Context Diagram (FOS 0.0, Customer, Kitchen, Manager). |
| `FOS_Level_1.svg` / `.drawio` | SVG / Draw.io | Level 1 Decomposition (Order Processing, Reporting, Orders, Inventory). |
| `FOS_Level_2.svg` / `.drawio` | SVG / Draw.io | Level 2 Subsystem (Receive Order 1.1, Generate Bill 1.2). |
| `FOS_Level_2_Extended.svg` / `.drawio` | SVG / Draw.io | Level 2 Extended with persistent storage flows. |
| `DFD_Template.svg` / `.drawio` | SVG / Draw.io | PDF Page 1 Template & Validation Rules reference card. |
| `ShikshaSetu_DFD_Proper_Conventions.drawio` | Draw.io XML | Educational portal platform DFDs conforming to the PDF rules. |
| `index.html` | HTML / JS | Interactive visual dashboard and artifact exporter. |
"""

doc_path = os.path.join(OUT_DIR, "DFD_CONVENTIONS_AND_SPECIFICATIONS.md")
with open(doc_path, "w", encoding="utf-8") as f:
    f.write(md_content)
shutil.copy2(doc_path, os.path.join(ASSETS_DIR, "DFD_CONVENTIONS_AND_SPECIFICATIONS.md"))
print("Markdown specification generated!")