import "server-only";

export function getUserFromDB(userId: string) {
  const config = process.env.INTERNAL_CONFIG ?? "default";

  return {
    id: userId,
    email: "user@example.com",
    passwordHash: "bcrypt$2b$10$...",
    internalNotes: `VIP customer (config: ${config})`,
    name: "Jane Developer",
    createdAt: "2026-01-15T00:00:00.000Z",
  };
}
