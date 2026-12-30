import { defineConfig } from "vitest/config";

// API uçlarının testleri de "@/..." yollarını bulsun.
export default defineConfig({ resolve: { alias: { "@": import.meta.dirname } } });
