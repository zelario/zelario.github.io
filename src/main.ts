import "./styles/base.css";
import "./styles/page.css";
import "./styles/disclosure-panel.css";
import "./styles/project-visual.css";
import "./styles/project-inspector.css";
import "./styles/navigation.css";
import { createNavigation, type SectionId } from "./components/navigation";
import { createPage } from "./components/page";
import { createProjectInspector } from "./components/projectInspector";
import type { ProjectId } from "./data/portfolio";
import { createElement, findElement } from "./dom";

let activeSection: SectionId = "work";
let openProjectId: ProjectId | null = null;
let morphingProjectId: ProjectId | null = null;
let isContactBehindNavigation = false;
let isJumpingToSection = false;
let jumpTimer: number | undefined;

const root = document.documentElement;
const skipLink = createElement(
  `<a class="skip-link" href="#work">Skip to selected work</a>`,
);
const page = createPage(openProject);
const inspector = createProjectInspector({
  onClose: closeProject,
  onSelect: openProject,
});
const navigation = createNavigation({
  onSelectSection: scrollToSection,
  onSelectProject: openProject,
});

function renderNavigation() {
  navigation.update({
    activeSection,
    openProjectId,
    isOnDarkSurface: openProjectId === null && isContactBehindNavigation,
  });
}

function renderOpenProject() {
  const isOpen = openProjectId !== null;
  page.inert = isOpen;
  page.setAttribute("aria-hidden", String(isOpen));
  root.style.overflow = isOpen ? "hidden" : "";
  // The empty scrollbar gutter shows the root color next to an open project.
  root.style.backgroundColor = isOpen ? "var(--bg-subtle)" : "";
  inspector.update(openProjectId);
  renderNavigation();
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function topOfSection(id: SectionId) {
  return findElement(page, `#${id}`).getBoundingClientRect().top;
}

function findSectionInView(): SectionId {
  const viewportHeight = window.innerHeight;
  const pageBottom = root.scrollHeight - 2;
  const isAtBottom = window.scrollY + viewportHeight >= pageBottom;
  const readingLine = viewportHeight * 0.45;

  if (isAtBottom || topOfSection("contact") < readingLine) return "contact";
  if (topOfSection("about") < readingLine) return "about";
  return "work";
}

function updateNavigationState() {
  isContactBehindNavigation = topOfSection("contact") < window.innerHeight - 48;
  // During a jump the target stays selected instead of every section passed.
  if (!isJumpingToSection) activeSection = findSectionInView();
  renderNavigation();
}

function finishJump() {
  window.clearTimeout(jumpTimer);
  isJumpingToSection = false;
  updateNavigationState();
}

function scrollToSection(section: SectionId) {
  activeSection = section;
  isJumpingToSection = true;
  renderNavigation();
  window.clearTimeout(jumpTimer);
  // Fallback for browsers without the scrollend event.
  jumpTimer = window.setTimeout(finishJump, 1500);
  findElement(page, `#${section}`).scrollIntoView({
    behavior: prefersReducedMotion() ? "instant" : "smooth",
    block: "start",
  });
}

function findProjectCard(id: ProjectId) {
  return findElement(page, `#project-${id}`);
}

/* Only the visible side of the morph carries the shared transition name. */
function markMorphingElement() {
  for (const element of document.querySelectorAll<HTMLElement>(
    ".project-stage, .stage-card",
  )) {
    element.style.removeProperty("view-transition-name");
  }
  if (!morphingProjectId) return;
  const visibleElement = openProjectId
    ? findElement(inspector.element, ".stage-card")
    : findProjectCard(morphingProjectId);
  visibleElement.style.setProperty("view-transition-name", "project-stage");
}

/* The card grows into the open project, and shrinks back when it closes. */
function morphProject(id: ProjectId, update: () => void) {
  if (!document.startViewTransition || prefersReducedMotion()) {
    update();
    return;
  }

  root.classList.add("is-morphing");
  morphingProjectId = id;
  markMorphingElement();

  const transition = document.startViewTransition(() => {
    update();
    markMorphingElement();
  });
  transition.ready.catch(() => {});
  transition.finished.finally(() => {
    root.classList.remove("is-morphing");
    morphingProjectId = null;
    markMorphingElement();
  });
}

function openProject(id: ProjectId) {
  const showProject = () => {
    openProjectId = id;
    renderOpenProject();
  };
  if (openProjectId) showProject();
  else morphProject(id, showProject);
}

function closeProject() {
  if (!openProjectId) return;
  const card = findProjectCard(openProjectId);
  // After switching projects, the page returns to the last one seen.
  card.scrollIntoView({ behavior: "instant", block: "nearest" });
  morphProject(openProjectId, () => {
    openProjectId = null;
    // The page must stop being inert before the card can take focus.
    renderOpenProject();
    card.focus({ preventScroll: true });
  });
}

findElement(document, "#app").append(
  skipLink,
  page,
  inspector.element,
  navigation.element,
);
renderOpenProject();
updateNavigationState();

window.addEventListener("scroll", updateNavigationState, { passive: true });
window.addEventListener("resize", updateNavigationState);
window.addEventListener("scrollend", finishJump);
