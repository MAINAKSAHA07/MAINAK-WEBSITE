import { blogs } from '../data/blogs';

export const sortedPosts = () =>
  [...blogs].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
