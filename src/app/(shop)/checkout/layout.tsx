import { auth } from "@/auth.config";
import { redirect } from "next/navigation";

export default async function CkeckoutLayout({ children }: { children: React.ReactNode; }) {

    const session = await auth();
        //console.log("Session in ProfilePage:", session);
    
        if (!session?.user) {
            redirect("/");
        }

    return (
        <>
            {children}
        </>
    );
}