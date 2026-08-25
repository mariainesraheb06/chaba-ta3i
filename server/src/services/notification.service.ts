// server/src/services/notification.service.ts
import { prisma } from "../lib/prisma.js";

export async function createNotification(userId: string, type: string, message: string) {
  await prisma.notification.create({
    data: { userId, type, message },
  });
}
