import { createRequestHandler } from "react-router";

export interface RateLimitBinding {
  limit(options: { key: string }): Promise<{ success: boolean }>;
}

declare module "react-router" {
  export interface AppLoadContext {
    cloudflare: {
      env: Env;
      ctx: ExecutionContext;
    };
  }
}

export interface Env {
  APP_NAME: string;
  APP_URL: string;
  CONTACT_RECEIVER: string;
  CONTACT_SENDER: string;
  ZEPTO_API_TOKEN?: string;
  TURNSTILE_SECRET_KEY?: string;
  VITE_TURNSTILE_SITE_KEY?: string;
  VITE_PAYSTACK_PUBLIC_KEY?: string;
  CONTACT_LIMITER?: RateLimitBinding;
}

function withSecurityHeaders(response: Response): Response {
  const headers = new Headers(response.headers);
  if (!headers.has("X-Content-Type-Options")) {
    headers.set("X-Content-Type-Options", "nosniff");
  }
  if (!headers.has("X-Frame-Options")) {
    headers.set("X-Frame-Options", "DENY");
  }
  if (!headers.has("Referrer-Policy")) {
    headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  }
  if (!headers.has("Strict-Transport-Security")) {
    headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  }
  if (!headers.has("Permissions-Policy")) {
    headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  }
  if (!headers.has("Content-Security-Policy")) {
    headers.set(
      "Content-Security-Policy",
      [
        "default-src 'self'",
        "base-uri 'self'",
        "form-action 'self'",
        "frame-ancestors 'none'",
        "object-src 'none'",
        "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://js.paystack.co",
        "style-src 'self' 'unsafe-inline'",
        "font-src 'self' data:",
        "img-src 'self' data: https:",
        "frame-src https://challenges.cloudflare.com https://checkout.paystack.com",
        "connect-src 'self' https://challenges.cloudflare.com",
      ].join("; ")
    );
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

const serverBuildPromise = import("virtual:react-router/server-build");
const requestHandler = createRequestHandler(
  () => serverBuildPromise,
  import.meta.env.MODE
);

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext) {
    const url = new URL(request.url);
    const response = await requestHandler(request, {
      cloudflare: { env, ctx },
    });

    if (url.pathname === "/" || url.pathname.startsWith("/api/")) {
      const noStoreHeaders = new Headers(response.headers);
      noStoreHeaders.set("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
      noStoreHeaders.set("Pragma", "no-cache");
      return withSecurityHeaders(
        new Response(response.body, {
          status: response.status,
          statusText: response.statusText,
          headers: noStoreHeaders,
        })
      );
    }

    return withSecurityHeaders(response);
  },
} satisfies ExportedHandler<Env>;
