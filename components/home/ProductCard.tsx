import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";

interface Product {
    id: number;
    name: string;
    price: number;
    oldPrice: number | null;
    image: string;
}

export default function ProductCard({ product }: { product: Product }) {
    return (
        <div className="bg-white border hover:shadow-lg transition-shadow rounded-md overflow-hidden flex flex-col group">
            <div className="relative aspect-square bg-gray-100 flex items-center justify-center p-4">
                <div className="relative w-full h-full">
                    <Image src={product.image} alt={product.name} fill className="object-contain" />
                </div>
            </div>

            <div className="p-3 flex flex-col flex-grow">
                <Link href={`/product/${product.id}`} className="text-sm font-medium text-gray-800 line-clamp-2 mb-2 hover:text-primary">
                    {product.name}
                </Link>

                <div className="mt-auto">
                    <div className="flex items-baseline gap-2 mb-3">
                        <span className="text-primary font-bold">৳ {product.price.toLocaleString()}</span>
                        {product.oldPrice && (
                            <span className="text-gray-400 text-xs line-through">৳ {product.oldPrice.toLocaleString()}</span>
                        )}
                    </div>

                    <button className="w-full bg-primary text-white py-2 text-sm font-bold rounded hover:opacity-90 transition-colors flex items-center justify-center gap-2">
                        <ShoppingCart size={16} />
                        ORDER NOW
                    </button>
                </div>
            </div>
        </div>
    );
}
