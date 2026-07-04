<!-- # React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project. -->


# 🏢 Employee Management System - Frontend

This is the frontend component of the Employee Management System, built using **React** and **Vite**. It provides a sleek, responsive enterprise-grade dashboard to manage organizational workforce logistics seamlessly.

---

## ✨ Features

*   **Executive Dashboard Layout:** Includes a fixed navigation sidebar, active directory panels, and fluid structural card blocks.
*   **Live Analytics Data:** Real-time summary metrics calculating **Total Employees**, **Total Payroll (USD)**, and **Average Age** globally.
*   **Modular Modals Framework:** Clean overlay window workflows for administrative actions:
    *   Onboard/Add a new employee.
    *   Update employee salaries securely via target matching.
    *   Batch offboard records using a dynamic custom age range.
*   **Polished Typography & Components:** High-fidelity data rendering tables featuring automatic number formatting (`.toLocaleString()`).

---

## 🛠️ Tech Stack

*   **Core:** React.js (Functional Components & Hooks)
*   **Build Tool:** Vite (Ultra-fast HMR)
*   **Styles:** Modular UI CSS Architecture
*   **API Client:** Axios / Fetch (Configured via `api.js`)

---

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Navigate to the frontend directory:
   ```bash
   cd frontend