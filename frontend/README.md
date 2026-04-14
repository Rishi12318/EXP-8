# Frontend JWT Authentication (Session-Based UI)

A React frontend that integrates with JWT-based backend APIs and provides session-based authentication using `sessionStorage`.

## Features

- Login with JWT
- Protected dashboard route
- Session-based authentication persistence across page refresh
- Logout functionality
- API integration with Axios interceptors
- Clean responsive UI using Bootstrap and Material UI

## Tech Stack

- React (Create React App)
- React Router DOM
- Axios
- Bootstrap
- Material UI

## Project Structure

```text
frontend/
├── src/
│   ├── components/
│   │   ├── Login.js
│   │   ├── Dashboard.js
│   │   └── ProtectedRoute.js
│   ├── services/
│   │   └── api.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── screenshots/
├── package.json
└── README.md
```

## Setup Instructions

1. Install dependencies:

	```bash
	npm install
	```

2. Start the app:

	```bash
	npm start
	```

3. Ensure backend is running at:

	```text
	http://localhost:8080
	```

## API Integration

- `POST /login`
  - Request body: `{ username, password }`
  - Expected token response fields supported: `token`, `jwt`, or `accessToken`
- `GET /protected`
  - Uses header: `Authorization: Bearer <token>`

Base URL is configured in `src/services/api.js`:

```text
http://localhost:8080
```

## Session Logic

- On successful login, JWT is stored in `sessionStorage` under key `token`.
- Axios request interceptor automatically attaches token to outgoing requests.
- On refresh, user remains logged in as long as `sessionStorage` still has token.
- On logout, token is removed and user is redirected to login.
- On `401`, token is cleared and app redirects to login.
- On `403`, UI shows `Access Denied` on the dashboard.

## UI + Postman Test Cases

1. Login success redirects to `/dashboard`.
2. JWT token is stored in `sessionStorage`.
3. Fetching protected data succeeds with valid token.
4. Removing token and visiting `/dashboard` redirects to login.
5. Invalid/expired token triggers error handling and redirect behavior.

## Screenshots Required

Add screenshots in the `screenshots/` folder for:

- Login page UI
- Token visible in sessionStorage (DevTools)
- Protected API response on dashboard
- Unauthorized access redirect to login
- Logout flow working

## Notes

- This frontend expects JWT-compatible backend responses.
- If backend uses different token field naming, update `Login.js` token extraction logic.
