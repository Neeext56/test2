const { execSync } = require("child_process");

const port = process.argv[2] || "3000";

try {
  const pids = execSync(`lsof -ti:${port}`, { encoding: "utf8" })
    .trim()
    .split("\n")
    .filter(Boolean);

  for (const pid of pids) {
    try {
      process.kill(Number(pid), "SIGTERM");
      console.log(`[dev] Stopped old process ${pid} on port ${port}`);
    } catch {
      // process may have already exited
    }
  }

  if (pids.length) {
    // Give the OS a moment to release the port
    execSync("sleep 0.5");
  }
} catch {
  // No process was using the port
}
