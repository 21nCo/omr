import { toSvelteKitHandler } from "@superfunctions/http-sveltekit";
import { createCloudflareRouteServices } from "$lib/server/cloudflare-runtime.js";
import { createOMRRouter } from "$lib/server/router.js";
import type { RequestHandler } from "./$types";

const handle: RequestHandler = async (event) => {
  const services = createCloudflareRouteServices(event);
  const router = createOMRRouter(
    services.device,
    services.connections,
    services.tools,
    services.execution,
    services.controlPlane,
    services.openRouterVault,
    services.assistedPlayground,
  );
  return toSvelteKitHandler(router)(event);
};

export { handle as GET, handle as POST, handle as PUT, handle as PATCH, handle as DELETE, handle as OPTIONS, handle as HEAD };
