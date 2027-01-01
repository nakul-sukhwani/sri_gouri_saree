import { getServerConfig, handleLeadPost } from "@locallift/backend";
import { appendEnquiry } from "@locallift/backend/admin";

export async function POST(request: Request): Promise<Response> {
  const config = getServerConfig();
  return handleLeadPost(request, config, process.env, {
    onEnquiry: async (lead) => {
      appendEnquiry(lead);
    },
  });
}
