import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

export default function NavigationLoader() {
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    setLoading(true);

    timerRef.current = setTimeout(() => {
      setLoading(false);
    }, 500);

    return () => clearTimeout(timerRef.current);
  }, [location.pathname]);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-4">
        {/* Spinning ring */}
        <div className="w-14 h-14 rounded-full border-4 border-zinc-700 border-t-orange-500 animate-spin" />
        <p className="text-zinc-400 text-sm tracking-widest uppercase">Loading...</p>
      </div>
    </div>
  );
}
