
const BASE_URL = 'https://openaccess-api.clevelandart.org/api/artworks/';

// Search for artworks in the museum collection
export async function searchArtworks(
  keyword = '',
  skip = 0,
  limit = 20
) {
  try {
    const params = new URLSearchParams({
      skip: String(skip),
      limit: String(limit),
      has_image: '1',
      cc0: '1',
    });

    if (keyword.trim()) {
      params.append('q', keyword.trim());
    }

    const response = await fetch(`${BASE_URL}?${params.toString()}`);

    if (!response.ok) {
      throw new Error('Unable to load artworks from the museum.');
    }

    const result = await response.json();

return {
  artworks: result.data || [],
  total: result.info?.total || 0,
};  } catch (error) {
    console.error('Artwork search error:', error);
    throw error;
  }
}

// Get information about one artwork
export async function getArtworkById(id) {
  try {
    const response = await fetch(
      `${BASE_URL}${encodeURIComponent(id)}`
    );

    if (!response.ok) {
      throw new Error('Unable to load artwork details.');
    }

    const result = await response.json();

    return Array.isArray(result.data)
      ? result.data[0] || null
      : result.data || null;
  } catch (error) {
    console.error('Artwork details error:', error);
    throw error;
  }
}
