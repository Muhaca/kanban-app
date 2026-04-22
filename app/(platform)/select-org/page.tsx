import { OrganizationList } from "@clerk/nextjs";

export default function CreateOrganizationPage() {
    return (
        <div className="flex items-center justify-center h-full pt-20">
            <OrganizationList
                hidePersonal
                afterCreateOrganizationUrl="/organization/:id"
                afterSelectOrganizationUrl="/organization/:id"
            />
        </div>
    );
}