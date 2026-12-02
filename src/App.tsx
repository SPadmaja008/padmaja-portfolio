import { useState, useEffect } from 'react';
import { Portfolio } from '@/components/public/Portfolio';
import { AdminLogin } from '@/components/admin/AdminLogin';
import { AdminDashboard } from '@/components/admin/AdminDashboard';
import { useAuth } from '@/lib/useAuth';

type Route =
  | { name: 'public' }
  | { name: 'admin-login' }
  | { name: 'admin-dashboard' };

function parseRoute(hash: string): Route {
  const path = hash.replace(/^#/, '').replace(/\/+$/, '') || '/';
  if (path === '/admin/login') return { name: 'admin-login' };
  if (path === '/admin' || path === '/admin/dashboard') return { name: 'admin-dashboard' };
  return { name: 'public' };
}

function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseRoute(window.location.hash));
  useEffect(() => {
    const onChange = () => setRoute(parseRoute(window.location.hash));
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}

function App() {
  const route = useHashRoute();
  const { session, loading } = useAuth();
  const isAdminRoute = route.name !== 'public';

  useEffect(() => {
    document.title = isAdminRoute
      ? 'Admin — Padmaja'
      : 'Padmaja | Developer Portfolio';
  }, [isAdminRoute]);

  // Guard: any admin route requires an authenticated session.
  // Unauthenticated visitors are shown the private login page instead.
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-theme">
        <div className="w-12 h-12 rounded-full border-2 border-accent border-t-transparent animate-spin" />
      </div>
    );
  }

  if (route.name === 'admin-dashboard') {
    return session ? <AdminDashboard /> : <AdminLogin />;
  }

  if (route.name === 'admin-login') {
    // Already signed in as admin: go straight to the dashboard.
    return session ? <AdminDashboard /> : <AdminLogin />;
  }

  return <Portfolio />;
}

export default App;
