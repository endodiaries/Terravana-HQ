// Generated from the Terravana Supabase project (syrimwypviqrelzqaapw) on 18 Dec 2026.
// Regenerate after every migration. One hand change: submit_enquiry's optional arguments are marked nullable.

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "17.2";
  };
  public: {
    Tables: {
      admins: {
        Row: { created_at: string; user_id: string };
        Insert: { created_at?: string; user_id: string };
        Update: { created_at?: string; user_id?: string };
        Relationships: [];
      };
      destinations: {
        Row: {
          created_at: string;
          description: string;
          gallery_public_ids: string[];
          highlights: string[];
          id: string;
          image_public_id: string | null;
          name: string;
          position: number;
          published: boolean;
          slug: string;
          starting_price_usd: number | null;
          summary: string;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          description?: string;
          gallery_public_ids?: string[];
          highlights?: string[];
          id?: string;
          image_public_id?: string | null;
          name: string;
          position?: number;
          published?: boolean;
          slug: string;
          starting_price_usd?: number | null;
          summary?: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          description?: string;
          gallery_public_ids?: string[];
          highlights?: string[];
          id?: string;
          image_public_id?: string | null;
          name?: string;
          position?: number;
          published?: boolean;
          slug?: string;
          starting_price_usd?: number | null;
          summary?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      enquiries: {
        Row: {
          admin_notes: string;
          created_at: string;
          destination: string | null;
          email: string;
          full_name: string;
          id: string;
          message: string;
          phone: string | null;
          service: string;
          source_path: string | null;
          status: string;
          travel_dates: string | null;
          travellers: number | null;
          updated_at: string;
        };
        Insert: {
          admin_notes?: string;
          created_at?: string;
          destination?: string | null;
          email: string;
          full_name: string;
          id?: string;
          message: string;
          phone?: string | null;
          service: string;
          source_path?: string | null;
          status?: string;
          travel_dates?: string | null;
          travellers?: number | null;
          updated_at?: string;
        };
        Update: {
          admin_notes?: string;
          created_at?: string;
          destination?: string | null;
          email?: string;
          full_name?: string;
          id?: string;
          message?: string;
          phone?: string | null;
          service?: string;
          source_path?: string | null;
          status?: string;
          travel_dates?: string | null;
          travellers?: number | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      experiences: {
        Row: {
          created_at: string;
          id: string;
          image_public_id: string | null;
          name: string;
          position: number;
          published: boolean;
          slug: string;
          summary: string;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          image_public_id?: string | null;
          name: string;
          position?: number;
          published?: boolean;
          slug: string;
          summary?: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          image_public_id?: string | null;
          name?: string;
          position?: number;
          published?: boolean;
          slug?: string;
          summary?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      packages: {
        Row: {
          category: string;
          created_at: string;
          id: string;
          includes: string[];
          name: string;
          position: number;
          published: boolean;
          slug: string;
          starting_price_usd: number | null;
          summary: string;
          updated_at: string;
        };
        Insert: {
          category: string;
          created_at?: string;
          id?: string;
          includes?: string[];
          name: string;
          position?: number;
          published?: boolean;
          slug: string;
          starting_price_usd?: number | null;
          summary?: string;
          updated_at?: string;
        };
        Update: {
          category?: string;
          created_at?: string;
          id?: string;
          includes?: string[];
          name?: string;
          position?: number;
          published?: boolean;
          slug?: string;
          starting_price_usd?: number | null;
          summary?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      posts: {
        Row: {
          body: string;
          category: string;
          cover_public_id: string | null;
          created_at: string;
          excerpt: string;
          id: string;
          published: boolean;
          published_at: string | null;
          slug: string;
          title: string;
          updated_at: string;
        };
        Insert: {
          body?: string;
          category?: string;
          cover_public_id?: string | null;
          created_at?: string;
          excerpt?: string;
          id?: string;
          published?: boolean;
          published_at?: string | null;
          slug: string;
          title: string;
          updated_at?: string;
        };
        Update: {
          body?: string;
          category?: string;
          cover_public_id?: string | null;
          created_at?: string;
          excerpt?: string;
          id?: string;
          published?: boolean;
          published_at?: string | null;
          slug?: string;
          title?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      services: {
        Row: {
          body: string;
          created_at: string;
          id: string;
          image_public_id: string | null;
          includes: string[];
          kind: string;
          position: number;
          published: boolean;
          slug: string;
          summary: string;
          title: string;
          updated_at: string;
        };
        Insert: {
          body?: string;
          created_at?: string;
          id?: string;
          image_public_id?: string | null;
          includes?: string[];
          kind?: string;
          position?: number;
          published?: boolean;
          slug: string;
          summary?: string;
          title: string;
          updated_at?: string;
        };
        Update: {
          body?: string;
          created_at?: string;
          id?: string;
          image_public_id?: string | null;
          includes?: string[];
          kind?: string;
          position?: number;
          published?: boolean;
          slug?: string;
          summary?: string;
          title?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      stats: {
        Row: {
          created_at: string;
          id: string;
          label: string;
          position: number;
          published: boolean;
          updated_at: string;
          value: string | null;
        };
        Insert: {
          created_at?: string;
          id?: string;
          label: string;
          position?: number;
          published?: boolean;
          updated_at?: string;
          value?: string | null;
        };
        Update: {
          created_at?: string;
          id?: string;
          label?: string;
          position?: number;
          published?: boolean;
          updated_at?: string;
          value?: string | null;
        };
        Relationships: [];
      };
      testimonials: {
        Row: {
          client_name: string;
          created_at: string;
          destination: string | null;
          detail: string | null;
          id: string;
          kind: string;
          photo_public_id: string | null;
          position: number;
          published: boolean;
          quote: string;
          updated_at: string;
        };
        Insert: {
          client_name: string;
          created_at?: string;
          destination?: string | null;
          detail?: string | null;
          id?: string;
          kind?: string;
          photo_public_id?: string | null;
          position?: number;
          published?: boolean;
          quote: string;
          updated_at?: string;
        };
        Update: {
          client_name?: string;
          created_at?: string;
          destination?: string | null;
          detail?: string | null;
          id?: string;
          kind?: string;
          photo_public_id?: string | null;
          position?: number;
          published?: boolean;
          quote?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: { [_ in never]: never };
    Functions: {
      submit_enquiry: {
        Args: {
          p_destination: string | null;
          p_email: string;
          p_full_name: string;
          p_message: string;
          p_phone: string | null;
          p_service: string;
          p_source_path: string | null;
          p_travel_dates: string | null;
          p_travellers: number | null;
        };
        Returns: string;
      };
    };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};

type PublicTables = Database["public"]["Tables"];
export type Tables<T extends keyof PublicTables> = PublicTables[T]["Row"];
export type TablesInsert<T extends keyof PublicTables> = PublicTables[T]["Insert"];
export type TablesUpdate<T extends keyof PublicTables> = PublicTables[T]["Update"];
