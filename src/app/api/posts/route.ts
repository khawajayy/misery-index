import { NextResponse } from 'next/server';
import { getPosts } from '@/lib/db';

export async function GET() {
  const posts = getPosts();
  
  // Filter for last 24 hours
  const oneDayAgo = new Date();
  oneDayAgo.setDate(oneDayAgo.getDate() - 1);
  
  const recentPosts = posts.filter(post => {
    return new Date(post.createdAt) > oneDayAgo;
  });

  // Sort by score descending
  const sortedPosts = recentPosts.sort((a, b) => b.score - a.score);

  return NextResponse.json({ posts: sortedPosts }, { status: 200 });
}
