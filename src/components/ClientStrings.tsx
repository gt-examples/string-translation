"use client";

import { useGT } from "gt-next/client";
import { useState } from "react";

export default function ClientStrings() {
  const gt = useGT();
  const [activeIndex, setActiveIndex] = useState(0);

  const translated = [
    gt("The current language was detected automatically."),
    gt("You can switch languages using the selector above."),
    gt("This text is translated on the client using useGT."),
  ];

  const codeSnippets = [
    'gt("The current language was detected automatically.")',
    'gt("You can switch languages using the selector above.")',
    'gt("This text is translated on the client using useGT.")',
  ];

  return (
    <div className="bg-neutral-900 rounded-xl border border-neutral-800 p-6 space-y-4">
      <div className="flex items-center gap-3 flex-wrap">
        <h2 className="text-base font-semibold text-neutral-100">
          Client-side strings
        </h2>
        <span className="px-2 py-0.5 text-xs font-mono rounded-full bg-sky-950 text-sky-400 border border-sky-800">
          useGT
        </span>
      </div>
      <p className="text-xs text-neutral-500 leading-relaxed">
        These strings are translated in the browser using{" "}
        <code className="text-sky-400 text-xs bg-sky-950 px-1.5 py-0.5 rounded">
          useGT
        </code>
        . The hook reads translations from the client bundle, making it
        suitable for interactive components.
      </p>
      <div className="flex gap-0.5 bg-neutral-800 rounded-lg p-0.5">
        {[0, 1, 2].map((i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all cursor-pointer ${
              activeIndex === i
                ? "bg-neutral-700 text-neutral-100 shadow-sm"
                : "text-neutral-500 hover:text-neutral-300"
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>
      <div className="bg-neutral-950 rounded-lg px-4 py-3 text-neutral-100 text-lg font-medium border border-neutral-800">
        {translated[activeIndex]}
      </div>
      <p className="text-xs text-neutral-600 font-mono leading-relaxed">
        {`const gt = useGT();`}
        <br />
        {codeSnippets[activeIndex]}
      </p>
    </div>
  );
}
