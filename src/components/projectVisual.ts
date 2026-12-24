import type { ProjectId } from "../data/portfolio";
import { createElement } from "../dom";
import { renderCvMaxingVisual } from "./visuals/cvMaxingVisual";
import { renderDeadlinesVisual } from "./visuals/deadlinesVisual";
import { renderEnzymeVisual } from "./visuals/enzymeVisual";
import { renderFormulaOneVisual } from "./visuals/formulaOneVisual";

type VisualRenderer = (frame: HTMLElement, isInteractive: boolean) => void;

const visualRenderers: Record<ProjectId, VisualRenderer> = {
  "cv-maxing": renderCvMaxingVisual,
  enzyme: renderEnzymeVisual,
  f1: renderFormulaOneVisual,
  deadlines: renderDeadlinesVisual,
};

export function renderProjectVisual(
  container: HTMLElement,
  projectId: ProjectId,
  isInteractive = false,
) {
  const frame = createElement(`<div class="visual-frame visual-light"></div>`);
  frame.classList.toggle("is-interactive", isInteractive);
  container.append(frame);
  visualRenderers[projectId](frame, isInteractive);
}
