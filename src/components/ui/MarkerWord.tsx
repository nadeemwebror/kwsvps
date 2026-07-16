/*
 * Reference-site marker treatment (khaitan-world-ghaziabad.vercel.app):
 * deep-red word with a translucent red swipe behind it, slightly rotated.
 * Colors are lifted from the reference's computed CSS.
 */
export default function MarkerWord({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      <span
        aria-hidden="true"
        className="absolute rounded-[6px] bg-[#c11f25]/16 -rotate-[1.6deg]"
        style={{ top: "0.4em", bottom: "0.06em", left: "-0.14em", right: "-0.14em" }}
      />
      <span className="relative z-[1] text-[#8f151a]">{children}</span>
    </span>
  );
}
