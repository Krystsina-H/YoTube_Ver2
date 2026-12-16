import axios from 'axios';

export const searchVideosRequest = async (
  query,
  order = 'relevance',
  maxResult = 12,
) => {
  const response = await axios.get(
    'https://youtube.googleapis.com/youtube/v3/search',
    {
      params: {
        key: import.meta.env.VITE_YOUTUBE_API_KEY,
        q: query,
        type: 'video',
        part: 'snippet',
        maxResults: maxResult,
        order: order,
      },
    },
  );
  return response.data;
};
