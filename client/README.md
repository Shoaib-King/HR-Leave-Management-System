# HR Leave Management - Angular Client

## Prerequisites

- Node.js 20+
- npm
- Backend API running at `http://localhost:5114`

## Setup

```bash
cd client
npm install
```

## Run

Start the backend first, then:

```bash
npm start
```

Open `http://localhost:4200`

The dev server proxies `/api` requests to the backend via `proxy.conf.json`.

## Features

- Standalone Angular architecture (`bootstrapApplication`)
- Leave Types (NgRx CRUD)
- Leave Requests (NgRx CRUD, Approve, Reject)
- Leave Balances (HTTP service)
- Leave Settlements (HTTP service)
