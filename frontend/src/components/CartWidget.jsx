import { useStore } from '@nanostores/react';
import { cartItems, isCartOpen } from '../stores/cart';

export default function CartWidget() {
  const $cartItems = useStore(cartItems);
  const count = Object.values($cartItems).reduce((acc, item) => acc + item.quantity, 0);

  return (
    <button 
      onClick={() => isCartOpen.set(true)} // Ez nyitja meg a panelt!
      className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow hover:shadow-md transition-shadow cursor-pointer border border-gray-100"
    >
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-indigo-600">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
      </svg>
      <span className="font-bold text-gray-800">{count}</span>
    </button>
  );
}