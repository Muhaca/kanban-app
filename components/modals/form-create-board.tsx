"use client";

import { useFormStatus } from "react-dom";
import { createBoard } from "@/actions/create-board";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

export const FormCreateBoard = ({ children }: { children: React.ReactNode }) => {
    const { pending } = useFormStatus();

    return (
        <Dialog>
            <DialogTrigger asChild>
                {children}
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Create board</DialogTitle>
                </DialogHeader>
                <form action={createBoard} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="title">Board Title</Label>
                        <Input
                            id="title"
                            name="title"
                            required
                            placeholder="Masukkan judul board..."
                            disabled={pending}
                        />
                    </div>
                    <Button disabled={pending} type="submit" className="w-full">
                        Create
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    );
};