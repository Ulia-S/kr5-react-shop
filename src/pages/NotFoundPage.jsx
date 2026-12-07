import { useLocation, Link } from 'react-router-dom';

export default function NotFoundPage() {
    const { pathname } = useLocation();
    console.log('404 на пути:', pathname);

    return (
        <section className="section">
            <h1>404 — страница не найдена</h1>
            <p>Путь: <code>{pathname}</code></p>
            <Link to="/">На главную</Link>
        </section>
    );
}