"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { unauthenticatedAction } from "@/lib/safe-action";
import { registerUserService } from "@/services/users.service";
import { setSession } from "@/lib/auth";
import { afterLoginUrl } from "@/app-config";

export const signUpAction = unauthenticatedAction
  .createServerAction()
  .input(
    z.object({
      username: z.string().min(3, "Username must be at least 3 characters"),
      password: z.string().min(8, "Password must be at least 8 characters"),
    }),
  )
  .handler(async ({ input }) => {
    const session = await registerUserService(input.username, input.password);
    await setSession(session);
    redirect(afterLoginUrl);
  });
