/*
Gift Combo Store - Single-file React App
Place this file as src/App.jsx in a Create React App (CRA) or Vite React project.

Recommended setup (quick):
1) Create project (if not already):
   npx create-react-app gift-combo-store
   cd gift-combo-store

2) If you want Tailwind (optional but recommended):
   Follow Tailwind docs for CRA: https://tailwindcss.com/docs/guides/create-react-app
   Or skip Tailwind and use the included basic CSS below.

3) Install and run with Yarn (you said you use Yarn):
   yarn install
   yarn start

This single-file app uses plain CSS (no external build steps required).
It includes sample product data with image URLs (Unsplash). You can replace those URLs with your own images in public/images/.
*/

import React, { useState, useContext, createContext } from 'react';
import './App.css';

/* ---------- Basic CSS: Put this CSS into src/App.css ----------
You can copy-paste this CSS into App.css file in your project.
--------------------------------------------------------------- */

/* App.css content (copy into src/App.css) */
/*
:root{ --primary:#111827; --accent:#F59E0B; --muted:#6B7280; }
*{box-sizing:border-box}
body{font-family:Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial; margin:0; background:#f7f7fb; color:var(--primary)}
.app{max-width:1200px; margin:24px auto; padding:16px}
.nav{display:flex;justify-content:space-between;align-items:center;padding:12px 0}
.logo{font-weight:700;font-size:20px}
.search{flex:1;margin:0 16px}
.search input{width:100%;padding:10px 12px;border-radius:8px;border:1px solid #e6e6ef}
.categories{display:flex;gap:12px;margin:18px 0}
.cat{background:white;padding:14px;border-radius:10px;box-shadow:0 6px 18px rgba(15,23,42,0.06);cursor:pointer}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:16px}
.card{background:white;border-radius:12px;padding:12px;box-shadow:0 6px 18px rgba(15,23,42,0.06);display:flex;flex-direction:column}
.card img{width:100%;height:180px;object-fit:cover;border-radius:8px}
.card h3{margin:10px 0 6px;font-size:16px}
.card p{margin:0;color:var(--muted);font-size:14px}
.priceRow{display:flex;justify-content:space-between;align-items:center;margin-top:12px}
.btn{background:var(--primary);color:white;border:none;padding:8px 12px;border-radius:8px;cursor:pointer}
.ghost{background:transparent;border:1px solid #e6e6ef;color:var(--primary)}
.cartDrawer{position:fixed;right:20px;top:80px;width:360px;background:white;padding:16px;border-radius:12px;box-shadow:0 20px 60px rgba(2,6,23,0.2);max-height:70vh;overflow:auto}
.cartItem{display:flex;gap:12px;align-items:center;margin-bottom:12px}
.cartItem img{width:60px;height:60px;object-fit:cover;border-radius:8px}
.footer{margin-top:36px;padding:18px;text-align:center;color:var(--muted)}
.badge{background:var(--accent);color:white;padding:6px 8px;border-radius:999px;font-weight:600;font-size:12px}
@media (max-width:640px){.nav{flex-direction:column;align-items:flex-start}.search{margin:8px 0 12px}}
*/

/* ---------- End CSS ---------- */

