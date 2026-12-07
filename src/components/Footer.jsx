import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <p><strong>MeteoMarket</strong> — учебный интернет-магазин погодных явлений.</p>
      <p>© {new Date().getFullYear()} MeteoMarket. Все права защищены.</p>
      <Link className="button button--primary" to="/catalog">Перейти в каталог</Link>
    </footer>
  );
}
