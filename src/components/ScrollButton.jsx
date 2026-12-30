import { useState, useEffect } from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';

export default function ScrollButton() {
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      setAtTop(window.scrollY < 250);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = () => {
    if (atTop) {
      window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior: 'smooth',
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={atTop ? 'Scroll to bottom' : 'Back to top'}
      title={atTop ? 'Scroll down' : 'Back to top'}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-11 h-11 flex items-center justify-center rounded-full text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 shadow-lg shadow-indigo-500/30 hover:opacity-95 transition-all animate-bounce cursor-pointer"
    >
      {atTop ? (
        <ArrowDown className="w-5 h-5" />
      ) : (
        <ArrowUp className="w-5 h-5" />
      )}
    </button>
  );
}
