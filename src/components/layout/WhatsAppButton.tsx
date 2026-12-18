import { WhatsAppIcon } from "@/components/icons";
import { whatsappLink } from "@/lib/site";

/** Floating WhatsApp button on every page (revamp plan, item 2). Clear of the phone's home bar. */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 inline-flex size-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_8px_24px_-6px_rgb(0_0_0/0.35)] transition-transform duration-200 ease-brand hover:scale-105 active:scale-95 md:right-6 md:bottom-6 md:size-15"
    >
      <WhatsAppIcon className="size-7" />
      <span className="sr-only">Chat with Terravana on WhatsApp (opens in a new tab)</span>
    </a>
  );
}
