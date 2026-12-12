import { useNavigate } from 'react-router-dom';

export default function ThankYou() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Thank You!</h1>
      <p>Your submission has been completed successfully.</p>
      <button onClick={() => navigate('/')}>Back to Login</button>
    </div>
  );
}
