import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "beutner-dev",
		compatibilityDate: "2026-06-30",
		entrypoint: "@astrojs/cloudflare/entrypoints/server",
		assets: {
			notFoundHandling: "404-page",
		},
		env: {
			ASSETS: bindings.assets(),
		},
	},
});
