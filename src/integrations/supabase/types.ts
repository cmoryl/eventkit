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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      agent_prompt_presets: {
        Row: {
          agent_key: string
          created_at: string
          id: string
          is_active: boolean
          label: string
          prompt: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agent_key?: string
          created_at?: string
          id?: string
          is_active?: boolean
          label: string
          prompt: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          agent_key?: string
          created_at?: string
          id?: string
          is_active?: boolean
          label?: string
          prompt?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      ai_feedback: {
        Row: {
          created_at: string
          edits_made: Json | null
          feedback_text: string | null
          feedback_type: string | null
          generation_id: string | null
          id: string
          rating: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          edits_made?: Json | null
          feedback_text?: string | null
          feedback_type?: string | null
          generation_id?: string | null
          id?: string
          rating?: number | null
          user_id: string
        }
        Update: {
          created_at?: string
          edits_made?: Json | null
          feedback_text?: string | null
          feedback_type?: string | null
          generation_id?: string | null
          id?: string
          rating?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_feedback_generation_id_fkey"
            columns: ["generation_id"]
            isOneToOne: false
            referencedRelation: "ai_generations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_generations: {
        Row: {
          asset_type: string
          color_palette: Json | null
          created_at: string
          cultural_context: string | null
          generation_time_ms: number | null
          id: string
          location: string | null
          project_id: string | null
          prompt_used: string
          render_engine: string | null
          result_image_url: string | null
          style_description: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          asset_type: string
          color_palette?: Json | null
          created_at?: string
          cultural_context?: string | null
          generation_time_ms?: number | null
          id?: string
          location?: string | null
          project_id?: string | null
          prompt_used: string
          render_engine?: string | null
          result_image_url?: string | null
          style_description?: string | null
          user_id: string
        }
        Update: {
          asset_type?: string
          color_palette?: Json | null
          created_at?: string
          cultural_context?: string | null
          generation_time_ms?: number | null
          id?: string
          location?: string | null
          project_id?: string | null
          prompt_used?: string
          render_engine?: string | null
          result_image_url?: string | null
          style_description?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_generations_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_knowledge: {
        Row: {
          category: string | null
          confidence_score: number | null
          created_at: string
          id: string
          key: string
          knowledge_type: string
          success_rate: number | null
          updated_at: string
          usage_count: number | null
          user_id: string | null
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          confidence_score?: number | null
          created_at?: string
          id?: string
          key: string
          knowledge_type: string
          success_rate?: number | null
          updated_at?: string
          usage_count?: number | null
          user_id?: string | null
          value: NonNullable<Json>
        }
        Update: {
          category?: string | null
          confidence_score?: number | null
          created_at?: string
          id?: string
          key?: string
          knowledge_type?: string
          success_rate?: number | null
          updated_at?: string
          usage_count?: number | null
          user_id?: string | null
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      app_settings: {
        Row: {
          created_at: string
          id: string
          key: string
          updated_at: string
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          key: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Update: {
          created_at?: string
          id?: string
          key?: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      brand_styles: {
        Row: {
          accent_color: string | null
          accent_font: string | null
          all_imagery: Json | null
          approved_layouts: string[] | null
          archetype: string | null
          body_font: string | null
          brand_id: string
          brand_voice: string[] | null
          color_palette: Json | null
          created_at: string | null
          cultural_context: string | null
          custom_prompts: Json | null
          hashtags: string[] | null
          heading_font: string | null
          icon_style: string | null
          id: string
          imagery_style: string | null
          industry: string | null
          logo_backgrounds: string[] | null
          logo_clear_space: string | null
          logo_min_size: string | null
          logo_placement_rules: string[] | null
          mission: string | null
          mood_keywords: string[] | null
          pattern_style: string | null
          photography_donts: string[] | null
          photography_dos: string[] | null
          photography_style: string | null
          preferred_render_engine: string | null
          primary_color: string | null
          print_color_mode: string | null
          restricted_elements: string[] | null
          secondary_color: string | null
          social_handles: Json | null
          tagline: string | null
          target_audience: string | null
          tone_keywords: string[] | null
          typography_scale: Json | null
          updated_at: string | null
          writing_style: string | null
        }
        ComputedFields: never
        Insert: {
          accent_color?: string | null
          accent_font?: string | null
          all_imagery?: Json | null
          approved_layouts?: string[] | null
          archetype?: string | null
          body_font?: string | null
          brand_id: string
          brand_voice?: string[] | null
          color_palette?: Json | null
          created_at?: string | null
          cultural_context?: string | null
          custom_prompts?: Json | null
          hashtags?: string[] | null
          heading_font?: string | null
          icon_style?: string | null
          id?: string
          imagery_style?: string | null
          industry?: string | null
          logo_backgrounds?: string[] | null
          logo_clear_space?: string | null
          logo_min_size?: string | null
          logo_placement_rules?: string[] | null
          mission?: string | null
          mood_keywords?: string[] | null
          pattern_style?: string | null
          photography_donts?: string[] | null
          photography_dos?: string[] | null
          photography_style?: string | null
          preferred_render_engine?: string | null
          primary_color?: string | null
          print_color_mode?: string | null
          restricted_elements?: string[] | null
          secondary_color?: string | null
          social_handles?: Json | null
          tagline?: string | null
          target_audience?: string | null
          tone_keywords?: string[] | null
          typography_scale?: Json | null
          updated_at?: string | null
          writing_style?: string | null
        }
        Update: {
          accent_color?: string | null
          accent_font?: string | null
          all_imagery?: Json | null
          approved_layouts?: string[] | null
          archetype?: string | null
          body_font?: string | null
          brand_id?: string
          brand_voice?: string[] | null
          color_palette?: Json | null
          created_at?: string | null
          cultural_context?: string | null
          custom_prompts?: Json | null
          hashtags?: string[] | null
          heading_font?: string | null
          icon_style?: string | null
          id?: string
          imagery_style?: string | null
          industry?: string | null
          logo_backgrounds?: string[] | null
          logo_clear_space?: string | null
          logo_min_size?: string | null
          logo_placement_rules?: string[] | null
          mission?: string | null
          mood_keywords?: string[] | null
          pattern_style?: string | null
          photography_donts?: string[] | null
          photography_dos?: string[] | null
          photography_style?: string | null
          preferred_render_engine?: string | null
          primary_color?: string | null
          print_color_mode?: string | null
          restricted_elements?: string[] | null
          secondary_color?: string | null
          social_handles?: Json | null
          tagline?: string | null
          target_audience?: string | null
          tone_keywords?: string[] | null
          typography_scale?: Json | null
          updated_at?: string | null
          writing_style?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "brand_styles_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
        ]
      }
      brandhub_push_log: {
        Row: {
          assets_pushed: NonNullable<Json>
          brand_id: string
          brandhub_token: string
          created_at: string
          error_message: string | null
          id: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assets_pushed?: NonNullable<Json>
          brand_id: string
          brandhub_token: string
          created_at?: string
          error_message?: string | null
          id?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          assets_pushed?: NonNullable<Json>
          brand_id?: string
          brandhub_token?: string
          created_at?: string
          error_message?: string | null
          id?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "brandhub_push_log_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
        ]
      }
      brands: {
        Row: {
          brandhub_auto_sync: boolean | null
          brandhub_last_checked: string | null
          brandhub_last_synced: string | null
          brandhub_share_token: string | null
          created_at: string | null
          description: string | null
          id: string
          is_default: boolean | null
          logo_monochrome_url: string | null
          logo_reversed_url: string | null
          logo_url: string | null
          name: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brandhub_auto_sync?: boolean | null
          brandhub_last_checked?: string | null
          brandhub_last_synced?: string | null
          brandhub_share_token?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          is_default?: boolean | null
          logo_monochrome_url?: string | null
          logo_reversed_url?: string | null
          logo_url?: string | null
          name: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          brandhub_auto_sync?: boolean | null
          brandhub_last_checked?: string | null
          brandhub_last_synced?: string | null
          brandhub_share_token?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          is_default?: boolean | null
          logo_monochrome_url?: string | null
          logo_reversed_url?: string | null
          logo_url?: string | null
          name?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      deck_outlines: {
        Row: {
          brand_id: string | null
          created_at: string
          download_url: string | null
          filename: string | null
          id: string
          outline: NonNullable<Json>
          source_kind: string | null
          subtitle: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brand_id?: string | null
          created_at?: string
          download_url?: string | null
          filename?: string | null
          id?: string
          outline: NonNullable<Json>
          source_kind?: string | null
          subtitle?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          brand_id?: string | null
          created_at?: string
          download_url?: string | null
          filename?: string | null
          id?: string
          outline?: NonNullable<Json>
          source_kind?: string | null
          subtitle?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      deck_templates: {
        Row: {
          content: NonNullable<Json>
          created_at: string
          description: string | null
          id: string
          is_shared: boolean
          name: string
          palette: NonNullable<Json>
          source_kind: string
          theme_prompt: string | null
          thumbnail: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content?: NonNullable<Json>
          created_at?: string
          description?: string | null
          id?: string
          is_shared?: boolean
          name: string
          palette?: NonNullable<Json>
          source_kind: string
          theme_prompt?: string | null
          thumbnail?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: NonNullable<Json>
          created_at?: string
          description?: string | null
          id?: string
          is_shared?: boolean
          name?: string
          palette?: NonNullable<Json>
          source_kind?: string
          theme_prompt?: string | null
          thumbnail?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      editable_templates: {
        Row: {
          asset_type: string
          background: NonNullable<Json>
          category: string
          color_mode: string | null
          created_at: string
          created_by: string | null
          default_colors: NonNullable<Json>
          default_fonts: NonNullable<Json>
          description: string | null
          dimensions: NonNullable<Json>
          dpi: number | null
          fields: NonNullable<Json>
          id: string
          is_premium: boolean | null
          is_system_template: boolean | null
          name: string
          preview_url: string | null
          prompt: string | null
          source: string | null
          tags: string[] | null
          thumbnail: string | null
          updated_at: string
          vendor_id: string | null
        }
        ComputedFields: never
        Insert: {
          asset_type: string
          background?: NonNullable<Json>
          category?: string
          color_mode?: string | null
          created_at?: string
          created_by?: string | null
          default_colors?: NonNullable<Json>
          default_fonts?: NonNullable<Json>
          description?: string | null
          dimensions?: NonNullable<Json>
          dpi?: number | null
          fields?: NonNullable<Json>
          id: string
          is_premium?: boolean | null
          is_system_template?: boolean | null
          name: string
          preview_url?: string | null
          prompt?: string | null
          source?: string | null
          tags?: string[] | null
          thumbnail?: string | null
          updated_at?: string
          vendor_id?: string | null
        }
        Update: {
          asset_type?: string
          background?: NonNullable<Json>
          category?: string
          color_mode?: string | null
          created_at?: string
          created_by?: string | null
          default_colors?: NonNullable<Json>
          default_fonts?: NonNullable<Json>
          description?: string | null
          dimensions?: NonNullable<Json>
          dpi?: number | null
          fields?: NonNullable<Json>
          id?: string
          is_premium?: boolean | null
          is_system_template?: boolean | null
          name?: string
          preview_url?: string | null
          prompt?: string | null
          source?: string | null
          tags?: string[] | null
          thumbnail?: string | null
          updated_at?: string
          vendor_id?: string | null
        }
        Relationships: []
      }
      generation_progress: {
        Row: {
          completed_ai_calls: number
          completed_assets: number
          completed_at: string | null
          current_asset_name: string | null
          current_asset_type: string | null
          error_message: string | null
          estimated_ai_calls: number
          estimated_seconds_remaining: number | null
          id: string
          phase: string
          session_id: string
          started_at: string
          total_assets: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_ai_calls?: number
          completed_assets?: number
          completed_at?: string | null
          current_asset_name?: string | null
          current_asset_type?: string | null
          error_message?: string | null
          estimated_ai_calls?: number
          estimated_seconds_remaining?: number | null
          id?: string
          phase?: string
          session_id: string
          started_at?: string
          total_assets?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_ai_calls?: number
          completed_assets?: number
          completed_at?: string | null
          current_asset_name?: string | null
          current_asset_type?: string | null
          error_message?: string | null
          estimated_ai_calls?: number
          estimated_seconds_remaining?: number | null
          id?: string
          phase?: string
          session_id?: string
          started_at?: string
          total_assets?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      hero_content: {
        Row: {
          badge_text: string | null
          created_at: string
          cta_text: string | null
          description: string | null
          headline_highlight: string | null
          headline_start: string | null
          id: string
          is_active: boolean | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          badge_text?: string | null
          created_at?: string
          cta_text?: string | null
          description?: string | null
          headline_highlight?: string | null
          headline_start?: string | null
          id?: string
          is_active?: boolean | null
          updated_at?: string
          user_id: string
        }
        Update: {
          badge_text?: string | null
          created_at?: string
          cta_text?: string | null
          description?: string | null
          headline_highlight?: string | null
          headline_start?: string | null
          id?: string
          is_active?: boolean | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      logo_placements: {
        Row: {
          asset_type: string
          brand_id: string | null
          created_at: string
          id: string
          scale: number
          updated_at: string
          user_id: string
          x: number
          y: number
        }
        ComputedFields: never
        Insert: {
          asset_type: string
          brand_id?: string | null
          created_at?: string
          id?: string
          scale?: number
          updated_at?: string
          user_id: string
          x?: number
          y?: number
        }
        Update: {
          asset_type?: string
          brand_id?: string | null
          created_at?: string
          id?: string
          scale?: number
          updated_at?: string
          user_id?: string
          x?: number
          y?: number
        }
        Relationships: [
          {
            foreignKeyName: "logo_placements_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
        ]
      }
      print_templates: {
        Row: {
          asset_type: string | null
          bleed_inches: number | null
          color_mode: string | null
          created_at: string
          description: string | null
          file_path: string
          has_die_lines: boolean | null
          has_fold_lines: boolean | null
          has_perforation: boolean | null
          height_inches: number | null
          id: string
          is_favorite: boolean | null
          name: string
          project_id: string | null
          resolution_dpi: number | null
          safe_zone_inches: number | null
          source_vendor: string | null
          specs: NonNullable<Json>
          thumbnail_url: string | null
          updated_at: string
          user_id: string
          width_inches: number | null
        }
        ComputedFields: never
        Insert: {
          asset_type?: string | null
          bleed_inches?: number | null
          color_mode?: string | null
          created_at?: string
          description?: string | null
          file_path: string
          has_die_lines?: boolean | null
          has_fold_lines?: boolean | null
          has_perforation?: boolean | null
          height_inches?: number | null
          id?: string
          is_favorite?: boolean | null
          name: string
          project_id?: string | null
          resolution_dpi?: number | null
          safe_zone_inches?: number | null
          source_vendor?: string | null
          specs?: NonNullable<Json>
          thumbnail_url?: string | null
          updated_at?: string
          user_id: string
          width_inches?: number | null
        }
        Update: {
          asset_type?: string | null
          bleed_inches?: number | null
          color_mode?: string | null
          created_at?: string
          description?: string | null
          file_path?: string
          has_die_lines?: boolean | null
          has_fold_lines?: boolean | null
          has_perforation?: boolean | null
          height_inches?: number | null
          id?: string
          is_favorite?: boolean | null
          name?: string
          project_id?: string | null
          resolution_dpi?: number | null
          safe_zone_inches?: number | null
          source_vendor?: string | null
          specs?: NonNullable<Json>
          thumbnail_url?: string | null
          updated_at?: string
          user_id?: string
          width_inches?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "print_templates_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          applied_brand_id: string | null
          avatar_url: string | null
          created_at: string
          id: string
          name: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          applied_brand_id?: string | null
          avatar_url?: string | null
          created_at?: string
          id?: string
          name?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          applied_brand_id?: string | null
          avatar_url?: string | null
          created_at?: string
          id?: string
          name?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_applied_brand_id_fkey"
            columns: ["applied_brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
        ]
      }
      project_assets: {
        Row: {
          asset_type: string
          content: string | null
          created_at: string
          folder_id: string | null
          id: string
          is_favorite: boolean | null
          metadata: Json | null
          project_id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          asset_type: string
          content?: string | null
          created_at?: string
          folder_id?: string | null
          id?: string
          is_favorite?: boolean | null
          metadata?: Json | null
          project_id: string
          title: string
          updated_at?: string
        }
        Update: {
          asset_type?: string
          content?: string | null
          created_at?: string
          folder_id?: string | null
          id?: string
          is_favorite?: boolean | null
          metadata?: Json | null
          project_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_assets_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          brand_adherence_mode: string | null
          brand_id: string | null
          color_palette: Json | null
          created_at: string
          description: string | null
          event_details: NonNullable<Json>
          folders: Json | null
          generated_assets: Json | null
          id: string
          is_favorite: boolean | null
          logos: Json | null
          name: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brand_adherence_mode?: string | null
          brand_id?: string | null
          color_palette?: Json | null
          created_at?: string
          description?: string | null
          event_details?: NonNullable<Json>
          folders?: Json | null
          generated_assets?: Json | null
          id?: string
          is_favorite?: boolean | null
          logos?: Json | null
          name: string
          updated_at?: string
          user_id: string
        }
        Update: {
          brand_adherence_mode?: string | null
          brand_id?: string | null
          color_palette?: Json | null
          created_at?: string
          description?: string | null
          event_details?: NonNullable<Json>
          folders?: Json | null
          generated_assets?: Json | null
          id?: string
          is_favorite?: boolean | null
          logos?: Json | null
          name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "projects_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
        ]
      }
      prompt_templates: {
        Row: {
          asset_type: string
          created_at: string
          created_by: string | null
          id: string
          is_system: boolean | null
          prompt_template: string
          success_rate: number | null
          template_name: string
          updated_at: string
          usage_count: number | null
          variables: Json | null
        }
        ComputedFields: never
        Insert: {
          asset_type: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_system?: boolean | null
          prompt_template: string
          success_rate?: number | null
          template_name: string
          updated_at?: string
          usage_count?: number | null
          variables?: Json | null
        }
        Update: {
          asset_type?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_system?: boolean | null
          prompt_template?: string
          success_rate?: number | null
          template_name?: string
          updated_at?: string
          usage_count?: number | null
          variables?: Json | null
        }
        Relationships: []
      }
      queue_analytics: {
        Row: {
          asset_type: string
          created_at: string
          duration_ms: number | null
          error_message: string | null
          id: string
          job_id: string
          render_engine: string | null
          retry_count: number | null
          session_id: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          asset_type: string
          created_at?: string
          duration_ms?: number | null
          error_message?: string | null
          id?: string
          job_id: string
          render_engine?: string | null
          retry_count?: number | null
          session_id?: string | null
          status: string
          user_id: string
        }
        Update: {
          asset_type?: string
          created_at?: string
          duration_ms?: number | null
          error_message?: string | null
          id?: string
          job_id?: string
          render_engine?: string | null
          retry_count?: number | null
          session_id?: string | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      render_engines: {
        Row: {
          api_key_encrypted: string | null
          config: Json | null
          created_at: string
          display_name: string
          id: string
          is_active: boolean | null
          is_default: boolean | null
          provider: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          api_key_encrypted?: string | null
          config?: Json | null
          created_at?: string
          display_name: string
          id?: string
          is_active?: boolean | null
          is_default?: boolean | null
          provider: string
          updated_at?: string
          user_id: string
        }
        Update: {
          api_key_encrypted?: string | null
          config?: Json | null
          created_at?: string
          display_name?: string
          id?: string
          is_active?: boolean | null
          is_default?: boolean | null
          provider?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      studio_configs: {
        Row: {
          auto_generate: boolean | null
          created_at: string | null
          default_brand_id: string | null
          default_export_format: string | null
          default_resolution: number | null
          generation_quality: string | null
          id: string
          include_bleed: boolean | null
          include_crop_marks: boolean | null
          layout_preference: string | null
          preferred_model: string | null
          show_advanced_options: boolean | null
          studio_type: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auto_generate?: boolean | null
          created_at?: string | null
          default_brand_id?: string | null
          default_export_format?: string | null
          default_resolution?: number | null
          generation_quality?: string | null
          id?: string
          include_bleed?: boolean | null
          include_crop_marks?: boolean | null
          layout_preference?: string | null
          preferred_model?: string | null
          show_advanced_options?: boolean | null
          studio_type: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          auto_generate?: boolean | null
          created_at?: string | null
          default_brand_id?: string | null
          default_export_format?: string | null
          default_resolution?: number | null
          generation_quality?: string | null
          id?: string
          include_bleed?: boolean | null
          include_crop_marks?: boolean | null
          layout_preference?: string | null
          preferred_model?: string | null
          show_advanced_options?: boolean | null
          studio_type?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "studio_configs_default_brand_id_fkey"
            columns: ["default_brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
        ]
      }
      studio_templates: {
        Row: {
          asset_type: string
          base_prompt: string | null
          bleed_inches: number | null
          category: string | null
          color_mode: string | null
          created_at: string | null
          description: string | null
          height_inches: number | null
          height_px: number | null
          id: string
          is_digital_optimized: boolean | null
          is_featured: boolean | null
          is_print_ready: boolean | null
          is_system: boolean | null
          output_formats: string[] | null
          prompt_variables: string[] | null
          resolution_dpi: number | null
          safe_zone_inches: number | null
          sort_order: number | null
          studio_type: string
          style_modifiers: string[] | null
          tags: string[] | null
          template_name: string
          thumbnail_url: string | null
          updated_at: string | null
          width_inches: number | null
          width_px: number | null
        }
        ComputedFields: never
        Insert: {
          asset_type: string
          base_prompt?: string | null
          bleed_inches?: number | null
          category?: string | null
          color_mode?: string | null
          created_at?: string | null
          description?: string | null
          height_inches?: number | null
          height_px?: number | null
          id?: string
          is_digital_optimized?: boolean | null
          is_featured?: boolean | null
          is_print_ready?: boolean | null
          is_system?: boolean | null
          output_formats?: string[] | null
          prompt_variables?: string[] | null
          resolution_dpi?: number | null
          safe_zone_inches?: number | null
          sort_order?: number | null
          studio_type: string
          style_modifiers?: string[] | null
          tags?: string[] | null
          template_name: string
          thumbnail_url?: string | null
          updated_at?: string | null
          width_inches?: number | null
          width_px?: number | null
        }
        Update: {
          asset_type?: string
          base_prompt?: string | null
          bleed_inches?: number | null
          category?: string | null
          color_mode?: string | null
          created_at?: string | null
          description?: string | null
          height_inches?: number | null
          height_px?: number | null
          id?: string
          is_digital_optimized?: boolean | null
          is_featured?: boolean | null
          is_print_ready?: boolean | null
          is_system?: boolean | null
          output_formats?: string[] | null
          prompt_variables?: string[] | null
          resolution_dpi?: number | null
          safe_zone_inches?: number | null
          sort_order?: number | null
          studio_type?: string
          style_modifiers?: string[] | null
          tags?: string[] | null
          template_name?: string
          thumbnail_url?: string | null
          updated_at?: string | null
          width_inches?: number | null
          width_px?: number | null
        }
        Relationships: []
      }
      user_media: {
        Row: {
          created_at: string
          height: number | null
          id: string
          kind: string
          mime: string | null
          name: string
          size: number | null
          storage_path: string
          tags: string[]
          updated_at: string
          url: string
          user_id: string
          width: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          height?: number | null
          id?: string
          kind?: string
          mime?: string | null
          name: string
          size?: number | null
          storage_path: string
          tags?: string[]
          updated_at?: string
          url: string
          user_id: string
          width?: number | null
        }
        Update: {
          created_at?: string
          height?: number | null
          id?: string
          kind?: string
          mime?: string | null
          name?: string
          size?: number | null
          storage_path?: string
          tags?: string[]
          updated_at?: string
          url?: string
          user_id?: string
          width?: number | null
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
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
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
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
