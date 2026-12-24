import { findElement, setAttributes } from "../../dom";
import { createOptionChips } from "./optionChips";

type DeadlineCaseId = "simple" | "normal" | "urgent";

interface DeadlineCase {
  id: DeadlineCaseId;
  label: string;
  firstDay: number;
  pausesInHolidays: boolean;
  deadlineDay: number;
  result: string;
  reason: string;
}

// A 10-day term sent on 11 December 2026. Dates checked with the calculator.
// Days are numbered from Monday 7 December (0) to Sunday 10 January (34).
const calendarDays = Array.from({ length: 35 }, (_, index) => index);
const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const sentDay = 4;
const notifiedDay = 7;
const courtHolidays = { first: 15, last: 27 };
const termLength = 10;

const deadlineCases: DeadlineCase[] = [
  {
    id: "simple",
    label: "Just add 10 days",
    firstDay: 5,
    pausesInHolidays: false,
    deadlineDay: 14,
    result: "21 December",
    reason: "The simple count, which is wrong.",
  },
  {
    id: "normal",
    label: "Normal case",
    firstDay: 8,
    pausesInHolidays: true,
    deadlineDay: 30,
    result: "6 January",
    reason: "Court holidays pause the count.",
  },
  {
    id: "urgent",
    label: "Urgent case",
    firstDay: 8,
    pausesInHolidays: false,
    deadlineDay: 21,
    result: "28 December",
    reason: "No pause, but courts are closed on the 24th.",
  },
];

function isCourtHoliday(day: number) {
  return day >= courtHolidays.first && day <= courtHolidays.last;
}

function dayOfMonth(day: number) {
  return day < 25 ? day + 7 : day - 24;
}

function findCountedDays(deadlineCase: DeadlineCase) {
  const countableDays = calendarDays.filter((day) => {
    const isPaused = deadlineCase.pausesInHolidays && isCourtHoliday(day);
    return day >= deadlineCase.firstDay && !isPaused;
  });
  return countableDays.slice(0, termLength);
}

function describeDay(
  day: number,
  deadlineCase: DeadlineCase,
  countedDays: number[],
) {
  const isSimpleCount = deadlineCase.id === "simple";

  if (day === deadlineCase.deadlineDay) {
    return {
      fill: isSimpleCount ? "#6e6e73" : "#2c6e6e",
      numberColor: "#ffffff",
      numberWeight: 700,
      note: "due",
      noteColor: "#ffffff",
    };
  }

  if (countedDays.includes(day)) {
    return {
      fill: isSimpleCount ? "#e5e5ea" : "#cfe8e7",
      numberColor: "#1d1d1f",
      numberWeight: 500,
      note: String(countedDays.indexOf(day) + 1),
      noteColor: isSimpleCount ? "#5f5f64" : "#235a5a",
    };
  }

  let note = "";
  if (day === sentDay) note = "sent";
  if (day === notifiedDay && !isSimpleCount) note = "notified";
  return {
    fill: isCourtHoliday(day) ? "#f2f2f5" : "#ffffff",
    numberColor: day === sentDay ? "#1d1d1f" : "#6e6e73",
    numberWeight: 500,
    note,
    noteColor: "#5f5f64",
  };
}

function weekdayMarkup(weekday: string, column: number) {
  return `<text x="${108 + column * 114}" y="142">${weekday}</text>`;
}

function dayMarkup(day: number) {
  const x = 55 + (day % 7) * 114;
  const y = 162 + Math.floor(day / 7) * 124;
  return `
    <g data-day="${day}" transform="translate(${x} ${y})" text-anchor="middle">
      <rect
        width="106"
        height="116"
        rx="24"
        stroke="${day === sentDay ? "#1d1d1f" : "transparent"}"
        stroke-width="2.5"
      />
      <text class="day-number" x="53" y="58" font-size="34">${dayOfMonth(day)}</text>
      <text class="day-note" x="53" y="92" font-size="21"></text>
    </g>
  `;
}

export function renderDeadlinesVisual(
  frame: HTMLElement,
  isInteractive: boolean,
) {
  frame.innerHTML = `
    <svg viewBox="0 20 900 900" role="img">
      <text x="55" y="72" fill="#6e6e73" font-size="27">Sent on 11 December, 10 days to reply</text>
      <g fill="#6e6e73" font-size="21" text-anchor="middle">
        ${weekdays.map(weekdayMarkup).join("")}
      </g>
      ${calendarDays.map(dayMarkup).join("")}
      <text x="55" y="850" font-size="27">
        <tspan class="deadline-result" font-weight="600"></tspan>
        <tspan class="deadline-reason" fill="#6e6e73"></tspan>
      </text>
    </svg>
  `;

  function showCase(caseId: DeadlineCaseId) {
    const deadlineCase = deadlineCases.find((item) => item.id === caseId)!;
    const countedDays = findCountedDays(deadlineCase);

    for (const day of calendarDays) {
      const cell = findElement(frame, `[data-day="${day}"]`);
      const dayNumber = findElement(cell, ".day-number");
      const dayNote = findElement(cell, ".day-note");
      const appearance = describeDay(day, deadlineCase, countedDays);

      findElement(cell, "rect").setAttribute("fill", appearance.fill);
      setAttributes(dayNumber, {
        fill: appearance.numberColor,
        "font-weight": appearance.numberWeight,
      });
      dayNote.setAttribute("fill", appearance.noteColor);
      dayNote.textContent = appearance.note;
    }

    const result = findElement(frame, ".deadline-result");
    result.setAttribute("fill", caseId === "simple" ? "#1d1d1f" : "#2c6e6e");
    result.textContent = `${deadlineCase.result}.`;
    findElement(frame, ".deadline-reason").textContent = deadlineCase.reason;
    findElement(frame, "svg").setAttribute(
      "aria-label",
      `Calendar from 7 December to 10 January. A 10-day term sent on 11 December ends on ${deadlineCase.result}. ${deadlineCase.reason}`,
    );
  }

  showCase("normal");
  if (isInteractive) {
    frame.append(createOptionChips(deadlineCases, "normal", showCase));
  }
}
