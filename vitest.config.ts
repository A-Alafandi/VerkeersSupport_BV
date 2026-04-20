import { defineConfig, mergeConfig } from "vitest/config";
import viteConfig from "./vite.config";

export default mergeConfig(
    viteConfig,
    defineConfig({
        test: {
            environment: "node",
            include: ["tests/server/**/*.test.ts"],
            reporters: "default",
            restoreMocks: true,
            clearMocks: true,
        },
    }),
);
