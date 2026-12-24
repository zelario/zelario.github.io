import {
  certifications,
  contactLinks,
  education,
  experience,
  otherItems,
  projects,
  techGroups,
  type ProjectId,
  type ProjectItem,
} from "../data/portfolio";
import portrait from "../data/portrait.webp";
import { createElement, findElement } from "../dom";
import {
  activateDisclosurePanels,
  disclosurePanelMarkup,
} from "./disclosurePanel";
import { renderProjectVisual } from "./projectVisual";

interface Entry {
  title: string;
  period: string;
  subtitle: string;
  description?: string;
}

function entryListMarkup(entries: Entry[]) {
  const items = entries.map(
    (entry) => `
      <div class="entry-item">
        <div class="entry-top">
          <strong>${entry.title}</strong>
          <span class="entry-period">${entry.period}</span>
        </div>
        <p class="entry-role">${entry.subtitle}</p>
        ${entry.description ? `<p class="entry-desc">${entry.description}</p>` : ""}
      </div>
    `,
  );
  return `<div class="entry-list">${items.join("")}</div>`;
}

function technologiesMarkup() {
  const groups = techGroups.map((group) => {
    const chips = group.items.map(
      (technology) => `<span class="tech-chip">${technology}</span>`,
    );
    return `
      <div class="tech-group">
        <h4>${group.label}</h4>
        <div class="chip-list">${chips.join("")}</div>
      </div>
    `;
  });
  return `<div class="tech-groups">${groups.join("")}</div>`;
}

function plainListMarkup(title: string, items: string[]) {
  const listItems = items.map((item) => `<li>${item}</li>`);
  return `
    <div>
      <h4>${title}</h4>
      <ul class="plain-list">${listItems.join("")}</ul>
    </div>
  `;
}

function projectCardMarkup(project: ProjectItem) {
  return `
    <article class="project-item" data-project-id="${project.id}">
      <button
        type="button"
        id="project-${project.id}"
        class="project-stage"
        aria-label="Open ${project.title}"
      >
        <div class="stage-inner"></div>
      </button>
      <div class="project-meta">
        <span class="project-domain">${project.domain}</span>
        <h3>
          <button type="button" class="project-title-button" tabindex="-1">
            ${project.title}
          </button>
        </h3>
        <p class="project-summary">${project.summary}</p>
      </div>
    </article>
  `;
}

function heroMarkup() {
  return `
    <header class="band band-white hero-band" id="top">
      <div class="container hero">
        <h1>José<br />Amado</h1>
        <img
          class="hero-portrait"
          src="${portrait}"
          alt="Portrait of José Amado"
          width="1200"
          height="1130"
        />
      </div>
    </header>
  `;
}

function workMarkup() {
  return `
    <section
      class="band band-subtle work-band"
      id="work"
      aria-labelledby="work-title"
    >
      <div class="container">
        <h2 class="work-title" id="work-title">Selected work</h2>
        <div class="project-grid">
          ${projects.map(projectCardMarkup).join("")}
        </div>
      </div>
    </section>
  `;
}

function aboutMarkup() {
  const experienceEntries = experience.map((item) => ({
    title: item.org,
    period: item.period,
    subtitle: item.role,
    description: item.description,
  }));
  const educationEntries = education.map((item) => ({
    title: item.degree,
    period: item.period,
    subtitle: item.institution,
    description: item.note,
  }));
  const certificationEntries = certifications.map((item) => ({
    title: item.name,
    period: item.year,
    subtitle: item.issuer,
  }));
  const others = `
    <div class="other-grid">
      ${plainListMarkup("Hackathons", otherItems.hackathons)}
      ${plainListMarkup("Languages", otherItems.languages)}
    </div>
  `;

  return `
    <section
      class="band band-white about-band"
      id="about"
      aria-labelledby="about-title"
    >
      <div class="container about-layout">
        <div class="about-intro-col">
          <h2 id="about-title">About</h2>
          <p class="about-headline">
            Informatics Engineer specializing in Artificial Intelligence and
            Data Science.
          </p>
          <p class="about-bio">
            I'm from Coimbra, Portugal. Away from the keyboard, I'm usually at
            the gym or listening to music, and often both. I also love films and
            video games.
          </p>
        </div>
        <div class="about-panels">
          ${disclosurePanelMarkup("Experience", entryListMarkup(experienceEntries))}
          ${disclosurePanelMarkup("Education", entryListMarkup(educationEntries))}
          ${disclosurePanelMarkup("Technologies", technologiesMarkup())}
          ${disclosurePanelMarkup("Certifications", entryListMarkup(certificationEntries))}
          ${disclosurePanelMarkup("Others", others)}
        </div>
      </div>
    </section>
  `;
}

function contactMarkup() {
  return `
    <section
      class="band band-obsidian contact-band"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div class="container contact-inner">
        <div class="contact-copy">
          <h2 id="contact-title">Get in touch.</h2>
        </div>
        <div class="contact-actions">
          <button
            type="button"
            class="btn-sleek btn-quiet-inverse copy-email-button"
            title="Copy ${contactLinks.email}"
          >
            <span class="email-label" aria-live="polite">
              <span class="email-label-idle" aria-hidden="false">Email</span>
              <span class="email-label-copied" aria-hidden="true">Copied</span>
            </span>
          </button>
          <a
            class="btn-sleek btn-quiet-inverse"
            href="${contactLinks.github}"
            target="_blank"
            rel="noreferrer"
          >GitHub</a>
          <a
            class="btn-sleek btn-quiet-inverse"
            href="${contactLinks.linkedin}"
            target="_blank"
            rel="noreferrer"
          >LinkedIn</a>
        </div>
      </div>
      <div class="container">
        <footer class="site-footer">
          <a href="#top">José Amado</a>
          <span>Coimbra, PT</span>
          <span>2026</span>
        </footer>
      </div>
    </section>
  `;
}

function activateEmailButton(page: HTMLElement) {
  const button = findElement(page, ".copy-email-button");
  const idleLabel = findElement(button, ".email-label-idle");
  const copiedLabel = findElement(button, ".email-label-copied");
  let resetTimer: number | undefined;

  function showCopied(isCopied: boolean) {
    idleLabel.setAttribute("aria-hidden", String(isCopied));
    copiedLabel.setAttribute("aria-hidden", String(!isCopied));
  }

  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(contactLinks.email);
      showCopied(true);
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => showCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${contactLinks.email}`;
    }
  });
}

export function createPage(onOpenProject: (id: ProjectId) => void) {
  const page = createElement(`
    <main>
      ${heroMarkup()}
      ${workMarkup()}
      ${aboutMarkup()}
      ${contactMarkup()}
    </main>
  `);

  for (const project of projects) {
    const card = findElement(page, `[data-project-id="${project.id}"]`);
    renderProjectVisual(findElement(card, ".stage-inner"), project.id);
    for (const button of card.querySelectorAll("button")) {
      button.addEventListener("click", () => onOpenProject(project.id));
    }
  }

  activateDisclosurePanels(page);
  activateEmailButton(page);
  return page;
}
