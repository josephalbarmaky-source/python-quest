import { createRunnerClient } from "../runtime/runner-client.js";
import { buildAuditJobs, buildShelfJobs, runAudit } from "./audit.js";
import { buildSafetyJobs } from "./safety.js";
import "./qa.css";

export function renderQaShell(root, total, checks = total * 6) {
  root.innerHTML = `<main class="qa-page">
    <h1>Trailcraft development QA</h1>
    <p>Runs teaching examples, practice solutions and unfinished practice drafts, references, alternatives, mistakes and Study Shelf examples through the actual isolated Python Worker. This page does not change saved learning progress.</p>
    <p id="qa-runtime" role="status">Python engine idle</p>
    <div class="qa-controls">
      <label>First mission <input id="qa-from" type="number" min="1" max="${total}" value="1"></label>
      <label>Last mission <input id="qa-to" type="number" min="1" max="${total}" value="${total}"></label>
      <button id="qa-run" type="button">Run curriculum audit</button>
      <button id="qa-safety" type="button">Run runtime safety checks</button>
      <button id="qa-stop" type="button" disabled>Stop audit</button>
      <button id="qa-download" type="button" disabled>Download JSON report</button>
    </div>
    <progress id="qa-progress" value="0" max="1" aria-label="Audit progress"></progress>
    <p id="qa-status" role="status" aria-live="polite">Ready. ${total} missions; ${checks} curriculum and Shelf checks.</p>
    <p id="qa-summary"></p>
    <details><summary>Report JSON</summary><pre id="qa-report">No report yet.</pre></details>
    <h2>Failures</h2><ol id="qa-failures"></ol>
    <h2>Completed checks</h2><ol id="qa-results" reversed></ol>
    <p><a href="/">Return to Trailcraft</a></p>
  </main>`;
  return Object.fromEntries(
    [
      "from",
      "to",
      "run",
      "safety",
      "stop",
      "download",
      "progress",
      "status",
      "summary",
      "report",
      "failures",
      "results",
      "runtime",
    ].map((name) => [name, root.querySelector(`#qa-${name}`)]),
  );
}

export async function startQa(root) {
  if (!import.meta.env.DEV)
    throw new Error("QA is available only in development");
  const [{ levels, getValidation }, { fixtures }, { UNITS }] =
    await Promise.all([
      import("../curriculum/index.js"),
      import("../../tests/fixtures/v3/index.js"),
      import("../curriculum/structure.js"),
    ]);
  const allJobs = [
    ...buildAuditJobs(levels, fixtures, getValidation),
    ...buildShelfJobs(levels, UNITS, getValidation),
  ];
  const elements = renderQaShell(root, levels.length, allJobs.length);
  const runner = createRunnerClient({
    indexURL: new URL(
      import.meta.env.BASE_URL + "assets/pyodide/",
      location.origin,
    ).href,
    onStateChange: ({ status }) => {
      elements.runtime.textContent = `Python engine ${status}`;
    },
  });
  let cancelled = false;
  let report = null;
  let busy = false;

  function recordProgress(snapshot) {
    elements.progress.max = snapshot.total;
    elements.progress.value = snapshot.completed;
    elements.status.textContent = `${snapshot.completed}/${snapshot.total} checked — ${snapshot.passed} passed, ${snapshot.failed} failed. Latest: ${snapshot.current.id}`;
    const row = document.createElement("li");
    row.textContent = `${snapshot.current.passed ? "PASS" : "FAIL"} ${snapshot.current.id} (${snapshot.current.durationMs} ms)`;
    elements.results.prepend(row);
    if (!snapshot.current.passed) {
      const failure = document.createElement("li");
      const label = document.createElement("strong");
      label.textContent = snapshot.current.id;
      const details = document.createElement("pre");
      details.textContent = JSON.stringify(snapshot.current, null, 2);
      failure.append(label, details);
      elements.failures.append(failure);
    }
  }

  async function execute(kind) {
    if (busy) return;
    try {
      const first = Number(elements.from.value);
      const last = Number(elements.to.value);
      if (
        kind === "curriculum" &&
        (!Number.isInteger(first) ||
          !Number.isInteger(last) ||
          first < 1 ||
          last > levels.length ||
          first > last)
      ) {
        throw new Error(
          `Choose a mission range between 1 and ${levels.length}`,
        );
      }
      const selected = levels.filter(
        (level) => level.id >= first && level.id <= last,
      );
      const jobs =
        kind === "safety"
          ? buildSafetyJobs()
          : allJobs.filter(
              (job) => job.level.id >= first && job.level.id <= last,
            );
      busy = true;
      cancelled = false;
      report = null;
      elements.run.disabled = true;
      elements.safety.disabled = true;
      elements.stop.disabled = false;
      elements.download.disabled = true;
      elements.results.replaceChildren();
      elements.failures.replaceChildren();
      elements.summary.textContent = "";
      elements.report.textContent = "Audit in progress.";
      elements.status.textContent = `Starting ${jobs.length} real Worker checks…`;
      elements.progress.max = jobs.length;
      elements.progress.value = 0;
      report = await runAudit(jobs, runner, {
        onProgress: recordProgress,
        isCancelled: () => cancelled,
      });
      report.environment = {
        browser: navigator.userAgent,
        crossOriginIsolated: globalThis.crossOriginIsolated,
        href: location.href,
      };
      report.scope =
        kind === "safety"
          ? { kind }
          : {
              kind,
              first,
              last,
              missions: selected.length,
              missionArtifacts: jobs.filter((job) => job.kind !== "shelf")
                .length,
              shelfExamples: jobs.filter((job) => job.kind === "shelf").length,
            };
      elements.status.textContent = `${report.cancelled ? "Stopped: incomplete coverage" : "Audit complete"}. ${report.completed}/${report.total} checked; ${report.passed} passed; ${report.failed} failed.`;
      elements.summary.textContent = report.cancelled
        ? "Rerun the required range before treating this as complete evidence."
        : report.failed
          ? "Review the failure details below."
          : "All selected checks passed through the Python Worker.";
      elements.report.textContent = JSON.stringify(report, null, 2);
      elements.download.disabled = false;
    } catch (error) {
      elements.status.textContent = `Audit error: ${error.message}`;
    } finally {
      busy = false;
      elements.run.disabled = false;
      elements.safety.disabled = false;
      elements.stop.disabled = true;
    }
  }

  elements.run.addEventListener("click", () => execute("curriculum"));
  elements.safety.addEventListener("click", () => execute("safety"));
  elements.stop.addEventListener("click", () => {
    cancelled = true;
    runner.stop();
  });
  elements.download.addEventListener("click", () => {
    if (!report) return;
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(report, null, 2)], { type: "application/json" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = `trailcraft-${report.scope.kind}-qa-${Date.now()}.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  return {
    destroy() {
      cancelled = true;
      runner.destroy();
    },
  };
}
