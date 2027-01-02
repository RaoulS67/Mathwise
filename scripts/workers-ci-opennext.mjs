import { execSync } from "node:child_process";

const inOpenNextBuild = process.env.NEXT_PRIVATE_STANDALONE === "true";
const inWorkersCi = process.env.WORKERS_CI === "1";

// Workers CI often runs `npm run build`. OpenNext needs a standalone Next.js
// build first, then writes `.open-next/worker.js` for Wrangler.
if (inWorkersCi && !inOpenNextBuild) {
  execSync("npx opennextjs-cloudflare build", { stdio: "inherit" });
} else {
  execSync("next build", { stdio: "inherit" });
}
