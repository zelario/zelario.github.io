import { findElement } from "../dom";

export function disclosurePanelMarkup(title: string, content: string) {
  return `
    <div class="disclosure">
      <button type="button" class="disclosure-trigger" aria-expanded="false">
        <span class="trigger-title">${title}</span>
        <span class="trigger-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="M12 5v14M5 12h14"
              stroke="currentColor"
              stroke-width="1.75"
              stroke-linecap="round"
            />
          </svg>
        </span>
      </button>
      <div class="disclosure-body" aria-hidden="true">
        <div class="disclosure-inner">
          <div class="disclosure-content">${content}</div>
        </div>
      </div>
    </div>
  `;
}

export function activateDisclosurePanels(root: ParentNode) {
  for (const panel of root.querySelectorAll(".disclosure")) {
    const trigger = findElement(panel, ".disclosure-trigger");
    const body = findElement(panel, ".disclosure-body");

    trigger.addEventListener("click", () => {
      const isOpen = panel.classList.toggle("is-open");
      trigger.setAttribute("aria-expanded", String(isOpen));
      body.setAttribute("aria-hidden", String(!isOpen));
    });
  }
}
