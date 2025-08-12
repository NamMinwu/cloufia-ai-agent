import { runDeploy } from "./agent.js";

const prompt = process.argv.slice(2).join(" ") || "add 2 + 3 해줘";
runDeploy(prompt)
  .then((out) => {
    console.log("\n=== RESULT ===\n", out);
    process.exit(0);
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
