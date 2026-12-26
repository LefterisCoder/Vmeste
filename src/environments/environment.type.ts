export interface Environment {
  /** Null runs the app on sample data, without signing in. */
  readonly supabase: {
    readonly url: string;
    /** The public key. It gives no access by itself: the database rules decide who sees what. */
    readonly publishableKey: string;
  } | null;
}
