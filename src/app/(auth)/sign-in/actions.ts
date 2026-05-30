"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { unauthenticatedAction } from "@/lib/safe-action";
import { signInService } from "@/services/users.service";
import { setSession } from "@/lib/auth";
import { afterLoginUrl } from "@/app-config";

export const signInAction = unauthenticatedAction
  .createServerAction()
  .input(
    z.object({
      username: z.string().min(1, "Username is required"),
      password: z.string().min(1, "Password is required"),
    }),
  )
  .handler(async ({ input }) => {
    const session = await signInService(input.username, input.password);
    await setSession(session);
    redirect(afterLoginUrl);
  });
