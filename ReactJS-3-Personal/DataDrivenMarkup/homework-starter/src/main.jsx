// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import ProductList from './components/ProductList/ProductList.jsx'; //список продуктов
import { products } from './products'; // массив продуктов
import './components/ProductCard/ProductCard.css'
import './main.css';
import './components/ProductList/ProductList.css'

const reactRoot = ReactDOM.createRoot(document.getElementById('root'));
reactRoot.render(
    <React.StrictMode>
        <ProductList products={products} />
    </React.StrictMode>
);

