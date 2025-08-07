import { getPaginatedUsers } from "@/actions";
import { Title } from "@/components";
import { redirect } from "next/navigation";
import UsersTable from "./ui/UsersTable";

export default async function UsersPage() {

    const { success, users = [] } = await getPaginatedUsers();


    if (!success) {
        redirect('/auth/login');
    }


    return (
        <>
            <Title title="Lista Usuarios" />

            <div className="mb-10">
                <UsersTable users={users} />
            </div>
        </>
    );
}