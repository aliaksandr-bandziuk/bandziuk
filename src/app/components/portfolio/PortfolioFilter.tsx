"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./portfolio.module.scss";

type Props = {
  chips: { key: string; label: string }[];
  children: ReactNode;
};

/**
 * Category chips over the case grid. Every card stays in the server HTML;
 * a chip only hides the cards whose data-cats does not include it.
 */
export default function PortfolioFilter({ chips, children }: Props) {
  const [active, setActive] = useState("all");
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    grid.querySelectorAll<HTMLElement>("[data-cats]").forEach((el) => {
      const cats = (el.dataset.cats ?? "").split(" ");
      el.classList.toggle(styles.cardHidden, active !== "all" && !cats.includes(active));
    });
  }, [active]);

  return (
    <>
      {chips.length > 1 && (
        <div className={styles.filters} role="group">
          {chips.map((c) => (
            <button
              key={c.key}
              type="button"
              className={`${styles.chip} ${active === c.key ? styles.chipOn : ""}`}
              aria-pressed={active === c.key}
              onClick={() => setActive(c.key)}
            >
              {c.label}
            </button>
          ))}
        </div>
      )}
      <div ref={gridRef} className={styles.grid}>
        {children}
      </div>
    </>
  );
}
