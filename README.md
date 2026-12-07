# Smart Mess: Frontend

Web app for the mess owner and members. Next.js, TypeScript, Tailwind CSS, TanStack Query, Recharts.

It needs the API from [smart-mess-backend](https://github.com/sakibcsebubt/smart-mess-backend). The phone app is in [smart-mess-mobile](https://github.com/sakibcsebubt/smart-mess-mobile).

## Run

You need Node.js 24 and a running API.

```
npm install
npm run dev
```

Open http://localhost:3000. If the API is not on `http://localhost:5260`, copy `.env.example` to `.env.local` and change `API_URL`.

## Docker

```
docker build -t smart-mess-web .
docker run -p 3000:3000 -e API_URL=<address of the API> smart-mess-web
```

Use HTTPS in front of it on a server.

## Change it

- `src/app/(app)`: pages. `src/components`: shared parts. `src/lib/types.ts`: API types, also copied by the mobile app.
- The browser only talks to `src/app/api`, which adds the session from an httpOnly cookie and forwards to the API.
- GitHub Actions tests every push in a real browser against the real API and saves screenshots.
