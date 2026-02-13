"use client";

import Link from "next/link";
import { useState } from "react";
import {
    Search,
    ShoppingBag,
    User,
    Heart,
    Menu,
    X,
    ChevronDown,
    Sparkles,
} from "lucide-react";

interface NavLinkItem {
    label: string;
    href: string;
}

interface StoreHeaderProps {
    navLinks: NavLinkItem[];
    categories: NavLinkItem[];
    storeName: string;
}

export default function StoreHeader({ navLinks, categories, storeName }: StoreHeaderProps) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);

    return (
        <header className="sticky top-0 z-[var(--z-sticky)] bg-white/95 backdrop-blur-md border-b border-[var(--color-border)]">
            {/* Top Bar */}
            <div className="bg-[var(--color-obsidian)] text-white/80 text-xs py-2">
                <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
                    <p className="flex items-center gap-1.5">
                        <Sparkles size={12} className="text-[var(--color-gold)]" aria-hidden="true" />
                        Envío gratis en compras mayores a Bs. 500
                    </p>
                    <Link
                        href="/auth/login"
                        className="hover:text-[var(--color-gold)] transition-colors duration-200 flex items-center gap-1"
                    >
                        Mi Cuenta
                    </Link>
                </div>
            </div>

            {/* Main Header */}
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex items-center justify-between h-16 lg:h-18">
                    {/* Logo */}
                    <Link
                        href="/"
                        className="flex items-center gap-2 group"
                        aria-label={`${storeName} — Página principal`}
                    >
                        <span
                            className="text-xl lg:text-2xl font-bold text-[var(--color-obsidian)] group-hover:text-[var(--color-gold)] transition-colors duration-200"
                            style={{ fontFamily: "var(--font-display)" }}
                        >
                            {storeName}
                        </span>
                        <span className="hidden sm:block text-[10px] text-[var(--color-muted)] tracking-[0.2em] uppercase">
                            Joyería Premium
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex items-center gap-1" aria-label="Navegación principal">
                        {navLinks.filter(l => l.href !== "/buscar").map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="px-3 py-2 text-sm font-medium text-[var(--color-foreground)] hover:text-[var(--color-gold)] transition-colors duration-200 rounded-md hover:bg-[var(--color-gold)]/5"
                            >
                                {link.label}
                            </Link>
                        ))}

                        {/* Collections dropdown */}
                        {categories.length > 0 && (
                            <div className="relative group inline-flex items-center">
                                <button
                                    className="inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-[var(--color-foreground)] hover:text-[var(--color-gold)] transition-colors duration-200 rounded-md hover:bg-[var(--color-gold)]/5"
                                    aria-expanded="false"
                                    aria-haspopup="true"
                                    aria-label="Menú de colecciones"
                                >
                                    Colecciones
                                    <ChevronDown size={14} aria-hidden="true" />
                                </button>
                                <div
                                    className="absolute top-full left-0 mt-1 w-56 bg-white rounded-lg shadow-xl border border-[var(--color-border)] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[var(--z-dropdown)]"
                                    role="menu"
                                >
                                    <div className="py-2">
                                        {categories.map((cat) => (
                                            <Link
                                                key={cat.href}
                                                href={cat.href}
                                                className="block px-4 py-2.5 text-sm text-[var(--color-foreground)] hover:text-[var(--color-gold)] hover:bg-[var(--color-gold)]/5 transition-colors duration-200"
                                                role="menuitem"
                                            >
                                                {cat.label}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </nav>

                    {/* Actions */}
                    <div className="flex items-center gap-1">
                        {/* Search button */}
                        <button
                            onClick={() => setSearchOpen(!searchOpen)}
                            className="icon-btn"
                            aria-label="Buscar productos"
                            aria-expanded={searchOpen}
                        >
                            <Search size={20} aria-hidden="true" />
                        </button>

                        {/* Wishlist */}
                        <Link href="/favoritos" className="hidden sm:flex icon-btn" aria-label="Lista de favoritos">
                            <Heart size={20} aria-hidden="true" />
                        </Link>

                        {/* Account */}
                        <Link href="/auth/login" className="hidden sm:flex icon-btn" aria-label="Mi cuenta">
                            <User size={20} aria-hidden="true" />
                        </Link>

                        {/* Cart */}
                        <Link href="/carrito" className="icon-btn relative" aria-label="Carrito de compras — 0 artículos">
                            <ShoppingBag size={20} aria-hidden="true" />
                            <span className="cart-badge" aria-hidden="true">0</span>
                        </Link>

                        {/* Mobile menu button */}
                        <button
                            className="lg:hidden icon-btn"
                            onClick={() => setMobileOpen(!mobileOpen)}
                            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú de navegación"}
                            aria-expanded={mobileOpen}
                        >
                            {mobileOpen ? (
                                <X size={22} aria-hidden="true" />
                            ) : (
                                <Menu size={22} aria-hidden="true" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Expandable Search */}
                {searchOpen && (
                    <div className="py-3 border-t border-[var(--color-border)]">
                        <div className="relative">
                            <Search
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-muted)]"
                                aria-hidden="true"
                            />
                            <input
                                type="search"
                                placeholder="Buscar joyas, collares, anillos..."
                                className="w-full pl-10 pr-4 py-3 rounded-lg bg-[var(--color-pearl)] border border-[var(--color-border)] text-sm focus:outline-none focus:border-[var(--color-gold)] focus:ring-1 focus:ring-[var(--color-gold)] transition-colors duration-200"
                                autoFocus
                                aria-label="Buscar productos"
                            />
                        </div>
                    </div>
                )}
            </div>

            {/* Mobile Menu */}
            {mobileOpen && (
                <nav
                    className="lg:hidden border-t border-[var(--color-border)] bg-white"
                    aria-label="Menú móvil"
                >
                    <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="block py-3 px-3 text-sm font-medium text-[var(--color-foreground)] hover:text-[var(--color-gold)] hover:bg-[var(--color-gold)]/5 rounded-lg transition-colors duration-200"
                                onClick={() => setMobileOpen(false)}
                            >
                                {link.label}
                            </Link>
                        ))}

                        {categories.length > 0 && (
                            <>
                                <div className="pt-2 pb-1">
                                    <p className="px-3 text-xs text-[var(--color-muted)] uppercase tracking-wider font-medium">
                                        Colecciones
                                    </p>
                                </div>
                                {categories.map((cat) => (
                                    <Link
                                        key={cat.href}
                                        href={cat.href}
                                        className="block py-2.5 px-3 pl-6 text-sm text-[var(--color-foreground)] hover:text-[var(--color-gold)] hover:bg-[var(--color-gold)]/5 rounded-lg transition-colors duration-200"
                                        onClick={() => setMobileOpen(false)}
                                    >
                                        {cat.label}
                                    </Link>
                                ))}
                            </>
                        )}
                    </div>
                </nav>
            )}
        </header>
    );
}
