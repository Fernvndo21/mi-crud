import React from 'react';
import Item from './Item';

function List({ items, deleteItem, editItem, toggleComplete }) {
  if (items.length === 0) {
    return <p className="empty-message">No hay elementos para mostrar</p>;
  }

  return (
    <ul>
      {items.map((item) => (
        <Item
          key={item.id}
          item={item}
          deleteItem={deleteItem}
          editItem={editItem}
          toggleComplete={toggleComplete}
        />
      ))}
    </ul>
  );
}

export default List;