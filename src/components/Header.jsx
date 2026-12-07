import { Link, NavLink } from 'react-router-dom';

export default function Header({ cartCount, favCount, theme, onToggleTheme }) {
  return (
    <header className="site-header site-header--solid">
      <div className="site-header__inner">
        <Link className="site-header__logo" to="/">MeteoMarket</Link>
        <nav className="site-nav" aria-label="Основная навигация">
          <ul className="site-nav__list">
            { [['Главная','/'],['Каталог','/catalog'],['Контакты','/order'],['Корзина','/cart'],['Избранное','/favorites']].map(([label,path]) => (
              <li key={path}><NavLink end={path === '/'} className={({isActive}) => `site-nav__link${isActive ? ' site-nav__link--active' : ''}`} to={path}>{label}</NavLink></li>
            ))}
          </ul>
        </nav>
        <div className="site-header__actions">
          <span className="cart-counter" aria-live="polite">Корзина: {cartCount}</span>
          <span className="fav-counter" aria-live="polite">Избранное: {favCount}</span>
          <button type="button" className="button button--secondary site-header__theme" onClick={onToggleTheme} aria-label="Переключить тему">
            {theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
          </button>
        </div>
      </div>
    </header>
  );
}
