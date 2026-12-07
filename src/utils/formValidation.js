export function validateOrder(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = 'Введите имя';
  if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = 'Введите корректный email';
  if (!form.phone.trim()) errors.phone = 'Введите телефон';
  if (!form.message.trim()) errors.message = 'Напишите сообщение';
  return errors;
}
