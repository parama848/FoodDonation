import { createFileRoute } from "@tanstack/react-router";
import { SpaMount } from "@/spa-mount";

export const Route = createFileRoute("/$")({
  component: SpaMount,
});