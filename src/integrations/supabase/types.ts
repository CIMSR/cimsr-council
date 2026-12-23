export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      agreement_acceptances: {
        Row: {
          application_id: string
          application_snapshot: NonNullable<Json>
          consent_text: string
          document_sha256: string
          id: string
          legal_name: string
          signed_at: string
          user_id: string
          verification_hash: string
          version: string
        }
        ComputedFields: never
        Insert: {
          application_id: string
          application_snapshot: NonNullable<Json>
          consent_text: string
          document_sha256: string
          id?: string
          legal_name: string
          signed_at?: string
          user_id: string
          verification_hash: string
          version: string
        }
        Update: {
          application_id?: string
          application_snapshot?: NonNullable<Json>
          consent_text?: string
          document_sha256?: string
          id?: string
          legal_name?: string
          signed_at?: string
          user_id?: string
          verification_hash?: string
          version?: string
        }
        Relationships: [
          {
            foreignKeyName: "agreement_acceptances_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: true
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_acceptances_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_acceptances_version_fkey"
            columns: ["version"]
            isOneToOne: false
            referencedRelation: "agreement_versions"
            referencedColumns: ["version"]
          },
        ]
      }
      agreement_countersignatures: {
        Row: {
          acceptance_id: string
          id: string
          office: string
          officer_name: string
          officer_user_id: string
          signed_at: string
        }
        ComputedFields: never
        Insert: {
          acceptance_id: string
          id?: string
          office?: string
          officer_name: string
          officer_user_id: string
          signed_at?: string
        }
        Update: {
          acceptance_id?: string
          id?: string
          office?: string
          officer_name?: string
          officer_user_id?: string
          signed_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "agreement_countersignatures_acceptance_id_fkey"
            columns: ["acceptance_id"]
            isOneToOne: true
            referencedRelation: "agreement_acceptances"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_countersignatures_officer_user_id_fkey"
            columns: ["officer_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      agreement_versions: {
        Row: {
          document_path: string
          document_sha256: string
          title: string
          version: string
        }
        ComputedFields: never
        Insert: {
          document_path: string
          document_sha256: string
          title: string
          version: string
        }
        Update: {
          document_path?: string
          document_sha256?: string
          title?: string
          version?: string
        }
        Relationships: []
      }
      applications: {
        Row: {
          category: string
          citizenship: boolean
          created_at: string
          credentials: string
          cv_path: string
          email: string
          full_name: string
          github_username: string
          growth_capabilities: string[]
          home_address: string
          id: string
          interview_slot_id: string | null
          lab_scope: string[]
          mailing_address: string
          mission_statement: string
          network_reach: string
          pathway: string
          phone: string
          qualification: NonNullable<Json>
          signature: string | null
          signed_at: string | null
          status: string
          track: string
          university_id: string
          user_id: string
          verification_hash: string | null
        }
        ComputedFields: never
        Insert: {
          category: string
          citizenship: boolean
          created_at?: string
          credentials: string
          cv_path?: string
          email: string
          full_name: string
          github_username?: string
          growth_capabilities?: string[]
          home_address: string
          id?: string
          interview_slot_id?: string | null
          lab_scope?: string[]
          mailing_address: string
          mission_statement: string
          network_reach?: string
          pathway: string
          phone: string
          qualification: NonNullable<Json>
          signature?: string | null
          signed_at?: string | null
          status?: string
          track: string
          university_id?: string
          user_id: string
          verification_hash?: string | null
        }
        Update: {
          category?: string
          citizenship?: boolean
          created_at?: string
          credentials?: string
          cv_path?: string
          email?: string
          full_name?: string
          github_username?: string
          growth_capabilities?: string[]
          home_address?: string
          id?: string
          interview_slot_id?: string | null
          lab_scope?: string[]
          mailing_address?: string
          mission_statement?: string
          network_reach?: string
          pathway?: string
          phone?: string
          qualification?: NonNullable<Json>
          signature?: string | null
          signed_at?: string | null
          status?: string
          track?: string
          university_id?: string
          user_id?: string
          verification_hash?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "applications_interview_slot_id_fkey"
            columns: ["interview_slot_id"]
            isOneToOne: true
            referencedRelation: "interview_slots"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "applications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      interview_slots: {
        Row: {
          created_at: string
          id: string
          meeting_url: string
          starts_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          meeting_url?: string
          starts_at: string
        }
        Update: {
          created_at?: string
          id?: string
          meeting_url?: string
          starts_at?: string
        }
        Relationships: []
      }
      opportunities: {
        Row: {
          badge: string
          category: string
          created_at: string
          description: string
          icon: string
          id: string
          status: string
          title: string
        }
        ComputedFields: never
        Insert: {
          badge?: string
          category: string
          created_at?: string
          description: string
          icon?: string
          id?: string
          status?: string
          title: string
        }
        Update: {
          badge?: string
          category?: string
          created_at?: string
          description?: string
          icon?: string
          id?: string
          status?: string
          title?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          full_name: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          full_name?: string
          id: string
        }
        Update: {
          created_at?: string
          full_name?: string
          id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      volunteer_pipeline: {
        Row: {
          access_granted: boolean
          application_id: string
          stage: string
        }
        ComputedFields: never
        Insert: {
          access_granted?: boolean
          application_id: string
          stage?: string
        }
        Update: {
          access_granted?: boolean
          application_id?: string
          stage?: string
        }
        Relationships: [
          {
            foreignKeyName: "volunteer_pipeline_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: true
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
        ]
      }
      volunteer_tasks: {
        Row: {
          application_id: string
          assigned_at: string
          confirmed_at: string | null
          details: string
          due_at: string
          id: string
          status: string
          title: string
        }
        ComputedFields: never
        Insert: {
          application_id: string
          assigned_at?: string
          confirmed_at?: string | null
          details?: string
          due_at: string
          id?: string
          status?: string
          title: string
        }
        Update: {
          application_id?: string
          assigned_at?: string
          confirmed_at?: string | null
          details?: string
          due_at?: string
          id?: string
          status?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "volunteer_tasks_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      accept_official_agreement: {
        Args: {
          _application_id: string
          _consent: boolean
          _document_sha256: string
          _legal_name: string
          _version: string
        }
        Returns: string
      }
      available_interview_slots: {
        Args: Record<PropertyKey, never>
        Returns: {
          id: string
          starts_at: string
        }[]
      }
      confirm_volunteer_task: { Args: { _task_id: string }; Returns: undefined }
      countersign_official_agreement: {
        Args: {
          _acceptance_id: string
          _authorized: boolean
          _officer_name: string
        }
        Returns: string
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      volunteer_agreement_executed: {
        Args: { _application_id: string }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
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
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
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
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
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
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
