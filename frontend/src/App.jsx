import { useState } from 'react';
import Login from './shared/Login.jsx';
import MembershipPage from './membership/MembershipPage.jsx';
import BookingPage from './booking/BookingPage.jsx';

export default function App() {
  const [loggedIn, setLoggedIn] = useState(Boolean(sessionStorage.getItem('token')));
  const [page, setPage] = useState('membership');

  if (!loggedIn) return <Login onLogin={() => setLoggedIn(true)} />;

  return (
    <>
      <h1>FitPlus</h1>
      <nav>
        <button onClick={() => setPage('membership')}>Anëtarësia</button>
        <button onClick={() => setPage('booking')}>Klasat</button>
      </nav>
      {page === 'membership' ? <MembershipPage /> : <BookingPage />}
    </>
  );
}
