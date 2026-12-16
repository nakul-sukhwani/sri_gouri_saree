import { getServerConfig, handleLeadPost } from "@locallift/backend";

export async function POST(request: Request): Promise<Response> {
  const config = getServerConfig();
  return handleLeadPost(request, config, process.env);
}
