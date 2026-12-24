import { findElement } from "../../dom";
import { createOptionChips } from "./optionChips";

const illustration = `
  <svg
    viewBox="240 -20 740 710"
    role="img"
    aria-label="A CV next to a job posting that asks for Docker. CV Maxing asks the candidate about it and adds the answer to the CV."
  >
    <!-- Job posting -->
    <g transform="translate(610 120) rotate(8)">
      <rect width="290" height="410" rx="20" fill="#e5e5ea" />
      <path
        d="M30 48h130M30 82h220M30 98h200M30 160h220M30 176h220M30 192h170M30 260h220M30 276h195M30 292h210"
        stroke="#aeaeb2"
        stroke-width="5"
        stroke-linecap="round"
      />
      <rect x="150" y="112" width="102" height="34" rx="10" fill="#ffffff" />
      <text x="164" y="135" fill="#1d1d1f" font-size="21" font-weight="600">Docker</text>
    </g>

    <!-- Candidate CV -->
    <g transform="translate(355 72) rotate(-6 180 260)">
      <rect
        width="355"
        height="505"
        rx="22"
        fill="#ffffff"
        stroke="#e5e5ea"
        stroke-width="2"
      />
      <text x="36" y="95" fill="#1d1d1f" font-size="62" font-weight="700">CV.</text>
      <path d="M38 126h279" stroke="#e5e5ea" stroke-width="2" />
      <g fill="#1d1d1f" font-size="16" font-weight="600">
        <text x="38" y="162">Skills</text>
        <text x="38" y="262">Experience</text>
        <text x="38" y="397">Education</text>
      </g>
      <path
        d="M38 180h241M38 282h160M38 300h266M38 313h230M38 326h250M38 352h263M38 365h218M38 417h220M38 430h167"
        stroke="#d1d1d6"
        stroke-width="4"
        stroke-linecap="round"
      />
      <g class="cv-addition">
        <rect x="32" y="194" width="290" height="36" rx="10" fill="#e8f1ff" />
        <text x="42" y="218" fill="#0055b8" font-size="18" font-weight="500">Docker, used in two projects</text>
      </g>
    </g>

    <!-- Question and answer -->
    <g font-size="21">
      <rect x="586" y="474" width="338" height="94" rx="20" fill="#1d1d1f" />
      <text x="610" y="514" fill="#f5f5f7">The job asks for Docker.</text>
      <text x="610" y="544" fill="#f5f5f7">Have you used it?</text>
      <g class="cv-reply">
        <rect
          x="660"
          y="580"
          width="264"
          height="56"
          rx="20"
          fill="#ffffff"
          stroke="#d8d8de"
          stroke-width="2"
        />
        <text x="684" y="615" fill="#1d1d1f" font-weight="500">Yes, in two projects.</text>
      </g>
    </g>
  </svg>
`;

const answerOptions = [
  { id: "before", label: "Before the answer" },
  { id: "after", label: "After the answer" },
] as const;

export function renderCvMaxingVisual(
  frame: HTMLElement,
  isInteractive: boolean,
) {
  frame.innerHTML = illustration;
  if (!isInteractive) return;

  const addition = findElement(frame, ".cv-addition");
  const reply = findElement(frame, ".cv-reply");
  const chips = createOptionChips(answerOptions, "after", (selectedId) => {
    const isHidden = selectedId === "before";
    addition.classList.toggle("is-hidden", isHidden);
    reply.classList.toggle("is-hidden", isHidden);
  });
  frame.append(chips);
}
