import type { Project } from "../../types";
import sia from "./ai-automation/sia";
import nuncaCierro from "./ai-automation/nunca-cierro";
import n8nPipelines from "./ai-automation/n8n-pipelines";
import dinerance from "./web-saas/dinerance";
import puntoFrio from "./web-saas/punto-frio";
import tramiteFacil from "./web-saas/tramite-facil";
import aiEngineerLab from "./web-saas/ai-engineer-lab";
import operationsHub from "./web-saas/operations-hub";
import pianio from "./web-saas/pianio";
import shade from "./extensions-tools/shade";
import amplifier from "./extensions-tools/amplifier";
import promptDrawer from "./extensions-tools/prompt-drawer";
import adoptafacil from "./academic/adoptafacil";
import canvaApp from "./academic/canva-app";
import videoProgrammer from "./academic/video-programmer";

export const projects: Project[] = [
  sia,
  nuncaCierro,
  n8nPipelines,
  dinerance,
  puntoFrio,
  tramiteFacil,
  aiEngineerLab,
  operationsHub,
  pianio,
  shade,
  amplifier,
  promptDrawer,
  adoptafacil,
  canvaApp,
  videoProgrammer,
];
