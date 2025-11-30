import Stripe from 'stripe';

// Inicializáljuk a Stripe-ot a titkos kulccsal
const stripe = new Stripe(import.meta.env.STRIPE_SECRET_KEY);

export const POST = async ({ request }) => {
  try {
    // 1. Megkapjuk a kosár tartalmát a frontendtől
    const { items } = await request.json();

    // 2. Átalakítjuk a Stripe által érthető formátumra (line_items)
    const lineItems = items.map((item) => ({
      price_data: {
        currency: 'huf',
        product_data: {
          name: item.name,
          // images: [item.imageUrl], // Ha profin átküldöd a kép URL-t is, itt beállíthatod
        },
        unit_amount: item.price * 100, // A Stripe fillérben/centben számol! Ezért szorozzuk 100-zal.
      },
      quantity: item.quantity,
    }));

    // 3. Létrehozzuk a fizetési munkamenetet (Session)
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${import.meta.env.PUBLIC_DOMAIN}/success`,
      cancel_url: `${import.meta.env.PUBLIC_DOMAIN}/cancel`,
    });

    // 4. Visszaküldjük a frontendnek a linket, amire át kell irányítani a vevőt
    return new Response(JSON.stringify({ url: session.url }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error("Stripe hiba:", error);
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
};