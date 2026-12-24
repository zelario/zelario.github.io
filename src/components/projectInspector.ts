import { projects, type ProjectId, type ProjectItem } from "../data/portfolio";
import { createElement, findElement } from "../dom";
import { renderProjectVisual } from "./projectVisual";

interface ProjectInspectorOptions {
  onClose: () => void;
  onSelect: (id: ProjectId) => void;
}

function projectMarkup(project: ProjectItem) {
  return `
    <div class="inspector-shell">
      <div class="inspector-stage">
        <div class="stage-card"></div>
        <p class="inspector-hint">${project.interactionHint}</p>
      </div>
      <div class="inspector-copy">
        <p class="inspector-domain">${project.domain}</p>
        <h2 id="inspector-title" tabindex="-1">${project.title}</h2>
        <p class="inspector-summary">${project.summary}</p>
        <p class="inspector-detail">${project.detailNote}</p>
        <div class="inspector-actions">
          <a
            class="btn-sleek btn-dark"
            href="${project.url}"
            target="_blank"
            rel="noreferrer"
          >${project.linkLabel ?? "Open on GitHub"}</a>
        </div>
      </div>
    </div>
  `;
}

/* The full-screen view of one project. */
export function createProjectInspector(options: ProjectInspectorOptions) {
  const element = createElement(`
    <div
      class="inspector-backdrop"
      role="dialog"
      aria-modal="true"
      aria-hidden="true"
      aria-labelledby="inspector-title"
      inert
    >
      <div class="inspector-bar">
        <button type="button" class="btn-sleek btn-quiet">
          Back to all projects
        </button>
      </div>
    </div>
  `);
  findElement(element, "button").addEventListener("click", options.onClose);

  let openProjectId: ProjectId | null = null;
  let displayedProjectId: ProjectId | null = null;

  function displayProject(id: ProjectId) {
    const project = projects.find((item) => item.id === id)!;
    const shell = createElement(projectMarkup(project));
    element.querySelector(".inspector-shell")?.remove();
    element.append(shell);
    renderProjectVisual(findElement(shell, ".stage-card"), id, true);
    displayedProjectId = id;
  }

  /* A closed project stays in place, so it is still visible as it fades out. */
  function update(projectId: ProjectId | null) {
    const isOpen = projectId !== null;
    const hasNewProject = isOpen && projectId !== openProjectId;
    openProjectId = projectId;

    element.classList.toggle("is-open", isOpen);
    element.setAttribute("aria-hidden", String(!isOpen));
    element.inert = !isOpen;

    if (!hasNewProject) return;
    if (projectId !== displayedProjectId) displayProject(projectId);
    element.scrollTop = 0;
    requestAnimationFrame(() => {
      findElement(element, "#inspector-title").focus({ preventScroll: true });
    });
  }

  function selectNeighbor(step: 1 | -1) {
    const index = projects.findIndex((item) => item.id === openProjectId);
    const neighborIndex = (index + step + projects.length) % projects.length;
    options.onSelect(projects[neighborIndex].id);
  }

  window.addEventListener("keydown", (event) => {
    if (!openProjectId) return;
    if (event.key === "Escape") {
      options.onClose();
      return;
    }
    // Arrow keys belong to the lap slider while it has focus.
    if (event.target instanceof HTMLInputElement) return;
    if (event.key === "ArrowRight") selectNeighbor(1);
    if (event.key === "ArrowLeft") selectNeighbor(-1);
  });

  return { element, update };
}
