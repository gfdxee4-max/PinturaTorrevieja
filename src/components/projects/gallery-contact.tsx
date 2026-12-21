import { MessageCircle } from "lucide-react";

export function GalleryContact({ whatsappUrl, label }: { whatsappUrl: string; label: string }) {
  return (
    <a
      href={whatsappUrl}
      data-lead-position="project_gallery"
      target="_blank"
      rel="noopener noreferrer"
      className="mt-5 inline-flex min-h-12 max-w-full items-center justify-center gap-2 rounded bg-redline px-5 py-3 text-center text-sm font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
    >
      <MessageCircle className="size-5 shrink-0" aria-hidden="true" />
      {label}
    </a>
  );
}
