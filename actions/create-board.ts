"use server"; // WAJIB DI BARIS 1

import { db } from "@/lib/db.server";
import { revalidatePath } from "next/cache";

export async function createBoard(formData: FormData) {
    const title = formData.get("title") as string;

    // Logika database AMAN di sini karena ini Server Action
    await db.board.create({
        data: {
            title,
            orgId: "temp-123", // Ganti dengan orgId asli nanti, 
            userId: "1",
        }
    });

    revalidatePath("/organization/temp-123");
}