import ispetase from "../../data/ispetase.svg";
import { petaseSequence } from "../../data/visualData";
import { findElement, setAttributes } from "../../dom";
import { createOptionChips } from "./optionChips";

type ResidueId = "S" | "D" | "H";
type ResidueSelection = ResidueId | "all";

const lineLength = 42;
const catalyticResidues: {
  id: ResidueId;
  label: string;
  position: number;
  x: number;
  y: number;
}[] = [
  { id: "S", label: "Ser160", position: 158, x: 400, y: 454 },
  { id: "D", label: "Asp206", position: 204, x: 435, y: 347 },
  { id: "H", label: "His237", position: 235, x: 369, y: 331 },
];

const residueOptions: { id: ResidueSelection; label: string }[] = [
  { id: "all", label: "All three" },
  ...catalyticResidues,
];

function residueMarkup(residue: (typeof catalyticResidues)[number]) {
  return `
    <g class="residue-node" data-residue="${residue.id}">
      <circle
        class="residue-halo"
        cx="${residue.x}"
        cy="${residue.y}"
        r="29"
        fill="rgba(48, 209, 88, 0.24)"
      />
      <circle
        class="residue-dot"
        cx="${residue.x}"
        cy="${residue.y}"
        r="17"
        stroke="#ffffff"
        stroke-width="4"
      />
      <text
        x="${residue.x}"
        y="${residue.y + 7}"
        fill="#1d1d1f"
        font-family="monospace"
        font-size="21"
        font-weight="700"
        text-anchor="middle"
      >${residue.id}</text>
    </g>
  `;
}

function aminoAcidMarkup(aminoAcid: string, position: number) {
  const x = 44 + (position % lineLength) * 18.2;
  const residue = catalyticResidues.find((item) => item.position === position);
  const residueAttributes = residue
    ? `data-amino-acid="${residue.id}" font-weight="700"`
    : "";
  return `<tspan x="${x}" ${residueAttributes}>${aminoAcid}</tspan>`;
}

function sequenceMarkup() {
  const aminoAcids = petaseSequence.split("").map(aminoAcidMarkup);
  const lines: string[] = [];
  for (let start = 0; start < aminoAcids.length; start += lineLength) {
    const y = 728 + lines.length * 29;
    const line = aminoAcids.slice(start, start + lineLength).join("");
    lines.push(`<text y="${y}" fill="#1d1d1f">${line}</text>`);
  }
  return lines.join("");
}

export function renderEnzymeVisual(frame: HTMLElement, isInteractive: boolean) {
  frame.innerHTML = `
    <svg
      viewBox="-12 45 860 925"
      role="img"
      aria-label="Structure of the IsPETase enzyme above its amino acid sequence, with the three catalytic residues marked in both"
    >
      <image href="${ispetase}" x="118" y="60" width="600" height="600" />
      ${catalyticResidues.map(residueMarkup).join("")}
      <!-- Amino acid sequence as read by the model -->
      <g font-family="monospace" font-size="21">${sequenceMarkup()}</g>
      <text x="44" y="952" fill="#6e6e73" font-size="27">IsPETase. The three marked amino acids cut the plastic.</text>
    </svg>
  `;

  function showSelection(selection: ResidueSelection) {
    for (const { id } of catalyticResidues) {
      const isActive = selection === "all" || selection === id;
      const node = findElement(frame, `[data-residue="${id}"]`);
      const halo = findElement(node, ".residue-halo");
      const dot = findElement(node, ".residue-dot");
      const aminoAcid = findElement(frame, `[data-amino-acid="${id}"]`);

      node.classList.toggle("is-dim", !isActive);
      halo.setAttribute("visibility", selection === id ? "visible" : "hidden");
      dot.setAttribute("fill", isActive ? "#30d158" : "#d1d1d6");
      setAttributes(aminoAcid, {
        fill: isActive ? "#1a7f37" : "#1d1d1f",
        "text-decoration": isActive ? "underline" : "none",
      });
    }
  }

  showSelection("all");
  if (isInteractive) {
    frame.append(createOptionChips(residueOptions, "all", showSelection));
  }
}
