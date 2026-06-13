import { useState, useEffect } from 'react';
import { auth } from './firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import Auth from './components/Auth';
import TodoList from './components/TodoList';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("로그아웃 실패", error);
    }
  };

  if (loading) {
    return <div>로딩중...</div>;
  }

  return (
    <div style={{ fontFamily: 'sans-serif' }}>
      {!user ? (
        <Auth />
      ) : (
        <TodoList user={user} onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;
