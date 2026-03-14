import fs from 'fs';
import path from 'path';

export interface Post {
  id: string;
  nickname: string;
  content: string;
  score: number;
  verdict: string;
  sucksCount: number;
  createdAt: string;
}

const dataFilePath = path.join(process.cwd(), 'data.json');

// Initialize data file if it doesn't exist
function initDb() {
  if (!fs.existsSync(dataFilePath)) {
    fs.writeFileSync(dataFilePath, JSON.stringify({ posts: [] }, null, 2));
  }
}

export function getPosts(): Post[] {
  initDb();
  const fileContent = fs.readFileSync(dataFilePath, 'utf8');
  try {
    const data = JSON.parse(fileContent);
    return data.posts || [];
  } catch (e) {
    return [];
  }
}

export function savePost(post: Post) {
  const posts = getPosts();
  posts.push(post);
  fs.writeFileSync(dataFilePath, JSON.stringify({ posts }, null, 2));
}

export function incrementSucksCount(id: string) {
  const posts = getPosts();
  let found = false;
  const updatedPosts = posts.map(post => {
    if (post.id === id) {
      found = true;
      return { ...post, sucksCount: (post.sucksCount || 0) + 1 };
    }
    return post;
  });
  
  if (found) {
    fs.writeFileSync(dataFilePath, JSON.stringify({ posts: updatedPosts }, null, 2));
    return true;
  }
  return false;
}
