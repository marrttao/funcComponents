import React, { useState } from 'react';
import './UserForm.css';

const UserForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validateName = (name) => {
    if (!name.trim()) return 'Ім\'я є обов\'язковим';
    if (name.trim().length < 2) return 'Ім\'я повинно містити мінімум 2 символи';
    if (name.trim().length > 50) return 'Ім\'я не повинно перевищувати 50 символів';
    if (!/^[a-zA-Zа-яА-ЯіІїЇєЄ\s]+$/.test(name.trim())) return 'Ім\'я може містити тільки літери';
    return '';
  };

  const validateEmail = (email) => {
    if (!email.trim()) return 'Email є обов\'язковим';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return 'Введіть коректний email';
    return '';
  };

  const validatePhone = (phone) => {
    if (!phone.trim()) return 'Телефон є обов\'язковим';
    const phoneRegex = /^\+?[0-9]{10,15}$/;
    if (!phoneRegex.test(phone.replace(/\s/g, ''))) return 'Телефон повинен містити 10-15 цифр';
    if (phone.replace(/\D/g, '').length < 10) return 'Телефон повинен містити мінімум 10 цифр';
    return '';
  };

  const validateField = (name, value) => {
    switch (name) {
      case 'name':
        return validateName(value);
      case 'email':
        return validateEmail(value);
      case 'phone':
        return validatePhone(value);
      default:
        return '';
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (touched[name]) {
      const error = validateField(name, value);
      setErrors(prev => ({
        ...prev,
        [name]: error
      }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));

    const error = validateField(name, value);
    setErrors(prev => ({
      ...prev,
      [name]: error
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newErrors = {};
    Object.keys(formData).forEach(field => {
      const error = validateField(field, formData[field]);
      if (error) newErrors[field] = error;
    });

    setErrors(newErrors);
    setTouched({
      name: true,
      email: true,
      phone: true
    });

    if (Object.keys(newErrors).length === 0) {
      alert('Форма успішно відправлена!');
      console.log('Form data:', formData);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: ''
    });
    setErrors({});
    setTouched({});
  };

  const getInputClassName = (fieldName) => {
    let className = 'form-input';
    if (errors[fieldName] && touched[fieldName]) {
      className += ' error';
    }
    return className;
  };

  return (
    <div className="user-form">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Ім'я:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            onBlur={handleBlur}
            className={getInputClassName('name')}
            placeholder="Введіть ваше ім'я"
          />
          {errors.name && touched.name && <span className="error-message">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            onBlur={handleBlur}
            className={getInputClassName('email')}
            placeholder="Введіть ваш email"
          />
          {errors.email && touched.email && <span className="error-message">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="phone">Телефон:</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            onBlur={handleBlur}
            className={getInputClassName('phone')}
            placeholder="+380XXXXXXXXX"
          />
          {errors.phone && touched.phone && <span className="error-message">{errors.phone}</span>}
        </div>

        <div className="form-buttons">
          <button type="submit" className="submit-button">
            Відправити
          </button>
          <button type="button" className="reset-button" onClick={handleReset}>
            Скинути форму
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserForm;