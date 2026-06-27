export interface McpProxyAuth {
  authenticatedFetch(url: string, init?: RequestInit): Promise<Response>;
  refreshAccessToken(): Promise<unknown>;
}

export interface McpProxyToolCallApprovalInput {
  targetId: string;
  toolName: string;
  requestId?: unknown;
}

export type McpProxyToolCallApprovalDecision =
  | { action: "allow"; afterForward?: () => Promise<void> }
  | { action: "deny"; code: number; message: string };

export type McpProxyToolCallApprovalHandler = (
  input: McpProxyToolCallApprovalInput,
) => Promise<McpProxyToolCallApprovalDecision>;

export interface McpProxyRegisterOptions {
  toolCallApprovalHandler?: McpProxyToolCallApprovalHandler;
}
