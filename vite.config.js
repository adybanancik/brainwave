import { resolve } from "node:path";
import { defineConfig } from "vite";
import handlebars from "vite-plugin-handlebars";

export default defineConfig({
  base: "./",
  build: {
    rollupOptions: {
      input: {
        agency: resolve(__dirname, "index.html"),
        saas: resolve(__dirname, "saas.html"),
        coworking: resolve(__dirname, "coworking.html"),
        jobs: resolve(__dirname, "jobs.html"),
        web: resolve(__dirname, "web-app.html"),
        ecommerce: resolve(__dirname, "ecommerce.html"),
        mobile: resolve(__dirname, "mobile-app.html"),
        consultation: resolve(__dirname, "consultation.html"),
        product: resolve(__dirname, "product.html"),
        b2b: resolve(__dirname, "b2b.html"),
      },
    },
  },
  resolve: {
    alias: { "@": resolve(__dirname) },
  },
  plugins: [
    handlebars({
      partialDirectory: resolve(__dirname, "modules"),
    }),
  ],
});
