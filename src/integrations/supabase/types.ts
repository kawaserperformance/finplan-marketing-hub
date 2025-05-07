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
      break_even_analysis: {
        Row: {
          business_id: string | null
          created_at: string | null
          fixed_costs: number
          id: string
          monthly_sales: number
          unit_price: number
          unit_variable_cost: number
          updated_at: string | null
        }
        Insert: {
          business_id?: string | null
          created_at?: string | null
          fixed_costs?: number
          id?: string
          monthly_sales?: number
          unit_price?: number
          unit_variable_cost?: number
          updated_at?: string | null
        }
        Update: {
          business_id?: string | null
          created_at?: string | null
          fixed_costs?: number
          id?: string
          monthly_sales?: number
          unit_price?: number
          unit_variable_cost?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "break_even_analysis_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "business_info"
            referencedColumns: ["id"]
          },
        ]
      }
      business_info: {
        Row: {
          created_at: string | null
          description: string | null
          establishment_date: string | null
          id: string
          legal_structure: Database["public"]["Enums"]["legal_structure"] | null
          name: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          establishment_date?: string | null
          id?: string
          legal_structure?:
            | Database["public"]["Enums"]["legal_structure"]
            | null
          name: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          establishment_date?: string | null
          id?: string
          legal_structure?:
            | Database["public"]["Enums"]["legal_structure"]
            | null
          name?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "business_info_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      business_parameters: {
        Row: {
          bofu_percentage: number | null
          business_id: string
          created_at: string | null
          id: string
          initial_investment: number | null
          mofu_percentage: number | null
          monthly_fixed_cost: number | null
          monthly_units: number | null
          profit_margin_percentage: number | null
          tofu_percentage: number | null
          unit_direct_cost: number | null
          updated_at: string | null
          variable_cost_percentage: number | null
        }
        Insert: {
          bofu_percentage?: number | null
          business_id: string
          created_at?: string | null
          id?: string
          initial_investment?: number | null
          mofu_percentage?: number | null
          monthly_fixed_cost?: number | null
          monthly_units?: number | null
          profit_margin_percentage?: number | null
          tofu_percentage?: number | null
          unit_direct_cost?: number | null
          updated_at?: string | null
          variable_cost_percentage?: number | null
        }
        Update: {
          bofu_percentage?: number | null
          business_id?: string
          created_at?: string | null
          id?: string
          initial_investment?: number | null
          mofu_percentage?: number | null
          monthly_fixed_cost?: number | null
          monthly_units?: number | null
          profit_margin_percentage?: number | null
          tofu_percentage?: number | null
          unit_direct_cost?: number | null
          updated_at?: string | null
          variable_cost_percentage?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "business_parameters_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "business_info"
            referencedColumns: ["id"]
          },
        ]
      }
      competitor_analysis: {
        Row: {
          business_id: string
          created_at: string
          data: Json
          id: string
          name: string
          updated_at: string
        }
        Insert: {
          business_id: string
          created_at?: string
          data: Json
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          business_id?: string
          created_at?: string
          data?: Json
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "competitor_analysis_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "business_info"
            referencedColumns: ["id"]
          },
        ]
      }
      financial_plan: {
        Row: {
          breakeven_point: string | null
          business_id: string
          created_at: string | null
          id: string
          initial_investment: number | null
          monthly_operating_costs: number | null
          updated_at: string | null
        }
        Insert: {
          breakeven_point?: string | null
          business_id: string
          created_at?: string | null
          id?: string
          initial_investment?: number | null
          monthly_operating_costs?: number | null
          updated_at?: string | null
        }
        Update: {
          breakeven_point?: string | null
          business_id?: string
          created_at?: string | null
          id?: string
          initial_investment?: number | null
          monthly_operating_costs?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "financial_plan_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "business_info"
            referencedColumns: ["id"]
          },
        ]
      }
      market_info: {
        Row: {
          business_id: string
          competitors: string | null
          created_at: string | null
          id: string
          market_share: number | null
          market_size: number | null
          target_market: string | null
          updated_at: string | null
        }
        Insert: {
          business_id: string
          competitors?: string | null
          created_at?: string | null
          id?: string
          market_share?: number | null
          market_size?: number | null
          target_market?: string | null
          updated_at?: string | null
        }
        Update: {
          business_id?: string
          competitors?: string | null
          created_at?: string | null
          id?: string
          market_share?: number | null
          market_size?: number | null
          target_market?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "market_info_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "business_info"
            referencedColumns: ["id"]
          },
        ]
      }
      marketing_budgets: {
        Row: {
          business_id: string
          created_at: string
          distribution: Json
          id: string
          total_budget: number
          updated_at: string
        }
        Insert: {
          business_id: string
          created_at?: string
          distribution: Json
          id?: string
          total_budget: number
          updated_at?: string
        }
        Update: {
          business_id?: string
          created_at?: string
          distribution?: Json
          id?: string
          total_budget?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "marketing_budgets_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "business_info"
            referencedColumns: ["id"]
          },
        ]
      }
      marketing_costs: {
        Row: {
          business_id: string
          category: string
          cost: number
          created_at: string | null
          description: string | null
          id: string
          name: string
          updated_at: string | null
        }
        Insert: {
          business_id: string
          category: string
          cost: number
          created_at?: string | null
          description?: string | null
          id?: string
          name: string
          updated_at?: string | null
        }
        Update: {
          business_id?: string
          category?: string
          cost?: number
          created_at?: string | null
          description?: string | null
          id?: string
          name?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "marketing_costs_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "business_info"
            referencedColumns: ["id"]
          },
        ]
      }
      marketing_strategy: {
        Row: {
          ad_cost_percentage: number | null
          budget: number | null
          business_id: string
          channels: string[] | null
          created_at: string | null
          id: string
          updated_at: string | null
        }
        Insert: {
          ad_cost_percentage?: number | null
          budget?: number | null
          business_id: string
          channels?: string[] | null
          created_at?: string | null
          id?: string
          updated_at?: string | null
        }
        Update: {
          ad_cost_percentage?: number | null
          budget?: number | null
          business_id?: string
          channels?: string[] | null
          created_at?: string | null
          id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "marketing_strategy_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "business_info"
            referencedColumns: ["id"]
          },
        ]
      }
      products_services: {
        Row: {
          business_id: string
          cost: number
          created_at: string | null
          description: string | null
          id: string
          name: string
          price: number
          type: string | null
          updated_at: string | null
        }
        Insert: {
          business_id: string
          cost: number
          created_at?: string | null
          description?: string | null
          id?: string
          name: string
          price: number
          type?: string | null
          updated_at?: string | null
        }
        Update: {
          business_id?: string
          cost?: number
          created_at?: string | null
          description?: string | null
          id?: string
          name?: string
          price?: number
          type?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "products_services_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "business_info"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          full_name: string | null
          id: string
          preferred_currency: string
          updated_at: string | null
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          full_name?: string | null
          id: string
          preferred_currency?: string
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          full_name?: string | null
          id?: string
          preferred_currency?: string
          updated_at?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      is_business_owner: {
        Args: { business_id: string }
        Returns: boolean
      }
    }
    Enums: {
      legal_structure: "فردية" | "تضامنية" | "ذات مسؤولية محدودة" | "مساهمة"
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
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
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
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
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
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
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

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof Database },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof Database },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof Database }
  ? Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      legal_structure: ["فردية", "تضامنية", "ذات مسؤولية محدودة", "مساهمة"],
    },
  },
} as const
