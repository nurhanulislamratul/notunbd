import Link from "next/link";
import { categories } from "@/lib/data";
import { Store, Heart, Home, Baby, Smartphone, Phone, Bluetooth, Watch, Fan } from "lucide-react";

// Map icons manually to ensure we have the right ones or generic fallback
const iconMap: any = {
    "Headphones": Store,
    "Heart": Store,
    "Home": Store,
    "Baby": Store,
    "Smartphone": Store,
    "Phone": Store,
    "Bluetooth": Bluetooth,
    "Watch": Watch,
    "Fan": Fan,
};

export default function CategorySection() {
    return (
        <div className="w-full mb-8">
            <h2 className="text-primary font-bold text-xl uppercase mb-6">SHOP BY CATEGORY</h2>

            {/* Container for category items (Top Row - Icons) */}
            <div className="bg-white p-4 md:p-6 rounded-md shadow-sm mb-6">
                {/* Mobile: Horizontal Scroll, Desktop: Flex Wrap/Grid */}
                {/* Added overflow-x-auto, flex-nowrap for mobile slider effect */}
                <div className="flex flex-nowrap overflow-x-auto md:flex-wrap justify-start md:justify-between items-center gap-4 md:gap-8 pb-4 md:pb-0 scrollbar-hide">
                    {categories.slice(0, 6).map((cat) => (
                        <Link key={cat.id} href={`/category/${cat.id}`} className="flex flex-col items-center gap-2 group min-w-[80px] md:min-w-[100px] flex-shrink-0">
                            <div className="text-gray-500 group-hover:text-primary transition-colors">
                                <Store size={32} strokeWidth={1.5} className="md:w-10 md:h-10" />
                            </div>
                            <span className="text-xs md:text-sm font-bold text-gray-500 uppercase text-center group-hover:text-primary transition-colors line-clamp-1 md:line-clamp-none">
                                {cat.name.split(' ')[0]} {/* Simplified name for display */}
                            </span>
                        </Link>
                    ))}
                </div>

                {/* Pagination Dots Simulation */}
                <div className="flex justify-center gap-2 mt-2 md:mt-6">
                    <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                    <div className="w-2 h-2 rounded-full bg-gray-400"></div>
                </div>
            </div>

            {/* Second Row - Images (Simulating the screenshot's second row) */}
            <div className="bg-white p-6 rounded-md shadow-sm">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    {categories.slice(6, 11).map((cat) => (
                        <Link key={cat.id} href={`/category/${cat.id}`} className="flex flex-col items-center group">
                            <div className="relative w-full aspect-square bg-gray-100 rounded-md overflow-hidden mb-3">
                                {/* Using a placeholder gradient or the generic image as category thumb */}
                                <div className="absolute inset-0 bg-gradient-to-br from-pink-100 to-white flex items-center justify-center">
                                    <img src="https://i.postimg.cc/xqrCb3wK/medium-1764410295.jpg" alt={cat.name} className="w-3/4 h-3/4 object-contain mix-blend-multiply opacity-80" />
                                </div>
                            </div>
                            <span className="text-sm font-medium text-gray-600 text-center group-hover:text-primary transition-colors">
                                {cat.name}
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
