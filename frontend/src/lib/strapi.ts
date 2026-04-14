import qs from "qs";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN;

/**
 * Fetch from Strapi API
 */
export async function queryStrapi(endpoint: string, params: any = {}) {
  const query = qs.stringify(params, { encodeValuesOnly: true });
  const url = `${STRAPI_URL}/api/${endpoint}${query ? `?${query}` : ''}`;

  const isTokenValid = STRAPI_TOKEN && STRAPI_TOKEN !== 'your_token_here';

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(isTokenValid ? { Authorization: `Bearer ${STRAPI_TOKEN}` } : {}),
      },
      next: { revalidate: 60 }, // ISR: Cache for 1 minute
    });

    if (!response.ok) {
      if (response.status === 404) {
        // Silently handle 404s for Single Types that aren't created yet
        return { data: null };
      }
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`Strapi Fetch Error: ${response.status} ${response.statusText}`, { cause: errorData });
    }

    return await response.json();
  } catch (error: any) {
    if (error.message?.includes("404")) {
       return { data: null };
    }
    console.error(`Error querying Strapi at ${url}:`, error.message);
    throw error;
  }
}

/**
 * Helper to resolve media URLs
 */
export function getStrapiMedia(url: string | null) {
  if (!url) return null;
  if (url.startsWith('http') || url.startsWith('//')) return url;
  return `${STRAPI_URL}${url}`;
}
