"use client";

export function AirdropExample({ connectedAddress }: { connectedAddress?: string }) {
  const example = `import { defineChain, getContract } from "thirdweb";
import { airdropERC20 } from "thirdweb/extensions/erc20";

// Run this in a trusted server-side script, never in the browser.
// Configure Engine and load all credentials from a secret manager.
const recipients = [
  { amount: "1", recipient: "0x1f91EB653116A43413930c1df0CF5794fCc2D611" },
  { amount: "1", recipient: "0xA707E9650631800a635c629e9C8E5937b7277a08" },
  { amount: "1", recipient: "0xF1f466c973C197e5D9318F6241C2da31742d3d03" },
];

const tokenAddress = "0x6e238275023a2575136cf60f655b6b2c0c58b4ac";
const client = /* create a server-side thirdweb client */;
const contract = getContract({
  address: tokenAddress,
  chain: defineChain(84532), // Base Sepolia
  client,
});

const transaction = airdropERC20({
  contract,
  tokenAddress,
  contents: recipients,
});

const serverWallet = Engine.serverWallet({
  address: process.env.BACKEND_WALLET_ADDRESS,
  client,
  vaultAccessToken: process.env.ENGINE_VAULT_ACCESS_TOKEN,
});

// Submitting this enqueues an on-chain transaction. Review recipients,
// token, chain, amounts, and wallet permissions before enabling it.
const { transactionId } = await serverWallet.enqueueTransaction({ transaction });
console.log({ transactionId });`;

  return (
    <section className="asset-tool-page" aria-labelledby="airdrop-title">
      <header className="asset-tool-heading">
        <div>
          <span className="panel-kicker">THIRDWEB ENGINE · BASE SEPOLIA</span>
          <h2 id="airdrop-title">ERC-20 airdrop example</h2>
          <p>Server-side reference for an Engine-managed wallet. This page only displays code; it does not submit or enqueue a transaction.</p>
        </div>
        <span className="version-tag"><span className="version-dot" /> Testnet example</span>
      </header>
      <div className="asset-widget-surface" style={{ padding: 20 }}>
        <p><strong>Connected wallet:</strong> {connectedAddress ?? "Not connected"}</p>
        <p className="transfer-warning">
          The connected wallet shown above is not automatically used as the Engine server wallet. Verify the test token and every recipient on Base Sepolia. Never put an Engine vault access token or private key in browser code.
        </p>
        <pre style={{ overflowX: "auto", whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
          <code>{example}</code>
        </pre>
      </div>
      <p className="asset-tool-note">Example only. Do not use these sample addresses or token values on mainnet without independently verifying them.</p>
    </section>
  );
}
