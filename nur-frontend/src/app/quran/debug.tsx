'use client';

import { useEffect, useState } from 'react';

export default function DebugQuranPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const test = async () => {
      try {
        console.log('🔍 Debug: Starting fetch...');
        const res = await fetch('http://localhost:3000/quran/surahs');
        console.log('🔍 Debug: Response status:', res.status);
        
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }
        
        const json = await res.json();
        console.log('🔍 Debug: JSON received:', json);
        setData(json);
      } catch (err) {
        console.error('🔍 Debug: Error:', err);
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    test();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1>Debug Quran Page</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
