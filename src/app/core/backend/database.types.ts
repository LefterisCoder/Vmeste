export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      daily_steps: {
        Row: {
          automatic: number | null;
          automatic_at: string | null;
          corrected: number | null;
          date: string;
          person: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          automatic?: number | null;
          automatic_at?: string | null;
          corrected?: number | null;
          date: string;
          person?: string;
          updated_at?: string;
        };
        Update: {
          automatic?: number | null;
          automatic_at?: string | null;
          corrected?: number | null;
          date?: string;
          person?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'daily_steps_person_fkey';
            columns: ['person'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['person'];
          },
          {
            foreignKeyName: 'daily_steps_person_fkey';
            columns: ['person'];
            isOneToOne: false;
            referencedRelation: 'steps_connections';
            referencedColumns: ['person'];
          },
        ];
      };
      dinner_votes: {
        Row: {
          date: string;
          person: string;
          recipe_id: string;
          wanted: boolean;
        };
        ComputedFields: never;
        Insert: {
          date: string;
          person?: string;
          recipe_id: string;
          wanted: boolean;
        };
        Update: {
          date?: string;
          person?: string;
          recipe_id?: string;
          wanted?: boolean;
        };
        Relationships: [
          {
            foreignKeyName: 'dinner_votes_person_fkey';
            columns: ['person'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['person'];
          },
          {
            foreignKeyName: 'dinner_votes_person_fkey';
            columns: ['person'];
            isOneToOne: false;
            referencedRelation: 'steps_connections';
            referencedColumns: ['person'];
          },
        ];
      };
      matches: {
        Row: {
          checked_at: string;
          competition: string;
          home: boolean;
          id: string;
          kickoff: string;
          opponent: string;
          time_known: boolean;
        };
        ComputedFields: never;
        Insert: {
          checked_at?: string;
          competition: string;
          home: boolean;
          id: string;
          kickoff: string;
          opponent: string;
          time_known: boolean;
        };
        Update: {
          checked_at?: string;
          competition?: string;
          home?: boolean;
          id?: string;
          kickoff?: string;
          opponent?: string;
          time_known?: boolean;
        };
        Relationships: [];
      };
      planned_meals: {
        Row: {
          added: boolean;
          date: string;
          recipe_id: string;
        };
        ComputedFields: never;
        Insert: {
          added?: boolean;
          date: string;
          recipe_id: string;
        };
        Update: {
          added?: boolean;
          date?: string;
          recipe_id?: string;
        };
        Relationships: [];
      };
      profiles: {
        Row: {
          display_name: string;
          person: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          display_name: string;
          person: string;
          user_id: string;
        };
        Update: {
          display_name?: string;
          person?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      purchases: {
        Row: {
          aisle: string | null;
          bought_at: string;
          item_id: string;
          name: NonNullable<Json>;
        };
        ComputedFields: never;
        Insert: {
          aisle?: string | null;
          bought_at?: string;
          item_id: string;
          name: NonNullable<Json>;
        };
        Update: {
          aisle?: string | null;
          bought_at?: string;
          item_id?: string;
          name?: NonNullable<Json>;
        };
        Relationships: [];
      };
      push_subscriptions: {
        Row: {
          auth: string;
          endpoint: string;
          language: string;
          p256dh: string;
          person: string;
          shopping: boolean;
          tasks: boolean;
          time_zone: string;
          wishlist: boolean;
        };
        ComputedFields: never;
        Insert: {
          auth: string;
          endpoint: string;
          language: string;
          p256dh: string;
          person?: string;
          shopping?: boolean;
          tasks?: boolean;
          time_zone: string;
          wishlist?: boolean;
        };
        Update: {
          auth?: string;
          endpoint?: string;
          language?: string;
          p256dh?: string;
          person?: string;
          shopping?: boolean;
          tasks?: boolean;
          time_zone?: string;
          wishlist?: boolean;
        };
        Relationships: [
          {
            foreignKeyName: 'push_subscriptions_person_fkey';
            columns: ['person'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['person'];
          },
          {
            foreignKeyName: 'push_subscriptions_person_fkey';
            columns: ['person'];
            isOneToOne: false;
            referencedRelation: 'steps_connections';
            referencedColumns: ['person'];
          },
        ];
      };
      recipe_likes: {
        Row: {
          person: string;
          recipe_id: string;
        };
        ComputedFields: never;
        Insert: {
          person?: string;
          recipe_id: string;
        };
        Update: {
          person?: string;
          recipe_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'recipe_likes_person_fkey';
            columns: ['person'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['person'];
          },
          {
            foreignKeyName: 'recipe_likes_person_fkey';
            columns: ['person'];
            isOneToOne: false;
            referencedRelation: 'steps_connections';
            referencedColumns: ['person'];
          },
        ];
      };
      shopping_items: {
        Row: {
          added_by: string;
          aisle: string | null;
          amount_unit: string | null;
          amount_value: number | null;
          id: string;
          ingredient_id: string | null;
          name: NonNullable<Json>;
          position: number;
          recipe_id: string | null;
          recipe_name: Json | null;
          ticked: boolean;
        };
        ComputedFields: never;
        Insert: {
          added_by?: string;
          aisle?: string | null;
          amount_unit?: string | null;
          amount_value?: number | null;
          id?: string;
          ingredient_id?: string | null;
          name: NonNullable<Json>;
          position?: never;
          recipe_id?: string | null;
          recipe_name?: Json | null;
          ticked?: boolean;
        };
        Update: {
          added_by?: string;
          aisle?: string | null;
          amount_unit?: string | null;
          amount_value?: number | null;
          id?: string;
          ingredient_id?: string | null;
          name?: NonNullable<Json>;
          position?: never;
          recipe_id?: string | null;
          recipe_name?: Json | null;
          ticked?: boolean;
        };
        Relationships: [
          {
            foreignKeyName: 'shopping_items_added_by_fkey';
            columns: ['added_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['person'];
          },
          {
            foreignKeyName: 'shopping_items_added_by_fkey';
            columns: ['added_by'];
            isOneToOne: false;
            referencedRelation: 'steps_connections';
            referencedColumns: ['person'];
          },
        ];
      };
      tasks: {
        Row: {
          created_at: string;
          created_by: string | null;
          day: string | null;
          done: boolean;
          id: string;
          person: string;
          remind_at: string | null;
          repeat_hourly: boolean;
          title: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          created_by?: string | null;
          day?: string | null;
          done?: boolean;
          id?: string;
          person?: string;
          remind_at?: string | null;
          repeat_hourly?: boolean;
          title: string;
        };
        Update: {
          created_at?: string;
          created_by?: string | null;
          day?: string | null;
          done?: boolean;
          id?: string;
          person?: string;
          remind_at?: string | null;
          repeat_hourly?: boolean;
          title?: string;
        };
        Relationships: [];
      };
      trip_savings: {
        Row: {
          cents: number;
          created_at: string;
          id: string;
          person: string;
          trip_id: string;
        };
        ComputedFields: never;
        Insert: {
          cents: number;
          created_at?: string;
          id?: string;
          person?: string;
          trip_id: string;
        };
        Update: {
          cents?: number;
          created_at?: string;
          id?: string;
          person?: string;
          trip_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'trip_savings_person_fkey';
            columns: ['person'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['person'];
          },
          {
            foreignKeyName: 'trip_savings_trip_id_fkey';
            columns: ['trip_id'];
            isOneToOne: false;
            referencedRelation: 'trips';
            referencedColumns: ['id'];
          },
        ];
      };
      trips: {
        Row: {
          created_at: string;
          ends_on: string | null;
          goal_cents: number;
          id: string;
          name: string;
          starts_on: string | null;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          ends_on?: string | null;
          goal_cents: number;
          id?: string;
          name: string;
          starts_on?: string | null;
        };
        Update: {
          created_at?: string;
          ends_on?: string | null;
          goal_cents?: number;
          id?: string;
          name?: string;
          starts_on?: string | null;
        };
        Relationships: [];
      };
      wishes: {
        Row: {
          bought: boolean;
          created_at: string;
          created_by: string;
          id: string;
          link: string | null;
          name: string;
          note: string;
          owner: string;
          picture: string | null;
          price_cents: number | null;
          surprise: boolean;
        };
        ComputedFields: never;
        Insert: {
          bought?: boolean;
          created_at?: string;
          created_by?: string;
          id?: string;
          link?: string | null;
          name: string;
          note?: string;
          owner: string;
          picture?: string | null;
          price_cents?: number | null;
          surprise?: boolean;
        };
        Update: {
          bought?: boolean;
          created_at?: string;
          created_by?: string;
          id?: string;
          link?: string | null;
          name?: string;
          note?: string;
          owner?: string;
          picture?: string | null;
          price_cents?: number | null;
          surprise?: boolean;
        };
        Relationships: [
          {
            foreignKeyName: 'wishes_created_by_fkey';
            columns: ['created_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['person'];
          },
          {
            foreignKeyName: 'wishes_created_by_fkey';
            columns: ['created_by'];
            isOneToOne: false;
            referencedRelation: 'steps_connections';
            referencedColumns: ['person'];
          },
        ];
      };
    };
    Views: {
      often_bought: {
        Row: {
          aisle: string | null;
          last_bought_at: string | null;
          name: Json | null;
          times: number;
        };
        ComputedFields: never;
        Relationships: [];
      };
      steps_connections: {
        Row: {
          last_sent_at: string | null;
          person: string;
        };
        ComputedFields: never;
        Relationships: [];
      };
    };
    Functions: {
      add_recipe_items: {
        Args: { ingredients: Json; recipe: string; title: Json };
        Returns: undefined;
      };
      claim_reminders: {
        Args: { at?: string };
        Returns: {
          auth: string;
          competition: string;
          days_before: number;
          endpoint: string;
          home: boolean;
          kickoff: string;
          language: string;
          match_id: string;
          moved: boolean;
          opponent: string;
          p256dh: string;
          time_known: boolean;
          time_zone: string;
        }[];
      };
      claim_task_reminders: {
        Args: { at?: string };
        Returns: {
          auth: string;
          due: string;
          endpoint: string;
          language: string;
          p256dh: string;
          person: string;
          task_id: string;
          time_zone: string;
          title: string;
        }[];
      };
      correct_steps: { Args: { day: string; steps: number }; Returns: undefined };
      create_steps_code: { Args: Record<PropertyKey, never>; Returns: string };
      is_matches_schedule: { Args: { secret: string }; Returns: boolean };
      push_keys: {
        Args: { new_private_key?: string; new_public_key?: string };
        Returns: {
          private_key: string;
          public_key: string;
        }[];
      };
      record_steps: { Args: { code: string; days: Json }; Returns: string };
      return_reminder: {
        Args: { days_before: number; endpoint: string; kickoff: string; match_id: string };
        Returns: undefined;
      };
      return_task_reminder: {
        Args: { due: string; endpoint: string; task_id: string };
        Returns: undefined;
      };
      save_matches: { Args: { feed: Json }; Returns: number };
      set_cooking_timers: { Args: { endpoint: string; timers: Json }; Returns: undefined };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, 'public'>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    ? (DefaultSchema['Tables'] & DefaultSchema['Views'])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema['Tables'] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema['Tables'] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema['Enums'] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums']
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums'][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema['Enums']
    ? DefaultSchema['Enums'][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    keyof DefaultSchema['CompositeTypes'] | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes']
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes'][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema['CompositeTypes']
    ? DefaultSchema['CompositeTypes'][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {},
  },
} as const;
