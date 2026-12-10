import Link from "next/link";

export function ThematicLinks({ links }: { links: readonly { href: string; label: string; text?: string }[] }) {
  if (!links.length) return null;
  return (
    <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm leading-6 [overflow-wrap:anywhere]">
      {links.map(({ href, label, text }) => (
        <li key={href} className="min-w-0">
          <Link href={href} className="text-white/80 underline decoration-redline/70 underline-offset-4 hover:text-white">{label}</Link>
          {text ? <p className="text-white/70">{text}</p> : null}
        </li>
      ))}
    </ul>
  );
}
