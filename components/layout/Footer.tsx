import Link from "next/link";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-primary text-white pt-10 pb-6">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* About Us */}
                    <div>
                        <h3 className="text-white text-lg font-bold mb-4">About Us</h3>
                        <p className="text-sm leading-relaxed mb-4">
                            Notun BD is your trusted online shopping destination. We provide high-quality gadgets, mobiles, and lifestyle products with fast delivery across Bangladesh.
                        </p>
                        <div className="flex gap-4">
                            <Link href="#" className="hover:text-white"><Facebook size={20} /></Link>
                            <Link href="#" className="hover:text-white"><Instagram size={20} /></Link>
                            <Link href="#" className="hover:text-white"><Twitter size={20} /></Link>
                        </div>
                    </div>

                    {/* Useful Links */}
                    <div>
                        <h3 className="text-white text-lg font-bold mb-4">Useful Links</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
                            <li><Link href="/shop" className="hover:text-primary transition-colors">Shop</Link></li>
                            <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                            <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h3 className="text-white text-lg font-bold mb-4">Customer Care</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                            <li><Link href="/terms" className="hover:text-primary transition-colors">Terms & Conditions</Link></li>
                            <li><Link href="/returns" className="hover:text-primary transition-colors">Return Policy</Link></li>
                            <li><Link href="/faq" className="hover:text-primary transition-colors">FAQ</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-white text-lg font-bold mb-4">Contact Us</h3>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-start gap-3">
                                <MapPin size={18} className="mt-1 text-primary" />
                                <span>FullMarket, khulna</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={18} className="text-primary" />
                                <a href="tel:01410683684" className="hover:text-white">01410683684</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={18} className="text-primary" />
                                <a href="mailto:info@notunbd.com" className="hover:text-white">info@notunbd.com</a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white mt-10 pt-6 text-center text-sm">
                    <p>&copy; {new Date().getFullYear()} Notun BD. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
