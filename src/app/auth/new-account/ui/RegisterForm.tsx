"use client";

import { loginUser, registerUser } from "@/actions";
import clsx from "clsx";
import Link from "next/link";
//import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form"


type FormInputs = {
    name: string;
    email: string;
    password: string;
}


const RegisterForm = () => {

    //const router = useRouter();

    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const { register, handleSubmit, formState: { errors } } = useForm<FormInputs>();

    const onSubmit: SubmitHandler<FormInputs> = async (data) => {
        setErrorMessage(null);  // Reset error message
        const { name, email, password } = data;
        
        // Server action to register the user
        const resp = await registerUser(name, email, password);

        if ( !resp?.success ) {
            setErrorMessage(resp?.message);
            return;
        }

        console.log({resp});
        await loginUser(email.toLowerCase(), password);  // Automatically log in the user after registration
        //router.push("/");
        window.location.replace("/");  // Redirect to home page after successful registration and login
    }



    return (
        <form className="flex flex-col" onSubmit={ handleSubmit(onSubmit) }>

            <label htmlFor="name">Nombre</label>
            <input
                className={
                    clsx(
                        "px-5 py-2 border bg-gray-200 rounded mb-5",
                        errors.name && "border-red-500"
                    )
                }
                type="text"
                autoFocus
                {...register("name", { required: true })}  // Registering the input with react-hook-form
            />
            { errors.name && <span className="text-red-500 mb-3">* El nombre es obligatorio</span> }


            <label htmlFor="email">Correo Electrónico</label>
            <input
                className={
                    clsx(
                        "px-5 py-2 border bg-gray-200 rounded mb-5",
                        errors.email && "border-red-500"
                    )
                }
                type="email"
                {...register("email", { required: true, pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/ })}  // Registering the input with react-hook-form and adding a regex pattern for email validation
            />
            { errors.email && <span className="text-red-500 mb-3">El correo electrónico es obligatorio y debe ser válido</span> }


            <label htmlFor="password">Contraseña</label>
            <input
                className={
                    clsx(
                        "px-5 py-2 border bg-gray-200 rounded mb-5",
                        errors.password && "border-red-500"
                    )
                }
                type="password"
                {...register("password", { required: true })}  // Registering the input with react-hook-form
            />
            { errors.password && <span className="text-red-500 mb-3">La contraseña es obligatoria</span> }

            <button
                className="btn-primary"
            >
                Crear Cuenta
            </button>


            {
                errorMessage && (
                    <span className="text-red-500 mt-3">
                        {errorMessage}
                    </span>
                )
            }


            {/* divisor l ine */}
            <div className="flex items-center my-5">
                <div className="flex-1 border-t border-gray-500"></div>
                <div className="px-2 text-gray-800">O</div>
                <div className="flex-1 border-t border-gray-500"></div>
            </div>

            <Link
                href="/auth/login"
                className="btn-secondary text-center">
                Ingresar
            </Link>

        </form>
    )
}

export default RegisterForm;