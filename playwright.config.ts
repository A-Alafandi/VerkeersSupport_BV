import { defineConfig } from "@playwright/test";

export default defineConfig({
    testDir: "./tests/e2e",
    fullyParallel: false,
    retries: process.env.CI ? 2 : 0,
    use: {
        baseURL: "http://127.0.0.1:4175",
        headless: true,
    },
    webServer: {
        command: "npx vite --mode test --host 127.0.0.1 --port 4175",
        url: "http://127.0.0.1:4175",
        reuseExistingServer: !process.env.CI,
        timeout: 120000,
    },
});
