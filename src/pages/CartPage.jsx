import { useState } from 'react';
import { Link } from 'react-router-dom';

const PROMO_CODE = 'METEO10';

export default function CartPage({ cart, onRemove, onQuantity }) {
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoMessage, setPromoMessage] = useState('');
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = promoApplied ? Math.round(subtotal * 0.10) : 0;
  const total = subtotal - discount;

  function applyPromo() {
    if (promoInput.trim().toUpperCase() === PROMO_CODE) {
      setPromoApplied(true);
      setPromoMessage('Промокод применён: скидка 10%.');
    } else {
      setPromoApplied(false);
      setPromoMessage('Промокод не найден. Проверьте ввод.');
    }
  }

  return (
    <section className="section cart-page">
      <h1>Корзина</h1>
      {!cart.length ? (
        <p>Корзина пуста. <Link to="/catalog">Перейти в каталог</Link></p>
      ) : (
        <div className="cart-layout">
          <div className="cart-list">
            {cart.map(item => (
              <article className="cart-product-card" key={item.id}>
                <img className="cart-product-card__image" src={`/${item.image}`} alt={item.title} loading="lazy" onError={e => {e.currentTarget.onerror = null; e.currentTarget.src = '/images/image-placeholder.svg';}} />
                <div className="cart-product-card__info">
                  <h3 className="cart-product-card__title">{item.title}</h3>
                  <p className="cart-product-card__meta">{item.price.toLocaleString('ru-RU')} руб. за единицу</p>
                </div>
                <div className="cart-product-card__qty" aria-label={`Количество ${item.title}`}>
                  <button type="button" className="button button--secondary" onClick={() => onQuantity(item.id, Math.max(1, item.quantity - 1))} aria-label="Уменьшить количество">−</button>
                  <input type="number" min="1" value={item.quantity} aria-label="Количество" onChange={e => onQuantity(item.id, Math.max(1, Number(e.target.value) || 1))} />
                  <button type="button" className="button button--secondary" onClick={() => onQuantity(item.id, item.quantity + 1)} aria-label="Увеличить количество">+</button>
                </div>
                <strong className="cart-product-card__sum">{(item.price * item.quantity).toLocaleString('ru-RU')} руб.</strong>
                <button type="button" className="button button--secondary" onClick={() => onRemove(item.id)}>Удалить</button>
              </article>
            ))}
          </div>
          <aside className="cart-summary">
            <h2 className="cart-summary__title">Ваш заказ</h2>
            <p>Сумма: {subtotal.toLocaleString('ru-RU')} руб.</p>
            <div className="promo">
              <label htmlFor="promo-code">Промокод</label>
              <div className="promo__row">
                <input id="promo-code" className="order-form__input" value={promoInput} onChange={e => setPromoInput(e.target.value)} placeholder="Введите промокод" />
                <button type="button" className="button button--secondary" onClick={applyPromo}>Применить</button>
              </div>
              <p className="promo-message" role="status">{promoMessage}</p>
            </div>
            {promoApplied && <p>Скидка 10%: −{discount.toLocaleString('ru-RU')} руб.</p>}
            <p className="cart-summary__total">Итого: {total.toLocaleString('ru-RU')} руб.</p>
            <div className="cart-summary__actions">
              <Link className="button button--primary" to="/order">Оформить заявку</Link>
              <Link className="button button--secondary" to="/catalog">Продолжить покупки</Link>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}
