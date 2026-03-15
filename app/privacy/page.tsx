import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "privacy policy — no bs sudoku",
};

export default function Privacy() {
  return (
    <main className="mx-auto max-w-2xl px-8 py-20 sm:px-12">
      <a href="https://sudoku.hardiksjain.in" className="mb-16 inline-block">
        <Image
          src="/assets/images/app_icon.png"
          alt="no bs sudoku"
          width={40}
          height={40}
          className="rounded-xl border border-border transition-opacity hover:opacity-80"
        />
      </a>

      <h1 className="mb-12 font-dmono text-2xl font-bold text-text-pri">
        privacy policy
      </h1>

      <div className="space-y-6 font-mono text-sm leading-relaxed text-text-sec">
        <p>
          no bs sudoku does not collect, store, or transmit any personal data.
        </p>
        <p>
          all game data — progress, stats, settings — stays on your device. nothing
          leaves your phone.
        </p>
        <p>
          there are no accounts. we use analytics to understand how the app is
          used, but we don&apos;t track you personally.
        </p>
        <p>
          we don&apos;t know who you are. we don&apos;t want to.
        </p>
        <p className="text-text-dim">
          last updated: march 2026
        </p>
      </div>
    </main>
  );
}
