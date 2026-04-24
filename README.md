# SRM Full Stack Engineering Challenge

A complete full-stack solution for processing graph-based relationships, detecting cycles, and building tree hierarchies.

## Features

- **Backend (Node.js + Express)**:
  - Strict validation of `X->Y` edge format.
  - Duplicate edge detection.
  - Multi-parent rule enforcement (keeps first parent only).
  - Connected component grouping.
  - Cycle detection via DFS.
  - Recursive tree construction and depth calculation.
  - CORS enabled.

- **Frontend (React + Vite)**:
  - Clean, modern UI with dark/light mode support.
  - Unicode arrow (`→`) to ASCII arrow (`->`) auto-conversion.
  - Real-time JSON response visualization.

## Setup Instructions

### Prerequisites
- Node.js installed

### 1. Backend Setup
1. CD into the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   node index.js
   ```
   The backend will run on `http://localhost:5000`.

### 2. Frontend Setup
1. CD into the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   The frontend will typically run on `http://localhost:5173`.

## Example Inputs

### Example 1 (Tree)
```json
{
  "data": ["A->B", "A->C", "B->D"]
}
```

### Example 2 (Cycle)
```json
{
  "data": ["X->Y", "Y->Z", "Z->X"]
}
```

### Example 3 (Mixed)
```json
{
  "data": [
    "A->B", "A->C", "B->D", "C->E", "E->F",
    "X->Y", "Y->Z", "Z->X",
    "P->Q", "Q->R",
    "G->H", "G->H", "G->I",
    "hello", "1->2", "A->"
  ]
}
```

## Deployment

- **Backend**: Ready for Render / Railway (responds under 3 seconds).
- **Frontend**: Ready for Vercel / Netlify.
