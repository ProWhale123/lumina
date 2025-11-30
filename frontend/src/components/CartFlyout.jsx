import { useStore } from '@nanostores/react';
import { isCartOpen, cartItems, removeCartItem, decreaseQuantity, addCartItem } from '../stores/cart';
import { urlFor } from '../lib/sanity';
import { useState } from 'react';

export default function CartFlyout() {
  // 1. ÁLLAPOTOK ÉS HOOK-OK (Egy helyen!)
  const $isCartOpen = useStore(isCartOpen);
  const $cartItems = useStore(cartItems);
  const [isLoading, setIsLoading] = useState(false); // Ez az új state

  const items = Object.values($cartItems);
  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  // 2. A FIZETÉSI FÜGGVÉNY (A komponensen belül!)
  const handleCheckout = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items // Itt használjuk a már kiszámolt 'items' tömböt
        }),
      });

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        alert("Hiba történt a fizetés indításakor.");
      }
    } catch (error) {
      console.error(error);
      alert("Hálózati hiba történt.");
    } finally {
      setIsLoading(false);
    }
  };

  // 3. RENDERELÉS (Ha zárva van, nem mutatunk semmit)
  if (!$isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div 
        className="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity" 
        onClick={() => isCartOpen.set(false)}
      ></div>

      <div className="fixed inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md bg-white shadow-xl flex flex-col">
          
          {/* FEJLÉC */}
          <div className="flex items-start justify-between p-6 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">Kosár tartalma</h2>
            <button 
              onClick={() => isCartOpen.set(false)}
              className="text-gray-400 hover:text-gray-500"
            >
              <span className="sr-only">Bezárás</span>
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* LISTA */}
          <div className="flex-1 overflow-y-auto p-6">
            {items.length === 0 ? (
              <p className="text-center text-gray-500 mt-10">Üres a kosarad.</p>
            ) : (
              <ul className="divide-y divide-gray-200">
                {items.map((item) => (
                  <li key={item._id} className="py-6 flex">
                    <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                      {item.image && (
                        <img 
                          src={urlFor(item.image).width(200).url()} 
                          alt={item.name} 
                          className="h-full w-full object-cover object-center"
                        />
                      )}
                    </div>

                    <div className="ml-4 flex flex-1 flex-col">
                      <div>
                        <div className="flex justify-between text-base font-medium text-gray-900">
                          <h3>{item.name}</h3>
                          <p className="ml-4">{item.price * item.quantity} Ft</p>
                        </div>
                      </div>
                      <div className="flex flex-1 items-end justify-between text-sm">
                        <div className="flex items-center gap-2 border rounded p-1">
                            <button onClick={() => decreaseQuantity(item)} className="px-2 hover:bg-gray-100">-</button>
                            <span className="font-medium">{item.quantity}</span>
                            <button onClick={() => addCartItem(item)} className="px-2 hover:bg-gray-100">+</button>
                        </div>

                        <button 
                          type="button" 
                          onClick={() => removeCartItem(item._id)}
                          className="font-medium text-indigo-600 hover:text-indigo-500"
                        >
                          Törlés
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* LÁBLÉC (Checkout gomb) */}
          {items.length > 0 && (
            <div className="border-t border-gray-200 p-6">
              <div className="flex justify-between text-base font-medium text-gray-900 mb-4">
                <p>Összesen</p>
                <p>{total} Ft</p>
              </div>
              
              {/* ITT AZ ÚJ GOMB BEKÖTVE: */}
              <button 
                className="w-full flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
                onClick={handleCheckout}
                disabled={isLoading}
              >
                {isLoading ? 'Feldolgozás...' : 'Fizetés indítása'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}