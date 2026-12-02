/**
 * Used by start-dev.cmd: waits until the API and the website both answer,
 * then opens the site in the default browser. Gives up after 2 minutes.
 */
import { spawn } from 'node:child_process';

const site = process.argv[2] ?? 'http://localhost:5173';
const api = process.argv[3] ?? 'http://localhost:4000/api/v1/health';
const deadline = Date.now() + 120_000;

const ok = async (url) => {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(2000) });
    return res.ok;
  } catch {
    return false;
  }
};

while (Date.now() < deadline) {
  if ((await ok(api)) && (await ok(site))) {
    console.log(
      `\n  MediCare Hastanesi is ready: ${site}\n  (Keep this window open. Close it to stop the site.)\n`,
    );
    spawn('cmd.exe', ['/c', 'start', '', site], { detached: true, stdio: 'ignore' }).unref();
    process.exit(0);
  }
  await new Promise((resolve) => setTimeout(resolve, 700));
}
console.error(
  `\n  The site did not start within 2 minutes. Read the messages above for the error.\n`,
);
process.exit(1);
