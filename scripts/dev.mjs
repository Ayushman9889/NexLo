import { spawn } from "node:child_process";
import path from "node:path";

const nextArgs = ["dev", ...process.argv.slice(2)];
const nextBin = path.resolve(
  process.cwd(),
  "node_modules",
  "next",
  "dist",
  "bin",
  "next"
);

const child = spawn(process.execPath, [nextBin, ...nextArgs], {
  stdio: ["inherit", "pipe", "inherit"],
  env: process.env,
});

let baseUrl = "http://localhost:3000";
let warmingStarted = false;

const WARM_TARGETS = [
  { path: "/", method: "GET" },
  { path: "/api/shops", method: "GET" },
  { path: "/map", method: "GET" },
  { path: "/saved", method: "GET" },
  { path: "/partner", method: "GET" },
  { path: "/partner/dashboard", method: "GET" },
  { path: "/partner/register", method: "GET" },
  { path: "/signin", method: "GET" },
  { path: "/signup", method: "GET" },
  { path: "/shop/gupta-super-kirana", method: "GET" },
  { path: "/api/products/0", method: "PATCH", body: "{}" },
  { path: "/api/products", method: "POST", body: "{}" },
  { path: "/api/updates", method: "POST", body: "{}" },
  { path: "/api/upload", method: "POST", formData: true },
];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function warmTarget(target) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const headers = target.body
        ? { "Content-Type": "application/json" }
        : undefined;
      const body = target.formData ? new FormData() : target.body;
      const res = await fetch(`${baseUrl}${target.path}`, {
        method: target.method,
        headers,
        body,
      });
      if (res.status < 500) {
        return true;
      }
    } catch {
      // retry if dev server is still settling
    }
    await sleep(300);
  }
  return false;
}

async function warmRoutes() {
  for (const target of WARM_TARGETS) {
    if (child.killed || child.exitCode !== null) return;
    await warmTarget(target);
  }
  console.log(`[nexlo-dev] All routes pre-warmed and ready at ${baseUrl}`);
}

const ansiPattern = new RegExp(`${String.fromCharCode(27)}\\[[0-9;]*m`, "g");

let lineBuffer = "";
child.stdout.on("data", (chunk) => {
  process.stdout.write(chunk);
  lineBuffer += chunk.toString("utf-8");
  const lines = lineBuffer.split(/\r?\n/);
  lineBuffer = lines.pop() ?? "";

  for (const line of lines) {
    const clean = line.replace(ansiPattern, "");
    const urlMatch = clean.match(/Local:\s+(https?:\/\/[^\s]+)/);
    if (urlMatch) {
      baseUrl = urlMatch[1].replace(/\/$/, "");
    }
    if (!warmingStarted && /Ready in/i.test(clean)) {
      warmingStarted = true;
      void warmRoutes();
    }
  }
});

const shutdown = () => {
  if (!child.killed && child.exitCode === null) {
    child.kill();
  }
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

child.on("exit", (code) => {
  process.exit(code ?? 0);
});
