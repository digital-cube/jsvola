/**
 * Waiting on a condition, not on a number of tries. The worker is another process with a queue
 * of its own: how long a job takes depends on what was queued before it and on the machine, so
 * a test waits until the thing is there — or until its own time limit is nearly spent, and then
 * says how long it waited and what it last saw.
 */
import type { TestContext } from "vitest";

/** What a wait leaves of the test's limit for the assertions that follow it. */
export const WAIT_RESERVE_MS = 5_000;
/** The first pause between two probes; each next one is half as long again, up to `POLL_MAX_MS`. */
const POLL_FIRST_MS = 150;
const POLL_MAX_MS = 1_000;

/**
 * The moment (`Date.now()`) a wait inside the running test gives up: the test's own limit —
 * `it(…, timeout)`, else `testTimeout` — counted from its start, less `reserveMs`. The wait then
 * fails with its own message instead of Vitest's "Test timed out", and a test that needs longer
 * changes one number, its limit.
 */
export function waitDeadline(task: TestContext["task"], reserveMs = WAIT_RESERVE_MS): number {
  return (task.result?.startTime ?? Date.now()) + task.timeout - reserveMs;
}

/** One look at the condition: the value once it holds, otherwise what was seen instead. */
export type Probe<T> = { done: true; value: T } | { done: false; saw: string };

/**
 * Probes until the condition holds and resolves with its value. At `deadline` it throws
 * `<what>: not after 24.9 s and 31 tries (last: …)`. A probe that throws ends the wait at once:
 * an answer that can never become the awaited one is not worth waiting out.
 */
export async function waitUntil<T>(
  what: string,
  deadline: number,
  probe: () => Promise<Probe<T>>,
): Promise<T> {
  const started = Date.now();
  let pause = POLL_FIRST_MS;
  for (let tries = 1; ; tries++) {
    const result = await probe();
    if (result.done) return result.value;
    const left = deadline - Date.now();
    if (left <= 0) {
      const waited = ((Date.now() - started) / 1000).toFixed(1);
      throw new Error(
        `${what}: not after ${waited} s and ${tries} ${tries === 1 ? "try" : "tries"} (last: ${result.saw})`,
      );
    }
    await new Promise((resolve) => setTimeout(resolve, Math.min(pause, left)));
    pause = Math.min(Math.round(pause * 1.5), POLL_MAX_MS);
  }
}

export interface ThumbnailWait {
  headers: Record<string, string>;
  /** When to give up (`waitDeadline(task)`). */
  deadline: number;
  /**
   * `GET …/:fileId/info` of the file. Its `processing_status` goes into the failure message:
   * `PENDING` — the worker has not got to it; `FAILED` — it tried and could not.
   */
  infoUrl?: string | undefined;
}

/**
 * Asks for a thumbnail until it is rendered and resolves with the `200 ready` response, its
 * body unread. `202 generating` is "not yet" (API.md: retry, backing off); any other answer —
 * a `200` placeholder marked `failed`, an error — fails at once with the status.
 */
export function waitForThumbnail(url: string, options: ThumbnailWait): Promise<Response> {
  const path = new URL(url).pathname.split("/").slice(-2).join("/") + new URL(url).search;
  return waitUntil(`thumbnail ${path} ready`, options.deadline, async () => {
    const response = await fetch(url, { headers: options.headers });
    const state = response.headers.get("x-thumbnail-status");
    if (response.status === 200 && state === "ready") return { done: true, value: response };
    const body = await response.text();
    if (response.status !== 202) {
      throw new Error(
        `thumbnail ${path}: answered ${response.status} (X-Thumbnail-Status: ${state ?? "none"}), neither 202 nor a ready 200${response.status >= 400 ? `: ${body.slice(0, 200)}` : ""}`,
      );
    }
    let processing = "";
    if (options.infoUrl) {
      const info = await fetch(options.infoUrl, { headers: options.headers });
      const status = info.ok
        ? ((await info.json()) as { processing_status?: string | null }).processing_status
        : `info answered ${info.status}`;
      processing = `, the file's processing_status ${status ?? "null"}`;
    }
    return { done: false, saw: `202 ${state ?? "no X-Thumbnail-Status"}${processing}` };
  });
}
