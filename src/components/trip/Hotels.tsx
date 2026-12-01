import { type Hotel, formatLongDateDK } from "@/lib/types";
import {
  formatAlternativePriceLine,
  displayRoomLabel,
  splitRoomAllocation,
} from "@/lib/format";
import { SectionHeader } from "./SectionHeader";
import { AreaGuide } from "./AreaGuide";
import type { ResolvedAreaGuide } from "@/lib/area-guides";

export function Hotels({
  hotels,
  areaGuides = [],
}: {
  hotels: Hotel[];
  /** Issue #101: samme rækkefølge som hotels; null = ingen områdeguide. */
  areaGuides?: (ResolvedAreaGuide | null)[];
}) {
  return (
    <section id="hoteller">
      <SectionHeader label="Jeres hoteller" />
      {/* Headeren ligger uden for griddet, som i designet — ellers optager den
          første celle i 2-kolonne-layoutet og skubber første kort til højre. */}
      <div className="hotels">
        {hotels.map((h, i) => (
          <div className="hotel" key={i}>
            <div className="hotel-head">
              <div>
                <div className="hotel-name">{h.name}</div>
                <div className="hotel-loc">{h.location}</div>
              </div>
              <div className="hotel-nights">
                <div className="hotel-nights-num">{h.nights}</div>
                <div className="hotel-nights-lbl">
                  {h.nights === 1 ? "nat" : "nætter"}
                </div>
              </div>
            </div>
            <div className="hotel-body">
              <div>
                <div className="hotel-field-label">Værelse</div>
                <div className="hotel-field-value">{displayRoomLabel(h.room)}</div>
              </div>
              <div>
                <div className="hotel-field-label">Måltider</div>
                <div className="hotel-field-value">{h.meals}</div>
              </div>
              <div>
                <div className="hotel-field-label">Check-in</div>
                <div className="hotel-field-value">{formatLongDateDK(h.checkIn)}</div>
              </div>
              <div>
                <div className="hotel-field-label">Check-ud</div>
                <div className="hotel-field-value">{formatLongDateDK(h.checkOut)}</div>
              </div>
            </div>
            {/* Gruppe-rejser (2+ værelser) får fordelingen i en fremhævet boks —
                samme idiom som pakke-hotellerne — så sælger og kunde kan se
                værelse-for-værelse-fordelingen uden PDF'en. Én enkelt linje
                beholder den diskrete visning, så par-rejser forbliver rolige. */}
            {h.roomAllocations && h.roomAllocations.length > 1 && (
              <div className="mx-7 mb-5 mt-1 p-4 bg-rainforest/5 border border-rainforest/20 rounded-lg">
                <div className="text-xs uppercase tracking-wider text-rainforest/80 mb-3 font-medium">
                  Værelsesfordeling · {h.roomAllocations.length} værelser
                </div>
                <ul className="space-y-2">
                  {h.roomAllocations.map((alloc, idx) => {
                    const { label, rest } = splitRoomAllocation(alloc);
                    return (
                      <li
                        key={idx}
                        className="text-sm border-l-2 border-gold/50 pl-3 py-1"
                      >
                        {label && (
                          <span className="font-medium text-rainforest">{label}: </span>
                        )}
                        <span className="text-grey-text">{rest}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
            {h.roomAllocations && h.roomAllocations.length === 1 && (
              <div className="px-7 pb-5">
                <div className="text-xs uppercase tracking-wider text-rainforest/70 mb-2 font-medium">
                  Værelsesfordeling
                </div>
                <ul className="space-y-1">
                  {h.roomAllocations.map((alloc, idx) => (
                    <li
                      key={idx}
                      className="text-sm text-grey-text border-l-2 border-gold/50 pl-3 py-1"
                    >
                      {alloc}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {h.isPackage && h.subHotels && h.subHotels.length > 0 && (
              <div className="mx-7 mb-5 mt-1 p-4 bg-rainforest/5 border border-rainforest/20 rounded-lg">
                <div className="text-xs uppercase tracking-wider text-rainforest/80 mb-3 font-medium">
                  Hotellerne på pakke-rejsen
                </div>
                <ul className="space-y-2">
                  {h.subHotels.map((sub, idx) => (
                    <li key={idx} className="text-sm text-grey-text border-l-2 border-gold/50 pl-3 py-1">
                      <span className="font-medium text-rainforest">{sub.name}</span>
                      {sub.location && <span className="text-grey-text"> · {sub.location}</span>}
                      {sub.nights > 0 && <span className="text-grey-text"> · {sub.nights} {sub.nights === 1 ? "nat" : "nætter"}</span>}
                      {sub.room && <div className="text-xs text-grey-text mt-0.5">{displayRoomLabel(sub.room)}</div>}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {h.included && h.included.length > 0 && (
              <div className="px-7 pb-3">
                <div className="text-xs uppercase tracking-wider text-rainforest/70 mb-2 font-medium">
                  Inkluderet i prisen
                </div>
                <ul className="space-y-1 text-sm text-grey-text">
                  {h.included.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>
            )}
            {h.notIncluded && h.notIncluded.length > 0 && (
              <div className="px-7 pb-3">
                <div className="text-xs uppercase tracking-wider text-rainforest/70 mb-2 font-medium">
                  Ikke inkluderet
                </div>
                <ul className="space-y-1 text-sm text-grey-text">
                  {h.notIncluded.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>
            )}
            {/* Noterne bærer reel information (transfer ved ankomst, late check-out,
                connecting doors, babyseng), men stod i 80 % opacitet = 4,06:1 kontrast
                mod kortets hvide bund — under WCAG AA's 4,5:1. Fuld grey-text giver
                6,48:1. Størrelsen bliver på 12px, så noterne fortsat er tydeligt
                sekundære i forhold til værelsesfordelingens 14px; leading-relaxed
                giver luften der gør flerlinjede noter læsbare uden at ombryde dem. */}
            {h.notes && h.notes.length > 0 && (
              <div className="px-7 pb-5">
                {h.notes.map((note, idx) => (
                  <p key={idx} className="text-xs leading-relaxed text-grey-text italic mt-1.5">
                    {note}
                  </p>
                ))}
              </div>
            )}
            {areaGuides[i] && <AreaGuide guide={areaGuides[i]!} />}
            {(h.alternatives ?? []).map((alt, altIdx) => (
              <div key={altIdx} className="mx-7 mb-5 mt-1 p-4 bg-sand-page/60 border border-sand rounded-lg">
                <div className="text-xs uppercase tracking-wider text-gold mb-2 font-medium">
                  Dette resort kunne også være noget for jer
                </div>
                <div className="font-serif text-lg text-rainforest mb-1">
                  {alt.name}
                </div>
                {alt.description && (
                  <div className="text-sm text-grey-text mb-2">
                    {alt.description}
                  </div>
                )}
                {(alt.nights > 0 || alt.meals) && (
                  <div className="text-xs text-grey-text">
                    {alt.nights > 0 && `${alt.nights} nætter`}
                    {alt.nights > 0 && alt.meals && " · "}
                    {alt.meals}
                  </div>
                )}
                {alt.savings && (
                  <div className="mt-2 text-sm text-rainforest font-medium">
                    {formatAlternativePriceLine(alt.savings)}
                  </div>
                )}
              </div>
            ))}
            {/* Issue #47: diskret, ikke en CTA — h.website er allerede
                http(s)-valideret af normalizeTrip() (sanitizeHotelWebsite),
                så her checkes kun for tilstedeværelse. */}
            {h.website && (
              <div className="px-7 pb-6">
                <a
                  href={h.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs uppercase tracking-wider text-rainforest/80 border-b border-rainforest/25 pb-0.5 hover:text-gold hover:border-gold/60 transition-colors"
                >
                  Se hotellets hjemmeside
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
