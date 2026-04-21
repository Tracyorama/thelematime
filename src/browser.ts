import { compute } from "./index.js";
import { format, type FormatOptions, type Language, type YearSuffix } from "./format.js";

export * from "./index.js";

function parseBool(v: string | null | undefined, fallback: boolean): boolean {
  if (v == null) return fallback;
  return v !== "false" && v !== "0" && v !== "no";
}

function parseLang(v: string | null | undefined): Language {
  switch (v) {
    case "english": case "symbol": case "poor-latin": case "latin":
      return v;
    default:
      return "latin";
  }
}

function parseYearSuffix(v: string | null | undefined): YearSuffix {
  switch (v) {
    case "a.l.": case "al": case "AL":        return "a.l.";
    case "era-legis": case "eralegis":        return "era-legis";
    case "none":                              return "none";
    default:                                  return "a.l.";
  }
}

function render(el: Element): void {
  const evdate = el.getAttribute("data-evdate");
  const when = evdate ? new Date(evdate) : new Date();
  if (isNaN(when.getTime())) {
    el.textContent = "(invalid data-evdate)";
    return;
  }

  const opts: FormatOptions = {
    lang: parseLang(el.getAttribute("data-lang")),
    showDegree: parseBool(el.getAttribute("data-show-deg"), true),
    showWeekday: parseBool(el.getAttribute("data-show-dow"), true),
    showYear: parseBool(el.getAttribute("data-show-year"), true),
    separator: el.getAttribute("data-separator") ?? " : ",
    yearSuffix: parseYearSuffix(el.getAttribute("data-year-suffix")),
  };

  const tz = el.getAttribute("data-tz") ?? undefined;
  const td = compute(when, { timeZone: tz });
  el.textContent = format(td, opts);
}

function renderAll(): void {
  document.querySelectorAll<HTMLElement>("span.date93, .thelematime").forEach(render);
}

declare global {
  interface Window { ThelemaTime?: unknown; }
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderAll);
  } else {
    renderAll();
  }
}

export { render, renderAll };
