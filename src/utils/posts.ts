import { blogs } from '../data/blogs';

export const sortedPosts = () =>
  [...blogs].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

/** Card-sized version of a cover. Unsplash URLs are resized on their CDN; local files pass through. */
export const coverThumb = (url: string, width = 720) =>
  /images\.unsplash\.com|plus\.unsplash\.com/.test(url)
    ? url.replace(/([?&])w=\d+/, `$1w=${width}`).replace(/([?&])q=\d+/, '$1q=70')
    : url;
