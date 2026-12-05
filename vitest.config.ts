import path from "node:path";

import { defineConfig } from "vitest/config";

// Fuso de Brasília nos testes: é onde o app roda no dia a dia e onde bugs de data aparecem.
process.env.TZ = "America/Sao_Paulo";

export default defineConfig({
  resolve: {
    alias: { "@": path.resolve(__dirname, ".") },
  },
  test: {
    include: ["lib/**/*.test.ts"],
  },
});
