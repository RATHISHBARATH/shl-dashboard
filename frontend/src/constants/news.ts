// =========================
// Technology keywords
// =========================
export const TOPICS = [
  "ai",
  "artificial intelligence",
  "machine learning",
  "deep learning",
  "llm",
  "chatgpt",
  "openai",
  "claude",
  "gemini",
  "copilot",

  "gpu",
  "nvidia",
  "amd",
  "intel",
  "chip",
  "chips",
  "processor",
  "semiconductor",

  "automation",
  "robotics",

  "software",
  "programming",
  "developer",
  "java",
  "python",
  "typescript",
  "react",
  "spring boot",
  "fastapi",
  "docker",
  "kubernetes",

  "aws",
  "azure",
  "gcp",
  "cloud",

  "cybersecurity",
  "security",
  "devops",

  "microsoft",
  "google",
  "apple",
  "amazon",
  "meta",
  "oracle",
  "ibm",
  "tesla",
];

// =========================
// Filter unwanted news
// =========================
export const EXCLUDED_KEYWORDS = [
  "adult",
  "porn",
  "sex",
  "violence",
  "murder",
  "assault",
  "spam",
  "clickbait",
];

// =========================
// Cache
// =========================
export const CACHE_KEY = "live_news_cache";

export const ARCHIVE_STORAGE_KEY =
  "live_news_archive";

// Keep for backward compatibility
export const CACHE_DURATION =
  5 * 60 * 1000;

// Also export the newer name
export const CACHE_DURATION_MS =
  CACHE_DURATION;

// Poll every 30 minutes
export const POLL_INTERVAL_MS =
  30 * 60 * 1000;

// Maximum archived articles
export const MAX_ARCHIVE_SIZE = 500;