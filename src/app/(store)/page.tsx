import Link from "next/link";
import {
    Sparkles, Gem, Crown, Star, Truck, Shield, Gift, RotateCcw,
    CircleDot, Watch, Droplets, Ear, Heart, ShoppingBag, ArrowRight, Eye
} from "lucide-react";
import { getCategories, getFeaturedProducts, getSettings } from "@/lib/queries/store";
import type { Category, Product } from "@/lib/queries/store";

// Map category slug → Lucide icon component
const categoryIcons: Record<string, React.ElementType> = {
    anillos: CircleDot,
    collares: Gem,
    pulseras: Crown,
    aretes: Ear,
    relojes: Watch,
    accesorios: Droplets,
};

// Format price in Bolivianos
function formatPrice(price: number) {
    return `Bs. ${price.toLocaleString("es-BO", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

// Calculate discount percentage
function discountPercent(price: number, salePrice: number) {
    return Math.round(((price - salePrice) / price) * 100);
}

export default async function HomePage() {
    // Fetch real data from Supabase (SSR)
    const [categories, featuredProducts, settings] = await Promise.all([
        getCategories(),
        getFeaturedProducts(8),
        getSettings(),
    ]);

    const store = settings.store;

    return (
        <>
            {/* ========== HERO SECTION ========== */}
            <section
                className="relative min-h-[85vh] flex items-center overflow-hidden"
                style={{
                    background: "linear-gradient(135deg, var(--color-obsidian) 0%, #1a1a2e 50%, var(--color-obsidian) 100%)"
                }}
                aria-labelledby="hero-heading"
            >
                {/* Decorative elements */}
                <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-[var(--color-gold)]/5 rounded-full blur-3xl animate-pulse" />
                    <div className="absolute bottom-20 right-10 w-96 h-96 bg-[var(--color-gold)]/3 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-[var(--color-gold)]/10 rounded-full" />
                </div>

                <div className="container mx-auto px-4 md:px-8 relative z-10">
                    <div className="max-w-3xl">
                        <div className="flex items-center gap-2 mb-6">
                            <Sparkles className="text-[var(--color-gold)]" size={20} aria-hidden="true" />
                            <span className="text-[var(--color-gold)] text-sm font-medium tracking-widest uppercase">
                                Colección Exclusiva
                            </span>
                        </div>

                        <h1 id="hero-heading" className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
                            Joyas que Reflejan
                            <span className="block text-gradient-gold">Tu Esencia</span>
                        </h1>

                        <p className="text-lg md:text-xl text-white/70 mb-10 max-w-xl leading-relaxed">
                            Descubre nuestra colección exclusiva de joyería y accesorios artesanales.
                            Cada pieza es única, diseñada para realzar tu belleza natural.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mb-16">
                            <Link href="/buscar" className="btn-primary text-center">
                                <span>Explorar Colección</span>
                                <ArrowRight size={16} className="ml-2" aria-hidden="true" />
                            </Link>
                            <Link
                                href="/nosotros"
                                className="btn-secondary text-center"
                            >
                                Nuestra Historia
                            </Link>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-8 max-w-md" role="list" aria-label="Estadísticas de la tienda">
                            <div role="listitem">
                                <p className="text-3xl font-bold text-gradient-gold">{featuredProducts.length * 60}+</p>
                                <p className="text-sm text-white/50 mt-1">Piezas Únicas</p>
                            </div>
                            <div role="listitem">
                                <p className="text-3xl font-bold text-gradient-gold">2K+</p>
                                <p className="text-sm text-white/50 mt-1">Clientes Felices</p>
                            </div>
                            <div role="listitem">
                                <p className="text-3xl font-bold text-gradient-gold">5★</p>
                                <p className="text-sm text-white/50 mt-1">Calificación</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ========== FEATURES BAR ========== */}
            <section className="bg-[var(--color-bg-secondary)] border-y border-[var(--color-border)]" aria-label="Beneficios">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-[var(--color-border)]">
                        {[
                            { Icon: Truck, title: "Envío Gratis", desc: "En compras +Bs.500" },
                            { Icon: Shield, title: "100% Auténtico", desc: "Calidad garantizada" },
                            { Icon: Gift, title: "Empaque Premium", desc: "Envuelto para regalo" },
                            { Icon: RotateCcw, title: "Devoluciones", desc: "30 días para cambios" },
                        ].map((f) => (
                            <div key={f.title} className="flex items-center gap-3 py-5 px-4 md:px-6">
                                <f.Icon size={22} className="text-[var(--color-gold)] shrink-0" aria-hidden="true" />
                                <div>
                                    <p className="font-semibold text-sm text-[var(--color-foreground)]">{f.title}</p>
                                    <p className="text-xs text-[var(--color-foreground-muted)]">{f.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ========== CATEGORIES ========== */}
            <section className="py-16 md:py-24" aria-labelledby="categories-heading">
                <div className="container mx-auto px-4 md:px-8">
                    <div className="text-center mb-12">
                        <h2 id="categories-heading" className="text-3xl md:text-4xl font-bold text-[var(--color-foreground)]">
                            Nuestras Colecciones
                        </h2>
                        <p className="text-[var(--color-foreground-muted)] mt-3 max-w-lg mx-auto">
                            Explora cada categoría y encuentra la pieza perfecta para ti
                        </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4" role="list">
                        {categories.map((cat: Category) => {
                            const IconComp = categoryIcons[cat.slug] || Gem;
                            return (
                                <Link
                                    key={cat.id}
                                    href={`/buscar?categoria=${cat.slug}`}
                                    className="product-card group flex flex-col items-center gap-3 p-6 text-center"
                                    role="listitem"
                                >
                                    <div className="w-16 h-16 rounded-full bg-[var(--color-gold)]/10 flex items-center justify-center group-hover:bg-[var(--color-gold)]/20 transition-colors duration-200">
                                        <IconComp size={28} className="text-[var(--color-gold)]" aria-hidden="true" />
                                    </div>
                                    <span className="font-semibold text-sm text-[var(--color-foreground)] group-hover:text-[var(--color-gold)] transition-colors">
                                        {cat.name}
                                    </span>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ========== FEATURED PRODUCTS ========== */}
            <section className="py-16 md:py-24 bg-[var(--color-bg-secondary)]" aria-labelledby="products-heading">
                <div className="container mx-auto px-4 md:px-8">
                    <div className="flex items-end justify-between mb-12">
                        <div>
                            <h2 id="products-heading" className="text-3xl md:text-4xl font-bold text-[var(--color-foreground)]">
                                Productos Destacados
                            </h2>
                            <p className="text-[var(--color-foreground-muted)] mt-3">
                                Las piezas más elegidas por nuestros clientes
                            </p>
                        </div>
                        <Link
                            href="/buscar"
                            className="hidden md:inline-flex items-center gap-2 text-sm font-medium text-[var(--color-gold)] hover:text-[var(--color-gold-dark)] transition-colors"
                        >
                            Ver todo
                            <ArrowRight size={16} aria-hidden="true" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                        {featuredProducts.map((product: Product) => {
                            const hasDiscount = product.sale_price && product.sale_price < product.price;
                            const displayPrice = hasDiscount ? product.sale_price! : product.price;
                            const firstImage = product.product_images?.[0];

                            return (
                                <article key={product.id} className="product-card group">
                                    {/* Image container */}
                                    <Link href={`/producto/${product.slug}`} className="block relative aspect-square overflow-hidden bg-[var(--color-bg-secondary)]">
                                        {firstImage ? (
                                            <img
                                                src={firstImage.url}
                                                alt={firstImage.alt_text || product.name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                loading="lazy"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[var(--color-gold)]/5 to-[var(--color-gold)]/15">
                                                <Gem size={48} className="text-[var(--color-gold)]/30" aria-hidden="true" />
                                            </div>
                                        )}

                                        {/* Badges */}
                                        {hasDiscount && (
                                            <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                                                -{discountPercent(product.price, product.sale_price!)}%
                                            </span>
                                        )}
                                        {product.stock <= 5 && product.stock > 0 && (
                                            <span className="absolute top-3 right-3 bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded">
                                                Últimas {product.stock}
                                            </span>
                                        )}

                                        {/* Quick actions overlay */}
                                        <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/50 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                            <div className="flex gap-2 justify-center">
                                                <button className="icon-btn bg-white/90 hover:bg-white text-[var(--color-obsidian)]" aria-label={`Vista rápida de ${product.name}`}>
                                                    <Eye size={18} aria-hidden="true" />
                                                </button>
                                                <button className="icon-btn bg-white/90 hover:bg-white text-[var(--color-obsidian)]" aria-label={`Agregar ${product.name} a favoritos`}>
                                                    <Heart size={18} aria-hidden="true" />
                                                </button>
                                                <button className="icon-btn bg-[var(--color-gold)] hover:bg-[var(--color-gold-dark)] text-[var(--color-obsidian)]" aria-label={`Agregar ${product.name} al carrito`}>
                                                    <ShoppingBag size={18} aria-hidden="true" />
                                                </button>
                                            </div>
                                        </div>
                                    </Link>

                                    {/* Product info */}
                                    <div className="p-4">
                                        {product.categories && (
                                            <p className="text-xs text-[var(--color-foreground-muted)] mb-1 uppercase tracking-wider">
                                                {product.categories.name}
                                            </p>
                                        )}
                                        <Link href={`/producto/${product.slug}`}>
                                            <h3 className="font-semibold text-[var(--color-foreground)] group-hover:text-[var(--color-gold)] transition-colors line-clamp-2">
                                                {product.name}
                                            </h3>
                                        </Link>
                                        <div className="flex items-center gap-2 mt-2">
                                            <span className="text-lg font-bold text-[var(--color-gold)]">
                                                {formatPrice(displayPrice)}
                                            </span>
                                            {hasDiscount && (
                                                <span className="text-sm text-[var(--color-foreground-muted)] line-through">
                                                    {formatPrice(product.price)}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>

                    {/* Mobile "Ver todo" link */}
                    <div className="mt-8 text-center md:hidden">
                        <Link href="/buscar" className="btn-primary inline-flex">
                            Ver toda la colección
                            <ArrowRight size={16} className="ml-2" aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ========== PROMO BANNER ========== */}
            <section
                className="py-20 md:py-28 relative overflow-hidden"
                style={{
                    background: "linear-gradient(135deg, var(--color-obsidian) 0%, #2a1810 100%)"
                }}
                aria-labelledby="promo-heading"
            >
                <div className="absolute inset-0" aria-hidden="true">
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-[var(--color-gold)]/8 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[var(--color-gold)]/5 rounded-full blur-3xl" />
                </div>

                <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
                    <p className="text-[var(--color-gold)] text-sm font-medium tracking-widest uppercase mb-4">
                        Oferta Especial
                    </p>
                    <h2 id="promo-heading" className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
                        Hasta <span className="text-gradient-gold">30% OFF</span>
                    </h2>
                    <p className="text-lg text-white/60 mb-10 max-w-md mx-auto">
                        en Toda la Tienda
                    </p>
                    <Link href="/buscar" className="btn-primary text-center">
                        Comprar Ahora
                        <ArrowRight size={16} className="ml-2" aria-hidden="true" />
                    </Link>
                </div>
            </section>

            {/* ========== TESTIMONIALS ========== */}
            <section className="py-16 md:py-24" aria-labelledby="testimonials-heading">
                <div className="container mx-auto px-4 md:px-8">
                    <div className="text-center mb-12">
                        <h2 id="testimonials-heading" className="text-3xl md:text-4xl font-bold text-[var(--color-foreground)]">
                            Lo Que Dicen Nuestros Clientes
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                        {[
                            { name: "María García", text: "Increíble calidad. El anillo que compré superó mis expectativas. El empaque fue hermoso.", rating: 5 },
                            { name: "Carlos López", text: "Compré un collar para mi esposa y quedó encantada. El servicio al cliente es excelente.", rating: 5 },
                            { name: "Ana Rodríguez", text: "Los aretes son preciosos y el envío fue rápido. Sin duda volveré a comprar.", rating: 5 },
                        ].map((t, i) => (
                            <blockquote key={i} className="product-card p-6">
                                <div className="flex gap-1 mb-4" aria-label={`${t.rating} de 5 estrellas`}>
                                    {Array.from({ length: t.rating }).map((_, j) => (
                                        <Star key={j} size={16} className="fill-[var(--color-gold)] text-[var(--color-gold)]" aria-hidden="true" />
                                    ))}
                                </div>
                                <p className="text-[var(--color-foreground)] leading-relaxed mb-4">
                                    &ldquo;{t.text}&rdquo;
                                </p>
                                <cite className="not-italic">
                                    <p className="font-semibold text-sm text-[var(--color-foreground)]">{t.name}</p>
                                    <p className="text-xs text-[var(--color-foreground-muted)]">Cliente verificada</p>
                                </cite>
                            </blockquote>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
