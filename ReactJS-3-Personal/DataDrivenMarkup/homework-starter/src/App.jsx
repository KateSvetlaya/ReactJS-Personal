// src/App.jsx
import React from 'react';
import ProductList from './components/ProductList/ProductList';
import { products } from './products'; // Импортируем массив продуктов

const App = () => {
    return (
        <div className="app">
            <h1>Интернет-магазин</h1>
            <ProductList products={products} /> {/* Передаем продукты как пропс */}
        </div>
    );
};

export default App;