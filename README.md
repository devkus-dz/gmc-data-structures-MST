# 🖥️ Office Cable Layout Optimizer (Minimum Spanning Tree)

This project provides a robust solution for designing cost-effective office networks. By treating computers as vertices and potential cable routes as weighted edges, it utilizes **Kruskal’s Algorithm** to compute the **Minimum Spanning Tree (MST)**, ensuring every computer is connected with the least possible expenditure.

---

## 🏗️ Architecture & Logic

The system is built on two primary components:

### 1. The Disjoint Set (Union-Find)

To ensure the network contains no loops (cycles) and to manage connectivity efficiently, we use a Disjoint Set data structure enhanced with:

- **Path Compression:** Flattens the structure of the tree during lookups, making future operations nearly instant.
- **Union by Rank:** Always attaches the smaller tree under the root of the deeper tree to keep the structure balanced.

### 2. Kruskal’s Algorithm

A "Greedy" approach that works as follows:

1.  **Sort** all potential cable connections by cost.
2.  **Iterate** through the cheapest cables first.
3.  **Check** if the two computers are already connected using the Disjoint Set.
4.  **Connect** them if they are in separate components; otherwise, skip to avoid redundant loops.

---

## 🚀 Features

- **Modern ES6 Syntax:** Full use of Classes, Modules, and Private Fields (`#`).
- **Connectivity Validation:** Mathematically verifies that the resulting network connects all nodes ($V-1$ edges).
- **Safety Guards:**
  - Throws errors for negative cable costs.
  - Prevents self-loops (connecting a computer to itself).
  - Detects and warns about disconnected "islands" in the layout.
- **Encapsulation:** Internal data structures are private and cannot be tampered with externally.

---

## 🚦 Getting Started

### 1. Prerequisites

You must have **Node.js** installed. This project uses ES6 Modules.

### 2. Setup

Initialize your project and set the module type:

```bash
npm init -y
```

In your package.json, ensure you have:

```js
"type": "module"
```

### 3. Run project

```bash
node index.js
```
