import React from "react";

interface CodeBlockProps {
  id?: string;
  text: string;
  label?: string;
  onCopy?: (message: string) => void;
}

async function writeClipboard(text: string): Promise<void> {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

export default function CodeBlock({ id, text, label, onCopy }: CodeBlockProps): React.ReactElement {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async (): Promise<void> => {
    try {
      await writeClipboard(text);
      setCopied(true);
      onCopy?.("Copied to clipboard.");
    } catch {
      onCopy?.("Copy failed.");
    }
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="playbook-cutout" aria-hidden={false}>
      <div className="cutout-header">
        <span>{label ?? id ?? "Code"}</span>
        <button type="button" className="pb-btn" onClick={handleCopy} aria-label="Copy code">
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre>
        <code>{text}</code>
      </pre>
    </div>
  );
}
