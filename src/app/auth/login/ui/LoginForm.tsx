"use client";

import { authenticate } from "@/actions";
import clsx from "clsx";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { IoInformationOutline } from "react-icons/io5";



const LoginForm = () => {

	const router = useRouter();
	const [authStatus, formAction, isPending] = useActionState(authenticate, undefined);
	//console.log("Estado del formulario:", { authStatus, formAction, isPending });




	useEffect(() => {
		if (authStatus === 'Success') {
			router.replace('/');
			//window.location.replace('/');	// Redirige a la página de inicio, haciendo un refresh completo de la página
		}

	}, [authStatus]);	// eslint-disable-line react-hooks/exhaustive-deps






	const getErrorMessage = (status?: string) => {
		if (!status || status === 'Success') return null;
		if (status === 'CredentialsSignin') return 'Credenciales inválidas. Verifica tu correo y contraseña.';
		return 'Ocurrió un error. Intenta nuevamente.';
	};


	return (
		<form action={formAction} className="flex flex-col">
			<label htmlFor="email">Correo electrónico</label>
			<input
				className="px-5 py-2 border bg-gray-200 rounded mb-5"
				type="email"
				name="email"
			/>


			<label htmlFor="password">Contraseña</label>
			<input
				className="px-5 py-2 border bg-gray-200 rounded mb-5"
				type="password"
				name="password"
			/>


			<button
				type="submit"
				className={
					clsx(
						!isPending ? 'btn-primary' : 'btn-disabled'
					)}
				disabled={isPending}>
				Ingresar
			</button>

			{getErrorMessage(authStatus) && (
				<div className="flex items-center justify-center border border-red-700 p-2 rounded mt-3">
					<IoInformationOutline className="h-5 w-5 text-red-700" />
					<p className="text-sm text-red-700 ml-2">{getErrorMessage(authStatus)}</p>
				</div>
			)}

			{/* divisor l ine */}
			<div className="flex items-center my-5">
				<div className="flex-1 border-t border-gray-500"></div>
				<div className="px-2 text-gray-800">O</div>
				<div className="flex-1 border-t border-gray-500"></div>
			</div>

			<Link
				href="/auth/new-account"
				className="btn-secondary text-center">
				Crear una nueva cuenta
			</Link>
		</form>
	)
}

export default LoginForm;