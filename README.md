# Thirdweb Auth + Next.js

A community example project showing wallet-based authentication patterns with [thirdweb](https://thirdweb.com/) and [Next.js](https://nextjs.org/). It also includes optional AI/chat, x402/Bitcoin API routes, and an Alchemy RPC demo. Treat this repository as a learning starting point: review and adapt the security, session, and deployment choices before using them in production.

**Live demo:** [thirdweb-auth-next-three.vercel.app](https://thirdweb-auth-next-three.vercel.app)  
**License:** [Apache-2.0](LICENSE.md)

## What’s inside

- `/basic` — a minimal thirdweb Auth login example.
- `/connect-button` — wallet connection and authentication UI, with a protected page at `/connect-button/secure`.
- `/jwt-cookie` — JWT-cookie authentication example, with a protected page at `/jwt-cookie/secure`.
- `/api/chat` — optional thirdweb AI chat endpoint. It requires a server-side thirdweb secret key.
- `/api/bitcoin/[operation]` — Bitcoin-related API operations; inspect the route and configure any required provider credentials before use.
- `alchemy-node-rpc/` — a standalone Node.js example for an Alchemy RPC request.

These are examples, not a production-ready auth framework. In particular, review cookie options, CSRF protections, rate limits, key management, and endpoint authorization for your own deployment.

## Prerequisites

- Node.js 20 or newer
- [pnpm](https://pnpm.io/installation)
- A [thirdweb client ID](https://thirdweb.com/create-api-key)
- For the `/connect-button` and `/jwt-cookie` server-auth examples, a dedicated thirdweb admin private key and either a thirdweb client ID or secret key
- Optional: an [Alchemy API key](https://dashboard.alchemy.com/) for the RPC demo

## Quick start

```bash
git clone https://github.com/Horlabrainmoore/thirdweb-auth-next.git
cd thirdweb-auth-next
pnpm install
cp .env.example .env.local
```

Edit `.env.local` and supply the values for the examples you intend to run. The auth pages use the domain where the app is running (for local development, typically `localhost:3000`). Run the environment checker for the complete server-auth examples:

```bash
pnpm check:env
```

Start the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The root page links to the included examples.

### Environment variables

| Variable | Required for | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_THIRDWEB_AUTH_DOMAIN` | Auth examples | App domain, e.g. `localhost:3000` or your deployed hostname. |
| `NEXT_PUBLIC_THIRDWEB_CLIENT_ID` | Browser/client usage | Obtain from the thirdweb dashboard. This value is public by design; configure allowed domains in the dashboard. |
| `THIRDWEB_SECRET_KEY` | Server-side thirdweb features, including chat | Keep private. Do not prefix with `NEXT_PUBLIC_`. |
| `THIRDWEB_ADMIN_PRIVATE_KEY` | `/connect-button` and `/jwt-cookie` server-auth examples | Use a dedicated key with no funds. Keep it private; never commit it. |
| `ALCHEMY_API_KEY` | Optional Alchemy RPC example | Only needed for the Alchemy integration. |

The `basic` example can use a client ID without a server secret/private key. The `check:env` command validates the full server-auth configuration; see `pnpm check:env -- --basic` to validate just the public-client setup. The `.env.example` contains variable names, not usable credentials.

For the standalone RPC demo:

```bash
cd alchemy-node-rpc
cp .env.example .env
# Add ALCHEMY_API_KEY to .env
npm install
npm run demo
```

## Useful commands

```bash
pnpm dev         # Start Next.js in development mode
pnpm build       # Create a production build
pnpm start       # Serve the production build
pnpm typecheck   # Run TypeScript without emitting files
pnpm check:env   # Validate full server-auth environment settings
```

## Security notes

- Never commit `.env`, `.env.local`, API secrets, or private keys. Rotate credentials immediately if they are exposed.
- `NEXT_PUBLIC_*` values are included in browser bundles. Never put secrets in these variables.
- Use a dedicated admin signing key and protect it with your hosting provider’s secret manager.
- Do not use the demo configuration as a substitute for a security review. Add appropriate cookie attributes, origin/CSRF controls, rate limiting, monitoring, and authorization checks for your application.
- The chat endpoint can invoke thirdweb AI tools. Review the available tools and their execution behavior before exposing it publicly.

## Contributing

Bug reports, documentation fixes, and improvements are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md) before opening an issue or pull request. Please avoid posting secrets, private keys, or sensitive account information in issues.

## Documentation

- [thirdweb Auth](https://portal.thirdweb.com/auth)
- [thirdweb React SDK](https://portal.thirdweb.com/react)
- [thirdweb documentation](https://portal.thirdweb.com/)
- [Next.js documentation](https://nextjs.org/docs)

## Acknowledgements

This project is based on the [thirdweb-example/thirdweb-auth-next](https://github.com/thirdweb-example/thirdweb-auth-next) example and extends it with additional demonstrations. See the upstream project for its original context.
