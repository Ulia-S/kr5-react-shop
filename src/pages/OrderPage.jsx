import { useState } from 'react';
import { validateOrder } from '../utils/formValidation';

const FIELDS = [
    ['name', 'Имя', 'text'],
    ['email', 'Email', 'email'],
    ['phone', 'Телефон', 'tel'],
    ['message', 'Сообщение', 'textarea'],
];

const EMPTY_FORM = { name: '', email: '', phone: '', message: '' };

export default function OrderPage() {
    const [form, setForm] = useState(EMPTY_FORM);
    const [errors, setErrors] = useState({});
    const [sent, setSent] = useState(false);

    const change = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    function submit(e) {
        e.preventDefault();

        const er = validateOrder(form);
        setErrors(er);

        if (!Object.keys(er).length) {
            setSent(true);
            setForm(EMPTY_FORM);
        }
    }

    return (
        <section className="section">
            <h1>Оформление заявки</h1>

            {sent && (
                <p className="alert alert-success">
                    Заявка успешно отправлена (демонстрационный режим).
                </p>
            )}

            <form className="order-form" onSubmit={submit} noValidate>
                {FIELDS.map(([name, label, type]) => (
                    <div className="order-form__group" key={name}>
                        <label className="order-form__label">{label}</label>

                        {type === 'textarea' ? (
                            <textarea
                                name={name}
                                value={form[name]}
                                onChange={change}
                            />
                        ) : (
                            <input
                                className="order-form__input"
                                name={name}
                                type={type}
                                value={form[name]}
                                onChange={change}
                            />
                        )}

                        <p className="form-error">{errors[name]}</p>
                    </div>
                ))}

                <button className="button button--primary" type="submit">
                    Отправить заявку
                </button>
            </form>
        </section>
    );
}
