# Internship Board Frontend

This is a standalone static frontend. It calls the separate Internship Board
backend; it does not contain or run API/database code.

## Project layout

```text
internship-frontend/
├── public/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── api.js       # Backend API requests and response handling
│       ├── app.js       # Page behavior and rendering
│       └── config.js    # Backend base URL
├── server.js            # Local static-file server only
└── package.json
```

## Connect to the backend

Set `apiBaseUrl` in `public/js/config.js` to the backend origin. For local
development it should be `http://localhost:3000`. Do not add a trailing `/api`;
the API client adds the endpoint paths.

## Run both projects

Open two terminals:

```powershell
cd C:\Users\Marin\Downloads\internship-backend
npm start
```

```powershell
cd C:\Users\Marin\Downloads\internship-frontend
npm start
```

Open `http://127.0.0.1:5173`. Check the backend at
`http://localhost:3000/api/health`.
