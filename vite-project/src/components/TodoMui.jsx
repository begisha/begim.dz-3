import React, { useState } from 'react';

const TodoMui = () => {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState('');

  const addBtn = () => {
    if (task.trim()) {
      setTodos([...todos, { id: Date.now(), text: task }]);
      setTask('');
    }
  };

  return (
    <div
      style={{
        padding: '20px',
        background: '#2a2a2a',
        borderRadius: '12px',
        color: 'white',
      }}
    >
      <h4 style={{ textAlign: 'center', color: '#90caf9' }}>
        Todo List (MUI style)

      </h4>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
        <input
  placeholder="Введите задачу..."
  style={{ flex: 1, padding: '8px' }}
  value={task}
  onChange={(e) => setTask(e.target.value)}
/>


        <button
          onClick={addBtn}
          style={{
            padding: '8px 16px',
            background: '#1976d2',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
          }}
        >
          Добавить
        </button>
      </div>

      {todos.map((item) => (
        <div
          key={item.id}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            background: '#3a3a3a',
            padding: '6px 10px',
            borderRadius: '6px',
            marginBottom: '6px',
          }}
        >
          {item.text}
          <button
            onClick={() => setTodos(todos.filter((t) => t.id !== item.id))}
            style={{
              background: 'none',
              border: 'none',
              color: '#ff6b6b',
              cursor: 'pointer',
            }}
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
};

export default TodoMui;
