import {
  alonsoSpeed,
  spoonCurve,
  strollSpeed,
  suzukaTrack,
} from "../../data/visualData";
import { createElement, findElement, setAttributes } from "../../dom";

const initialLapProgress = 68;
const traceStartX = 55;
const traceEndX = 843;
const traceWidthPerLap = 795.8;
// The track outline starts 3.5% of a lap after the timing line.
const trackStartOffset = 0.035;
const spoonZone = { startX: 562, endX: 621 };

const lapMarkers = `
  <line
    class="trace-line"
    y1="665"
    y2="885"
    stroke="#1d1d1f"
    stroke-width="2"
    stroke-dasharray="4 4"
  />
  <circle class="trace-handle" cy="665" r="5.5" fill="#1d1d1f" />
  <circle
    class="track-marker"
    r="13"
    fill="#1d1d1f"
    stroke="#ffffff"
    stroke-width="5"
  />
`;

function illustrationMarkup(isInteractive: boolean) {
  return `
    <svg
      viewBox="0 20 900 960"
      role="img"
      aria-label="Suzuka circuit and the speed traces of Alonso and Stroll in 2025 qualifying. Stroll loses 0.25 seconds at Spoon Curve."
    >
      <path
        class="track-outline"
        d="${suzukaTrack}"
        fill="none"
        stroke="#aeaeb2"
        stroke-width="4"
        stroke-linejoin="round"
      />
      <path
        class="spoon-curve"
        d="${spoonCurve}"
        fill="none"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <text class="spoon-label" x="55" y="440" font-size="27">Stroll loses 0.25 s at Spoon</text>
      <rect class="spoon-zone" x="562" y="670" width="59" height="210" rx="8" />
      <path
        d="${strollSpeed}"
        stroke="#6e6e73"
        stroke-width="2.5"
        fill="none"
        stroke-dasharray="6 4"
      />
      <path
        d="${alonsoSpeed}"
        stroke="#e07b00"
        stroke-width="2.75"
        fill="none"
      />
      ${isInteractive ? lapMarkers : ""}
      <g font-size="27">
        <text x="55" y="72" fill="#6e6e73">Suzuka, qualifying 2025</text>
        <text x="55" y="935" fill="#a85400" font-weight="500">Alonso 1:28.337</text>
        <text x="845" y="935" fill="#6e6e73" text-anchor="end">Stroll 1:29.271</text>
      </g>
    </svg>
  `;
}

const scrubberMarkup = `
  <div class="visual-controls scrubber-bar">
    <label class="scrubber-label" for="f1-lap-scrubber">
      <span>Lap distance</span>
      <strong></strong>
    </label>
    <input
      id="f1-lap-scrubber"
      type="range"
      min="0"
      max="100"
      value="${initialLapProgress}"
    />
  </div>
`;

function traceXAt(lapProgress: number) {
  return traceStartX + (lapProgress / 100) * (traceEndX - traceStartX);
}

function isInSpoonZone(traceX: number) {
  return traceX >= spoonZone.startX && traceX <= spoonZone.endX;
}

export function renderFormulaOneVisual(
  frame: HTMLElement,
  isInteractive: boolean,
) {
  frame.innerHTML = illustrationMarkup(isInteractive);

  function highlightSpoon(isHighlighted: boolean) {
    setAttributes(findElement(frame, ".spoon-curve"), {
      stroke: isHighlighted ? "#ff9f0a" : "#1d1d1f",
      "stroke-width": isHighlighted ? 10 : 7.5,
    });
    setAttributes(findElement(frame, ".spoon-label"), {
      fill: isHighlighted ? "#a85400" : "#1d1d1f",
      "font-weight": isHighlighted ? 600 : 400,
    });
    setAttributes(findElement(frame, ".spoon-zone"), {
      fill: isHighlighted ? "rgba(255, 159, 10, 0.2)" : "rgba(0, 0, 0, 0.05)",
    });
  }

  highlightSpoon(isInSpoonZone(traceXAt(initialLapProgress)));
  if (!isInteractive) return;

  const track = findElement<SVGPathElement>(frame, ".track-outline");
  const traceLine = findElement(frame, ".trace-line");
  const traceHandle = findElement(frame, ".trace-handle");
  const trackMarker = findElement(frame, ".track-marker");
  const scrubberBar = createElement(scrubberMarkup);
  const progressLabel = findElement(scrubberBar, "strong");
  const slider = findElement<HTMLInputElement>(scrubberBar, "input");
  frame.append(scrubberBar);

  function showLapProgress(lapProgress: number) {
    const traceX = traceXAt(lapProgress);
    setAttributes(traceLine, { x1: traceX, x2: traceX });
    setAttributes(traceHandle, { cx: traceX });

    const lapFraction = (traceX - traceStartX) / traceWidthPerLap;
    const trackFraction = (lapFraction - trackStartOffset + 1) % 1;
    const trackLength = track.getTotalLength();
    const trackPoint = track.getPointAtLength(trackFraction * trackLength);
    setAttributes(trackMarker, { cx: trackPoint.x, cy: trackPoint.y });

    const isInSpoon = isInSpoonZone(traceX);
    highlightSpoon(isInSpoon);
    progressLabel.textContent = isInSpoon
      ? "Spoon Curve (−0.25 s)"
      : `${lapProgress}%`;
  }

  slider.addEventListener("input", () => showLapProgress(slider.valueAsNumber));
  showLapProgress(initialLapProgress);
}
