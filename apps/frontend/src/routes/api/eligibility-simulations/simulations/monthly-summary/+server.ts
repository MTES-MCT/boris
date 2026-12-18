import { API_URL, API_KEY } from '$env/static/private';
import { json } from '@sveltejs/kit';
import cache, { namespaces, TTL_MS } from '$lib/server/cache';

export const GET = async () => {
  let eligibilitySimulationsMonthlySummary = await cache.get(
    namespaces.eligibilitySimulationsMonthlySummary,
  );

  if (!eligibilitySimulationsMonthlySummary) {
    const response = await fetch(
      `${API_URL}/eligibility-simulations/simulations/monthly-summary`,
      {
        headers: {
          'x-api-key': API_KEY,
        },
      },
    );

    const summary = response.ok
      ? await response.json().catch(() => null)
      : null;

    if (!Array.isArray(summary?.data)) {
      console.warn('Invalid monthly summary response', response.status);
      return json({ message: 'Monthly summary unavailable' }, { status: 502 });
    }

    eligibilitySimulationsMonthlySummary = summary;

    cache.set(
      namespaces.eligibilitySimulationsMonthlySummary,
      eligibilitySimulationsMonthlySummary,
      TTL_MS,
    );
  }

  return json(eligibilitySimulationsMonthlySummary);
};
