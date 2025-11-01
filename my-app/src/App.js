import React, { useState } from 'react';
import './App.css';
import ProductList from './components/ProductList/ProductList';
import UserForm from './components/UserForm/UserForm';
import UserFormClass from './components/UserForm/UserFormClass';

function App() {
  const [useClassComponent, setUseClassComponent] = useState(false);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Функціональні компоненти React</h1>
      </header>
      <main className="main-content">
        <section className="products-section">
          <h2>Список товарів</h2>
          <ProductList />
        </section>
        <section className="form-section">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2>Форма користувача</h2>
            <button 
              onClick={() => setUseClassComponent(!useClassComponent)}
              style={{
                padding: '8px 16px',
                backgroundColor: '#3498db',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              {useClassComponent ? 'Функціональний' : 'Класовий'} компонент
            </button>
          </div>
          {useClassComponent ? <UserFormClass /> : <UserForm />}
        </section>
      </main>
    </div>
  );
}

export default App;
