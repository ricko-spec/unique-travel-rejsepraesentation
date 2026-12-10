// Fast "underbolle" under prisen (prisburgeren fra salgstræningen 2026-12-03):
// prisen står aldrig alene og slutter aldrig rejseplanen. Teksten er ens på alle
// rejser og kan ikke ændres pr. sælger. Godkendt undtagelse til kilde-reglen, se
// docs/DECISIONS.md (2026-12-10). Ingen tankestreger (Rickos regel).
import type { Trip } from "@/lib/types";

export const PRICE_LABEL = "Jeres investering";
export const PRICE_VALUE_HEADING = "For den investering får I";
export const PRICE_VALUE_CLOSING = "I rejser. Vi tager os af resten.";

const HOTELS = "Hoteller håndplukket af specialister, der selv har været der";
const DETAILS = "Hver detalje planlagt, fra ankomst til hjemrejse";
const EXPERT = "Én personlig rejseekspert før, under og efter rejsen";
const GUARANTEE = "Pakkerejse, sikret via Rejsegarantifonden";

/**
 * Punkterne til en rejse. "Én personlig rejseekspert" vises kun, når rejsen har
 * en rådgiver med kontaktoplysninger, så løftet altid har en person bag sig.
 */
export function priceValuePoints(trip: Pick<Trip, "advisorEmail">): string[] {
  const hasAdvisor = typeof trip.advisorEmail === "string" && trip.advisorEmail.trim().length > 0;
  return hasAdvisor ? [HOTELS, DETAILS, EXPERT, GUARANTEE] : [HOTELS, DETAILS, GUARANTEE];
}

export const ALL_PRICE_VALUE_TEXT = [PRICE_LABEL, PRICE_VALUE_HEADING, PRICE_VALUE_CLOSING, HOTELS, DETAILS, EXPERT, GUARANTEE];
