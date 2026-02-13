import { createClient } from "@/lib/supabase/server";
import type { Tables, TablesInsert, TablesUpdate } from "@/types/database";

export type Product = Tables<"products"> & {
    product_images: Tables<"product_images">[];
    categories: Pick<Tables<"categories">, "name" | "slug"> | null;
};
export type Category = Tables<"categories">;
export type Setting = Tables<"settings">;

// ========================================
// AUTH / ROLE
// ========================================

export async function getCurrentUser() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;

    const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

    return profile;
}

export async function requireAdmin() {
    const profile = await getCurrentUser();
    if (!profile || !["admin", "staff"].includes(profile.role)) {
        return null;
    }
    return profile;
}

// ========================================
// DASHBOARD STATS
// ========================================

export async function getDashboardStats() {
    const supabase = await createClient();

    const [products, categories, orders, revenue] = await Promise.all([
        supabase.from("products").select("id", { count: "exact", head: true }).eq("is_active", true),
        supabase.from("categories").select("id", { count: "exact", head: true }).eq("is_active", true),
        supabase.from("orders").select("id", { count: "exact", head: true }),
        supabase.from("orders").select("total").eq("status", "completed"),
    ]);

    const totalRevenue = (revenue.data || []).reduce((sum, o) => sum + Number(o.total), 0);

    return {
        totalProducts: products.count || 0,
        totalCategories: categories.count || 0,
        totalOrders: orders.count || 0,
        totalRevenue,
    };
}

// ========================================
// PRODUCTS CRUD
// ========================================

export async function getAdminProducts() {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from("products")
        .select(`
      *,
      product_images (id, url, alt_text, sort_order),
      categories (name, slug)
    `)
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Error fetching admin products:", error);
        return [];
    }
    return data as Product[];
}

export async function getAdminProduct(id: string) {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from("products")
        .select(`
      *,
      product_images (id, url, alt_text, sort_order),
      categories (name, slug)
    `)
        .eq("id", id)
        .single();

    if (error) return null;
    return data as Product;
}

// ========================================
// CATEGORIES CRUD
// ========================================

export async function getAdminCategories() {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from("categories")
        .select("*")
        .order("sort_order", { ascending: true });

    if (error) {
        console.error("Error fetching admin categories:", error);
        return [];
    }
    return data as Category[];
}

// ========================================
// SETTINGS
// ========================================

export async function getAllSettings() {
    const supabase = await createClient();
    const { data, error } = await supabase.from("settings").select("*").order("key");

    if (error) {
        console.error("Error fetching settings:", error);
        return [];
    }
    return data as Setting[];
}
