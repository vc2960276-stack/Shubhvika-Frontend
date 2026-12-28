import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Auth({ mode = 'login' }) {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const signup = mode === 'register';

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');

    try {
      const user = signup
        ? await register(form)
        : await login({ email: form.email, password: form.password });
      const requestedPath = location.state?.from;
      const allowedReturnPaths = ['/account', '/cart', '/checkout'];
      const returnTo = requestedPath && allowedReturnPaths.includes(requestedPath.pathname)
        ? {
          pathname: requestedPath.pathname,
          search: requestedPath.search || '',
          hash: requestedPath.hash || '',
        }
        : '/';
      const destination = user.role === 'admin' ? '/admin' : returnTo;

      navigate(destination, { replace: true });
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to continue');
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="min-h-[70vh] grid place-items-center bg-[#f2f6ef] px-5 py-16">
      <form onSubmit={submit} className="card w-full max-w-md p-8">
        <div className="eyebrow">Shubhvika</div>
        <h1 className="mt-3 text-3xl font-extrabold">
          {signup ? 'Create account' : 'Welcome back'}
        </h1>
        <p className="muted mt-2">
          {signup
            ? 'Create an account to place and track orders.'
            : 'Sign in to continue to your account.'}
        </p>

        {signup && (
          <>
            <label className="mt-6 block text-sm font-semibold">
              Full name
              <input
                required
                className="field mt-2"
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
              />
            </label>
            <label className="mt-4 block text-sm font-semibold">
              Phone
              <input
                className="field mt-2"
                value={form.phone}
                onChange={(event) => setForm({ ...form, phone: event.target.value })}
              />
            </label>
          </>
        )}

        <label className="mt-5 block text-sm font-semibold">
          Email
          <input
            required
            type="email"
            className="field mt-2"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
          />
        </label>
        <label className="mt-4 block text-sm font-semibold">
          Password
          <input
            required
            minLength="8"
            type="password"
            className="field mt-2"
            value={form.password}
            onChange={(event) => setForm({ ...form, password: event.target.value })}
          />
        </label>

        {error && <p role="alert" className="mt-4 text-sm text-red-600">{error}</p>}

        <button disabled={busy} className="btn btn-primary mt-6 w-full">
          {busy ? 'Please wait...' : signup ? 'Create account' : 'Sign in'}
        </button>

        <p className="muted mt-5 text-center text-sm">
          {signup ? 'Already registered?' : 'New to Samriddhi?'}{' '}
          <Link
            className="font-bold text-forest"
            to={signup ? '/login' : '/register'}
            state={location.state}
          >
            {signup ? 'Sign in' : 'Create account'}
          </Link>
        </p>
      </form>
    </main>
  );
}
