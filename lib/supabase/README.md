# Supabase clients

- `client.ts`: browser client, public anon/publishable key only.
- `server.ts`: Next.js server client, user session forwarded through cookies.
- `env.ts`: validates public environment configuration.

Required environment variables:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_PUBLIC_ANON_OR_PUBLISHABLE_KEY
```

Do not add `SUPABASE_SERVICE_ROLE_KEY`, database passwords, access tokens or private keys to any `NEXT_PUBLIC_*` variable or commit them to Git.

All data access must remain protected by Supabase RLS and server-side authorization. The browser anon key is public by design and is not an authorization mechanism. Never trust module visibility or client-supplied organisation/workspace IDs as proof of access.

Use the server client only in Server Components, Route Handlers and Server Actions. Use the browser client only in Client Components.
