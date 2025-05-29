'use client';

import { titleFonts } from '@/config/fonts';
import { useUiStore } from '@/store';
import Link from 'next/link';
import React from 'react'
import { IoCartOutline, IoSearchOutline } from 'react-icons/io5';

const TopMenu = () => {

    const isSideMenuOpen = useUiStore(state => state.isSideMenuOpen);
    const closeSideMenu = useUiStore(state => state.closeSideMenu);

    return (
        <nav className="flex justify-between items-center px-5 w-full">
            
            {/* Logo */}
            <div>
                <Link href="/">
                    <span className={ `${titleFonts.className} antialiased font-bold` }>Teslo</span>
                    <span> | Shop</span>
                </Link>
            </div>

            {/* Center Menu */}
            <div className="hidden sm:block">
                <Link href="/category/men" className="m-2 p-2 rounded-md transition-all hover:bg-gray-200">
                    Hombres
                </Link>
                <Link href="/category/women" className="m-2 p-2 rounded-md transition-all hover:bg-gray-200">
                    Mujeres
                </Link>
                <Link href="/category/kids" className="m-2 p-2 rounded-md transition-all hover:bg-gray-200">
                    Niños
                </Link>
            </div>


            {/* Search, Cart, Menu */}
            <div className="flex items-center">
                <Link href="/search" className="m-2 p-2 rounded-md transition-all hover:bg-gray-200">
                    <IoSearchOutline className='w-5 h-5'/>
                </Link>
                <Link href="/cart" className="relative m-2 p-2 rounded-md transition-all hover:bg-gray-200">
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center">
                        2
                    </span>
                    <IoCartOutline className='w-5 h-5'/>
                </Link>

                <button 
                    className='m-2 p-2 rounded-md transition-all hover:bg-gray-200'
                    onClick={isSideMenuOpen ? closeSideMenu : () => useUiStore.getState().openSideMenu()}
                    >
                    Menú
                </button>
            </div>
        </nav>
    )
}

export default TopMenu;