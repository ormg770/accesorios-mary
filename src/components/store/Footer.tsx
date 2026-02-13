"use client";

import Link from "next/link";
import { useState } from "react";
import {
    Mail,
    Phone,
    MapPin,
    Instagram,
    Facebook,
    ArrowRight,
    Gem,
    MessageCircle,
} from "lucide-react";

// TikTok icon (not included in Lucide)
function TikTokIcon({ size = 18 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V9.17a8.16 8.16 0 004.76 1.52V7.23a4.85 4.85 0 01-1-.54z" />
        </svg>
    );
}

interface CategoryItem {
    label: string;
    href: string;
}

interface SocialLinkItem {
    platform: string;
    url: string;
    visible: boolean;
}

interface FooterInfo {
    phone: string;
    email: string;
    address: string;
    about: string;
}

interface StoreFooterProps {
    categories: CategoryItem[];
    socialLinks: SocialLinkItem[];
    footerInfo: FooterInfo | null;
    storeName: string;
}

// Map platform → icon component
const socialIcons: Record<string, React.ElementType> = {
    instagram: Instagram,
    facebook: Facebook,
    tiktok: TikTokIcon,
    whatsapp: MessageCircle,
};

const infoLinks = [
    { label: "Sobre Nosotros", href: "/nosotros" },
    { label: "Contacto", href: "/contacto" },
    { label: "Política de Envío", href: "/envios" },
    { label: "Política de Devoluciones", href: "/devoluciones" },
    { label: "Términos y Condiciones", href: "/terminos" },
];

export default function StoreFooter({ categories, socialLinks, footerInfo, storeName }: StoreFooterProps) {
    const [email, setEmail] = useState("");

    return (
        <footer className="bg-[var(--color-obsidian)] text-white" role="contentinfo">
            {/* Newsletter */}
            <div className="border-b border-white/10">
                <div className="max-w-7xl mx-auto px-4 py-10">
                    <div className="max-w-xl mx-auto text-center">
                        <h3
                            className="text-lg font-semibold mb-2"
                            style={{ fontFamily: "var(--font-display)" }}
                        >
                            Suscríbete a nuestro boletín
                        </h3>
                        <p className="text-sm text-white/50 mb-5">
                            Recibe ofertas exclusivas y novedades directamente en tu correo
                        </p>
                        <form
                            className="flex gap-2"
                            onSubmit={(e) => {
                                e.preventDefault();
                                setEmail("");
                            }}
                            aria-label="Formulario de suscripción al boletín"
                        >
                            <label htmlFor="newsletter-email" className="sr-only">
                                Correo electrónico
                            </label>
                            <input
                                id="newsletter-email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="tu@correo.com"
                                className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-[var(--color-gold)] focus:ring-1 focus:ring-[var(--color-gold)] transition-colors duration-200"
                                required
                            />
                            <button
                                type="submit"
                                className="btn-primary !px-5 flex items-center gap-2"
                                aria-label="Suscribir al boletín"
                            >
                                <ArrowRight size={16} aria-hidden="true" />
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {/* Footer Content */}
            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                    {/* Brand */}
                    <div>
                        <Link href="/" className="flex items-center gap-2 mb-4" aria-label={storeName}>
                            <Gem size={24} className="text-[var(--color-gold)]" aria-hidden="true" />
                            <span
                                className="text-lg font-bold"
                                style={{ fontFamily: "var(--font-display)" }}
                            >
                                {storeName}
                            </span>
                        </Link>
                        <p className="text-sm text-white/50 leading-relaxed mb-5">
                            {footerInfo?.about ||
                                "Descubre nuestra colección exclusiva de joyas y accesorios de alta calidad."}
                        </p>
                        {socialLinks.length > 0 && (
                            <div className="flex items-center gap-3">
                                {socialLinks.map((link) => {
                                    const IconComp = socialIcons[link.platform] || Gem;
                                    return (
                                        <a
                                            key={link.platform}
                                            href={link.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="icon-btn !text-white/60 hover:!text-[var(--color-gold)]"
                                            aria-label={`Síguenos en ${link.platform.charAt(0).toUpperCase() + link.platform.slice(1)}`}
                                        >
                                            <IconComp size={18} />
                                        </a>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* Collections */}
                    <nav aria-label="Colecciones">
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-white/80 mb-4">
                            Colecciones
                        </h4>
                        <ul className="space-y-2.5">
                            {categories.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-white/50 hover:text-[var(--color-gold)] transition-colors duration-200"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Information */}
                    <nav aria-label="Información">
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-white/80 mb-4">
                            Información
                        </h4>
                        <ul className="space-y-2.5">
                            {infoLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-white/50 hover:text-[var(--color-gold)] transition-colors duration-200"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Contact */}
                    <div>
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-white/80 mb-4">
                            Contáctanos
                        </h4>
                        <ul className="space-y-3">
                            {footerInfo?.address && (
                                <li className="flex items-start gap-3">
                                    <MapPin size={16} className="text-[var(--color-gold)] mt-0.5 flex-shrink-0" aria-hidden="true" />
                                    <span className="text-sm text-white/50">
                                        {footerInfo.address}
                                    </span>
                                </li>
                            )}
                            {footerInfo?.phone && (
                                <li className="flex items-center gap-3">
                                    <Phone size={16} className="text-[var(--color-gold)] flex-shrink-0" aria-hidden="true" />
                                    <a href={`tel:${footerInfo.phone.replace(/\s/g, "")}`} className="text-sm text-white/50 hover:text-[var(--color-gold)] transition-colors duration-200">
                                        {footerInfo.phone}
                                    </a>
                                </li>
                            )}
                            {footerInfo?.email && (
                                <li className="flex items-center gap-3">
                                    <Mail size={16} className="text-[var(--color-gold)] flex-shrink-0" aria-hidden="true" />
                                    <a href={`mailto:${footerInfo.email}`} className="text-sm text-white/50 hover:text-[var(--color-gold)] transition-colors duration-200">
                                        {footerInfo.email}
                                    </a>
                                </li>
                            )}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10">
                <div className="max-w-7xl mx-auto px-4 py-5">
                    <p className="text-center text-xs text-white/40">
                        © {new Date().getFullYear()} {storeName}. Todos los derechos reservados.
                    </p>
                </div>
            </div>
        </footer>
    );
}
