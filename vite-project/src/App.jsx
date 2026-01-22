import React from 'react';
import TodoMui from './components/TodoMui';
import TodoBootstrap from './components/TodoBootstrap';

function App() {
  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#1e1e1e',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <div style={{ width: '100%', maxWidth: '600px' }}>
        <TodoMui />
        <hr style={{ margin: '40px 0', borderColor: '#444' }} />
        <TodoBootstrap />
      </div>
    </div>
  );
}

export default App;
