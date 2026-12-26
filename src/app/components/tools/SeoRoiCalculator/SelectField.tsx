"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import styles from "./SelectField.module.scss";

export type SelectOption = { value: string; label: string; /** Drawn apart from the ready answers. */ special?: boolean };

type Props = {
  id: string;
  labelId: string;
  options: SelectOption[];
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  describedBy?: string;
  invalid?: boolean;
};

const HEADER = 90;
const GAP = 16;
const MAX_HEIGHT = 312;
/** With at least this much room below, a shorter list is better than one that opens upwards. */
const ROOM = 230;

// A list drawn by the site (owner, 25.12.2026): the browser's own <select> list
// cannot be styled in Safari and Firefox and looks different in every browser.
// Follows the WAI-ARIA "select-only combobox": the focus never leaves the
// button, the highlighted option is announced through aria-activedescendant.
export default function SelectField({ id, labelId, options, value, placeholder, onChange, describedBy, invalid }: Props) {
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [up, setUp] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: "", at: 0 });
  const byMouse = useRef(false);

  const selected = options.findIndex((o) => o.value === value);
  const optionId = (i: number) => `${listId}-${i}`;

  const show = (at = Math.max(selected, 0)) => {
    byMouse.current = false;
    setActive(at);
    setOpen(true);
    // Safari does not focus a button when it is clicked.
    buttonRef.current?.focus({ preventScroll: true });
  };

  // Where the list goes. Below the field when it fits; shorter and still below
  // when there is room for a few answers; above only when little is left below.
  // Measured on the real list: long answers wrap, so its height cannot be told
  // from the number of options.
  useLayoutEffect(() => {
    const list = listRef.current;
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!open || !list || !rect) return;
    list.style.maxHeight = "";
    const below = window.innerHeight - rect.bottom - GAP;
    const above = rect.top - HEADER - GAP;
    const fits = list.scrollHeight <= below;
    const goUp = !fits && below < ROOM && above > below;
    setUp(goUp);
    if (!fits) list.style.maxHeight = `${Math.max(140, Math.min(MAX_HEIGHT, goUp ? above : below))}px`;
  }, [open]);

  const choose = (i: number) => {
    setOpen(false);
    if (options[i]) onChange(options[i].value);
  };

  // Closing on pointerdown and not on blur: in Safari a click may leave the
  // button without focus, and blur would never come.
  useEffect(() => {
    if (!open) return;
    const outside = (e: Event) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  // Keeps the highlighted option in view while the keyboard moves it. Never on
  // hover: the list would jump under the pointer and the click would hit another
  // option. Scrolls the list only: scrollIntoView would move the page as well.
  useEffect(() => {
    const list = listRef.current;
    const item = list?.children[active] as HTMLElement | undefined;
    if (!open || !list || !item || byMouse.current) return;
    if (item.offsetTop < list.scrollTop) list.scrollTop = item.offsetTop - 6;
    else if (item.offsetTop + item.offsetHeight > list.scrollTop + list.clientHeight) {
      list.scrollTop = item.offsetTop + item.offsetHeight - list.clientHeight + 6;
    }
  }, [open, active]);

  // Typing "20" or "еже" jumps to the matching option, as in a native list.
  const jump = (key: string) => {
    const now = Date.now();
    typed.current = { text: (now - typed.current.at < 700 ? typed.current.text : "") + key.toLowerCase(), at: now };
    const i = options.findIndex((o) => o.label.toLowerCase().startsWith(typed.current.text));
    if (i < 0) return;
    if (open) setActive(i);
    else show(i);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    byMouse.current = false;
    if (e.ctrlKey || e.metaKey) return;
    const last = options.length - 1;
    const typing = Date.now() - typed.current.at < 700 && typed.current.text !== "";
    if (e.key.length === 1 && (e.key !== " " || typing)) {
      e.preventDefault();
      jump(e.key);
      return;
    }
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " ", "Home", "End"].includes(e.key)) {
        e.preventDefault();
        show(e.key === "Home" ? 0 : e.key === "End" ? last : undefined);
      }
      return;
    }
    const moves: Record<string, number> = {
      ArrowDown: Math.min(active + 1, last),
      ArrowUp: Math.max(active - 1, 0),
      PageDown: Math.min(active + 6, last),
      PageUp: Math.max(active - 6, 0),
      Home: 0,
      End: last,
    };
    if (e.key === "ArrowUp" && e.altKey) {
      e.preventDefault();
      choose(active);
    } else if (e.key in moves) {
      e.preventDefault();
      setActive(moves[e.key]);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      choose(active);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
    } else if (e.key === "Tab") setOpen(false);
  };

  return (
    <div className={styles.root} ref={rootRef}>
      <button
        type="button"
        id={id}
        ref={buttonRef}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={open ? optionId(active) : undefined}
        aria-labelledby={labelId}
        aria-describedby={describedBy}
        aria-invalid={invalid ? true : undefined}
        className={`${styles.button} ${selected < 0 ? styles.unset : ""} ${open ? styles.open : ""}`}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
      >
        <span>{selected < 0 ? placeholder : options[selected].label}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {open && (
        <ul
          id={listId}
          ref={listRef}
          role="listbox"
          aria-labelledby={labelId}
          tabIndex={-1}
          // Lenis (smooth scroll of the site) takes the wheel from everything else.
          data-lenis-prevent=""
          className={`${styles.list} ${up ? styles.up : ""}`}
          // Keeps the focus on the button while an option is being pressed.
          onMouseDown={(e) => e.preventDefault()}
        >
          {options.map((o, i) => (
            <li
              key={o.value}
              id={optionId(i)}
              role="option"
              aria-selected={i === selected}
              className={[styles.option, i === active && styles.active, i === selected && styles.selected, o.special && styles.special].filter(Boolean).join(" ")}
              onMouseMove={() => {
                byMouse.current = true;
                if (i !== active) setActive(i);
              }}
              onClick={() => choose(i)}
            >
              <span>{o.label}</span>
              {i === selected && (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m5 12.5 4.5 4.5L19 7.5" />
                </svg>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
