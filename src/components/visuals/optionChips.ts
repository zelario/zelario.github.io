import { createElement } from "../../dom";

interface Option<OptionId> {
  id: OptionId;
  label: string;
}

/* A row of buttons where one option is always selected. */
export function createOptionChips<OptionId extends string>(
  options: readonly Option<OptionId>[],
  initialId: OptionId,
  onSelect: (id: OptionId) => void,
) {
  const controls = createElement(`<div class="visual-controls"></div>`);

  for (const option of options) {
    const chip = createElement(
      `<button type="button" class="control-chip">${option.label}</button>`,
    );
    chip.classList.toggle("is-active", option.id === initialId);
    chip.addEventListener("click", () => {
      controls.querySelector(".is-active")?.classList.remove("is-active");
      chip.classList.add("is-active");
      onSelect(option.id);
    });
    controls.append(chip);
  }

  return controls;
}
