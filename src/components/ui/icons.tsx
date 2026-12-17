import { siWhatsapp } from "simple-icons";

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d={siWhatsapp.path} />
    </svg>
  );
}

export function Stars({ className }: { className?: string }) {
  return (
    <span className={className} aria-hidden>
      {"★★★★★"}
    </span>
  );
}
