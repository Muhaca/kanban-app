import { HelpCircle, User2 } from "lucide-react";
import Link from "next/link";
import { FormCreateBoard } from "@/components/modals/form-create-board";
import { Board } from "@/types/board";

interface BoardListProps {
    data: Board[];
}

export const BoardList = ({ data }: BoardListProps) => {
    return (
        <FormCreateBoard>
            <div className="space-y-4">
                <div className="flex items-center font-semibold text-lg text-neutral-700">
                    <User2 className="h-6 w-6 mr-2" />
                    Your Boards
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {data.map((board) => (
                        <Link
                            key={board.id}
                            href={`/board/${board.id}`}
                            className="group relative aspect-video bg-no-repeat bg-center bg-cover bg-sky-700 rounded-sm h-full w-full p-2 overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition" />
                            <p className="relative font-semibold text-white">
                                {board.title}
                            </p>
                        </Link>
                    ))}

                    {/* Tombol Create Board */}
                    <div
                        role="button"
                        className="aspect-video relative h-full w-full bg-muted rounded-sm flex flex-col gap-y-1 items-center justify-center hover:opacity-75 transition"
                    >
                        <p className="text-sm">Create new board</p>
                        <span className="text-xs">5 remaining</span> {/* Limit gratisan ala Trello */}
                        <HelpCircle className="absolute bottom-2 right-2 h-[14px] w-[14px]" />
                    </div>
                </div>
            </div>
        </FormCreateBoard>
    );
};