// export const dynamic = "force-dynamic";

// import { getBoards } from "@/lib/board-service";
// import { auth } from "@clerk/nextjs/server";
// import { BoardList } from "./_components/board-list";
// import { redirect } from "next/navigation";

// const OrganizationIdPage = async ({
//     params
// }: {
//     params: { organizationId: string }
// }) => {
//     const { orgId } = await auth(); // Pastikan orgId dari Clerk ada

//     if (!orgId) {
//         return redirect("/select-org");
//     }

//     // const boards = await getBoards(orgId);

//     return (
//         <div className="w-full mb-20">
//             {/* <BoardList data={boards} /> */}
//         </div>
//     );
// };

// export default OrganizationIdPage;

export const dynamic = "force-dynamic";

import { db } from "@/lib/db.server";
import { auth } from "@clerk/nextjs/server";


const OrganizationIdPage = async () => {
    const { orgId } = await auth();

    // Coba ganti findMany dengan query yang sangat simpel
    const boards = await db.$queryRaw`SELECT 1`;

    return (
        <div>
            Test Connection Success
        </div>
    );
};

export default OrganizationIdPage;