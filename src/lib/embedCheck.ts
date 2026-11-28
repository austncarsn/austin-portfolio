/**
 * Detects whether a URL can be embedded in a sandboxed iframe by creating a
 * hidden probe frame and watching for a `load` event within the timeout window.
 *
 * Browsers do not reliably fire `error` when X-Frame-Options or CSP block an
 * embed — the frame just silently stalls. We use a timeout heuristic: if the
 * iframe has not fired `load` within `timeoutMs` we assume it is blocked.
 *
 * Returns a cleanup function that removes the probe frame and cancels the timer.
 */
export function probeEmbeddable(
  url: string,
  onResult: (status: "loaded" | "blocked") => void,
  timeoutMs = 8000
): () => void {
  let resolved = false;

  const frame = document.createElement("iframe");
  frame.style.cssText =
    "position:fixed;top:-9999px;left:-9999px;width:1px;height:1px;opacity:0;pointer-events:none;border:0;";
  frame.src = url;
  // Same sandbox as the visible preview frame
  frame.setAttribute("sandbox", "allow-forms allow-scripts allow-popups");

  const finish = (status: "loaded" | "blocked") => {
    if (resolved) return;
    resolved = true;
    clearTimeout(timer);
    if (frame.parentNode) frame.parentNode.removeChild(frame);
    onResult(status);
  };

  const timer = setTimeout(() => finish("blocked"), timeoutMs);
  frame.addEventListener("load", () => finish("loaded"));

  document.body.appendChild(frame);

  return () => finish("blocked");
}
