/// <reference types="vite/client" />

// טיפוס משתני הסביבה - תיאור לכל המשתנים הנגישים מ-import.meta.env
interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string;
  readonly VITE_API_CHAT_ENDPOINT: string;
  readonly VITE_API_STOP_ENDPOINT: string;
  readonly VITE_API_HISTORY_ENDPOINT: string;
  readonly VITE_API_CONVERSATION_ENDPOINT: string;
  readonly VITE_API_FEEDBACK_ENDPOINT: string;
  readonly VITE_API_ANALYTICS_ENDPOINT: string;
  readonly VITE_FORUM_CHAT_URL: string;
  readonly VITE_HISTORY_MAX_ITEMS: string;
  readonly VITE_MAP_DEFAULT_RADIUS_METERS: string;
  readonly VITE_API_TIMEOUT_MS: string;
  readonly VITE_ANALYTICS_ENABLED: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

// מודולים של CSS Modules
declare module '*.module.css' {
  const classes: { readonly [key: string]: string };
  export default classes;
}
