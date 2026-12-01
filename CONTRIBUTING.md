# Contributing

Thanks for considering a contribution to Thirdweb Auth + Next.js. Bug reports, documentation improvements, and focused code changes are welcome.

## Before you start

- Search existing issues and pull requests to avoid duplicate work.
- For a substantial feature or behavior change, open an issue first to discuss scope.
- Never include API keys, private keys, wallet recovery phrases, real user data, or other secrets in an issue, commit, test fixture, or pull request.
- Be respectful and follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## Local development

1. Fork the repository and create a focused branch from `main`.
2. Install Node.js 20+ and pnpm, then run `pnpm install`.
3. Copy `.env.example` to `.env.local` and fill only the values needed for your change. Use test credentials and a dedicated, unfunded signing key.
4. Run the relevant checks:

   ```bash
   pnpm typecheck
   pnpm build
   ```

   For changes requiring server-side auth configuration, also run `pnpm check:env`.

5. Test the affected page or endpoint locally and describe what you tested in your pull request.

## Pull requests

- Keep each pull request focused and explain the motivation, behavior change, and any relevant trade-offs.
- Link related issues and include screenshots or a short recording for UI changes when useful.
- Update documentation and `.env.example` when configuration or setup changes. Do not put real credentials in either file.
- Add or update tests when practical. If the project does not have a test for the change, explain the manual verification performed.
- Keep dependencies and lockfiles consistent when changing dependencies.
- Ensure TypeScript checks and the production build pass.

The maintainers may request changes or close contributions that are out of scope, unsafe, or insufficiently documented. Opening a pull request does not guarantee acceptance.

## Reporting security issues

Do not report vulnerabilities in public issues. Use GitHub's **Report a vulnerability** option on the repository's Security tab, if available. If private reporting is unavailable, contact the repository maintainers privately before disclosing details publicly. Include only the information needed to reproduce and assess the issue; never include active credentials or user secrets.
