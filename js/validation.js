/* Клиентская валидация форм с выводом ошибок в DOM без alert(). */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.request-form').forEach((form) => {
    const status = form.querySelector('.form-status');

    const getErrorElement = (field) => {
      const id = `${field.id || field.name}-error`;
      let error = form.querySelector(`#${CSS.escape(id)}`);
      if (!error) {
        error = document.createElement('small');
        error.id = id;
        error.className = 'field-error';
        error.setAttribute('aria-live', 'polite');
        field.insertAdjacentElement('afterend', error);
      }
      return error;
    };

    const setError = (field, message) => {
      const error = getErrorElement(field);
      error.textContent = message;
      field.setAttribute('aria-invalid', message ? 'true' : 'false');
      if (message) field.setAttribute('aria-describedby', error.id);
      else field.removeAttribute('aria-describedby');
    };

    const validateField = (field) => {
      const value = field.value.trim();
      let message = '';
      if (field.required && !value && field.type !== 'checkbox') {
        message = 'Это поле обязательно для заполнения.';
      } else if (field.type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
        message = 'Введите корректный адрес электронной почты.';
      } else if (field.type === 'tel' && value && value.replace(/\D/g, '').length < 10) {
        message = 'Введите телефон не короче 10 цифр.';
      } else if (field.name === 'name' && value && value.length < 2) {
        message = 'Имя должно содержать не менее двух символов.';
      } else if (field.type === 'checkbox' && field.required && !field.checked) {
        message = 'Необходимо подтвердить согласие.';
      }
      setError(field, message);
      return !message;
    };

    form.querySelectorAll('input, select, textarea').forEach((field) => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => {
        if (field.getAttribute('aria-invalid') === 'true') validateField(field);
      });
      field.addEventListener('change', () => {
        if (field.getAttribute('aria-invalid') === 'true') validateField(field);
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const fields = Array.from(form.querySelectorAll('input, select, textarea'))
        .filter((field) => field.type !== 'hidden' && !field.disabled);
      const valid = fields.map(validateField).every(Boolean);
      if (!valid) {
        if (status) status.textContent = 'Пожалуйста, исправьте ошибки в форме.';
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        firstInvalid?.focus();
        return;
      }

      if (status) status.textContent = 'Заявка успешно подготовлена! В учебной версии она не отправляется на сервер.';
      form.reset();
      form.querySelectorAll('[aria-invalid="true"]').forEach((field) => {
        field.setAttribute('aria-invalid', 'false');
        field.removeAttribute('aria-describedby');
      });
      form.querySelectorAll('.field-error').forEach((error) => { error.textContent = ''; });
    });
  });

  const params = new URLSearchParams(window.location.search);
  const topic = params.get('topic');
  const comment = document.querySelector('#customer-comment');
  const topicSelect = document.querySelector('#customer-topic');
  if (params.get('product') && comment) comment.value = `Интересует товар: ${params.get('product')}`;
  if (topic === 'cart' && comment) comment.value = 'Прошу оформить заказ из корзины.';
  if (topicSelect && (params.get('product') || topic === 'cart')) topicSelect.value = 'Заказ товара';
});
