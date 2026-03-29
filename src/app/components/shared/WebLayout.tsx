import { Outlet, useLocation } from 'react-router';
import { WebNav } from './WebNav';
import { WebFooter } from './WebFooter';

const NO_FOOTER_PATHS = ['/login', '/register', '/checkout', '/checkout/otp', '/payment-success'];

export function WebLayout() {
  const location = useLocation();
  const showFooter = !NO_FOOTER_PATHS.includes(location.pathname);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <WebNav />
      <main className="flex-1">
        <Outlet />
      </main>
      {showFooter && <WebFooter />}
    </div>
  );
}
