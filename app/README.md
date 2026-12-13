# QueueFlow

A lightweight customer queue and token management web app built with React and Vite[cite: 1, 2]. Built to replace manual token slips at service counters—staff can generate tokens, track waiting vs. active customers, call the next person in line, and clear out completed requests without clutter[cite: 1, 3, 4].

## Preview

### Admin Dashboard
![Admin Dashboard](../assets/dashboard.jpeg)

### Queue Management
![Queue Management](../assets/queue-management.jpeg)

### Generate Token
![Generate Token](../assets/customer-token.jpeg)

### System Architecture
![System Architecture](../assets/diagram.jpeg)

*(Save your screenshots inside a `screenshots/` folder in the root of your repo with these filenames, or update the image paths to match where you store them.)*

## What it does

- **Generate tokens:** Enter a customer name, pick a service type (`General Service`, `Account`, `Enquiry`), and issue a sequential token (`#101`, `#102`, etc.)[cite: 1, 4].
- **Admin dashboard:** Live counts for total, waiting, currently serving, and completed tokens, plus quick buttons to jump straight to common actions[cite: 3].
- **Manage the queue:** Call the next waiting customer, mark active tokens as complete, remove no-shows, and search by token number or customer name[cite: 4].
- **Display board & history:** Separate views for a customer-facing display screen and a log of past queue activity[cite: 2].

## How it's structured

The app splits UI views from the state/logic layer:

- **Views (`src/`)**
  - `main.jsx` — React entry point
  - `app.jsx` — Main shell, sidebar navigation, dashboard, and inline token/queue views
  - `TokenGeneration.jsx` — Customer registration and token creation form
  - `QueueManagement.jsx` — Full queue table with search, `Call Next`, `Complete`, and delete actions
  - `DisplayBoard.jsx` — Live status board view
  - `QueueHistory.jsx` — Past tokens and history reset
- **Controllers & Models (`src/`)**
  - `TokenController.js` — Handles token creation and status updates
  - `QueueModel.js` — Manages active and waiting queue state
  - `HistoryModel.js` — Stores and clears completed queue records[cite: 2, 4]

*(Adjust the folder paths above if your files are organized inside `components/`, `models/`, or `controllers/` subfolders.)*

## Running locally

Make sure you have **Node.js** (v18+) installed.

```bash
git clone [https://github.com/MCA-Commits/queue-management.git](https://github.com/MCA-Commits/queue-management.git)
cd queue-management
npm install
npm run dev
```

Open `http://localhost:5173` in your browser[cite: 1, 4].

To create a production build:

```bash
npm run build
```

## Admin authentication setup

The app home (`/`) offers separate customer and staff entry points. Customers can get a queue token at `/customer` without an account. Staff sign in at `/admin/login`; the protected admin dashboard is at `/admin`. The admin area uses Supabase email/password authentication. To configure local sign-in:

1. Create a Supabase project and copy its project URL and publishable/anon key.
2. Copy `app/.env.example` to `app/.env.local` and fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
3. Restart the Vite server.
4. Create staff users in Supabase Auth and assign `app_metadata.role` the value `admin` using a trusted server-side Supabase Admin API call.

The app only grants the admin interface to authenticated users carrying the trusted `admin` app-metadata role. Do not put a Supabase service-role key in this frontend or in any `VITE_` variable. Disable public sign-ups in Supabase if only staff should have accounts.

Queue data is still held in browser memory. Authentication protects the admin interface, but persistent/shared queue data requires a backend database and server-side authorization policies before handling real customer data.

## Team & Contributions

| Member | GitHub | Worked On |
| :--- | :--- | :--- |
| Member 1 | `@username1` | Dashboard layout, `app.jsx`, and `QueueManagement.jsx` (search, Call Next, complete/cancel actions) |
| Member 2 | `@username2` | `TokenGeneration.jsx` and `TokenController.js` (customer form and auto token numbering) |
| Member 3 | `@username3` | `QueueModel.js`, `HistoryModel.js`, and `QueueHistory.jsx` (queue state and history tracking) |
| Member 4 | `@username4` | `DisplayBoard.jsx`, UI styling, and testing[cite: 1, 2, 3, 4] |

## Contributing

1. Create a new branch (`git checkout -b fix/search-filter`)
2. Make your changes and commit them (`git commit -m "Fix token search case sensitivity"`)
3. Push to your branch and open a Pull Request