// ---------- Sample product data ----------
const SAMPLE_PRODUCTS = [
  {
    id: 1,
    title: "Men's Classic Combo - Shirt + Watch + Sunglasses",
    category: 'boys',
    price: 1499,
    itemsIncluded: ['Shirt', 'Analog Watch', 'Aviator Sunglasses'],
    image: '/images/m1.jpeg',
  },
  {
    id: 2,
    title: "Men Trendy Combo - T-shirt + Watch + Wallet",
    category: 'boys',
    price: 999,
    itemsIncluded: ['T-shirt', 'Digital Watch', 'Leather Wallet'],
    image: '/images/m2.jpeg',
  },
  {
    id: 3,
    title: "Women's Glam Combo - Perfume + Makeup Kit + Earrings",
    category: 'girls',
    price: 1299,
    itemsIncluded: ['Perfume', 'Makeup Kit', 'Earrings'],
    image: '/images/w1.jpeg',
  },
  {
    id: 4,
    title: "Women's Classic Combo - Scarf + Sunglasses + Bracelet",
    category: 'girls',
    price: 899,
    itemsIncluded: ['Scarf', 'Sunglasses', 'Bracelet'],
    image: '/images/w2.jpeg',
  },
  {
    id: 5,
    title: "Couple's Surprise Combo - Mug + Photo Frame + Chocolates",
    category: 'couple',
    price: 799,
    itemsIncluded: ['Couple Mug', 'Photo Frame', 'Gourmet Chocolates'],
    image: '/images/c1.jpg',
  },
   {
    id: 6,
    title: "Couple's Surprise Combo - Mug + Photo Frame + Chocolates",
    category: 'couple',
    price: 799,
    itemsIncluded: ['Couple Mug', 'Photo Frame', 'Gourmet Chocolates'],
    image: '/images/c2.jpeg',
  },
  {
    id: 7,
    title: "Men's Classic Combo - Shirt + Watch + Sunglasses",
    category: 'boys',
    price: 1499,
    itemsIncluded: ['Shirt', 'Analog Watch', 'Aviator Sunglasses'],
    image: '/images/m7.jpeg',
  },
  {
    id: 8,
    title: "Men's Classic Combo - Shirt + Watch + Sunglasses",
    category: 'boys',
    price: 1499,
    itemsIncluded: ['Shirt', 'Analog Watch', 'Aviator Sunglasses'],
    image: '/images/m9.jpeg',
  },
  {
    id: 9,
    title: "Men's Classic Combo - Shirt + Watch + Sunglasses",
    category: 'boys',
    price: 1499,
    itemsIncluded: ['Shirt', 'Analog Watch', 'Aviator Sunglasses'],
    image: '/images/m4.jpeg',
  },
  {
    id: 10,
    title: "Men's Classic Combo - T-Shirt + Watch + Sunglasses",
    category: 'boys',
    price: 1499,
    itemsIncluded: ['Shirt', 'Analog Watch', 'Aviator Sunglasses'],
    image: '/images/m5.jpeg',
  },
  {
    id: 11,
    title: "Men's Classic Combo - Shirt + Watch + Wallet",
    category: 'boys',
    price: 1499,
    itemsIncluded: ['Shirt', 'Analog Watch', 'Aviator Sunglasses'],
    image: '/images/m3.jpeg',
  },
  {
    id: 12,
    title: "Women's Classic Combo - Scarf + Sunglasses + Bracelet",
    category: 'girls',
    price: 899,
    itemsIncluded: ['Scarf', 'Sunglasses', 'Bracelet'],
    image: '/images/w3.jpeg',
  },
  {
    id: 13,
    title: "Men's Classic Combo - Shirt + Watch + Sunglasses",
    category: 'boys',
    price: 1499,
    itemsIncluded: ['Shirt', 'Analog Watch', 'Aviator Sunglasses'],
    image: '/images/m6.jpeg',
  },
  {
    id: 14,
    title: "Men's Classic Combo - Shirt + Watch + Sunglasses",
    category: 'boys',
    price: 1499,
    itemsIncluded: ['Shirt', 'Analog Watch', 'Aviator Sunglasses'],
    image: '/images/m10.jpeg',
  },
  {
    id: 15,
    title: "Couple's Surprise Combo - Mug + Photo Frame + Chocolates",
    category: 'couple',
    price: 799,
    itemsIncluded: ['Couple Mug', 'Photo Frame', 'Gourmet Chocolates'],
    image: '/images/c3.jpeg',
  },
  {
    id: 16,
    title: "Men's Classic Combo",
    category: 'boys',
    price: 1499,
    itemsIncluded: [],
    image: '/images/m11.jpeg',
  },
  {
    id: 17,
    title: "Men's Classic Combo",
    category: 'boys',
    price: 1499,
    itemsIncluded: [],
    image: '/images/m12.jpeg',
  },
  {
    id: 18,
    title: "Men's Classic Combo",
    category: 'boys',
    price: 1499,
    itemsIncluded: [],
    image: '/images/m13.jpeg',
  },
  {
    id: 19,
    title: "Men's Classic Combo",
    category: 'boys',
    price: 1499,
    itemsIncluded: [],
    image: '/images/m14.jpeg',
  },
   {
    id: 20,
    title: "Women's Classic Combo",
    category: 'girls',
    price: 899,
    itemsIncluded: [],
    image: '/images/w4.jpeg',
  },
   {
    id: 21,
    title: "Women's Classic Combo",
    category: 'girls',
    price: 899,
    itemsIncluded: [],
    image: '/images/w5.jpeg',
  },
   {
    id: 22,
    title: "Women's Classic Combo",
    category: 'girls',
    price: 899,
    itemsIncluded: [],
    image: '/images/w6.jpeg',
  },
  {
    id: 23,
    title: "Couple's Surprise Combo",
    category: 'couple',
    price: 799,
    itemsIncluded: [],
    image: '/images/c4.jpeg',
  },
  {
    id: 24,
    title: "Couple's Surprise Combo",
    category: 'couple',
    price: 799,
    itemsIncluded: [],
    image: '/images/c5.jpeg',
  },
];

