#!/usr/bin/env node
import { readFileSync, existsSync } from "node:fs";

// Read local env files without overriding values already supplied by the shell/CI.
for (const file of [".env", ".env.local"]) {
  if (!existsSync(file)) continue;
  const lines = readFileSync(file, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const match = line.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!match || Object.hasOwn(process.env, match[1])) continue;
    let value = match[2].trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    } else {
      value = value.replace(/\s+#.*$/, "").trim();
    }
    process.env[match[1]] = value;
  }
}

const basicOnly = process.argv.includes("--basic");
const errors = [];
const get = (name) => process.env[name]?.trim() ?? "";
const domain = get("NEXT_PUBLIC_THIRDWEB_AUTH_DOMAIN");
const clientId = get("NEXT_PUBLIC_THIRDWEB_CLIENT_ID");
const secretKey = get("THIRDWEB_SECRET_KEY");
const adminPrivateKey = get("THIRDWEB_ADMIN_PRIVATE_KEY").replace(/^0x/i, "");

if (!domain) {
  errors.push("NEXT_PUBLIC_THIRDWEB_AUTH_DOMAIN is required (for local development, use localhost:3000).");
} else {
  try {
    const parsed = new URL(/^[a-z][a-z\d+.-]*:\/\//i.test(domain) ? domain : `https://${domain}`);
    if (!parsed.hostname || parsed.pathname !== "/" || parsed.search || parsed.hash) {
      errors.push("NEXT_PUBLIC_THIRDWEB_AUTH_DOMAIN must be a hostname, optionally with a port, and must not include a path.");
    }
  } catch {
    errors.push("NEXT_PUBLIC_THIRDWEB_AUTH_DOMAIN must be a valid hostname, such as localhost:3000.");
  }
}

if (!clientId) {
  errors.push("NEXT_PUBLIC_THIRDWEB_CLIENT_ID is required for browser/client usage.");
}

if (!basicOnly) {
  if (!secretKey) {
    errors.push("THIRDWEB_SECRET_KEY is required for the full server-auth setup (or provide it through your host's secret manager).");
  }
  if (!adminPrivateKey) {
    errors.push("THIRDWEB_ADMIN_PRIVATE_KEY is required for /connect-button and /jwt-cookie server-auth examples.");
  } else if (!/^[0-9a-fA-F]{64}$/.test(adminPrivateKey)) {
    errors.push("THIRDWEB_ADMIN_PRIVATE_KEY must be 32-byte hex (64 characters), optionally prefixed with 0x.");
  }
}

if (errors.length) {
  console.error(`Environment validation failed (${basicOnly ? "basic" : "full"} mode):`);
  for (const error of errors) console.error(`- ${error}`);
  console.error("Copy .env.example to .env.local and set the values required by the examples you are using.");
  process.exitCode = 1;
} else {
  console.log(`Environment validation passed (${basicOnly ? "basic" : "full"} mode).`);
  if (basicOnly) console.log("Server-auth examples and thirdweb AI chat may still require additional server-side credentials.");
}
