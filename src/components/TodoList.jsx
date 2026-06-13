import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc, query, orderBy, serverTimestamp } from 'firebase/firestore';

export default function TodoList({ user, onLogout }) {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');

  // READ
  const fetchTodos = async () => {
    try {
      const q = query(collection(db, "todos"), orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q);
      const fetchedTodos = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setTodos(fetchedTodos);
    } catch (error) {
      console.error("Error fetching todos:", error);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // CREATE
  const handleAddTodo = async (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;
    
    try {
      await addDoc(collection(db, "todos"), {
        text: newTodo,
        completed: false,
        createdBy: user.email,
        createdAt: serverTimestamp()
      });
      setNewTodo('');
      fetchTodos(); // 목록 새로고침
    } catch (error) {
      console.error("Error adding todo:", error);
    }
  };

  // UPDATE
  const handleToggleTodo = async (todo) => {
    try {
      const todoRef = doc(db, "todos", todo.id);
      await updateDoc(todoRef, {
        completed: !todo.completed
      });
      fetchTodos();
    } catch (error) {
      console.error("Error updating todo:", error);
    }
  };

  // DELETE
  const handleDeleteTodo = async (id) => {
    try {
      await deleteDoc(doc(db, "todos", id));
      fetchTodos();
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>할 일 목록</h2>
        <button onClick={onLogout}>로그아웃</button>
      </div>
      
      <p>로그인 된 계정: {user.email}</p>

      <form onSubmit={handleAddTodo} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input 
          type="text" 
          placeholder="새로운 할 일을 입력하세요" 
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          style={{ flex: 1 }}
        />
        <button type="submit">추가</button>
      </form>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map(todo => (
          <li key={todo.id} style={{ display: 'flex', gap: '10px', marginBottom: '10px', alignItems: 'center' }}>
            <input 
              type="checkbox" 
              checked={todo.completed}
              onChange={() => handleToggleTodo(todo)}
            />
            <span style={{ textDecoration: todo.completed ? 'line-through' : 'none', flex: 1 }}>
              {todo.text} {todo.createdBy && <small style={{color: 'gray'}}>({todo.createdBy})</small>}
            </span>
            <button onClick={() => handleDeleteTodo(todo.id)}>삭제</button>
          </li>
        ))}
      </ul>
      
      {todos.length === 0 && <p>할 일이 없습니다. 새로 추가해보세요!</p>}
    </div>
  );
}
