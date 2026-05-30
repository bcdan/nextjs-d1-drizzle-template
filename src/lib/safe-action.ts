import { createServerActionProcedure } from "zsa";
import { assertAuthenticated } from "@/lib/auth";
import { PublicError } from "@/services/errors";
import { env } from "@/env";

function shapeErrors({ err }: { err: unknown }) {
  const isPublicError = err instanceof PublicError;
  const isDev = env.NODE_ENV === "development";

  if (isPublicError || isDev) {
    console.error(err);
    return {
      code: "ERROR",
      message: isDev && !isPublicError
        ? `DEV ONLY - ${(err as Error).message}`
        : (err as Error).message,
    };
  }

  return { code: "ERROR", message: "Something went wrong" };
}

export const authenticatedAction = createServerActionProcedure()
  .experimental_shapeError(shapeErrors)
  .handler(async () => {
    const user = await assertAuthenticated();
    return { user };
  });

export const unauthenticatedAction = createServerActionProcedure()
  .experimental_shapeError(shapeErrors)
  .handler(async () => ({}));
