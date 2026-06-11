# Kiyo Lost & Found Portal

Community-driven frontend for posting, searching, claiming, and tracking lost or found items.

## Frontend Stack

- React
- Vite
- React Router
- Lucide React icons

## Run Locally

```bash
npm install
npm run dev
```

On Windows PowerShell, if `npm` is blocked by execution policy, use:

```bash
npm.cmd install
npm.cmd run dev
```

## API Integration

The frontend uses mock data by default so it can run before the backend is ready.

Set `VITE_API_BASE_URL` when REST APIs are available:

```bash
VITE_API_BASE_URL=http://localhost:5000/api npm run dev
```

Expected REST endpoints:

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/items` | List lost/found items |
| `GET` | `/items/:id` | Fetch one item |
| `POST` | `/items` | Create lost/found item with form data |
| `POST` | `/items/:id/claims` | Submit ownership claim |

## Suggested Schema

Item fields:

- `id`
- `title`
- `type`: `lost` or `found`
- `category`
- `location`
- `date`
- `status`: `open`, `in-progress`, or `resolved`
- `contactName`
- `contactEmail`
- `description`
- `imageUrl`

Claim fields:

- `claimantName`
- `claimantEmail`
- `proof`
