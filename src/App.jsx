import React, { useState, useEffect } from 'react';
import Form from './components/Form';
import List from './components/List';
import './App.css';

function App() {
  const [items, setItems] = useState([]);
  const [itemToEdit, setItemToEdit] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const storedItems = JSON.parse(localStorage.getItem('items')) || [];
    setItems(storedItems);
  }, []);

  useEffect(() => {
    localStorage.setItem('items', JSON.stringify(items));
  }, [items]);

  const addOrUpdateItem = (value) => {
    if (!value.trim()) {
      setErrorMessage('⚠️ No puedes agregar un elemento vacío');
      setTimeout(() => setErrorMessage(''), 3000);
      return;
    }

    if (itemToEdit) {
      setItems(items.map(item => item.id === itemToEdit.id ? { ...item, value } : item));
      setItemToEdit(null);
    } else {
      setItems([...items, { id: Date.now(), value, completed: false }]);
    }
    setErrorMessage('');
  };

  const deleteItem = (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este elemento?')) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const editItem = (item) => {
    setItemToEdit(item);
  };

  const toggleComplete = (id) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const deleteAll = () => {
    if (items.length === 0) return;
    if (window.confirm('¿Estás seguro de que quieres eliminar TODOS los elementos?')) {
      setItems([]);
    }
  };

  const filteredItems = items.filter(item =>
    item.value.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      <h1>CRUD con LocalStorage</h1>
      <div className="counter">Total: {items.length}</div>
      {errorMessage && <div className="error-message">{errorMessage}</div>}
      
      <div className="search-container">
        <input
          className="search-input"
          type="text"
          placeholder=" Buscar elementos..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button className="btn-delete-all" onClick={deleteAll}>
           Borrar Todo
        </button>
      </div>

      <Form
        addOrUpdateItem={addOrUpdateItem}
        itemToEdit={itemToEdit}
      />
      <List
        items={filteredItems}
        deleteItem={deleteItem}
        editItem={editItem}
        toggleComplete={toggleComplete}
      />
    </div>
  );
}

export default App;