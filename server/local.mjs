import { spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

const binary = fileURLToPath(new URL("../../portfolio-local-ai/llama/llama-server.exe", import.meta.url));
const fullModel = fileURLToPath(new URL("../../portfolio-local-ai/portfolio-model.gguf", import.meta.url));
const compactModel = fileURLToPath(new URL("../../portfolio-local-ai/portfolio-small.gguf", import.meta.url));
const useFullModel = existsSync(fullModel);
const model = useFullModel ? fullModel : compactModel;
if (!existsSync(binary) || !existsSync(model)) {
  console.error("The local llama.cpp runtime and model are required in the portfolio-local-ai folder.");
  process.exit(1);
}

const localEnv = { ...process.env, ASSISTANT_PROVIDER: "local", LLAMA_API_KEY: randomBytes(32).toString("hex") };
const runtime = spawn(binary, [
  "--host", "127.0.0.1", "--port", "4181",
  "--model", model, "--alias", "portfolio-local", "--ctx-size", useFullModel ? "12288" : "8192",
  "--parallel", "2", "--threads", "8", "--n-gpu-layers", "0", "--reasoning", "off",
], { env: localEnv, stdio: "inherit", windowsHide: true });
const preview = spawn(process.execPath, [fileURLToPath(new URL("./preview.mjs", import.meta.url))], {
  env: localEnv, stdio: "inherit", windowsHide: true,
});

let stopping = false;
function stop(code) {
  if (stopping) return;
  stopping = true;
  process.exitCode = code;
  runtime.kill();
  preview.kill();
}
for (const child of [runtime, preview]) {
  child.on("error", (error) => { console.error(error.message); stop(1); });
  child.on("exit", (code) => { stop(code ?? 1); });
}
process.on("SIGINT", () => stop(0));
process.on("SIGTERM", () => stop(0));
