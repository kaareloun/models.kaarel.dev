import { analytics } from "@soroi/sdk/analytics";
import { createSoroi } from "@soroi/sdk/client";
import { errors } from "@soroi/sdk/errors";

const SOROI_KEY = "pk_8246376ad846317b01afe092e6e2103b";
const ERRORS_PROJECT = "models-kaarel-dev";
const ANALYTICS_SITE = "e109f4ef-622c-42de-be93-1b72e63fdbf8";

export function startSoroiTelemetry() {
  if (!import.meta.env.PROD || typeof window === "undefined") return;
  createSoroi({
    publicKey: SOROI_KEY,
    environment: "production",
    use: [errors({ project: ERRORS_PROJECT }), analytics({ site: ANALYTICS_SITE })],
  });
}
