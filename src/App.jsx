import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import UserDetails from './pages/UserDetails';
import Welcome from './pages/Welcome';
import ThankYou from './pages/ThankYou';

export default function App() {
  return (
    <div className="container">
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/user-details" element={<UserDetails />} />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
