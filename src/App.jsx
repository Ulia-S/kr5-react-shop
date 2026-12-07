import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import { getProducts } from './api/productsApi';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import OrderPage from './pages/OrderPage';
import NotFoundPage from './pages/NotFoundPage';

// чтение из localStorage
const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
};

// Загрузка данных
export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cart, setCart] = useState(() => read('meteo-cart', []));
  const [favorites, setFavorites] = useState(() => read('meteo-favorites', []));
  const [theme, setTheme] = useState(() => read('meteo-theme', 'light'));

  useEffect(() => {getProducts().then(setProducts).catch(e => setError(e.message)).finally(() => setLoading(false));}, []);
  useEffect(() => { localStorage.setItem('meteo-cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('meteo-favorites', JSON.stringify(favorites)); }, [favorites]);
  useEffect(() => {document.documentElement.classList.toggle('theme-dark', theme === 'dark');localStorage.setItem('meteo-theme', JSON.stringify(theme));}, [theme]);

  // Добавление в корзину
  const add = product => setCart(old => {
    const found = old.find(item => item.id === product.id);
    return found ? old.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item) : [...old, { ...product, quantity: 1 }];});
  // Удаление
  const remove = id => setCart(old => old.filter(item => item.id !== id));
  // Количество
  const quantity = (id, count) => setCart(old => old.map(item => item.id === id ? { ...item, quantity: count } : item));
  // Избранное
  const favorite = id => setFavorites(old => old.includes(id) ? old.filter(item => item !== id) : [...old, id]);
  const props = { products, cart, favorites, onAdd: add, onRemove: remove, onQuantity: quantity, onFavorite: favorite, isFavorite: id => favorites.includes(id) };

  // Загрузка страницы
  if (loading) return <p className="section">Загрузка каталога…</p>;
  if (error) return <p className="section">Ошибка: {error}</p>;

  return (
    <>
      <Header cartCount={cart.reduce((count, item) => count + item.quantity, 0)} favCount={favorites.length} theme={theme} onToggleTheme={() => setTheme(current => current === 'dark' ? 'light' : 'dark')} />
      <main className="main">
        <Routes>
          <Route path="/" element={<HomePage {...props} />} />
          <Route path="/catalog" element={<CatalogPage {...props} />} />
          <Route path="/catalog/:productId" element={<ProductPage {...props} />} />
          <Route path="/order" element={<OrderPage />} />
          <Route path="/cart" element={<CartPage {...props} />} />
          <Route path="/favorites" element={<section className="section"><h1>Избранное</h1><CatalogPage {...props} products={products.filter(product => favorites.includes(product.id))} /></section>} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
