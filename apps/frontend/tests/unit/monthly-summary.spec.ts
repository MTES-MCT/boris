import { afterEach, describe, expect, it, vi } from 'vitest';
import cache, { namespaces } from '$lib/server/cache';
import { GET } from '../../src/routes/api/eligibility-simulations/simulations/monthly-summary/+server';

vi.mock('$env/static/private', () => ({
  API_URL: 'http://backend.test',
  API_KEY: 'test-key',
}));

afterEach(async () => {
  vi.unstubAllGlobals();
  await cache.delete(namespaces.eligibilitySimulationsMonthlySummary);
});

describe('monthly simulation summary', () => {
  it.each([
    Response.json({ message: 'Unavailable' }, { status: 503 }),
    Response.json({ message: 'Missing data' }),
    new Response('invalid JSON'),
  ])(
    'retries after an unusable response and caches the recovery',
    async (failure) => {
      const summary = { data: [{ year: '2025', month: '1', count: '10' }] };
      const fetch = vi
        .fn()
        .mockResolvedValueOnce(failure)
        .mockResolvedValueOnce(Response.json(summary));
      vi.stubGlobal('fetch', fetch);

      expect((await GET()).status).toBe(502);
      expect(await (await GET()).json()).toEqual(summary);
      expect(await (await GET()).json()).toEqual(summary);
      expect(fetch).toHaveBeenCalledTimes(2);
    },
  );
});
