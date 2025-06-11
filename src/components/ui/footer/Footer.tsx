import { titleFonts } from "@/config/fonts";
import Link from "next/link";

const Footer = () => {
    return (
        <div className="flex w-full justify-center text-xs mb-10">
            <Link href="/" className="mx-2">
                <span className={`${titleFonts.className} antialiased font-bold`}>
                    Teslo 
                </span>
                <span>| Shop </span>
                <span>© {new Date().getFullYear()}</span>
            </Link>


            <Link href="/" className="mx-2">
                Terminos y Condiciones
            </Link>
            <Link href="/" className="mx-2">
                Privacidad
            </Link>

        </div>
    )
}

export default Footer;