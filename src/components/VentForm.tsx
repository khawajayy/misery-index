'use client';

import { useState } from 'react';

export default function VentForm({ onPostAdded }: { onPostAdded: () => void }) {
  const [nickname, setNickname] = useState('');
  const [rant, setRant] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const res = await fetch('/api/rank', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nickname, rant }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Something went wrong.');
      } else {
        setSuccess('The Arbiter has delivered a verdict.');
        setNickname('');
        setRant('');
        onPostAdded();
      }
    } catch (err) {
      setError('Failed to connect to the void.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="brutalist-border p-6 md:p-8 bg-[#111] mb-12">
      <h2 className="text-3xl font-bold uppercase tracking-widest mb-6 border-b-2 border-[#333] pb-2 text-[var(--color-alert)]">
        The Vent
      </h2>
      
      {error && (
        <div className="bg-[var(--color-alert)] text-black p-4 mb-6 font-bold uppercase tracking-wider">
          ERROR: {error}
        </div>
      )}
      
      {success && (
        <div className="bg-white text-black p-4 mb-6 font-bold uppercase tracking-wider">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <input
          type="text"
          placeholder="ENTER NICKNAME"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          required
          maxLength={20}
          className="brutalist-input text-xl uppercase tracking-widest"
          disabled={loading}
        />
        
        <textarea
          placeholder="SCREAM YOUR RANT HERE..."
          value={rant}
          onChange={(e) => setRant(e.target.value)}
          required
          minLength={10}
          rows={5}
          className="brutalist-input text-lg resize-none"
          disabled={loading}
        />
        
        <button 
          type="submit" 
          className="brutalist-button-alert text-xl mt-4"
          disabled={loading}
        >
          {loading ? 'SCREAMING...' : 'SUBMIT TO THE VOID'}
        </button>
      </form>
    </div>
  );
}
