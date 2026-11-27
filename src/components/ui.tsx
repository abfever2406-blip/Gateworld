import { useEffect, useRef, useState, type ReactNode } from "react";
import { CalendarDays, Clapperboard, Compass, Globe2, Mail, MapPinned, MessagesSquare, ShoppingBag, Sparkles, Star, Ticket, X } from "lucide-react";
import type { Lang } from "@/lib/messages";

export function money(value: number, lang: Lang) {
  return new Intl.NumberFormat(lang === "es" ? "es-MX" : "en-US", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0,
  }).format(value);
}

const sectionIcons = {
  como: Compass,
  planeta: Globe2,
  destinos: MapPinned,
  asesores: MessagesSquare,
  agenda: CalendarDays,
  comunidad: Sparkles,
  videos: Clapperboard,
  tienda: ShoppingBag,
  planes: Ticket,
  contacto: Mail,
} as const;

export function SectionIcon({ name }: { name: keyof typeof sectionIcons }) {
  const Icon = sectionIcons[name];
  return (
    <span className="section-mark" aria-hidden="true">
      <Icon size={18} strokeWidth={1.75} />
    </span>
  );
}

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOn(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.14 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${on ? "in" : ""} ${className}`}>
      {children}
    </div>
  );
}

export function Stars({ value, label }: { value: number; label: string }) {
  return (
    <span className="stars" aria-label={label}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} size={16} aria-hidden="true" fill={i < value ? "currentColor" : "none"} />
      ))}
    </span>
  );
}

export function Modal({
  open,
  title,
  closeLabel,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  closeLabel: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      className="modal"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === ref.current) onClose();
      }}
    >
      <div className="modal-card">
        <div className="cal-head">
          <h3>{title}</h3>
          <button type="button" className="icon-btn" onClick={onClose} aria-label={closeLabel}>
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
