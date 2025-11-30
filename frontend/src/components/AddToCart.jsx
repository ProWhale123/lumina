import { addCartItem } from '../stores/cart';
// GSAP animáció maradhat, de a stílust cseréljük
import { useRef } from 'react';
import gsap from 'gsap';

export default function AddToCart({ product }) {
  const btnRef = useRef(null);

  const handleClick = (e) => {
    e.preventDefault(); // Hogy ne vigyen el a link, ha kártyán van
    e.stopPropagation();
    
    addCartItem(product);
    
    gsap.to(btnRef.current, { scale: 0.95, duration: 0.1, yoyo: true, repeat: 1 });
  };

  return (
    <button 
      ref={btnRef}
      onClick={handleClick}
      className="bg-zinc-900 text-white px-6 py-3 rounded-sm font-medium hover:bg-amber-600 transition-colors shadow-lg text-sm tracking-wide uppercase"
    >
      Kosárba
    </button>
  );
}