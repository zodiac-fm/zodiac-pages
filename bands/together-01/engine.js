/**
 * Pure, browser-safe placement and comparison helpers for Bands Together.
 * This module deliberately has no DOM, storage, network, or AI dependencies.
 */

export const BANDS = Object.freeze([
  Object.freeze({ id: 'root', name: 'Root', min: 250, max: 425, next: 'solar', threshold: 367 }),
  Object.freeze({ id: 'solar', name: 'Solar Plexus', min: 425, max: 600, next: 'throat', threshold: 542 }),
  Object.freeze({ id: 'throat', name: 'Throat', min: 600, max: 775, next: 'crown', threshold: 717 }),
  Object.freeze({ id: 'crown', name: 'Crown', min: 775, max: 950, next: null, threshold: null }),
]);

export const DOMAINS = Object.freeze([
  Object.freeze({ id: 'core', name: 'Core', question: 'What is yours: your identity, purpose, and direction?', color: '#6521C9' }),
  Object.freeze({ id: 'love', name: 'Love', question: 'Who do you let in, and how close do you become?', color: '#B90044' }),
  Object.freeze({ id: 'vitality', name: 'Vitality', question: 'What feeds or drains your energy?', color: '#FF9112' }),
  Object.freeze({ id: 'abundance', name: 'Abundance', question: 'What opportunity is here, and when do you move or wait?', color: '#12A56E' }),
]);

const MIN_HZ = 250;
const MAX_HZ = 950;
const DOMAIN_IDS = DOMAINS.map(({ id }) => id);
const BAND_BY_ID = new Map(BANDS.map((band) => [band.id, band]));

function parseHz(value) {
  if (typeof value === 'number') {
    return Number.isFinite(value) && Number.isInteger(value) ? value : null;
  }
  if (typeof value === 'string' && /^\d+$/.test(value)) {
    const parsed = Number(value);
    return Number.isSafeInteger(parsed) ? parsed : null;
  }
  return null;
}

function isHz(value) {
  return Number.isInteger(value) && value >= MIN_HZ && value <= MAX_HZ;
}

function emptyPlacement() {
  return { hz: null, band: null, bandName: null, next: null, position: null, percent: null };
}

function positionFor(hz, band) {
  if (band.next && hz >= band.threshold) return `top third of ${band.name}`;
  if (band.next) return `lower two thirds of ${band.name}`;
  return `${band.name} range`;
}

/** Return the factual placement for one integer Hertz value. */
export function place(hz) {
  const parsed = parseHz(hz);
  if (!isHz(parsed)) {
    throw new Error('Frequency must be a whole number from 250 to 950 Hz.');
  }

  const band = BANDS.find(({ min, max, id }) => parsed >= min && (id === 'crown' ? parsed <= max : parsed < max));
  return {
    hz: parsed,
    band: band.id,
    bandName: band.name,
    next: band.next && parsed >= band.threshold ? band.next : null,
    position: positionFor(parsed, band),
    percent: ((parsed - MIN_HZ) / (MAX_HZ - MIN_HZ)) * 100,
  };
}

/**
 * Validate one four-domain profile without throwing for field-level input errors.
 * Hz mode accepts only decimal whole-number strings or finite integer numbers.
 * Band mode accepts only canonical band IDs.
 */
export function normalizeProfile(input) {
  const errors = {};
  const placements = {};
  const mode = input && input.mode;
  const values = input && input.values;

  for (const domain of DOMAIN_IDS) {
    const value = values && values[domain];
    if (mode === 'hz') {
      const hz = parseHz(value);
      if (!isHz(hz)) {
        errors[domain] = 'Enter a whole-number frequency from 250 to 950 Hz.';
        placements[domain] = emptyPlacement();
      } else {
        placements[domain] = place(hz);
      }
    } else if (mode === 'band') {
      const band = typeof value === 'string' ? BAND_BY_ID.get(value) : null;
      if (!band) {
        errors[domain] = 'Choose Root, Solar Plexus, Throat, or Crown.';
        placements[domain] = emptyPlacement();
      } else {
        placements[domain] = {
          hz: null,
          band: band.id,
          bandName: band.name,
          next: null,
          position: null,
          percent: null,
        };
      }
    } else {
      errors[domain] = 'Choose Hz or band entry mode.';
      placements[domain] = emptyPlacement();
    }
  }

  return { valid: Object.keys(errors).length === 0, errors, placements };
}

/** Compare two already-valid normalized profiles by corresponding domain. */
export function compareProfiles(a, b) {
  if (!a || !a.valid || !b || !b.valid) {
    throw new Error('Compare only valid normalized profiles.');
  }
  return DOMAIN_IDS.map((domain) => {
    const left = a.placements[domain];
    const right = b.placements[domain];
    return {
      domain,
      a: left,
      b: right,
      sameBand: left.band === right.band,
      distance: left.hz === null || right.hz === null ? null : Math.abs(left.hz - right.hz),
      pairKey: [left.band, right.band].sort().join('-'),
    };
  });
}

/** A factual, non-interpretive profile summary. */
export function summarize(profile) {
  if (!profile || !profile.valid) {
    throw new Error('Summarize only a valid normalized profile.');
  }
  const counts = BANDS.map(({ id, name }) => ({
    name,
    count: DOMAIN_IDS.filter((domain) => profile.placements[domain].band === id).length,
  })).filter(({ count }) => count > 0);
  const countStatement = counts.map(({ name, count }) => `${count} in ${name}`).join(', ');
  const hz = DOMAIN_IDS.map((domain) => profile.placements[domain].hz).filter((value) => value !== null);
  const range = hz.length ? ` Frequencies range from ${Math.min(...hz)} to ${Math.max(...hz)} Hz.` : '';
  return `Home-band counts: ${countStatement}.${range}`;
}
