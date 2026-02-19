import { getGT } from "gt-next/server";
import { LocaleSelector, T } from "gt-next";
import ClientStrings from "@/components/ClientStrings";
import LanguageBadge from "@/components/LanguageBadge";

export default async function Home() {
  const gt = await getGT();

  const greeting = gt("Hello, welcome to the string translation demo.");
  const description = gt(
    "This sentence was translated on the server using getGT."
  );
  const feature1 = gt("Server components can translate strings at request time.");
  const feature2 = gt("Client components can translate strings in the browser.");
  const feature3 = gt("Both approaches produce fully localized text.");

  return (
    <div className="min-h-screen bg-neutral-950 font-sans text-neutral-200">
      <header className="border-b border-neutral-800 bg-neutral-950">
        <div className="max-w-3xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a
              href="https://generaltranslation.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-neutral-400 hover:text-neutral-200 transition-colors"
            >
              General Translation
            </a>
            <span className="text-neutral-700">/</span>
            <h1 className="text-sm font-semibold text-neutral-100">
              {gt("String Translation")}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/gt-examples/string-translation"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-400 hover:text-neutral-200 transition-colors"
              aria-label="View on GitHub"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>
            <LocaleSelector />
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12">
        <div className="mb-12">
          <h2 className="text-2xl font-semibold text-neutral-100 mb-3">
            {gt("Server and client string translation")}
          </h2>
          <p className="text-base text-neutral-400 max-w-xl leading-relaxed mb-4">
            <T>
              This demo shows two ways to translate strings in a Next.js app with
              gt-next: getGT on the server and useGT on the client. Switch
              languages to see both in action.
            </T>
          </p>
          <LanguageBadge />
        </div>

        <div className="space-y-6">
          {/* Server-side card */}
          <div className="bg-neutral-900 rounded-xl border border-neutral-800 p-6 space-y-4">
            <div className="flex items-center gap-3 flex-wrap">
              <h2 className="text-base font-semibold text-neutral-100">
                {gt("Server-side strings")}
              </h2>
              <span className="px-2 py-0.5 text-xs font-mono rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800">
                getGT
              </span>
            </div>
            <p className="text-xs text-neutral-500 leading-relaxed">
              <T>
                These strings are translated at request time on the server using{" "}
                <code className="text-emerald-400 text-xs bg-emerald-950 px-1.5 py-0.5 rounded">
                  getGT
                </code>
                . The server reads the current locale and returns pre-translated
                text. No JavaScript is sent to the client for these.
              </T>
            </p>
            <div className="space-y-2">
              <div className="bg-neutral-950 rounded-lg px-4 py-3 text-neutral-100 text-lg font-medium border border-neutral-800">
                {greeting}
              </div>
              <div className="bg-neutral-950 rounded-lg px-4 py-3 text-neutral-100 text-lg font-medium border border-neutral-800">
                {description}
              </div>
            </div>
            <p className="text-xs text-neutral-600 font-mono leading-relaxed">
              {`const gt = await getGT();`}
              <br />
              {`const greeting = gt("Hello, welcome to the string translation demo.");`}
            </p>
          </div>

          {/* Client-side card */}
          <ClientStrings />

          {/* Comparison card */}
          <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-6 space-y-3">
            <h2 className="text-base font-semibold text-neutral-100">
              {gt("When to use each")}
            </h2>
            <div className="text-sm text-neutral-400 space-y-3 leading-relaxed">
              <div className="flex gap-3">
                <span className="px-2 py-0.5 text-xs font-mono rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 h-fit whitespace-nowrap">
                  getGT
                </span>
                <p>
                  {feature1}{" "}
                  {gt("Best for static content, metadata, and any text that does not depend on client-side state.")}
                </p>
              </div>
              <div className="flex gap-3">
                <span className="px-2 py-0.5 text-xs font-mono rounded-full bg-sky-950 text-sky-400 border border-sky-800 h-fit whitespace-nowrap">
                  useGT
                </span>
                <p>
                  {feature2}{" "}
                  {gt("Best for interactive UI, dynamic labels, and anything inside a client component.")}
                </p>
              </div>
              <p className="text-neutral-500 italic text-xs">
                {feature3}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