// ---------- Cart Context ----------
const CartContext = createContext();

function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => {
      const found = prev.find((p) => p.id === product.id);
      if (found) {
        return prev.map((p) => (p.id === product.id ? { ...p, qty: p.qty + 1 } : p));
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter((p) => p.id !== id));

  const changeQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((p) => (p.id === id ? { ...p, qty: Math.max(1, p.qty + delta) } : p))
        .filter(Boolean)
    );
  };

  const clearCart = () => setCart([]);

  const total = cart.reduce((s, p) => s + p.price * p.qty, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, changeQty, clearCart, total }}>
      {children}
    </CartContext.Provider>
  );
}

function useCart() {
  return useContext(CartContext);
}

// ---------- Components ----------
function Navbar({ onOpenCart, setQuery }) {
  const { cart } = useCart();
  return (
    <div className="nav">
      <div className="logo">GiftCombo<span style={{ color: '#F59E0B' }}>Store</span></div>
      <div className="search">
        <input onChange={(e) => setQuery(e.target.value)} placeholder="Search combos, e.g., shirt, perfume..." />
      </div>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <button className="ghost">Login</button>
        <button className="btn" onClick={onOpenCart}>Cart ({cart.length})</button>
      </div>
    </div>
  );
}

function CategoryBar({ setCategory }) {
  return (
    <div className="categories">
      <div className="cat" onClick={() => setCategory('all')}>All</div>
      <div className="cat" onClick={() => setCategory('boys')}>Boys Combo</div>
      <div className="cat" onClick={() => setCategory('girls')}>Girls Combo</div>
      <div className="cat" onClick={() => setCategory('couple')}>Couple</div>
    </div>
  );
}

function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <div className="card">
      <img src={product.image} alt={product.title} />
      <h3>{product.title}</h3>
      <p>{product.itemsIncluded.join(' + ')}</p>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
        <div>
          <div style={{ fontWeight: 700 }}>₹{product.price}</div>
          <div style={{ color: 'var(--muted)', fontSize: 12 }}>Free shipping over ₹999</div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="ghost" onClick={() => addToCart(product)}>Add to Cart</button>
          <button className="btn" onClick={() => addToCart(product)}>Buy Now</button>
        </div>
      </div>
    </div>
  );
}

