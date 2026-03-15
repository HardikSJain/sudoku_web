import Image from "next/image";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-between px-6 py-12">
      {/* subtle lime glow — tighter, more ambient */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(26,40,0,0.5) 0%, transparent 50%)",
        }}
      />

      {/* top spacer */}
      <div />

      {/* center content */}
      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* app icon */}
        <Image
          src="/assets/images/app_icon.png"
          alt="no bs sudoku"
          width={64}
          height={64}
          className="rounded-xl border border-border"
        />

        {/* headline — single line on desktop, stacks on mobile */}
        <h1 className="font-dmono text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          <span className="text-text-pri">no bs </span>
          <span className="text-accent">sudoku.</span>
        </h1>

        {/* tagline */}
        <p className="font-mono text-sm text-text-sec sm:text-base">
          just sudoku. nothing else.
        </p>

        {/* download button */}
        <a
          href="#"
          className="mt-2 flex h-12 w-full max-w-xs items-center justify-center rounded-full bg-accent font-mono text-sm font-bold text-bg transition-colors hover:bg-accent/90 sm:w-64"
        >
          download
        </a>
      </div>

      {/* bottom spacer */}
      <div />
    </main>
  );
}
