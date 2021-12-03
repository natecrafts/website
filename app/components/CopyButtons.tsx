import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

function CopyButton({ block }: { block: HTMLElement }) {
  const [label, setLabel] = useState("Copy");

  useEffect(() => {
    if (label === "Copy") return;
    const timer = setTimeout(() => setLabel("Copy"), 2000);
    return () => clearTimeout(timer);
  }, [label]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(block.querySelector("code")?.textContent ?? "");
      setLabel("Copied!");
    } catch {
      setLabel("Error");
    }
  }

  return (
    <button
      type="button"
      className={"copy-code-btn" + (label === "Copied!" ? " copied" : "")}
      onClick={copy}
      aria-live="polite"
    >
      {label}
    </button>
  );
}

const EMPTY_BLOCKS: HTMLElement[] = [];
let cachedBlocks: HTMLElement[] | undefined;

function subscribe() {
  return () => {};
}

function getBlocks() {
  if (!cachedBlocks || cachedBlocks.some((el) => !el.isConnected)) {
    cachedBlocks = Array.from(
      document.querySelectorAll<HTMLElement>(".post-content pre.astro-code"),
    );
  }
  return cachedBlocks;
}

function getServerBlocks() {
  return EMPTY_BLOCKS;
}

// Astro generates the highlighted HTML. Only the interactive buttons need React.
export function CopyButtons() {
  const blocks = useSyncExternalStore(subscribe, getBlocks, getServerBlocks);
  return blocks.map((block, i) => createPortal(<CopyButton block={block} />, block, String(i)));
}
