# Handmade Backer Shop - Clean React JSX Structure

## Folder Structure

```
Handmade-Backer-Shop-Clean/
├── frontend/
│   ├── index.html              # important Vite HTML file; imports /src/main.jsx
│   ├── package.json
│   ├── vite.config.js
│   ├── public/
│   └── src/
│       ├── main.jsx            # React JSX entry file
│       ├── App.jsx
│       ├── pages/
│       ├── components/
│       ├── data/
│       └── assets/images/      # your images are preserved
└── backend/
    ├── package.json
    └── server.js
```

## Run Frontend

```bash
cd frontend
npm install
npm run dev
```

## Run Backend

```bash
cd backend
npm install
node server.js
```

Note: `node_modules`, old `build`, and `.git` folders were removed from the ZIP so it stays clean.
