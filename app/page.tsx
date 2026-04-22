import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-100">
      <h1 className="text-6xl font-bold text-neutral-800 mb-6">
        KanbanFlow
      </h1>
      <p className="text-xl text-neutral-400 mb-8 max-w-md text-center">
        Kelola proyekmu dengan mudah, cepat, dan terstruktur. Seperti Trello, tapi buatanmu sendiri.
      </p>
      <Button size="lg" asChild>
        <Link href="/sign-up">
          Get KanbanFlow for free
        </Link>
      </Button>
    </div>
  );
}