# UAF Website (Next.js)

University of Agriculture, Faisalabad portal, converted from Vite/React to Next.js 15 (App Router).

## Run
```cmd
npm install --legacy-peer-deps
npm run dev
```
Open http://localhost:3000

## Production
```cmd
npm run build
npm start
```

## Structure
- `src/app/` - Next.js layout, page, global CSS (Tailwind v4)
- `src/App.tsx` - main portal (client component)
- `src/components/`, `src/page-builder/`, `src/data/`, `src/services/` - your original code
- `public/` - images

## Vice Chancellor Office directory

Set `UAF_OFFICE_DIRECTORY_URL` in `.env.local` to the server endpoint that reads
office staff from your database. It should return an `items` array of records
with `id`, `name`, `designation`, `email`, `extension`, and an optional `image`
URL. Use `vice-chancellor` as the Vice Chancellor's ID. The page uses the
public UAF directory records when the endpoint is unset or unavailable.

## Pro-Vice Chancellor Office editor

Set `UAF_ADMIN_EDITOR_TOKEN` to a long random secret in `.env.local` and restart
the server. In the admin dashboard, choose **Edit Pro-Vice Chancellor Office**.
Edit the leader, add staff, upload a photo or enter a photo URL, and save using
the token. The public page reads the saved content from
`.data/pro-vice-chancellor-office.json`. Keep `.data` on persistent storage in
production. Deployments with multiple servers need shared storage or a database.

The same dashboard includes **Edit Registrar Office**. It uses the same
`UAF_ADMIN_EDITOR_TOKEN` and saves to `.data/registrar-office.json`.
