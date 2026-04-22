"use server";

import { z } from "zod";

export const CreateBoard = z.object({
    title: z.string({
        error: (issue) =>
            issue.input === undefined
                ? "Judul wajib diisi"
                : "Judul harus berupa teks",
    }).min(3, {
        message: "Judul terlalu pendek (minimal 3 karakter)"
    }),
});