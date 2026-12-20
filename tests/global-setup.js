import { spawn } from "node:child_process";
import path from "node:path";

const PORT = 3100;
const BASE_URL = `http://localhost:${PORT}`;
const STARTUP_TIMEOUT_MS = 30_000;

async function isServerUp() {
  try {
    await fetch(BASE_URL, { signal: AbortSignal.timeout(1000) });
    return true;
  } catch {
    return false;
  }
}

async function waitForServer(server) {
  const deadline = Date.now() + STARTUP_TIMEOUT_MS;

  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(`O servidor encerrou com código ${server.exitCode}.`);
    }
    if (await isServerUp()) return;
    await new Promise((resolve) => setTimeout(resolve, 250));
  }

  throw new Error(`O servidor não respondeu em ${STARTUP_TIMEOUT_MS} ms.`);
}

export default async function setup({ provide }) {
  if (await isServerUp()) {
    throw new Error(
      `A porta ${PORT} já está em uso. Libere-a antes de rodar os testes.`,
    );
  }

  const nextBin = path.join(process.cwd(), "node_modules/next/dist/bin/next");
  const server = spawn(
    process.execPath,
    [nextBin, "start", "-p", String(PORT)],
    {
      stdio: ["ignore", "ignore", "inherit"],
    },
  );

  try {
    await waitForServer(server);
  } catch (error) {
    server.kill();
    throw error;
  }

  provide("baseUrl", BASE_URL);

  return async function teardown() {
    if (server.exitCode !== null) return;

    const exited = new Promise((resolve) => server.once("exit", resolve));
    server.kill("SIGTERM");
    await exited;
  };
}
