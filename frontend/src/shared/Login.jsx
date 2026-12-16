import { useState } from 'react';
import { api } from './api.js';

export default function Login({ onLogin }) {
  const [error, setError] = useState('');

  async function submit(event) {
    event.preventDefault();
    const body = Object.fromEntries(new FormData(event.target));
    try {
      const { token } = await api('/auth/login', { method: 'POST', body });
      sessionStorage.setItem('token', token);
      onLogin();
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <form onSubmit={submit}>
      <input name="username" placeholder="Përdoruesi" required />
      <input name="password" type="password" placeholder="Fjalëkalimi" required />
      <button>Kyçu</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
