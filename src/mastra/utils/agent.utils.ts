import { Agent, AgentConfig, ToolsInput } from "@mastra/core/agent";

export class BaseAgent extends Agent {
  constructor(config: AgentConfig<string, ToolsInput, undefined, unknown>) {
    super({
      ...config,
    });
  }
}
