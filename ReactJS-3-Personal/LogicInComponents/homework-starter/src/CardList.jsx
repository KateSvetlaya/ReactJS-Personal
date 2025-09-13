import React from 'react';
import Card from './Card';

const CardList = ({ items, onToggle, onChangeTitle, onDelete }) => {
  return (
    <div>
      {items.map((item) => (
        <Card
          key={item.id}
          item={item}
          onToggle={onToggle}
          onChangeTitle={onChangeTitle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default CardList;