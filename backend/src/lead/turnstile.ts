export interface TurnstileEnv {
  TURNSTILE_SECRET?: string;
  NODE_ENV?: string;
  [key: string]: string | undefined;
}

export async function verifyTurnstile(
  token: string,
  ip: string | null,
  env: TurnstileEnv = process.env
): Promise<boolean> {
  const secret = env.TURNSTILE_SECRET;
  if (!secret) {
    return env.NODE_ENV !== "production";
  }

  // Cloudflare official dummy test secret bypass for local/CI verification
  if (secret.startsWith("1x0000000000000000000000000000000") && env.NODE_ENV !== "production") {
    return token.length > 0;
  }

  try {
    const body = new URLSearchParams({ secret, response: token });
    if (ip) body.set("remoteip", ip);

    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
    });
    if (!res.ok) return false;
    const data = (await res.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}
