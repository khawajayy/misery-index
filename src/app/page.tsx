'use client';

import { useEffect, useState, useCallback } from 'react';
import VentForm from '@/components/VentForm';
import Leaderboard from '@/components/Leaderboard';
import { Post } from '@/lib/db';

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/posts');
      const data = await res.json();
      setPosts(data.posts || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts();
    // Refresh every minute to keep 24hr filter accurate
    const interval = setInterval(fetchPosts, 60000);
    return () => clearInterval(interval);
  }, [fetchPosts]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-12 items-start mt-8">
      <section className="sticky top-8">
        <VentForm onPostAdded={fetchPosts} />
      </section>
      
      <section>
        {loading && posts.length === 0 ? (
          <div className="text-center p-12 border-2 border-[#333] text-white animate-pulse uppercase tracking-widest font-bold">
            SUMMONING THE DOOM...
          </div>
        ) : (
          <Leaderboard posts={posts} refreshPosts={fetchPosts} />
        )}
      </section>
    </div>
  );
}
