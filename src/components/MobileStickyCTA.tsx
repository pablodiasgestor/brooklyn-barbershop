import { MessageCircle, MapPin } from "lucide-react";
import { SITE } from "@/lib/site";

export function MobileStickyCTA() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[rgba(5,5,5,0.95)] backdrop-blur-xl border-t border-white/[0.08] grid grid-cols-2 gap-2 p-3">
      <a
        href={SITE.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-primary !py-3 text-sm"
      >
        <MessageCircle size={16} /> Agendar
      </a>
      <a
        href={SITE.maps}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-secondary !py-3 text-sm"
      >
        <MapPin size={16} /> Como chegar
      </a>
    </div>
  );
}
