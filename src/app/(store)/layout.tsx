import StoreHeader from "@/components/store/Header";
import StoreFooter from "@/components/store/Footer";
import { getCategories, getSettings } from "@/lib/queries/store";
import type { NavLink, SocialLink, FooterSettings, Category } from "@/lib/queries/store";

export default async function StoreLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    // Fetch shared data once for both Header and Footer
    const [categories, settings] = await Promise.all([
        getCategories(),
        getSettings(),
    ]);

    const navLinks = (settings.nav_links || [])
        .filter((l: NavLink) => l.visible)
        .sort((a: NavLink, b: NavLink) => a.order - b.order);

    const socialLinks = (settings.social_links || [])
        .filter((l: SocialLink) => l.visible);

    const footerSettings = settings.footer || null;
    const storeName = settings.store?.name || "Accesorios Mary";

    // Transform categories for the header dropdown
    const categoryItems = categories.map((c: Category) => ({
        label: c.name,
        href: `/buscar?categoria=${c.slug}`,
    }));

    return (
        <div className="flex flex-col min-h-screen">
            <StoreHeader
                navLinks={navLinks}
                categories={categoryItems}
                storeName={storeName}
            />
            <main className="flex-1">{children}</main>
            <StoreFooter
                categories={categoryItems}
                socialLinks={socialLinks}
                footerInfo={footerSettings}
                storeName={storeName}
            />
        </div>
    );
}
