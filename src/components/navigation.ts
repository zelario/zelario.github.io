import { projects, type ProjectId } from "../data/portfolio";
import { createElement } from "../dom";

export type SectionId = "work" | "about" | "contact";

export interface NavigationState {
  activeSection: SectionId;
  openProjectId: ProjectId | null;
  isOnDarkSurface: boolean;
}

interface NavigationOptions {
  onSelectSection: (section: SectionId) => void;
  onSelectProject: (id: ProjectId) => void;
}

const sections: { id: SectionId; label: string }[] = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

const shortProjectLabels: Record<ProjectId, string> = {
  "cv-maxing": "CV Maxing",
  enzyme: "Enzymes",
  f1: "F1",
  deadlines: "Deadlines",
};

const projectItems = projects.map((project) => ({
  id: project.id,
  label: shortProjectLabels[project.id],
}));

/* A bar that switches sections, or projects while one is open. */
export function createNavigation(options: NavigationOptions) {
  const element = createElement(`
    <nav class="glass-nav liquid-glass">
      <span class="indicator" aria-hidden="true"></span>
    </nav>
  `);

  let isProjectMode: boolean | null = null;
  let activeIndex = 0;
  let buttons: HTMLElement[] = [];

  let pointerId: number | null = null;
  let dragStartX = 0;
  let didDrag = false;

  function selectIndex(index: number) {
    const lastIndex = buttons.length - 1;
    const clampedIndex = Math.max(0, Math.min(lastIndex, index));
    if (!isProjectMode) {
      options.onSelectSection(sections[clampedIndex].id);
    } else if (clampedIndex !== activeIndex) {
      options.onSelectProject(projects[clampedIndex].id);
    }
  }

  function showItems(items: { label: string }[]) {
    for (const button of buttons) button.remove();
    buttons = items.map((item, index) => {
      const button = createElement(`
        <button type="button" class="nav-item"><span>${item.label}</span></button>
      `);
      button.addEventListener("click", () => {
        if (!didDrag) selectIndex(index);
      });
      return button;
    });
    element.append(...buttons);
  }

  function update(state: NavigationState) {
    const shouldShowProjects = state.openProjectId !== null;
    const items = shouldShowProjects ? projectItems : sections;

    if (shouldShowProjects !== isProjectMode) {
      isProjectMode = shouldShowProjects;
      showItems(items);
      element.classList.toggle("is-project-mode", isProjectMode);
      element.setAttribute(
        "aria-label",
        isProjectMode ? "Switch open project" : "Primary navigation",
      );
    }

    const activeId = state.openProjectId ?? state.activeSection;
    activeIndex = items.findIndex((item) => item.id === activeId);
    buttons.forEach((button, index) => {
      if (index === activeIndex) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });

    element.classList.toggle("liquid-glass-dark", state.isOnDarkSurface);
    element.style.setProperty("--count", String(items.length));
    element.style.setProperty("--at", String(activeIndex));
  }

  function pickFromPointer(event: PointerEvent) {
    const bounds = element.getBoundingClientRect();
    const innerWidth = Math.max(1, bounds.width - 10);
    const relativeX = event.clientX - bounds.left - 5;
    const index = Math.floor((relativeX / innerWidth) * buttons.length);
    if (index !== activeIndex) selectIndex(index);
  }

  function endPointer() {
    pointerId = null;
    // Cleared after the click that ends a drag, so the next one is not ignored.
    window.setTimeout(() => (didDrag = false), 0);
  }

  element.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    pointerId = event.pointerId;
    dragStartX = event.clientX;
    didDrag = false;
  });

  element.addEventListener("pointermove", (event) => {
    if (pointerId === null) return;
    // The button may have been released outside the bar.
    if (event.buttons === 0) {
      pointerId = null;
      return;
    }
    if (!didDrag && Math.abs(event.clientX - dragStartX) > 6) {
      didDrag = true;
      element.setPointerCapture(pointerId);
    }
    if (didDrag) pickFromPointer(event);
  });

  element.addEventListener("pointerup", endPointer);
  element.addEventListener("pointercancel", endPointer);

  return { element, update };
}
