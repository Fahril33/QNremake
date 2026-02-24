import { useState, useRef, useEffect } from "react";
import "./CustomSelect.css";

interface CustomSelectProps {
  options: string[];
  defaultValue?: string;
  image?: string;
  onChange?: (value: string) => void;
}

export default function CustomSelect({
  options,
  defaultValue,
  image,
  onChange,
}: CustomSelectProps) {
  const [selected, setSelected] = useState<string>(defaultValue ?? options[0]);
  const [open, setOpen] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const handleSelect = (value: string) => {
    setSelected(value);
    setOpen(false);
    onChange?.(value);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={`custom-select ${open ? "open" : ""}`} ref={containerRef}>
      <div className="selected" onClick={() => setOpen(!open)}>
        <span>
          <img
            src={image}
            alt=""
            style={{ width: "15px", height: "15px" }}
          />
          {selected}
        </span> 
        <svg viewBox="0 0 512 512" className="arrow">
          <path d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z" />
        </svg>
      </div>

      <div className="options">
        {options.map((option) => (
          <div
            key={option}
            className="option"
            onClick={() => handleSelect(option)}
          >
            {option}
          </div>
        ))}
      </div>
    </div>
  );
}
