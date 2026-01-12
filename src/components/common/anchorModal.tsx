import { useEffect, useRef, useState, type ReactNode } from "react";
import "./anchorModal.css";

type AnchorModalProps = {
  trigger: ReactNode;
  children: ReactNode;
};

export function AnchorModal({ trigger, children }: AnchorModalProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  // Close when clicking outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="anchor-wrapper" ref={wrapperRef}>
      <div className="anchor-trigger" onClick={() => setOpen((v) => !v)}>
        {trigger}
      </div>

      {open && <div className="anchor-modal">{children}</div>}
    </div>
  );
}
