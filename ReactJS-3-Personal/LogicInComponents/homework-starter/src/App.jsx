import React from 'react';
import { useList } from './useList';
import CardList from './CardList';
import './App.css';
const App = () => {
  const { list, createItem, setItemTitle, toggleItem, deleteItem } = useList();

  return (
    <div>
      <h1>Список покупок</h1>
      <button onClick={createItem}>Новый элемент</button>
      <CardList
        items={list}
        onToggle={toggleItem}
        onChangeTitle={setItemTitle}
        onDelete={deleteItem}
      />
    </div>
  );
};

export default App;