export const env = {
  JWT_SECRET: process.env.JWT_SECRET!,
  HOST_NAME: process.env.HOST_NAME ?? "http://localhost:3000",
  NODE_ENV: process.env.NODE_ENV ?? "development",
} as const;
