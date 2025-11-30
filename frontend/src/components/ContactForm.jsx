import { useState } from 'react';

// Sötét módhoz igazított lebegő input
const FloatingInput = ({ label, type = "text", id, required }) => (
  <div className="relative z-0 w-full mb-8 group">
    <input 
      type={type} 
      name={id} 
      id={id} 
      className="block py-3 px-0 w-full text-base text-white bg-transparent border-0 border-b border-zinc-600 appearance-none focus:outline-none focus:ring-0 focus:border-amber-500 peer transition-colors" 
      placeholder=" " 
      required={required} 
    />
    <label 
      htmlFor={id} 
      className="peer-focus:font-medium absolute text-zinc-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-amber-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
    >
      {label}
    </label>
  </div>
);

export default function ContactForm() {
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      e.target.reset();
    }, 1500);
  };

  return (
    // GLASSMORPHISM STÍLUS: Sötét, áttetsző háttér, finom kerettel
    <div className="bg-zinc-800/30 backdrop-blur-xl p-8 md:p-12 rounded-2xl shadow-2xl border border-white/5 relative overflow-hidden">
      
      {/* Finom belső fényeffekt */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>

      {status === 'success' ? (
        <div className="text-center py-12 animate-fade-in">
           <div className="w-16 h-16 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-500/30">
             ✓
           </div>
           <h3 className="text-2xl font-bold text-white">Üzenet elküldve!</h3>
           <p className="text-zinc-400 mt-2">Köszönjük a megkeresést.</p>
           <button onClick={() => setStatus(null)} className="mt-8 text-amber-500 hover:text-amber-400 font-medium transition-colors">Új üzenet írása</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="relative z-10">
          <h3 className="text-2xl font-bold text-white mb-2">Írj nekünk</h3>
          <p className="text-zinc-400 mb-10 text-sm">Töltsd ki az űrlapot, és hamarosan válaszolunk.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FloatingInput id="name" label="Teljes név" required />
            <FloatingInput id="email" type="email" label="Email cím" required />
          </div>
          
          <FloatingInput id="subject" label="Tárgy" required />
          
          <div className="relative z-0 w-full mb-10 group">
            <textarea 
              name="message" 
              id="message" 
              rows="4" 
              className="block py-3 px-0 w-full text-base text-white bg-transparent border-0 border-b border-zinc-600 appearance-none focus:outline-none focus:ring-0 focus:border-amber-500 peer resize-none" 
              placeholder=" " 
              required
            ></textarea>
            <label htmlFor="message" className="peer-focus:font-medium absolute text-zinc-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-amber-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
              Üzenet szövege
            </label>
          </div>

          <button 
            type="submit" 
            disabled={status === 'loading'}
            className="w-full bg-white text-zinc-900 py-4 rounded-lg font-bold tracking-wide hover:bg-amber-500 hover:text-white transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-black/20"
          >
            {status === 'loading' ? 'Küldés folyamatban...' : 'Üzenet küldése'}
          </button>
        </form>
      )}
    </div>
  );
}