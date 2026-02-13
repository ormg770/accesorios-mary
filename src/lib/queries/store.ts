import { createClient } from "@/lib/supabase/server";
import type { Tables } from "@/types/database";

// ========================================
// TYPES
// ========================================

export type Category = Tables<"categories">;
export type Product = Tables<"products"> & {
    product_images: Tables<"product_images">[];
    categories: Pick<Category, "name" | "slug"> | null;
};
export type Setting = Tables<"settings">;

// Settings value types
export interface StoreSettings {
    name: string;
    description: string;
    logo: string;
    phone: string;
    email: string;
    address: string;
}

export interface ShippingSettings {
    flat_rate: number;
    free_threshold: number;
}

export interface SeoSettings {
    title: string;
    description: string;
}

export interface HeroSettings {
    title: string;
    subtitle: string;
    cta_text: string;
    cta_link: string;
    secondary_cta_text: string;
    secondary_cta_link: string;
    stats: { value: string; label: string }[];
}

export interface FeatureItem {
    icon: string;
    title: string;
    description: string;
}

export interface PromoBanner {
    active: boolean;
    headline: string;
    subtitle: string;
    discount: string;
    cta_text: string;
    cta_link: string;
}

export interface Testimonial {
    name: string;
    text: string;
    rating: number;
}

export interface NavLink {
    label: string;
    href: string;
    order: number;
    visible: boolean;
}

export interface SocialLink {
    platform: string;
    url: string;
    visible: boolean;
}

export interface FooterSettings {
    phone: string;
    email: string;
    address: string;
    about: string;
}

export interface AllSettings {
    store: StoreSettings;
    shipping: ShippingSettings;
    seo: SeoSettings;
    hero?: HeroSettings;
    features_bar?: FeatureItem[];
    promo_banner?: PromoBanner;
    testimonials?: Testimonial[];
    nav_links?: NavLink[];
    social_links?: SocialLink[];
    footer?: FooterSettings;
}

// ========================================
// QUERIES
// ========================================

/**
 * Get all active categories ordered by sort_order
 */
export async function getCategories() {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from("categories")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true });

    if (error) {
        console.error("Error fetching categories:", error);
        return [];
    }
    return data as Category[];
}

/**
 * Get featured products with their first image
 */
export async function getFeaturedProducts(limit = 8) {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from("products")
        .select(`
      *,
      product_images (id, url, alt_text, sort_order),
      categories (name, slug)
    `)
        .eq("is_active", true)
        .eq("is_featured", true)
        .order("created_at", { ascending: false })
        .limit(limit);

    if (error) {
        console.error("Error fetching featured products:", error);
        return [];
    }
    return data as Product[];
}

/**
 * Get all settings as a key-value map
 */
export async function getSettings(): Promise<Partial<AllSettings>> {
    const supabase = await createClient();
    const { data, error } = await supabase.from("settings").select("key, value");

    if (error) {
        console.error("Error fetching settings:", error);
        return {};
    }

    const settings: Record<string, unknown> = {};
    for (const row of data) {
        settings[row.key] = row.value;
    }
    return settings as Partial<AllSettings>;
}

/**
 * Get a single setting by key
 */
export async function getSetting<K extends keyof AllSettings>(
    key: K
): Promise<AllSettings[K] | null> {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from("settings")
        .select("value")
        .eq("key", key)
        .single();

    if (error) {
        console.error(`Error fetching setting "${key}":`, error);
        return null;
    }
    return data.value as AllSettings[K];
}

/**
 * Get products with optional filtering, pagination, and search
 */
export async function getProducts(options?: {
    categorySlug?: string;
    search?: string;
    sort?: "newest" | "price_asc" | "price_desc" | "name";
    page?: number;
    perPage?: number;
}) {
    const { categorySlug, search, sort = "newest", page = 1, perPage = 12 } = options || {};
    const supabase = await createClient();

    let query = supabase
        .from("products")
        .select(
            `
      *,
      product_images (id, url, alt_text, sort_order),
      categories (name, slug)
    `,
            { count: "exact" }
        )
        .eq("is_active", true);

    // Filter by category
    if (categorySlug) {
        const { data: cat } = await supabase
            .from("categories")
            .select("id")
            .eq("slug", categorySlug)
            .single();
        if (cat) {
            query = query.eq("category_id", cat.id);
        }
    }

    // Search
    if (search) {
        query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%`);
    }

    // Sort
    switch (sort) {
        case "price_asc":
            query = query.order("price", { ascending: true });
            break;
        case "price_desc":
            query = query.order("price", { ascending: false });
            break;
        case "name":
            query = query.order("name", { ascending: true });
            break;
        default:
            query = query.order("created_at", { ascending: false });
    }

    // Pagination
    const from = (page - 1) * perPage;
    const to = from + perPage - 1;
    query = query.range(from, to);

    const { data, error, count } = await query;

    if (error) {
        console.error("Error fetching products:", error);
        return { products: [] as Product[], total: 0, pages: 0 };
    }

    return {
        products: data as Product[],
        total: count || 0,
        pages: Math.ceil((count || 0) / perPage),
    };
}
