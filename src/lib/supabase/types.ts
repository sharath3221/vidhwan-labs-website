export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      admin_profiles: {
        Row: {
          id: string;
          full_name: string;
          email: string;
          role: "super_admin" | "admin" | "editor";
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name: string;
          email: string;
          role?: "super_admin" | "admin" | "editor";
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string;
          email?: string;
          role?: "super_admin" | "admin" | "editor";
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      enquiries: {
        Row: {
          id: string;
          full_name: string;
          email: string;
          phone: string | null;
          organisation: string | null;
          enquiry_type: "AI Solutions" | "Student Training" | "HR Consulting" | "Partnership" | "Other";
          message: string;
          status: "new" | "contacted" | "in_progress" | "resolved" | "spam";
          assigned_to: string | null;
          internal_notes: string | null;
          source: "contact_form" | "chatbot" | "direct";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          full_name: string;
          email: string;
          phone?: string | null;
          organisation?: string | null;
          enquiry_type: "AI Solutions" | "Student Training" | "HR Consulting" | "Partnership" | "Other";
          message: string;
          status?: "new" | "contacted" | "in_progress" | "resolved" | "spam";
          assigned_to?: string | null;
          internal_notes?: string | null;
          source?: "contact_form" | "chatbot" | "direct";
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string;
          email?: string;
          phone?: string | null;
          organisation?: string | null;
          enquiry_type?: "AI Solutions" | "Student Training" | "HR Consulting" | "Partnership" | "Other";
          message?: string;
          status?: "new" | "contacted" | "in_progress" | "resolved" | "spam";
          assigned_to?: string | null;
          internal_notes?: string | null;
          source?: "contact_form" | "chatbot" | "direct";
          created_at?: string;
          updated_at?: string;
        };
      };
      chatbot_knowledge: {
        Row: {
          id: string;
          title: string;
          content: string;
          category: string;
          source_type: string;
          source_reference: string | null;
          keywords: string[];
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          content: string;
          category: string;
          source_type?: string;
          source_reference?: string | null;
          keywords?: string[];
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          content?: string;
          category?: string;
          source_type?: string;
          source_reference?: string | null;
          keywords?: string[];
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      chatbot_conversations: {
        Row: {
          id: string;
          visitor_id: string;
          user_id: string | null;
          title: string | null;
          status: "active" | "closed" | "archived";
          consent_to_contact: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          visitor_id: string;
          user_id?: string | null;
          title?: string | null;
          status?: "active" | "closed" | "archived";
          consent_to_contact?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          visitor_id?: string;
          user_id?: string | null;
          title?: string | null;
          status?: "active" | "closed" | "archived";
          consent_to_contact?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      chatbot_messages: {
        Row: {
          id: string;
          conversation_id: string;
          role: "user" | "assistant" | "system";
          message: string;
          sources: Json;
          model_name: string | null;
          token_usage: Json | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          conversation_id: string;
          role: "user" | "assistant" | "system";
          message: string;
          sources?: Json;
          model_name?: string | null;
          token_usage?: Json | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          conversation_id?: string;
          role?: "user" | "assistant" | "system";
          message?: string;
          sources?: Json;
          model_name?: string | null;
          token_usage?: Json | null;
          created_at?: string;
        };
      };
    };
  };
}
