# -*- coding: utf-8 -*-
import os
import shutil

OUT_DIR = r"d:\software project\dfd_diagrams"
ASSETS_DIR = r"d:\software project\ucs503p-202627_Student_Learning_Platform\assets\dfd"

html_content = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>DFD Interactive Viewer &amp; Editable Artifacts</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
  <style>
    :root {
      --primary: #2563eb;
      --primary-hover: #1d4ed8;
      --entity-border: #0284c7;
      --process-border: #7e22ce;
      --store-border: #d97706;
      --bg: #f8fafc;
      --card-bg: #ffffff;
      --text: #0f172a;
      --text-muted: #64748b;
      --border: #e2e8f0;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
      background-color: var(--bg);
      color: var(--text);
      line-height: 1.5;
      padding-bottom: 60px;
    }
    header {
      background: #ffffff;
      border-bottom: 1px solid var(--border);
      padding: 24px 32px;
      position: sticky;
      top: 0;
      z-index: 100;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-shadow: 0 1px 3px rgba(0,0,0,0.03);
    }
    .header-title h1 { font-size: 20px; font-weight: 800; color: #0f172a; display: flex; align-items: center; gap: 8px; }
    .header-title p { font-size: 13px; color: var(--text-muted); margin-top: 2px; }
    .badge {
      font-size: 11px;
      font-weight: 700;
      background: #eff6ff;
      color: #2563eb;
      padding: 3px 8px;
      border-radius: 9999px;
      border: 1px solid #bfdbfe;
    }
    .top-actions { display: flex; gap: 10px; }
    .btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 16px;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      text-decoration: none;
      transition: all 0.15s ease;
      border: 1px solid transparent;
    }
    .btn-primary { background: var(--primary); color: #ffffff; }
    .btn-primary:hover { background: var(--primary-hover); }
    .btn-outline { background: #ffffff; border-color: var(--border); color: #334155; }
    .btn-outline:hover { background: #f1f5f9; border-color: #cbd5e1; }

    /* Rules Banner */
    .rules-banner {
      max-width: 1280px;
      margin: 24px auto 0;
      padding: 0 24px;
    }
    .rules-card {
      background: #ffffff;
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 16px 20px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      box-shadow: 0 1px 2px rgba(0,0,0,0.04);
    }
    .symbols-summary { display: flex; gap: 20px; flex-wrap: wrap; align-items: center; }
    .sym-item { display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 600; }
    .sym-box { width: 22px; height: 22px; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 700; border-radius: 4px; }
    .sym-entity { background: #e0f2fe; border: 2px solid #0284c7; color: #0369a1; }
    .sym-process { background: #f3e8ff; border: 2px solid #7e22ce; color: #581c87; border-radius: 50%; }
    .sym-store { background: #fef3c7; border-top: 2px solid #d97706; border-bottom: 2px solid #d97706; color: #92400e; border-radius: 0; }
    .sym-rules { font-size: 12px; background: #f8fafc; padding: 6px 12px; border-radius: 6px; border: 1px solid #e2e8f0; }

    /* Navigation Tabs */
    .nav-tabs {
      max-width: 1280px;
      margin: 20px auto 0;
      padding: 0 24px;
      display: flex;
      gap: 6px;
      overflow-x: auto;
      border-bottom: 1px solid var(--border);
    }
    .tab-btn {
      padding: 10px 16px;
      border: none;
      background: none;
      font-size: 13px;
      font-weight: 600;
      color: var(--text-muted);
      cursor: pointer;
      border-bottom: 2px solid transparent;
      white-space: nowrap;
      transition: all 0.15s ease;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .tab-btn:hover { color: var(--text); }
    .tab-btn.active { color: var(--primary); border-bottom-color: var(--primary); }

    /* Main Container */
    .container {
      max-width: 1280px;
      margin: 24px auto 0;
      padding: 0 24px;
    }
    .tab-panel { display: none; }
    .tab-panel.active { display: block; }

    /* Diagram Card */
    .card {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 2px 4px rgba(0,0,0,0.03);
      margin-bottom: 24px;
    }
    .card-header {
      padding: 16px 24px;
      border-bottom: 1px solid var(--border);
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #ffffff;
    }
    .card-header h2 { font-size: 16px; font-weight: 700; color: #0f172a; }
    .card-header p { font-size: 12px; color: var(--text-muted); margin-top: 2px; }
    .diagram-view {
      padding: 24px;
      background: #fafafa;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 400px;
    }
    .diagram-view img, .diagram-view svg {
      max-width: 100%;
      height: auto;
      border-radius: 8px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.05);
      background: #ffffff;
    }

    /* Action bar below diagram */
    .card-actions {
      padding: 14px 24px;
      background: #ffffff;
      border-top: 1px solid var(--border);
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
    }
    .action-group { display: flex; gap: 8px; }

    /* Data Dictionary Table */
    .table-section {
      padding: 24px;
      background: #ffffff;
      border-top: 1px solid var(--border);
    }
    .table-section h3 { font-size: 14px; font-weight: 700; margin-bottom: 12px; color: #0f172a; }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 12px;
    }
    th {
      text-align: left;
      padding: 10px 14px;
      background: #f8fafc;
      border-bottom: 1px solid var(--border);
      color: #475569;
      font-weight: 600;
    }
    td {
      padding: 10px 14px;
      border-bottom: 1px solid var(--border);
      color: #334155;
    }
    tr:last-child td { border-bottom: none; }
  </style>
</head>
<body>

  <header>
    <div class="header-title">
      <h1><span>📐</span> Data Flow Diagrams (DFD) Suite <span class="badge">Proper Conventions</span></h1>
      <p>Editable vector diagrams strictly following Gane &amp; Sarson / Yourdon rules (Circle=P, Square=E, Tracked=D)</p>
    </div>
    <div class="top-actions">
      <a href="Food_Ordering_System_DFD.drawio" download class="btn btn-primary">
        <span>📥</span> Download Master Draw.io
      </a>
      <a href="Food_Ordering_System_DFD_Editable.pptx" download class="btn btn-outline">
        <span>📊</span> Download Presentation (.pptx)
      </a>
    </div>
  </header>

  <div class="rules-banner">
    <div class="rules-card">
      <div class="symbols-summary">
        <span style="font-size:12px; font-weight:700; color:#475569; text-transform:uppercase;">DFD Standards:</span>
        <div class="sym-item"><div class="sym-box sym-entity">E</div> External Entity [Square]</div>
        <div class="sym-item"><div class="sym-box sym-process">P</div> Process ((Circle))</div>
        <div class="sym-item"><div class="sym-box sym-store">D</div> Data Store = Tracked =</div>
      </div>
      <div class="sym-rules">
        <span style="color:#16a34a; font-weight:700;">✔ Valid:</span> P-P, E-P, P-E, P-D, D-P &nbsp;|&nbsp;
        <span style="color:#dc2626; font-weight:700;">✖ Forbidden:</span> D-D, E-E, E-D, D-E
      </div>
    </div>
  </div>

  <nav class="nav-tabs" id="tabs">
    <button class="tab-btn active" onclick="showTab('fos_l0')">🍕 FOS Level-0 (Context)</button>
    <button class="tab-btn" onclick="showTab('fos_l1')">🍕 FOS Level-1 (Decomposition)</button>
    <button class="tab-btn" onclick="showTab('fos_l2')">🍕 FOS Level-2 (Order Processing)</button>
    <button class="tab-btn" onclick="showTab('fos_l2_ext')">🍕 FOS Level-2 Extended</button>
    <button class="tab-btn" onclick="showTab('dfd_tpl')">📋 DFD Levels Template (PDF Page 1)</button>
    <button class="tab-btn" onclick="showTab('shiksha_l0')">🎓 ShikshaSetu Level-0</button>
    <button class="tab-btn" onclick="showTab('shiksha_l1')">🎓 ShikshaSetu Level-1</button>
    <button class="tab-btn" onclick="showTab('shiksha_l2')">🎓 ShikshaSetu Level-2 Quiz</button>
  </nav>

  <div class="container">

    <!-- TAB 1: FOS Level 0 -->
    <div id="fos_l0" class="tab-panel active">
      <div class="card">
        <div class="card-header">
          <div>
            <h2>Food Ordering System (FOS) — DFD Level 0 (Context Diagram)</h2>
            <p>Single process 0.0 interacting with Customer, Kitchen, and Manager external actors (from handwritten PDF Page 2)</p>
          </div>
          <div class="action-group">
            <a href="FOS_Level_0.drawio" download class="btn btn-outline"><span>📥</span> .drawio</a>
            <a href="FOS_Level_0.svg" download class="btn btn-outline"><span>📥</span> .svg</a>
          </div>
        </div>
        <div class="diagram-view">
          <img src="FOS_Level_0.svg" alt="FOS Level 0 DFD" />
        </div>
        <div class="table-section">
          <h3>Data Flow Dictionary (Level 0)</h3>
          <table>
            <thead><tr><th>Data Flow</th><th>Source</th><th>Destination</th><th>Type</th><th>Description</th></tr></thead>
            <tbody>
              <tr><td><b>Order</b></td><td>Customer (E)</td><td>FOS (P 0.0)</td><td>E - P</td><td>Customer dishes selection and ordering parameters.</td></tr>
              <tr><td><b>Bill</b></td><td>FOS (P 0.0)</td><td>Customer (E)</td><td>P - E</td><td>Itemized total invoice and payment receipt.</td></tr>
              <tr><td><b>food order</b></td><td>FOS (P 0.0)</td><td>Kitchen (E)</td><td>P - E</td><td>Kitchen preparation ticket for ordered dishes.</td></tr>
              <tr><td><b>Report</b></td><td>FOS (P 0.0)</td><td>Manager (E)</td><td>P - E</td><td>Aggregated sales summary and revenue metrics.</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- TAB 2: FOS Level 1 -->
    <div id="fos_l1" class="tab-panel">
      <div class="card">
        <div class="card-header">
          <div>
            <h2>Food Ordering System (FOS) — DFD Level 1 (System Decomposition)</h2>
            <p>Decomposition into Order Processing (1), Generate Report (2), Orders Store, and Inventory Store (PDF Page 2)</p>
          </div>
          <div class="action-group">
            <a href="FOS_Level_1.drawio" download class="btn btn-outline"><span>📥</span> .drawio</a>
            <a href="FOS_Level_1.svg" download class="btn btn-outline"><span>📥</span> .svg</a>
          </div>
        </div>
        <div class="diagram-view">
          <img src="FOS_Level_1.svg" alt="FOS Level 1 DFD" />
        </div>
        <div class="table-section">
          <h3>Data Flow Dictionary (Level 1)</h3>
          <table>
            <thead><tr><th>Data Flow</th><th>Source</th><th>Destination</th><th>Type</th><th>Description</th></tr></thead>
            <tbody>
              <tr><td><b>Order</b></td><td>Customer (E)</td><td>Order Processing (1)</td><td>E - P</td><td>Customer placement of dining or takeaway order.</td></tr>
              <tr><td><b>Bill</b></td><td>Order Processing (1)</td><td>Customer (E)</td><td>P - E</td><td>Total price calculation statement.</td></tr>
              <tr><td><b>food order</b></td><td>Order Processing (1)</td><td>Kitchen (E)</td><td>P - E</td><td>Preparation instructions sent to kitchen.</td></tr>
              <tr><td><b>Order</b></td><td>Order Processing (1)</td><td>Orders (D)</td><td>P - D</td><td>Saving persistent order record to database.</td></tr>
              <tr><td><b>Inventory details</b></td><td>Order Processing (1)</td><td>Inventory (D)</td><td>P - D</td><td>Updating raw ingredients consumption stock.</td></tr>
              <tr><td><b>Inventory Details</b></td><td>Inventory (D)</td><td>Generate Report (2)</td><td>D - P</td><td>Fetching current stock levels and inventory depletion.</td></tr>
              <tr><td><b>Order details</b></td><td>Orders (D)</td><td>Generate Report (2)</td><td>D - P</td><td>Fetching order volume and financial numbers.</td></tr>
              <tr><td><b>Report</b></td><td>Generate Report (2)</td><td>Manager (E)</td><td>P - E</td><td>Management analytics and revenue audit report.</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- TAB 3: FOS Level 2 -->
    <div id="fos_l2" class="tab-panel">
      <div class="card">
        <div class="card-header">
          <div>
            <h2>Food Ordering System (FOS) — DFD Level 2 (Order Processing 1.0)</h2>
            <p>Direct decomposition of Process 1 into Receive Order (1.1) and Generate Bill (1.2) (from handwritten PDF Page 2)</p>
          </div>
          <div class="action-group">
            <a href="FOS_Level_2.drawio" download class="btn btn-outline"><span>📥</span> .drawio</a>
            <a href="FOS_Level_2.svg" download class="btn btn-outline"><span>📥</span> .svg</a>
          </div>
        </div>
        <div class="diagram-view">
          <img src="FOS_Level_2.svg" alt="FOS Level 2 DFD" />
        </div>
        <div class="table-section">
          <h3>Data Flow Dictionary (Level 2)</h3>
          <table>
            <thead><tr><th>Data Flow</th><th>Source</th><th>Destination</th><th>Type</th><th>Description</th></tr></thead>
            <tbody>
              <tr><td><b>order</b></td><td>Customer (E)</td><td>Receive Order (1.1)</td><td>E - P</td><td>Initial order capture and validation.</td></tr>
              <tr><td><b>food order</b></td><td>Receive Order (1.1)</td><td>Kitchen (E)</td><td>P - E</td><td>Dispatched dish order to kitchen staff.</td></tr>
              <tr><td><b>food order</b></td><td>Receive Order (1.1)</td><td>Generate Bill (1.2)</td><td>P - P</td><td><b>Process-to-Process pipeline</b> forwarding ordered items for invoicing.</td></tr>
              <tr><td><b>Bill</b></td><td>Generate Bill (1.2)</td><td>Customer (E)</td><td>P - E</td><td>Delivering final bill to customer.</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- TAB 4: FOS Level 2 Extended -->
    <div id="fos_l2_ext" class="tab-panel">
      <div class="card">
        <div class="card-header">
          <div>
            <h2>Food Ordering System (FOS) — DFD Level 2 Extended (With Data Stores)</h2>
            <p>Full decomposition linking Subprocesses 1.1 and 1.2 to Orders and Inventory data stores</p>
          </div>
          <div class="action-group">
            <a href="FOS_Level_2_Extended.drawio" download class="btn btn-outline"><span>📥</span> .drawio</a>
            <a href="FOS_Level_2_Extended.svg" download class="btn btn-outline"><span>📥</span> .svg</a>
          </div>
        </div>
        <div class="diagram-view">
          <img src="FOS_Level_2_Extended.svg" alt="FOS Level 2 Extended DFD" />
        </div>
        <div class="table-section">
          <h3>Data Flow Dictionary (Level 2 Extended)</h3>
          <table>
            <thead><tr><th>Data Flow</th><th>Source</th><th>Destination</th><th>Type</th><th>Description</th></tr></thead>
            <tbody>
              <tr><td><b>Record Order</b></td><td>Receive Order (1.1)</td><td>Orders (D)</td><td>P - D</td><td>Atomic persistence of the new order ticket.</td></tr>
              <tr><td><b>Deduct Stock</b></td><td>Receive Order (1.1)</td><td>Inventory (D)</td><td>P - D</td><td>Inventory decrement based on item recipe.</td></tr>
              <tr><td><b>Pricing details</b></td><td>Orders (D)</td><td>Generate Bill (1.2)</td><td>D - P</td><td>Fetching unit prices, taxes, and applied coupons.</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- TAB 5: DFD Template -->
    <div id="dfd_tpl" class="tab-panel">
      <div class="card">
        <div class="card-header">
          <div>
            <h2>General DFD Levels Architecture &amp; Rules (PDF Page 1)</h2>
            <p>Hierarchical decomposition schematic (Level 0, 1, 2) and formal validation rule card</p>
          </div>
          <div class="action-group">
            <a href="DFD_Template.drawio" download class="btn btn-outline"><span>📥</span> .drawio</a>
            <a href="DFD_Template.svg" download class="btn btn-outline"><span>📥</span> .svg</a>
          </div>
        </div>
        <div class="diagram-view">
          <img src="DFD_Template.svg" alt="DFD Template and Rules" />
        </div>
      </div>
    </div>

    <!-- TAB 6: ShikshaSetu Level 0 -->
    <div id="shiksha_l0" class="tab-panel">
      <div class="card">
        <div class="card-header">
          <div>
            <h2>ShikshaSetu Educational Portal — DFD Level 0 (Context Diagram)</h2>
            <p>Student, Teacher, Administrator boundaries with centralized platform monolith</p>
          </div>
          <div class="action-group">
            <a href="ShikshaSetu_Level_0.drawio" download class="btn btn-outline"><span>📥</span> .drawio</a>
            <a href="ShikshaSetu_Level_0.svg" download class="btn btn-outline"><span>📥</span> .svg</a>
          </div>
        </div>
        <div class="diagram-view">
          <img src="ShikshaSetu_Level_0.svg" alt="ShikshaSetu Level 0" />
        </div>
      </div>
    </div>

    <!-- TAB 7: ShikshaSetu Level 1 -->
    <div id="shiksha_l1" class="tab-panel">
      <div class="card">
        <div class="card-header">
          <div>
            <h2>ShikshaSetu Educational Portal — DFD Level 1 (Decomposition)</h2>
            <p>Processes 1.0 through 5.0 and persistent stores D1 through D8</p>
          </div>
          <div class="action-group">
            <a href="ShikshaSetu_Level_1.drawio" download class="btn btn-outline"><span>📥</span> .drawio</a>
            <a href="ShikshaSetu_Level_1.svg" download class="btn btn-outline"><span>📥</span> .svg</a>
          </div>
        </div>
        <div class="diagram-view">
          <img src="ShikshaSetu_Level_1.svg" alt="ShikshaSetu Level 1" />
        </div>
      </div>
    </div>

    <!-- TAB 8: ShikshaSetu Level 2 Quiz -->
    <div id="shiksha_l2" class="tab-panel">
      <div class="card">
        <div class="card-header">
          <div>
            <h2>ShikshaSetu — DFD Level 2 (Process 4.0: Quiz Execution &amp; Scoring)</h2>
            <p>Subprocesses: Discovery (4.1), Delivery (4.2), Scoring (4.3), Gradebook (4.4)</p>
          </div>
          <div class="action-group">
            <a href="ShikshaSetu_Level_2_Quiz.drawio" download class="btn btn-outline"><span>📥</span> .drawio</a>
            <a href="ShikshaSetu_Level_2_Quiz.svg" download class="btn btn-outline"><span>📥</span> .svg</a>
          </div>
        </div>
        <div class="diagram-view">
          <img src="ShikshaSetu_Level_2_Quiz.svg" alt="ShikshaSetu Level 2 Quiz" />
        </div>
      </div>
    </div>

  </div>

  <script>
    function showTab(tabId) {
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.getElementById(tabId).classList.add('active');
      event.currentTarget.classList.add('active');
    }
  </script>
</body>
</html>
"""

html_path = os.path.join(OUT_DIR, "index.html")
with open(html_path, "w", encoding="utf-8") as f:
    f.write(html_content)
shutil.copy2(html_path, os.path.join(ASSETS_DIR, "index.html"))
print("Interactive HTML suite generated!")