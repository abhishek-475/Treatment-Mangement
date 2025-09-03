Treatment Management Flow

A React + Vite application with Redux Toolkit and TailwindCSS for managing treatments.


Features:

- Login and landing page navigation
- Add treatment via modal (with duplicate prevention and toast notification)
- Display treatment list
- Save treatments with POST API
- Remove treatments with DELETE API
- Fetch existing treatments with GET API
- Logout clears Redux state
- Toast notifications for user feedback
- Modern UI with TailwindCSS

API Integration:

- GET /api/treatments → fetch treatments
- POST /api/treatments → save treatments
- DELETE /api/treatments/:id → delete treatment
- POST /api/auth/logout → handle logout (optional)

