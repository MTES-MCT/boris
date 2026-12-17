import { API_KEY, API_URL } from '$env/static/private';
import { json } from '@sveltejs/kit';

export const GET = async ({ url }) => {
  const fetchUrl = new URL(`${API_URL}/brs-diffusion-websites`);

  const { searchParams } = url;

  const page = searchParams.get('page');
  const pageSize = searchParams.get('pageSize');
  const latitude = searchParams.get('latitude');
  const longitude = searchParams.get('longitude');
  const radius = searchParams.get('radius');

  const housingType = searchParams.get('housingType');
  if (housingType) {
    fetchUrl.searchParams.set('housingType', housingType);
  }

  if (page) {
    fetchUrl.searchParams.set('page', page);
  }

  if (pageSize) {
    fetchUrl.searchParams.set('pageSize', pageSize);
  }

  if (latitude && longitude) {
    fetchUrl.searchParams.set('latitude', latitude);
    fetchUrl.searchParams.set('longitude', longitude);
  }

  if (radius) {
    fetchUrl.searchParams.set('radius', radius);
  }

  const response = await fetch(fetchUrl, {
    headers: {
      'x-api-key': API_KEY,
    },
  });
  const data = await response.json();

  return json(data);
};
