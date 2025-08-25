import ky from "ky";
import { env } from "@/env";

export const api = ky.create({
  prefixUrl: env.NEXT_PUBLIC_API_BASE_URL,
  retry: { limit: 2 },
  hooks: {
    beforeRequest: [
      async (request) => {
        // Example: attach auth header from cookie/localStorage if needed
        // const token = Cookies.get('token');
        // if (token) request.headers.set('Authorization', `Bearer ${token}`);
        request.headers.set("Accept", "application/json");
      },
    ],
  },
});

export type ApiResult<T> = { success: true; data: T } | { success: false; error: string };

