# -*- coding: utf-8 -*-
DIAGRAMS = {
    "FOS_Level_0": {
        "title": "Food Ordering System (FOS) — DFD Level 0 (Context Diagram)",
        "subtitle": "External entities, boundaries, and central system process (PDF Page 2)",
        "width": 940, "height": 560,
        "nodes": [
            {"id": "E_Cust", "type": "entity", "label": "Customer", "x": 90, "y": 210, "w": 140, "h": 70},
            {"id": "P_FOS", "type": "process", "label": "FOS\n(0.0)", "x": 410, "y": 185, "w": 120, "h": 120},
            {"id": "E_Kit", "type": "entity", "label": "Kitchen", "x": 710, "y": 170, "w": 140, "h": 70},
            {"id": "E_Mgr", "type": "entity", "label": "Manager", "x": 400, "y": 420, "w": 140, "h": 70}
        ],
        "edges": [
            {"id": "flow1", "source": "E_Cust", "target": "P_FOS", "label": "Order", "exitY": 0.3, "entryY": 0.3, "curve": -0.4},
            {"id": "flow2", "source": "P_FOS", "target": "E_Cust", "label": "Bill", "exitY": 0.7, "entryY": 0.7, "curve": 0.4},
            {"id": "flow3", "source": "P_FOS", "target": "E_Kit", "label": "food order", "exitX": 1, "exitY": 0.4, "entryX": 0, "entryY": 0.5},
            {"id": "flow4", "source": "P_FOS", "target": "E_Mgr", "label": "Report", "exitX": 0.5, "exitY": 1, "entryX": 0.5, "entryY": 0}
        ]
    },
    "FOS_Level_1": {
        "title": "Food Ordering System (FOS) — DFD Level 1 (System Decomposition)",
        "subtitle": "Order Processing, Reporting, Orders & Inventory Data Stores (PDF Page 2)",
        "width": 1020, "height": 720,
        "nodes": [
            {"id": "E_Cust", "type": "entity", "label": "Customer", "x": 80, "y": 130, "w": 140, "h": 65},
            {"id": "E_Kit", "type": "entity", "label": "Kitchen", "x": 800, "y": 130, "w": 140, "h": 65},
            {"id": "E_Mgr", "type": "entity", "label": "Manager", "x": 440, "y": 600, "w": 140, "h": 65},
            {"id": "P_Order", "type": "process", "label": "Order Processing\n(1)", "x": 445, "y": 105, "w": 130, "h": 130},
            {"id": "P_Report", "type": "process", "label": "Generate Report\n(2)", "x": 445, "y": 380, "w": 130, "h": 130},
            {"id": "D_Inv", "type": "datastore", "label": "Inventory", "x": 170, "y": 280, "w": 160, "h": 50},
            {"id": "D_Ord", "type": "datastore", "label": "Orders", "x": 680, "y": 280, "w": 160, "h": 50}
        ],
        "edges": [
            {"id": "f1", "source": "E_Cust", "target": "P_Order", "label": "Order", "exitY": 0.3, "entryY": 0.3, "curve": -0.3},
            {"id": "f2", "source": "P_Order", "target": "E_Cust", "label": "Bill", "exitY": 0.7, "entryY": 0.7, "curve": 0.3},
            {"id": "f3", "source": "P_Order", "target": "E_Kit", "label": "food order"},
            {"id": "f4", "source": "P_Order", "target": "D_Ord", "label": "Order"},
            {"id": "f5", "source": "P_Order", "target": "D_Inv", "label": "Inventory details"},
            {"id": "f6", "source": "D_Inv", "target": "P_Report", "label": "Inventory Details"},
            {"id": "f7", "source": "D_Ord", "target": "P_Report", "label": "Order details"},
            {"id": "f8", "source": "P_Report", "target": "E_Mgr", "label": "Report"}
        ]
    },
    "FOS_Level_2": {
        "title": "Food Ordering System (FOS) — DFD Level 2 (Process 1: Order Processing)",
        "subtitle": "Direct decomposition into Receive Order (1.1) and Generate Bill (1.2) (PDF Page 2)",
        "width": 940, "height": 580,
        "nodes": [
            {"id": "E_Cust", "type": "entity", "label": "Customer", "x": 80, "y": 140, "w": 140, "h": 65},
            {"id": "E_Kit", "type": "entity", "label": "Kitchen", "x": 720, "y": 140, "w": 140, "h": 65},
            {"id": "P_11", "type": "process", "label": "Receive Order\n(1.1)", "x": 405, "y": 115, "w": 130, "h": 130},
            {"id": "P_12", "type": "process", "label": "Generate Bill\n(1.2)", "x": 405, "y": 360, "w": 130, "h": 130}
        ],
        "edges": [
            {"id": "f1", "source": "E_Cust", "target": "P_11", "label": "order"},
            {"id": "f2", "source": "P_11", "target": "E_Kit", "label": "food order"},
            {"id": "f3", "source": "P_11", "target": "P_12", "label": "food order"},
            {"id": "f4", "source": "P_12", "target": "E_Cust", "label": "Bill", "exitX": 0, "exitY": 0.5, "entryX": 0.5, "entryY": 1}
        ]
    },
    "FOS_Level_2_Extended": {
        "title": "Food Ordering System (FOS) — DFD Level 2 Extended (With Data Stores)",
        "subtitle": "Complete Level 2 showing persistent storage interactions with Inventory and Orders",
        "width": 1020, "height": 680,
        "nodes": [
            {"id": "E_Cust", "type": "entity", "label": "Customer", "x": 70, "y": 140, "w": 130, "h": 65},
            {"id": "E_Kit", "type": "entity", "label": "Kitchen", "x": 810, "y": 140, "w": 130, "h": 65},
            {"id": "P_11", "type": "process", "label": "Receive Order\n(1.1)", "x": 445, "y": 110, "w": 130, "h": 130},
            {"id": "P_12", "type": "process", "label": "Generate Bill\n(1.2)", "x": 445, "y": 420, "w": 130, "h": 130},
            {"id": "D_Inv", "type": "datastore", "label": "Inventory", "x": 170, "y": 285, "w": 160, "h": 50},
            {"id": "D_Ord", "type": "datastore", "label": "Orders", "x": 680, "y": 285, "w": 160, "h": 50}
        ],
        "edges": [
            {"id": "f1", "source": "E_Cust", "target": "P_11", "label": "order"},
            {"id": "f2", "source": "P_11", "target": "E_Kit", "label": "food order"},
            {"id": "f3", "source": "P_11", "target": "P_12", "label": "food order"},
            {"id": "f4", "source": "P_11", "target": "D_Ord", "label": "Record Order"},
            {"id": "f5", "source": "P_11", "target": "D_Inv", "label": "Deduct Stock"},
            {"id": "f6", "source": "D_Ord", "target": "P_12", "label": "Pricing details"},
            {"id": "f7", "source": "P_12", "target": "E_Cust", "label": "Bill", "exitX": 0, "exitY": 0.5, "entryX": 0.5, "entryY": 1}
        ]
    },
    "DFD_Template": {
        "title": "DFD Levels Hierarchy Template & Convention Rules (PDF Page 1)",
        "subtitle": "Generic Level 0, Level 1, Level 2 patterns and validation rules",
        "width": 1050, "height": 780,
        "nodes": [
            {"id": "T_L0_E1", "type": "entity", "label": "E1", "x": 60, "y": 100, "w": 90, "h": 55},
            {"id": "T_L0_P", "type": "process", "label": "System", "x": 230, "y": 85, "w": 85, "h": 85},
            {"id": "T_L0_E2", "type": "entity", "label": "E2", "x": 400, "y": 100, "w": 90, "h": 55},

            {"id": "T_L1_D1", "type": "datastore", "label": "D1", "x": 210, "y": 235, "w": 125, "h": 38},
            {"id": "T_L1_E1", "type": "entity", "label": "E1", "x": 60, "y": 320, "w": 90, "h": 55},
            {"id": "T_L1_P1", "type": "process", "label": "1", "x": 232, "y": 305, "w": 80, "h": 80},
            {"id": "T_L1_P2", "type": "process", "label": "2", "x": 372, "y": 305, "w": 80, "h": 80},
            {"id": "T_L1_E2", "type": "entity", "label": "E2", "x": 510, "y": 320, "w": 90, "h": 55},
            {"id": "T_L1_P3", "type": "process", "label": "3", "x": 302, "y": 425, "w": 80, "h": 80},

            {"id": "T_L2_E1", "type": "entity", "label": "E1", "x": 60, "y": 590, "w": 90, "h": 55},
            {"id": "T_L2_P11", "type": "process", "label": "1.1", "x": 232, "y": 575, "w": 80, "h": 80},
            {"id": "T_L2_P12", "type": "process", "label": "1.2", "x": 372, "y": 575, "w": 80, "h": 80},
            {"id": "T_L2_E2", "type": "entity", "label": "E2", "x": 510, "y": 590, "w": 90, "h": 55},
            {"id": "T_L2_P13", "type": "process", "label": "1.3", "x": 232, "y": 680, "w": 80, "h": 80},
            {"id": "T_L2_D1", "type": "datastore", "label": "D1", "x": 352, "y": 700, "w": 120, "h": 38}
        ],
        "edges": [
            {"id": "t1", "source": "T_L0_E1", "target": "T_L0_P", "label": ""},
            {"id": "t2", "source": "T_L0_E2", "target": "T_L0_P", "label": ""},

            {"id": "t3", "source": "T_L1_E1", "target": "T_L1_P1", "label": ""},
            {"id": "t4", "source": "T_L1_P1", "target": "T_L1_D1", "label": "", "curve": -0.4},
            {"id": "t5", "source": "T_L1_D1", "target": "T_L1_P1", "label": "", "curve": 0.4},
            {"id": "t6", "source": "T_L1_P1", "target": "T_L1_P2", "label": ""},
            {"id": "t7", "source": "T_L1_P2", "target": "T_L1_E2", "label": ""},
            {"id": "t8", "source": "T_L1_P2", "target": "T_L1_P3", "label": ""},
            {"id": "t9", "source": "T_L1_P3", "target": "T_L1_E1", "label": ""},

            {"id": "t10", "source": "T_L2_E1", "target": "T_L2_P11", "label": ""},
            {"id": "t11", "source": "T_L2_P11", "target": "T_L2_P12", "label": ""},
            {"id": "t12", "source": "T_L2_P12", "target": "T_L2_E2", "label": ""},
            {"id": "t13", "source": "T_L2_P11", "target": "T_L2_P13", "label": ""},
            {"id": "t14", "source": "T_L2_P13", "target": "T_L2_E1", "label": ""},
            {"id": "t15", "source": "T_L2_P12", "target": "T_L2_D1", "label": "", "curve": -0.3},
            {"id": "t16", "source": "T_L2_D1", "target": "T_L2_P12", "label": "", "curve": 0.3}
        ]
    }
}