'use client';

import { Post } from '@/lib/db';

export default function Leaderboard({ posts, refreshPosts }: { posts: Post[], refreshPosts: () => void }) {
  
  const handleSucksClick = async (id: string) => {
    try {
      await fetch('/api/sucks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      refreshPosts(); // Reload to get updated count
    } catch (e) {
      console.error(e);
    }
  };

  if (posts.length === 0) {
    return (
      <div className="text-center p-12 brutalist-border text-[#555] uppercase tracking-widest">
        The void is empty.<br/>Be the first to suffer.
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-4xl font-bold uppercase tracking-tighter mb-8 border-b-4 border-white pb-2 flex justify-between items-end">
        <span>Leaderboard of Losers</span>
      </h2>
      
      <div className="flex flex-col gap-6">
        {posts.map((post, index) => (
          <div key={post.id} className="brutalist-border p-6 bg-black relative overflow-hidden group">
            
            {/* Rank Number Background */}
            <div className="absolute -right-8 -top-12 text-[#111] font-bold text-[12rem] leading-none select-none z-0 group-hover:text-[#222] transition-colors">
              #{index + 1}
            </div>

            <div className="relative z-10 flex flex-col md:flex-row gap-6 items-start">
              
              {/* Score Box */}
              <div className="flex-shrink-0 bg-[var(--color-alert)] text-black font-bold p-4 text-center min-w-[100px] transform -rotate-2">
                <div className="text-sm uppercase tracking-widest leading-none mb-1">Score</div>
                <div className="text-5xl leading-none">{post.score}</div>
              </div>

              {/* Content Box */}
              <div className="flex-grow w-full">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-bold text-xl uppercase tracking-widest bg-white text-black px-2 py-1">
                    {post.nickname}
                  </span>
                  <span className="text-[#555] text-sm">
                    {new Date(post.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                
                <p className="text-lg mb-4 text-[#CCC] whitespace-pre-wrap font-sans">
                  "{post.content}"
                </p>
                
                <div className="bg-[#111] border-l-4 border-white p-4 mb-4 font-bold text-[var(--color-alert)] uppercase tracking-wide text-sm">
                  ARBITER VERDICT: {post.verdict}
                </div>

                {/* Actions */}
                <div className="flex justify-end mt-4">
                  <button 
                    onClick={() => handleSucksClick(post.id)}
                    className="brutalist-button text-sm flex items-center gap-2 px-4 py-2"
                  >
                    <span>THAT SUCKS</span>
                    <span className="bg-white text-black px-2 py-1 font-bold">
                      {post.sucksCount || 0}
                    </span>
                  </button>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
