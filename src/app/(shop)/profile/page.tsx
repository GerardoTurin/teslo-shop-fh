import { auth } from "@/auth.config";
import { Title } from "@/components";
import { redirect } from "next/navigation";

const ProfilePage = async () => {

    const session = await auth();
    //console.log("Session in ProfilePage:", session);

    if (!session?.user) {
        redirect("/");
    }


    return (
        <div>
            <Title
                title="Perfil"
                subtitle="View and edit your profile information"
            />

            {
                session?.user ? (
                    <div className="text-center">
                        <h2 className="text-2xl font-bold mb-4">Welcome, {session.user.name}!</h2>
                        <p className="text-gray-600">Email: {session.user.email}</p>
                        <p className="text-gray-600">Rol: {session.user.role}</p>
                        {/* Add more user information as needed */}
                    </div>
                ) : (
                    <p className="text-red-500">You are not logged in.</p>
                )
            }

        </div>
    )
}

export default ProfilePage;