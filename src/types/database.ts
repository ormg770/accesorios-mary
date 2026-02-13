export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export type Database = {
    public: {
        Tables: {
            categories: {
                Row: {
                    created_at: string
                    description: string | null
                    icon: string | null
                    id: string
                    image_url: string | null
                    is_active: boolean
                    name: string
                    parent_id: string | null
                    slug: string
                    sort_order: number
                    updated_at: string
                }
                Insert: {
                    created_at?: string
                    description?: string | null
                    icon?: string | null
                    id?: string
                    image_url?: string | null
                    is_active?: boolean
                    name: string
                    parent_id?: string | null
                    slug: string
                    sort_order?: number
                    updated_at?: string
                }
                Update: {
                    created_at?: string
                    description?: string | null
                    icon?: string | null
                    id?: string
                    image_url?: string | null
                    is_active?: boolean
                    name?: string
                    parent_id?: string | null
                    slug?: string
                    sort_order?: number
                    updated_at?: string
                }
                Relationships: [
                    {
                        foreignKeyName: "categories_parent_id_fkey"
                        columns: ["parent_id"]
                        isOneToOne: false
                        referencedRelation: "categories"
                        referencedColumns: ["id"]
                    },
                ]
            }
            coupons: {
                Row: {
                    code: string
                    created_at: string
                    discount_type: string
                    discount_value: number
                    expires_at: string | null
                    id: string
                    is_active: boolean
                    max_uses: number | null
                    min_purchase: number | null
                    starts_at: string | null
                    uses_count: number
                }
                Insert: {
                    code: string
                    created_at?: string
                    discount_type?: string
                    discount_value?: number
                    expires_at?: string | null
                    id?: string
                    is_active?: boolean
                    max_uses?: number | null
                    min_purchase?: number | null
                    starts_at?: string | null
                    uses_count?: number
                }
                Update: {
                    code?: string
                    created_at?: string
                    discount_type?: string
                    discount_value?: number
                    expires_at?: string | null
                    id?: string
                    is_active?: boolean
                    max_uses?: number | null
                    min_purchase?: number | null
                    starts_at?: string | null
                    uses_count?: number
                }
                Relationships: []
            }
            order_items: {
                Row: {
                    created_at: string
                    id: string
                    order_id: string
                    price: number
                    product_id: string | null
                    product_name: string
                    quantity: number
                    variant_id: string | null
                }
                Insert: {
                    created_at?: string
                    id?: string
                    order_id: string
                    price?: number
                    product_id?: string | null
                    product_name: string
                    quantity?: number
                    variant_id?: string | null
                }
                Update: {
                    created_at?: string
                    id?: string
                    order_id?: string
                    price?: number
                    product_id?: string | null
                    product_name?: string
                    quantity?: number
                    variant_id?: string | null
                }
                Relationships: [
                    {
                        foreignKeyName: "order_items_order_id_fkey"
                        columns: ["order_id"]
                        isOneToOne: false
                        referencedRelation: "orders"
                        referencedColumns: ["id"]
                    },
                    {
                        foreignKeyName: "order_items_product_id_fkey"
                        columns: ["product_id"]
                        isOneToOne: false
                        referencedRelation: "products"
                        referencedColumns: ["id"]
                    },
                    {
                        foreignKeyName: "order_items_variant_id_fkey"
                        columns: ["variant_id"]
                        isOneToOne: false
                        referencedRelation: "product_variants"
                        referencedColumns: ["id"]
                    },
                ]
            }
            orders: {
                Row: {
                    coupon_id: string | null
                    created_at: string
                    discount: number
                    id: string
                    notes: string | null
                    order_number: string
                    payment_method: string | null
                    shipping: number
                    shipping_address: Json | null
                    status: string
                    subtotal: number
                    total: number
                    updated_at: string
                    user_id: string | null
                }
                Insert: {
                    coupon_id?: string | null
                    created_at?: string
                    discount?: number
                    id?: string
                    notes?: string | null
                    order_number: string
                    payment_method?: string | null
                    shipping?: number
                    shipping_address?: Json | null
                    status?: string
                    subtotal?: number
                    total?: number
                    updated_at?: string
                    user_id?: string | null
                }
                Update: {
                    coupon_id?: string | null
                    created_at?: string
                    discount?: number
                    id?: string
                    notes?: string | null
                    order_number?: string
                    payment_method?: string | null
                    shipping?: number
                    shipping_address?: Json | null
                    status?: string
                    subtotal?: number
                    total?: number
                    updated_at?: string
                    user_id?: string | null
                }
                Relationships: [
                    {
                        foreignKeyName: "orders_coupon_id_fkey"
                        columns: ["coupon_id"]
                        isOneToOne: false
                        referencedRelation: "coupons"
                        referencedColumns: ["id"]
                    },
                    {
                        foreignKeyName: "orders_user_id_fkey"
                        columns: ["user_id"]
                        isOneToOne: false
                        referencedRelation: "profiles"
                        referencedColumns: ["id"]
                    },
                ]
            }
            product_images: {
                Row: {
                    alt_text: string | null
                    created_at: string
                    id: string
                    product_id: string
                    sort_order: number
                    url: string
                }
                Insert: {
                    alt_text?: string | null
                    created_at?: string
                    id?: string
                    product_id: string
                    sort_order?: number
                    url: string
                }
                Update: {
                    alt_text?: string | null
                    created_at?: string
                    id?: string
                    product_id?: string
                    sort_order?: number
                    url?: string
                }
                Relationships: [
                    {
                        foreignKeyName: "product_images_product_id_fkey"
                        columns: ["product_id"]
                        isOneToOne: false
                        referencedRelation: "products"
                        referencedColumns: ["id"]
                    },
                ]
            }
            product_variants: {
                Row: {
                    attributes: Json
                    created_at: string
                    id: string
                    is_active: boolean
                    name: string
                    price: number | null
                    product_id: string
                    sale_price: number | null
                    sku: string | null
                    stock: number
                }
                Insert: {
                    attributes?: Json
                    created_at?: string
                    id?: string
                    is_active?: boolean
                    name: string
                    price?: number | null
                    product_id: string
                    sale_price?: number | null
                    sku?: string | null
                    stock?: number
                }
                Update: {
                    attributes?: Json
                    created_at?: string
                    id?: string
                    is_active?: boolean
                    name?: string
                    price?: number | null
                    product_id?: string
                    sale_price?: number | null
                    sku?: string | null
                    stock?: number
                }
                Relationships: [
                    {
                        foreignKeyName: "product_variants_product_id_fkey"
                        columns: ["product_id"]
                        isOneToOne: false
                        referencedRelation: "products"
                        referencedColumns: ["id"]
                    },
                ]
            }
            products: {
                Row: {
                    category_id: string | null
                    created_at: string
                    description: string | null
                    id: string
                    is_active: boolean
                    is_featured: boolean
                    material: string | null
                    name: string
                    price: number
                    sale_price: number | null
                    sku: string | null
                    slug: string
                    stock: number
                    tags: string[] | null
                    updated_at: string
                    weight: string | null
                }
                Insert: {
                    category_id?: string | null
                    created_at?: string
                    description?: string | null
                    id?: string
                    is_active?: boolean
                    is_featured?: boolean
                    material?: string | null
                    name: string
                    price?: number
                    sale_price?: number | null
                    sku?: string | null
                    slug: string
                    stock?: number
                    tags?: string[] | null
                    updated_at?: string
                    weight?: string | null
                }
                Update: {
                    category_id?: string | null
                    created_at?: string
                    description?: string | null
                    id?: string
                    is_active?: boolean
                    is_featured?: boolean
                    material?: string | null
                    name?: string
                    price?: number
                    sale_price?: number | null
                    sku?: string | null
                    slug?: string
                    stock?: number
                    tags?: string[] | null
                    updated_at?: string
                    weight?: string | null
                }
                Relationships: [
                    {
                        foreignKeyName: "products_category_id_fkey"
                        columns: ["category_id"]
                        isOneToOne: false
                        referencedRelation: "categories"
                        referencedColumns: ["id"]
                    },
                ]
            }
            profiles: {
                Row: {
                    address: Json | null
                    avatar_url: string | null
                    created_at: string
                    email: string
                    full_name: string | null
                    id: string
                    phone: string | null
                    role: string
                    updated_at: string
                }
                Insert: {
                    address?: Json | null
                    avatar_url?: string | null
                    created_at?: string
                    email: string
                    full_name?: string | null
                    id: string
                    phone?: string | null
                    role?: string
                    updated_at?: string
                }
                Update: {
                    address?: Json | null
                    avatar_url?: string | null
                    created_at?: string
                    email?: string
                    full_name?: string | null
                    id?: string
                    phone?: string | null
                    role?: string
                    updated_at?: string
                }
                Relationships: []
            }
            reviews: {
                Row: {
                    comment: string | null
                    created_at: string
                    id: string
                    is_approved: boolean
                    product_id: string
                    rating: number
                    user_id: string
                }
                Insert: {
                    comment?: string | null
                    created_at?: string
                    id?: string
                    is_approved?: boolean
                    product_id: string
                    rating: number
                    user_id: string
                }
                Update: {
                    comment?: string | null
                    created_at?: string
                    id?: string
                    is_approved?: boolean
                    product_id?: string
                    rating?: number
                    user_id?: string
                }
                Relationships: [
                    {
                        foreignKeyName: "reviews_product_id_fkey"
                        columns: ["product_id"]
                        isOneToOne: false
                        referencedRelation: "products"
                        referencedColumns: ["id"]
                    },
                    {
                        foreignKeyName: "reviews_user_id_fkey"
                        columns: ["user_id"]
                        isOneToOne: false
                        referencedRelation: "profiles"
                        referencedColumns: ["id"]
                    },
                ]
            }
            settings: {
                Row: {
                    id: string
                    key: string
                    updated_at: string
                    value: Json
                }
                Insert: {
                    id?: string
                    key: string
                    updated_at?: string
                    value?: Json
                }
                Update: {
                    id?: string
                    key?: string
                    updated_at?: string
                    value?: Json
                }
                Relationships: []
            }
        }
        Views: {
            [_ in never]: never
        }
        Functions: {
            [_ in never]: never
        }
        Enums: {
            [_ in never]: never
        }
        CompositeTypes: {
            [_ in never]: never
        }
    }
}

type DefaultSchema = Database[Extract<keyof Database, "public">]

export type Tables<
    DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof Database },
    TableName extends DefaultSchemaTableNameOrOptions extends {
        schema: keyof Database
    }
    ? keyof (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
}
    ? (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
            Row: infer R
        }
    ? R
    : never
    : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
            Row: infer R
        }
    ? R
    : never
    : never

export type TablesInsert<
    DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof Database },
    TableName extends DefaultSchemaTableNameOrOptions extends {
        schema: keyof Database
    }
    ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
}
    ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
        Insert: infer I
    }
    ? I
    : never
    : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
    }
    ? I
    : never
    : never

export type TablesUpdate<
    DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof Database },
    TableName extends DefaultSchemaTableNameOrOptions extends {
        schema: keyof Database
    }
    ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
}
    ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
        Update: infer U
    }
    ? U
    : never
    : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
    }
    ? U
    : never
    : never
