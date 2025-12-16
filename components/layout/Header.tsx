"use client";

import Link from "next/link";
import { Search, ShoppingBag, Menu } from "lucide-react";
import { useState } from "react";
import { categories } from "@/lib/data";

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="w-full font-sans">
            {/* Top Bar */}
            <div className="bg-primary text-white py-1 text-sm">
                <div className="container mx-auto px-4 flex justify-between items-center">
                    <span className="text-xs md:text-sm font-medium">HotLine/WhatsApp: 01410683684</span>
                </div>
            </div>

            {/* Main Header */}
            {/* Added sticky positioning for mobile sticky header */}
            <div className="bg-white py-4 relative z-50 sticky top-0 shadow-sm">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between gap-4">

                        {/* Mobile: Menu Button (Left) */}
                        <button
                            className="md:hidden text-gray-700"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            <Menu size={28} />
                        </button>

                        {/* Logo */}
                        <Link href="/" className="flex-shrink-0">
                            <div className="flex items-center gap-1">
                                <span className="text-2xl md:text-4xl font-bold text-primary">Notun BD</span>
                            </div>
                        </Link>

                        {/* Search Bar (Desktop) */}
                        <div className="hidden md:flex w-full md:max-w-2xl relative">
                            <input
                                type="text"
                                placeholder="সার্চ করুন"
                                className="w-full border-2 border-primary py-2 px-4 outline-none placeholder-gray-400"
                            />
                            <button className="bg-primary text-white px-8 py-2 font-medium hover:opacity-90 transition-opacity">
                                Search
                            </button>
                        </div>

                        {/* Mobile: Icons (Right) */}
                        <div className="flex items-center gap-4 md:hidden">
                            <button className="text-gray-700">
                                <Search size={24} />
                            </button>
                            <div className="relative cursor-pointer">
                                <ShoppingBag size={24} className="text-black" />
                                <span className="absolute -top-1 -right-2 font-bold text-xs bg-transparent text-black">0</span>
                            </div>
                        </div>

                        {/* Desktop: Call Info & Cart */}
                        <div className="flex items-center gap-6 hidden md:flex">
                            <div className="text-right">
                                <div className="text-primary font-bold text-lg leading-none">01410683684</div>
                                <div className="text-gray-800 text-xs font-bold">Hotline Number</div>
                            </div>
                            <div className="relative cursor-pointer">
                                <ShoppingBag size={28} className="text-black" />
                                <span className="absolute -top-1 -right-2 font-bold text-xs bg-transparent text-black">0</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Nav - Categories (Desktop Only) */}
            <div className="bg-primary text-white hidden md:block">
                <div className="container mx-auto px-4">
                    <ul className="flex flex-wrap text-sm font-bold">
                        {categories.slice(0, 6).map((cat) => (
                            <li key={cat.id}>
                                <Link href={`/category/${cat.id}`} className="block py-3 px-4 hover:bg-white/10 uppercase transition-colors">
                                    {cat.name}
                                </Link>
                            </li>
                        ))}
                        <li>
                            <Link href="/category/24" className="block py-3 px-4 hover:bg-white/10 uppercase transition-colors">
                                NOKIA&apos;S ESERIES BUTTON PHONE
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-200 fixed left-0 right-0 h-screen z-40 overflow-y-auto pb-20">
                    <nav className="flex flex-col p-4 space-y-2">
                        <Link href="/" className="py-2 hover:text-primary font-bold border-b">HOME</Link>
                        {categories.map((cat) => (
                            <Link key={cat.id} href={`/category/${cat.id}`} className="py-2 hover:text-primary border-b border-gray-100 last:border-0 text-sm">
                                {cat.name}
                            </Link>
                        ))}
                        <div className="pt-4 border-t mt-2">
                            <div className="text-sm font-bold text-gray-500 mb-2">My Account</div>
                            <Link href="/login" className="block py-2 text-primary">Login</Link>
                            <Link href="/register" className="block py-2 text-primary">Sign Up</Link>
                        </div>
                    </nav>
                </div>
            )}
        </header>
    );
}
