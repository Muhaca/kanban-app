"use server";

import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db.server";

export async function createBoard(formData: FormData) {
    const { orgId, userId } = await auth();

    if (!orgId || !userId) {
        throw new Error("Unauthorized");
    }

    const title = formData.get("title") as string;

    try {
        await db.board.create({
            data: {
                title,
                orgId,
                userId: "1",
                // Tambahkan imageId/url nanti jika ingin pakai background Unsplash
            }
        });
    } catch (error) {
        return { error: "Gagal membuat board." };
    }

    revalidatePath(`/organization/${orgId}`);
}