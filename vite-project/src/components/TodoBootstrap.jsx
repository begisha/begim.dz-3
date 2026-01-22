import React, { useState, useEffect } from 'react';
import { Container, Form, Button, ListGroup, InputGroup, Card } from 'react-bootstrap';

const TodoBootstrap = () => {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('bs_todos');
    return saved ? JSON.parse(saved) : [];
  });
  const [task, setTask] = useState('');

  useEffect(() => {
    localStorage.setItem('bs_todos', JSON.stringify(todos));
  }, [todos]);

  const addBtn = () => {
    if (task.trim()) {
      setTodos([...todos, { id: Date.now(), text: task }]);
      setTask('');
    }
  };

  return (
    <Container className="mt-4 mb-5">
      <Card className="shadow-sm" style={{ maxWidth: '500px', margin: '0 auto' }}>
        <Card.Body>
          <Card.Title className="text-center mb-4 text-success">Todo List (Bootstrap)</Card.Title>
          <InputGroup className="mb-3">
            <Form.Control 
              placeholder="Введите задачу..." 
              value={task}
              onChange={(e) => setTask(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addBtn()}
            />
            <Button variant="success" onClick={addBtn}>Добавить</Button>
          </InputGroup>
          
          <ListGroup variant="flush">
            {todos.map(item => (
              <ListGroup.Item key={item.id} className="d-flex justify-content-between align-items-center">
                {item.text}
                <Button variant="outline-danger" size="sm" onClick={() => setTodos(todos.filter(t => t.id !== item.id))}>
                  &times;
                </Button>
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default TodoBootstrap;