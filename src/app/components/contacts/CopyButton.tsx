"use client";

import React, { useState } from "react";

type Props = {
  text: string;
  label: string;
  copiedLabel?: string;
  className?: string;
  icon?: React.ReactNode;
  /** Visually hide the label (it stays for screen readers). */
  labelClassName?: string;
};

// Copies a line (an email, the «what to send» list) and says so for a moment.
const CopyButton: React.FC<Props> = ({ text, label, copiedLabel, className, icon, labelClassName }) => {
  const [done, setDone] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand("copy");
      } catch {}
      area.remove();
    }
    setDone(true);
    window.setTimeout(() => setDone(false), 1600);
  };

  return (
    <button type="button" className={className} onClick={copy} data-done={done ? "" : undefined}>
      {icon}
      <span className={labelClassName} aria-live="polite">
        {done ? copiedLabel || label : label}
      </span>
    </button>
  );
};

export default CopyButton;
