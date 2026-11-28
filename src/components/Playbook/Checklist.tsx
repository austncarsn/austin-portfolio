import React from "react";

interface ChecklistProps {
  onToast?: (message: string) => void;
}

const STORAGE_KEY = "playbook.checklist.v1";
const SYNC_KEY = "playbook.sync.url";

const IDS = ["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9"] as const;
type IdType = (typeof IDS)[number];

export default function Checklist({ onToast }: ChecklistProps): React.ReactElement {
  const [state, setState] = React.useState<Record<IdType, boolean>>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw) as Record<IdType, boolean>;
    } catch {
      /* ignore */
    }
    return IDS.reduce((acc, id) => ({ ...acc, [id]: false }), {} as Record<IdType, boolean>);
  });

  const [syncUrl, setSyncUrl] = React.useState<string | null>(() => {
    try {
      return window.localStorage.getItem(SYNC_KEY);
    } catch {
      return null;
    }
  });

  React.useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state]);

  const saveSyncUrl = (url: string | null) => {
    try {
      if (url) window.localStorage.setItem(SYNC_KEY, url);
      else window.localStorage.removeItem(SYNC_KEY);
    } catch {
      // ignore
    }
    setSyncUrl(url);
  };

  const configureSync = () => {
    const url = window.prompt("Enter a sync endpoint URL (POST/GET JSON):");
    if (!url) return;
    saveSyncUrl(url.trim());
    onToast?.("Sync URL saved. Use Pull/Push to sync.");
  };

  const pushSync = async () => {
    if (!syncUrl) {
      onToast?.("No sync URL configured.");
      return;
    }
    try {
      const res = await fetch(syncUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(state),
      });
      if (!res.ok) throw new Error("Network");
      onToast?.("Synced checklist to remote.");
    } catch {
      onToast?.("Sync failed. See console for details.");
      console.error("Failed to push checklist to", syncUrl);
    }
  };

  const pullSync = async () => {
    if (!syncUrl) {
      onToast?.("No sync URL configured.");
      return;
    }
    try {
      const res = await fetch(syncUrl, { method: "GET" });
      if (!res.ok) throw new Error("Network");
      const json = await res.json();
      // Validate shape simply
      const next = { ...(state as Record<string, boolean>) };
      IDS.forEach((id) => {
        if (typeof json[id] === "boolean") next[id] = json[id];
      });
      setState(next as Record<IdType, boolean>);
      onToast?.("Pulled checklist from remote.");
    } catch {
      onToast?.("Pull failed. See console for details.");
      console.error("Failed to pull checklist from", syncUrl);
    }
  };

  const toggle = (id: IdType) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setState((s) => ({ ...s, [id]: e.target.checked }));
  };

  return (
    <div className="playbook-checklist" aria-labelledby="adversarial-checklist">
      <div style={{ display: "flex", gap: "0.6rem", alignItems: "center", marginBottom: "0.6rem" }}>
        <span className="ac-meta">Sync</span>
        <span style={{ color: syncUrl ? "var(--ink-2)" : "var(--ink-3)", fontSize: "0.9rem" }}>
          {syncUrl ? "Connected" : "Not configured"}
        </span>
        <div style={{ marginLeft: "auto", display: "flex", gap: "0.5rem" }}>
          <button type="button" className="pb-btn" onClick={configureSync}>
            Configure Sync
          </button>
          {syncUrl && (
            <>
              <button type="button" className="pb-btn" onClick={pullSync}>
                Pull
              </button>
              <button type="button" className="pb-btn" onClick={pushSync}>
                Push
              </button>
              <button
                type="button"
                className="pb-btn"
                onClick={() => {
                  saveSyncUrl(null);
                  onToast?.("Sync disabled.");
                }}
              >
                Disable
              </button>
            </>
          )}
        </div>
      </div>

      <div className="checklist-section-title">Step 1 // Running Tests</div>

      <div className="playbook-item">
        <input type="checkbox" id="c1" checked={state.c1} onChange={toggle("c1")} />
        <label htmlFor="c1">
          <span>
            Run the project tests, <code>npm test</code> or <code>pytest</code>, yourself. Confirm
            everything passes cleanly.
          </span>
        </label>
      </div>

      <div className="playbook-item">
        <input type="checkbox" id="c2" checked={state.c2} onChange={toggle("c2")} />
        <label htmlFor="c2">
          <span>
            Make sure the AI didn't pass tests by quietly commenting out broken code or deleting
            active assertions.
          </span>
        </label>
      </div>

      <div className="playbook-item">
        <input type="checkbox" id="c3" checked={state.c3} onChange={toggle("c3")} />
        <label htmlFor="c3">
          <span>
            If the AI wrote a new test, temporarily break the matching logic and verify that the new
            test actually flags the error.
          </span>
        </label>
      </div>

      <div className="checklist-section-title">Step 2 // Inspecting the Changes</div>

      <div className="playbook-item">
        <input type="checkbox" id="c4" checked={state.c4} onChange={toggle("c4")} />
        <label htmlFor="c4">
          <span>
            Look at the exact file diff, <code>git diff</code>. Confirm it only modified files
            relevant to your prompt task.
          </span>
        </label>
      </div>

      <div className="playbook-item">
        <input type="checkbox" id="c5" checked={state.c5} onChange={toggle("c5")} />
        <label htmlFor="c5">
          <span>
            Check for clutter. Make sure there are no random diagnostic logs or commented-out blocks
            of old code left behind.
          </span>
        </label>
      </div>

      <div className="playbook-item">
        <input type="checkbox" id="c6" checked={state.c6} onChange={toggle("c6")} />
        <label htmlFor="c6">
          <span>
            Verify there are absolutely zero <code>// TODO</code> or placeholder comments written
            into your files.
          </span>
        </label>
      </div>

      <div className="checklist-section-title">Step 3 // Security & Style Safety</div>

      <div className="playbook-item">
        <input type="checkbox" id="c7" checked={state.c7} onChange={toggle("c7")} />
        <label htmlFor="c7">
          <span>
            Verify that no API tokens, local folder paths, or database credentials were accidentally
            hardcoded.
          </span>
        </label>
      </div>

      <div className="playbook-item">
        <input type="checkbox" id="c8" checked={state.c8} onChange={toggle("c8")} />
        <label htmlFor="c8">
          <span>
            Confirm that the AI didn't quietly add or downgrade a reliance library in your package
            config files.
          </span>
        </label>
      </div>

      <div className="playbook-item">
        <input type="checkbox" id="c9" checked={state.c9} onChange={toggle("c9")} />
        <label htmlFor="c9">
          <span>
            Make sure you can summarize what this change does in under 3 sentences. If you can't,
            don't merge it.
          </span>
        </label>
      </div>
    </div>
  );
}
