import type { ResolvedAreaGuide } from "@/lib/area-guides";

// Issue #101: "Om <område>" under hotelpunktet i rejseplanen. Visuelt adskilt fra hotellets
// egne (TravelWire-)data, og med fast fodnote om at intet her er inkluderet.
// <details> giver foldning uden JavaScript og er tilgængeligt som standard.
export function AreaGuide({ guide }: { guide: ResolvedAreaGuide }) {
  return (
    <div className="mt-4 p-4 bg-sand-page/60 border border-sand rounded-lg" data-area-guide={guide.slug}>
      <div className="text-xs uppercase tracking-wider text-gold mb-2 font-medium">
        Om {guide.name}
        {guide.draft && (
          <span className="ml-2 rounded-full border border-gold/60 px-2 py-0.5 text-[10px] text-gold">
            Udkast · kun preview
          </span>
        )}
      </div>
      <p className="text-sm leading-relaxed text-grey-text">{guide.intro}</p>
      {guide.experiences.length > 0 && (
        <details className="mt-3 group">
          <summary className="cursor-pointer list-none inline-flex items-center gap-1 text-xs uppercase tracking-wider text-rainforest/80 border-b border-rainforest/25 pb-0.5 hover:text-gold hover:border-gold/60 transition-colors">
            Idéer til jeres tid i {guide.name}
            <span aria-hidden="true" className="text-gold transition-transform group-open:rotate-180">⌄</span>
          </summary>
          <ul className="mt-2 space-y-1 text-sm text-grey-text">
            {guide.experiences.map((e, i) => (
              <li key={i}>• {e}</li>
            ))}
          </ul>
          {guide.note && <p className="mt-2 text-xs leading-relaxed text-grey-text">{guide.note}</p>}
        </details>
      )}
      <p className="mt-3 text-xs italic text-grey-text">
        Forslag til egen tid. Kun det, der står i jeres rejseplan, er inkluderet.
      </p>
    </div>
  );
}
