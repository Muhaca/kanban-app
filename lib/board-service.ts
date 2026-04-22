import { db } from "@/lib/db.server";

export const getBoards = async (orgId: string) => {
    // Tambahkan pengecekan ini untuk memastikan tidak bocor ke client
    if (typeof window !== "undefined") {
        return [];
    }

    return await db.board.findMany({
        where: { orgId },
        orderBy: { createdAt: "desc" }
    });
};