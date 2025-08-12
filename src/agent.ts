import "dotenv/config";
import {
  Agent,
  run,
  MCPServerStdio,
  createMCPToolStaticFilter,
} from "@openai/agents";

// 1) 허용할 MCP 툴 이름들
//   -> cloufia 소스의 server.tool("이_이름", ...)을 확인해서 정확히 채우세요.
//   -> 처음엔 ["add"]만 두고 점진적으로 추가해도 됩니다.
const ALLOWED_TOOLS = [
  "add",
  // "dockerBuild",
  // "ecrPush",
  // "ec2RollingUpdate",
  // "listKeyPairs",
  // "listSecurityGroups",
  // "setEc2Settings",
  // "generateSecurityGroup",
  // "generateDockerfile",
  // "generateEc2",
  // "httpCheck",
];

// 2) MCP STDIO 연결 (cloufia CLI를 서브프로세스로 스폰)
const mcp = new MCPServerStdio({
  command: "cloufia-mcp", // node_modules/.bin/cloufia-mcp 경로 사용
  // fullCommand: ["node", require.resolve("cloufia/dist/cli.js")], // 위가 안될 때 대안
  toolFilter: createMCPToolStaticFilter({ allowed: ALLOWED_TOOLS }),
  // env: { ...process.env, AWS_REGION: "ap-northeast-2" }, // MCP에 환경변수 전달이 필요하면
});
await mcp.connect();

// 3) 에이전트
const agent = new Agent({
  name: "Deploy Agent",
  instructions: "허용된 MCP 툴만 사용해 배포 단계를 수행하라.",
  mcpServers: [mcp],
});

// 4) 실행 함수 (외부에서 호출)
export async function runDeploy(userText: string) {
  const res = await run(agent, userText);
  return res.finalOutput;
}
