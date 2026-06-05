import { MessageCircle } from "lucide-react";
import { SITE } from "@/lib/site";

interface Props {
  label?: string;
  variant?: "primary" | "secondary";
  className?: string;
  full?: boolean;
}

export function CTAButton({
  label = "Agendar pelo WhatsApp",
  variant = "primary",
  className = "",
  full = false,
}: Props) {
  return (
    <a
      href={SITE.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`${variant === "primary" ? "btn-primary" : "btn-secondary"} ${full ? "w-full" : ""} ${className}`}
    >
      <MessageCircle size={18} strokeWidth={2.25} />
      <span>{label}</span>
    </a>
  );
}
