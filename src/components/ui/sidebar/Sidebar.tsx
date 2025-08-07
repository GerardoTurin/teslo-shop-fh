/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import { logout } from "@/actions";
import { useUiStore } from "@/store";
import clsx from "clsx";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { IoCloseOutline, IoLogInOutline, IoLogOutOutline, IoPeopleOutline, IoPersonOutline, IoSearchOutline, IoShirtOutline, IoTicketOutline } from "react-icons/io5";
import { useEffect } from "react";

const Sidebar = () => {

    const isSideMenuOpen = useUiStore(state => state.isSideMenuOpen);
    const closeSideMenu = useUiStore(state => state.closeSideMenu);

    const { data: session, update } = useSession()

    const isAuthenticated = !!session?.user; // !!: convierte en booleano y  retorna true si hay un usuario autenticado
    const isAdminRole = (session?.user.role === 'admin'); // Verifica si el usuario es admin

    useEffect(() => {
        update()
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    return (
        <div>

            {/* Background Black */}
            {isSideMenuOpen && (
                <div
                    className="fixed top-0 left-0 w-screen h-screen bg-black opacity-30 z-10"
                />
            )}

            {/* Blur */}
            {
                isSideMenuOpen && (
                    <div
                        className="fade-in fixed top-0 left-0 w-screen h-screen backdrop-filter backdrop-blur-sm z-10"
                        onClick={closeSideMenu}
                    />
                )
            }


            {/* Side Menu */}
            <nav className={
                clsx(
                    "fixed p-5 top-0 right-0 w-[500px] h-screen bg-white z-20 shadow-2xl transform transition-all duration-300",
                    !isSideMenuOpen ? "translate-x-full" : "translate-x-0"
                )
            }>
                <IoCloseOutline
                    size={30}
                    className="absolute top-5 right-5 cursor-pointer text-gray-600 hover:text-gray-800"
                    onClick={closeSideMenu}
                />
                <div className="relative mt-14">
                    <IoSearchOutline size={20} className="absolute top-2 left-2" />
                    <input
                        type="text"
                        placeholder="Buscar..."
                        className="w-full pl-10 py-1 pr-10 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>





                {/* Menu */}
                {
                    isAuthenticated && (
                        <>
                            <Link
                                href="/profile"
                                onClick={closeSideMenu}
                                className="flex items-center mt-10 p-2 hover:bg-gray-100 rounded transition-all duration-200">
                                <IoPersonOutline size={30} />
                                <span className=" ml-3 text-xl font-semibold">Perfil</span>
                            </Link>

                            <Link
                                href="/orders"
                                onClick={closeSideMenu}
                                className="flex items-center mt-10 p-2 hover:bg-gray-100 rounded transition-all duration-200">
                                <IoTicketOutline size={30} />
                                <span className=" ml-3 text-xl font-semibold">Ordenes</span>
                            </Link>

                            <button
                                className="flex items-center w-full mt-10 p-2 hover:bg-gray-100 rounded transition-all duration-200"
                                onClick={() => logout()}
                            >
                                <IoLogOutOutline size={30} />
                                <span className=" ml-3 text-xl font-semibold">Salir</span>
                            </button>
                        </>
                    )
                }

                {
                    !isAuthenticated && (
                        <Link
                            href="/auth/login"
                            onClick={closeSideMenu}
                            className="flex items-center mt-10 p-2 hover:bg-gray-100 rounded transition-all duration-200"
                        >
                            <IoLogInOutline size={30} />
                            <span className=" ml-3 text-xl font-semibold">Ingresar</span>
                        </Link>
                    )
                }

                {
                    isAdminRole && (
                        <>
                            {/* Line Separator */}
                            <div className="w-full h-px border-t border-gray-200 my-10" />
                            <Link
                                href="/admin/products"
                                onClick={closeSideMenu}
                                className="flex items-center mt-10 p-2 hover:bg-gray-100 rounded transition-all duration-200">
                                <IoShirtOutline size={30} />
                                <span className=" ml-3 text-xl font-semibold">Productos</span>
                            </Link>

                            <Link
                                href="/admin/orders"
                                onClick={closeSideMenu}
                                className="flex items-center mt-10 p-2 hover:bg-gray-100 rounded transition-all duration-200">
                                <IoTicketOutline size={30} />
                                <span className=" ml-3 text-xl font-semibold">Ordenes</span>
                            </Link>

                            <Link
                                href="/admin/users"
                                onClick={closeSideMenu}
                                className="flex items-center mt-10 p-2 hover:bg-gray-100 rounded transition-all duration-200">
                                <IoPeopleOutline size={30} />
                                <span className=" ml-3 text-xl font-semibold">Usuarios</span>
                            </Link>
                        </>
                    )
                }
            </nav>

        </div>
    )
}

export default Sidebar;