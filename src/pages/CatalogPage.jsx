import { Link, useNavigate } from 'react-router-dom';

export default function NotFoundPage() {
    const navigate = useNavigate();

    return (
        <section className="section">
            <h1>404 — страница не найдена</h1>
            <p>Возможно, товар был удалён или ссылка устарела.</p>
            <Link className="button button--primary" to="/">
                На главную
            </Link>{' '}
            <button
                type="button"
                className="button button--secondary"
                onClick={() => navigate(-1)}
            >
                Назад
            </button>
        </section>
    );
}