function ProductsGrid({ products }) {
  if (!products.length) return <div style={{ padding: 24, color: 'var(--muted)' }}>No combos found.</div>;
  return (
    <div className="grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}

function CartDrawer({ onClose }) {
  const { cart, changeQty, removeFromCart, total, clearCart } = useCart();
  return (
    <div className="cartDrawer" role="dialog">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3>Your Cart</h3>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="ghost" onClick={clearCart}>Clear</button>
          <button className="btn" onClick={onClose}>Close</button>
        </div>
      </div>

      <div style={{ marginTop: 12 }}>
        {cart.map((item) => (
          <div className="cartItem" key={item.id}>
            <img src={item.image} alt="item" />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700 }}>{item.title}</div>
              <div style={{ fontSize: 13, color: 'var(--muted)' }}>{item.itemsIncluded.join(' + ')}</div>
              <div style={{ marginTop: 8, display: 'flex', gap: 8, alignItems: 'center' }}>
                <button className="ghost" onClick={() => changeQty(item.id, -1)}>-</button>
                <div style={{ minWidth: 28, textAlign: 'center' }}>{item.qty}</div>
                <button className="ghost" onClick={() => changeQty(item.id, +1)}>+</button>
                <div style={{ marginLeft: 12, fontWeight: 700 }}>₹{item.price * item.qty}</div>
              </div>
            </div>
            <button className="ghost" onClick={() => removeFromCart(item.id)}>Remove</button>
          </div>
        ))}

        <div style={{ borderTop: '1px solid #eee', paddingTop: 12, marginTop: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
            <div style={{ color: 'var(--muted)' }}>Subtotal</div>
            <div style={{ fontWeight: 800 }}>₹{total}</div>
          </div>
          <button className="btn" style={{ width: '100%' }}>Proceed to Checkout</button>
        </div>
      </div>
    </div>
  );
}

// ---------- Pages ----------
function Home({ productsToShow }) {
  const top = productsToShow.slice(0, 3);
  return (
    <div>
      <div style={{ display: 'flex', gap: 16, marginBottom: 20 }}>
        <div style={{ flex: 1, background: 'linear-gradient(135deg,#fff 0%, #fff)', padding: 20, borderRadius: 12 }}>
          <h1 style={{ margin: 0 }}>Perfect gift combos for every occasion</h1>
          <p style={{ color: 'var(--muted)' }}>Handpicked combos for Boys, Girls and Couples — ready to ship.</p>
          <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
            <button className="btn">Shop Boys</button>
            <button className="ghost">Shop Girls</button>
          </div>
        </div>
        <div style={{ width: 320 }}>
          {top.map((p) => (
            <div key={p.id} style={{ background: 'white', padding: 12, borderRadius: 12, marginBottom: 12, boxShadow: '0 6px 18px rgba(15,23,42,0.04)' }}>
              <img src={p.image} alt="top" style={{ width: '100%', height: 120, objectFit: 'cover', borderRadius: 8 }} />
              <div style={{ fontWeight: 700, marginTop: 8 }}>{p.title}</div>
              <div style={{ color: 'var(--muted)', fontSize: 13 }}>₹{p.price}</div>
            </div>
          ))}
        </div>
      </div>

      <h2 style={{ marginBottom: 12 }}>All Combos</h2>
      <ProductsGrid products={productsToShow} />
    </div>
  );
}

// ---------- Main App ----------
export default function App() {
  const [products] = useState(SAMPLE_PRODUCTS);
  const [openCart, setOpenCart] = useState(false);
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = products.filter((p) => {
    if (category !== 'all' && p.category !== category) return false;
    if (!query) return true;
    const q = query.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.itemsIncluded.join(' ').toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  });

  return (
    <CartProvider>
      <div className="app">
        <Navbar onOpenCart={() => setOpenCart(true)} setQuery={setQuery} />
        <CategoryBar setCategory={setCategory} />
        <Home productsToShow={filtered} />

        {openCart && <CartDrawer onClose={() => setOpenCart(false)} />}

        <div className="footer">Made with ❤️ by Dilkhush — Customize images & products as you like.</div>
      </div>
    </CartProvider>
  );
}
