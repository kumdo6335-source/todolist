import { useState } from 'react';
import { auth } from '../firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true); // true면 교사 로그인, false면 학생 회원가입
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isLogin) {
        // 교사: 이메일+비밀번호로 로그인
        await signInWithEmailAndPassword(auth, email, password);
        console.log("로그인 성공");
      } else {
        // 학생: 이메일+비밀번호로 회원가입
        await createUserWithEmailAndPassword(auth, email, password);
        console.log("회원가입 성공");
      }
    } catch (error) {
      console.error("인증 에러:", error);
      alert("인증에 실패했습니다: " + error.message);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
      <h2>{isLogin ? '교사 로그인' : '학생 회원가입'}</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input 
          type="email" 
          placeholder="이메일" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required 
        />
        <input 
          type="password" 
          placeholder="비밀번호" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required 
        />
        <button type="submit">{isLogin ? '로그인' : '회원가입'}</button>
      </form>
      
      <button 
        onClick={() => setIsLogin(!isLogin)}
        style={{ marginTop: '10px', background: 'none', border: 'none', color: 'blue', cursor: 'pointer' }}
      >
        {isLogin ? '학생이신가요? 회원가입하기' : '교사이신가요? 로그인하기'}
      </button>
    </div>
  );
}
