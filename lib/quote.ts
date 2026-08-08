export type RateZone = {
  id: string;
  zone_name: string;
  base_fee: number;
  travel_estimate: number;
  hotel_per_night: number;
  states: string[] | null;
};

/**
 * Picks the right rate zone for a given state code, falling back to the
 * zone with an empty states array (treated as the catch-all "fly-in" zone).
 */
export function pickZone(zones: RateZone[], stateCode: string | undefined) {
  if (stateCode) {
    const match = zones.find((z) => z.states?.includes(stateCode.toUpperCase()));
    if (match) return match;
  }
  return zones.find((z) => !z.states || z.states.length === 0) ?? zones[0];
}

/**
 * Produces a quote range (low/high) rather than a single number, since travel
 * costs fluctuate — this is an estimate, not a live flight price.
 */
export function buildQuote(zone: RateZone, nights: number = 1) {
  const hotelCost = zone.hotel_per_night * Math.max(nights, 0);
  const low = zone.base_fee + zone.travel_estimate * 0.85 + hotelCost * 0.9;
  const high = zone.base_fee + zone.travel_estimate * 1.25 + hotelCost * 1.15;

  return {
    zone: zone.zone_name,
    baseFee: zone.base_fee,
    estimatedTravel: zone.travel_estimate,
    estimatedHotel: hotelCost,
    low: Math.round(low),
    high: Math.round(high),
  };
}
