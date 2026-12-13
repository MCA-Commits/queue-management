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

## Local customer authentication setup

The app home (`/`) offers separate customer and staff sign-in entry points. Customers sign in at `/customer/login` before using `/customer`; staff sign in at `/admin/login` before opening the protected dashboard at `/admin`. Supabase email/password authentication is used when configured:

1. Create a Supabase project and copy its project URL and publishable/anon key.
2. Copy `app/.env.example` to `app/.env.local` and fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
3. Restart the Vite server.
4. Create customer users in Supabase Auth. Admin users also need `app_metadata.role` set to `admin` by a trusted server-side Supabase Admin API call.

Do not put a Supabase service-role key in this frontend or in any `VITE_` variable.

Without Supabase configuration, the development server provides a local-only customer demo sign-in (email only) and admin credentials (`admin` / `12345678`). These do not authenticate real accounts and are unavailable in production builds.

Queue data is still held in browser memory, so it is only shared within the current running app session.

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