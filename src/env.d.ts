interface ImportMetaEnv {
  readonly PUBLIC_WEB3FORMS_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

interface Window {
  /** Set by Tracking.astro; missing when no tracker is configured. */
  cookieChoice?: { made: boolean; set(yes: boolean): void };
}
