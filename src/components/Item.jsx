import React from 'react';

function Item({ item, deleteItem, editItem, toggleComplete }) {
  return (
    <li className="item-container">
      <input
        type="checkbox"
        className="item-checkbox"
        checked={item.completed || false}
        onChange={() => toggleComplete(item.id)}
      />
      <span className={`item-text ${item.completed ? 'completed' : ''}`}>
        {item.value}
      </span>
      <button className="btn-edit" onClick={() => editItem(item)}>Editar</button>
      <button className="btn-delete" onClick={() => deleteItem(item.id)}>Eliminar</button>
    </li>
  );
}

export default Item;