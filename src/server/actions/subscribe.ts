"use server";
import { z } from "zod";
import { actionClient } from "@/server/actions/safeClient";

const subscribeSchema = z.object({
  email: z.string().email(),
});

export const subscribeAction = actionClient
  .schema(subscribeSchema)
  .action(async ({ parsedInput: { email } }) => {
    // Simulate async side effect (e.g., store in DB or call API)
    await new Promise((r) => setTimeout(r, 300));
    return { message: `Subscribed: ${email}` };
  });

export type SubscribeOutput = Awaited<ReturnType<typeof subscribeAction>>;
