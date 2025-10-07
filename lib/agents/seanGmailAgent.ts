import { hostedMcpTool, Agent, AgentInputItem, Runner } from "@openai/agents";

const mcp = hostedMcpTool({
  serverLabel: "gmail",
  allowedTools: [
    "batch_read_email",
    "get_profile",
    "get_recent_emails",
    "read_email",
    "search_email_ids",
    "search_emails",
  ],
  authorization: process.env.GMAIL_MCP_AUTH ?? "",
  connectorId: "connector_gmail",
  // For development/testing change this to "never" so the agent will call tools
  // immediately. In production you may want "always" or server-side approval flows.
  requireApproval: "never",
});

const seanGmailAgent = new Agent({
  name: "Sean Gmail agent",
  instructions: "You are a helpful assistant.",
  model: "gpt-4",
  tools: [mcp],
  modelSettings: {
    temperature: 0.2,
    topP: 1,
    maxTokens: 2048,
    store: true,
  },
});

type WorkflowInput = { input_as_text: string };

export async function runWorkflow(workflow: WorkflowInput) {
  const conversationHistory: AgentInputItem[] = [
    {
      role: "user",
      content: [
        {
          type: "input_text",
          text: workflow.input_as_text,
        },
      ],
    },
  ];

  const runner = new Runner({
    traceMetadata: {
      __trace_source__: "agent-builder",
      workflow_id:
        "wf_68e504c805588190a7dedcdcb0fe86720e30df775d8f7825",
    },
  });

  const result = await runner.run(seanGmailAgent, [...conversationHistory]);
  // Log a concise summary to help debug tool calls and responses in dev
  try {
    // eslint-disable-next-line no-console
    console.info("runWorkflow result summary", {
      finalOutputPresent: Boolean((result as any).finalOutput),
      resultShallow: JSON.parse(JSON.stringify(result ?? {})),
    });
  } catch (e) {
    // ignore logging errors
  }

  return {
    output_text: result.finalOutput ?? "",
    raw: result,
  };
}
