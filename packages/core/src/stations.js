/** Seven stations, six places each. Colours are HSL hues used as the only strong accent. */

export const stations = {
  fresh: {
    key: 'fresh',
    name: 'Arrivals',
    hue: 192,
    places: ['Night Flight', 'Duty Free', 'Layover', 'Moving Walkway', 'Turbulence', 'Long Haul'],
  },
  tube: {
    key: 'tube',
    name: 'Lakefield',
    hue: 18,
    places: ['North Pier', 'Acid Lido', 'Boathouse', 'Fog Signal', 'The Weir', 'Croft Landing'],
  },
  global: {
    key: 'global',
    name: 'Global Groove',
    hue: 36,
    places: ['Cumbia Crossing', 'Lagos Arcade', 'Tropic Passage', 'Calypso Yard', 'Cairo Roof', 'Kissa'],
  },
  club: {
    key: 'club',
    name: 'Union Sq',
    hue: 318,
    places: ['Mirror Hall', "Jack's", 'Silvercity', 'Dungeon', 'Launderette', 'Third-Floor Flat'],
  },
  clock: {
    key: 'clock',
    name: 'State Library',
    hue: 152,
    places: ['Reading Room', 'Planetarium', 'Chamber Hall', 'Film Room', 'Archive', 'Silent Cell'],
  },
  cellar: {
    key: 'cellar',
    name: 'Haunted Powerhouse',
    hue: 96,
    places: ['Long Cable', 'Patch Bay', 'Relay Room', 'Cooling Tower', 'Tape Room', 'Turbine Hall'],
  },
  taste: {
    key: 'taste',
    name: 'Deepot',
    hue: 40,
    places: ['Soul Shed', 'Beat Depot', 'Velvet Car', 'Dub Siding', 'Smoke Carriage', 'Midnight Coup\u00e9'],
  },
};

export const stationOrder = ['fresh', 'tube', 'global', 'club', 'clock', 'cellar', 'taste'];

export function placeOf(stationKey, index = 0) {
  const s = stations[stationKey];
  if (!s) return null;
  return s.places[index % s.places.length];
}

export function stationColour(stationKey, { sat = 45, light = 66 } = {}) {
  const s = stations[stationKey];
  if (!s) return `hsl(0 0% 60%)`;
  return `hsl(${s.hue} ${sat}% ${light}%)`;
}
