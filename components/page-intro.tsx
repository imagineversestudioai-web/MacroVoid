export function PageIntro({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede: string;
}) {
  return (
    <header className="max-w-3xl pt-12 pb-8 sm:pt-16">
      <p className="text-xs tracking-[0.18em] text-saffron uppercase">{eyebrow}</p>
      <h1 className="mt-3 font-serif text-4xl leading-[1.15] text-balance sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{lede}</p>
    </header>
  );
}
