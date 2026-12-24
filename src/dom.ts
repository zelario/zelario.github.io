/* Builds one element from markup. Only used with the content of this site. */
export function createElement<ElementType extends Element = HTMLElement>(
  markup: string,
): ElementType {
  const template = document.createElement("template");
  template.innerHTML = markup.trim();
  return template.content.firstElementChild as ElementType;
}

export function findElement<ElementType extends Element = HTMLElement>(
  root: ParentNode,
  selector: string,
): ElementType {
  const element = root.querySelector<ElementType>(selector);
  if (!element) throw new Error(`Element not found: ${selector}`);
  return element;
}

export function setAttributes(
  element: Element,
  attributes: Record<string, string | number>,
) {
  for (const [name, value] of Object.entries(attributes)) {
    element.setAttribute(name, String(value));
  }
}
