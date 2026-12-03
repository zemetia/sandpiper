import { defineConfig, type Plugin } from "vite";
import vinext from "vinext";
import { cloudflare } from "@cloudflare/vite-plugin";
import { responseStoreServiceBinding } from "./cloudflare.config";
import { responseStoreAdapter } from "@vinext/cloudflare/cache/response-store-adapter";
import { imagesOptimizer } from "@vinext/cloudflare/images/images-optimizer";

/**
 * Cloudflare Workers cannot load native `.node` addons such as `sharp`.
 * Payload gracefully skips server-side resizing when `config.sharp` is undefined.
 */
function stubNativeSharp(): Plugin {
  const virtualId = "\0virtual:stub-sharp";
  return {
    name: "stub-native-sharp",
    enforce: "pre",
    resolveId(id) {
      if (id === "sharp" || id.startsWith("sharp/")) return virtualId;
      return undefined;
    },
    load(id) {
      if (id === virtualId) return "export default undefined;\n";
      return undefined;
    },
  };
}

export default defineConfig({
  plugins: [
    stubNativeSharp(),
    vinext({
      cache: responseStoreAdapter(),
      images: { optimizer: imagesOptimizer() },
    }),
    cloudflare({
      auxiliaryWorkers: [{ config: responseStoreServiceBinding }],
      viteEnvironment: {
        name: "rsc",
        childEnvironments: ["ssr"],
      },
    }),
  ],
});
