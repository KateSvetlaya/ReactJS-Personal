import React, { useRef, useEffect } from 'react';
import './Card.css';

const Card = ({ item, onToggle, onChangeTitle, onDelete }) => {
  const inputRef = useRef(null);

  // Устанавливаем фокус на поле ввода при создании нового элемента
  useEffect(() => {
    if (!item.title && inputRef.current) {
      inputRef.current.focus();
    }
  }, [item]);

  // Обработка нажатия клавиши Enter
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      // Переключаем состояние выполненности задачи
      onToggle(item.id);
    }
  };

  // Обработка нажатия клавиши Tab и Shift + Tab
  const handleFocus = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault(); // Предотвращаем стандартное поведение Tab
      const nextElement = e.shiftKey ? document.activeElement.previousElementSibling : document.activeElement.nextElementSibling;
      if (nextElement) {
        nextElement.focus(); // Устанавливаем фокус на следующий элемент
      }
    }
  };

  return (
    <div className="card">
      <input
        type="checkbox"
        checked={item.done}
        onChange={() => onToggle(item.id)}
        tabIndex={0}
        onKeyDown={handleKeyDown} // Обработка нажатия Enter для переключения состояния
      />
      <input
        ref={inputRef} // Привязываем реф к полю ввода
        type="text"
        value={item.title}
        onChange={(e) => onChangeTitle(item.id, e.target.value)}
        onBlur={() => !item.title && onDelete(item.id)}
        onKeyDown={(e) => {
          handleFocus(e); // Обработка переключения с помощью Tab
          if (e.key === 'Enter' && !item.title) {
            onDelete(item.id); // Удаляем задачу, если название пустое и нажата Enter
          }
        }}
        tabIndex={0}
        className={item.done ? 'completed' : ''} // класс для зачеркивания текста
      />
      <button 
        onClick={() => onDelete(item.id)} 
        tabIndex={0} 
        onKeyDown={(e) => e.key === 'Enter' && onDelete(item.id)} // Удаление по Enter
      >
        Удалить
      </button>
    </div>
  );
};

export default Card;