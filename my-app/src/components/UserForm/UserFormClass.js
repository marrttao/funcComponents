import React, { Component } from 'react';
import './UserForm.css';

class UserFormClass extends Component {
  constructor(props) {
    super(props);
    this.state = {
      formData: {
        name: '',
        email: '',
        phone: ''
      },
      errors: {},
      touched: {}
    };
  }

  validateName = (name) => {
    if (!name.trim()) return 'Ім\'я є обов\'язковим';
    if (name.trim().length < 2) return 'Ім\'я повинно містити мінімум 2 символи';
    if (name.trim().length > 50) return 'Ім\'я не повинно перевищувати 50 символів';
    if (!/^[a-zA-Zа-яА-ЯіІїЇєЄ\s]+$/.test(name.trim())) return 'Ім\'я може містити тільки літери';
    return '';
  };

  validateEmail = (email) => {
    if (!email.trim()) return 'Email є обов\'язковим';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return 'Введіть коректний email';
    return '';
  };

  validatePhone = (phone) => {
    if (!phone.trim()) return 'Телефон є обов\'язковим';
    const phoneRegex = /^\+?[0-9]{10,15}$/;
    if (!phoneRegex.test(phone.replace(/\s/g, ''))) return 'Телефон повинен містити 10-15 цифр';
    if (phone.replace(/\D/g, '').length < 10) return 'Телефон повинен містити мінімум 10 цифр';
    return '';
  };

  validateField = (name, value) => {
    switch (name) {
      case 'name':
        return this.validateName(value);
      case 'email':
        return this.validateEmail(value);
      case 'phone':
        return this.validatePhone(value);
      default:
        return '';
    }
  };

  handleInputChange = (e) => {
    const { name, value } = e.target;
    this.setState(prevState => ({
      formData: {
        ...prevState.formData,
        [name]: value
      }
    }));

    if (this.state.touched[name]) {
      const error = this.validateField(name, value);
      this.setState(prevState => ({
        errors: {
          ...prevState.errors,
          [name]: error
        }
      }));
    }
  };

  handleBlur = (e) => {
    const { name, value } = e.target;
    this.setState(prevState => ({
      touched: {
        ...prevState.touched,
        [name]: true
      }
    }));

    const error = this.validateField(name, value);
    this.setState(prevState => ({
      errors: {
        ...prevState.errors,
        [name]: error
      }
    }));
  };

  handleSubmit = (e) => {
    e.preventDefault();
    
    const newErrors = {};
    Object.keys(this.state.formData).forEach(field => {
      const error = this.validateField(field, this.state.formData[field]);
      if (error) newErrors[field] = error;
    });

    this.setState({
      errors: newErrors,
      touched: {
        name: true,
        email: true,
        phone: true
      }
    });

    if (Object.keys(newErrors).length === 0) {
      alert('Форма успішно відправлена!');
      console.log('Form data:', this.state.formData);
    }
  };

  handleReset = () => {
    this.setState({
      formData: {
        name: '',
        email: '',
        phone: ''
      },
      errors: {},
      touched: {}
    });
  };

  getInputClassName = (fieldName) => {
    let className = 'form-input';
    if (this.state.errors[fieldName] && this.state.touched[fieldName]) {
      className += ' error';
    }
    return className;
  };

  render() {
    const { formData, errors, touched } = this.state;

    return (
      <div className="user-form">
        <h3>Класовий компонент (для практики)</h3>
        <form onSubmit={this.handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Ім'я:</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={this.handleInputChange}
              onBlur={this.handleBlur}
              className={this.getInputClassName('name')}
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
              onChange={this.handleInputChange}
              onBlur={this.handleBlur}
              className={this.getInputClassName('email')}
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
              onChange={this.handleInputChange}
              onBlur={this.handleBlur}
              className={this.getInputClassName('phone')}
              placeholder="+380XXXXXXXXX"
            />
            {errors.phone && touched.phone && <span className="error-message">{errors.phone}</span>}
          </div>

          <div className="form-buttons">
            <button type="submit" className="submit-button">
              Відправити
            </button>
            <button type="button" className="reset-button" onClick={this.handleReset}>
              Скинути форму
            </button>
          </div>
        </form>
      </div>
    );
  }
}

export default UserFormClass;