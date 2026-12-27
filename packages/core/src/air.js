/**
 * Live air: clock-driven station/place schedule.
 * Pure function of time + station. Real schedule data will be loaded from places/tracks later.
 */

import { stations, stationOrder } from './stations.js';

export function createAir() {
  function at(date = new Date()) {
    // Placeholder: rotate stations by hour. Replace with real air table.
    const hour = date.getHours();
    const key = stationOrder[hour % stationOrder.length];
    const placeIndex = Math.floor(date.getMinutes() / 10) % stations[key].places.length;
    return {
      station: key,
      place: stations[key].places[placeIndex],
      at: date.toISOString(),
    };
  }

  return { at };
}
