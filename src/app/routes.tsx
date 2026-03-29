import { createBrowserRouter, Navigate } from 'react-router';

// Shared / Layouts
import { WebLayout } from './components/shared/WebLayout';
import { AdminLayout } from './components/admin/AdminLayout';
import { MobileLayout } from './components/mobile/MobileLayout';

// Web Customer screens
import { HomePage } from './components/web/HomePage';
import { ProductListingPage } from './components/web/ProductListingPage';
import { ProductDetailPage } from './components/web/ProductDetailPage';
import { ProductComparisonPage } from './components/web/ProductComparisonPage';
import { EMICalculatorPage } from './components/web/EMICalculatorPage';
import { CartPage } from './components/web/CartPage';
import { CheckoutPage } from './components/web/CheckoutPage';
import { OTPVerificationPage } from './components/web/OTPVerificationPage';
import { PaymentSuccessPage } from './components/web/PaymentSuccessPage';
import { TransactionHistoryPage } from './components/web/TransactionHistoryPage';
import { RefundPage } from './components/web/RefundPage';
import { ProfilePage } from './components/web/ProfilePage';
import { LoginPage } from './components/web/LoginPage';
import { RegisterPage } from './components/web/RegisterPage';

// Admin screens
import { AdminLoginPage } from './components/admin/AdminLoginPage';
import { AdminDashboardPage } from './components/admin/AdminDashboardPage';
import { AdminInventoryPage } from './components/admin/AdminInventoryPage';
import { AdminPricingPage } from './components/admin/AdminPricingPage';
import { AdminRefundsPage } from './components/admin/AdminRefundsPage';
import { AdminTransactionsPage } from './components/admin/AdminTransactionsPage';
import { AdminSecurityPage } from './components/admin/AdminSecurityPage';

// Mobile screens
import { MobileSplashPage } from './components/mobile/MobileSplashPage';
import { MobileOnboardingPage } from './components/mobile/MobileOnboardingPage';
import { MobileLoginPage } from './components/mobile/MobileLoginPage';
import { MobileOTPPage } from './components/mobile/MobileOTPPage';
import { MobileBiometricPage } from './components/mobile/MobileBiometricPage';
import { MobileHomePage } from './components/mobile/MobileHomePage';
import { MobileBrowsePage } from './components/mobile/MobileBrowsePage';
import { MobileProductDetailPage } from './components/mobile/MobileProductDetailPage';
import { MobileCartPage } from './components/mobile/MobileCartPage';
import { MobileCheckoutPage } from './components/mobile/MobileCheckoutPage';
import { MobileEMIPage } from './components/mobile/MobileEMIPage';
import { MobileWalletPaymentPage } from './components/mobile/MobileWalletPaymentPage';
import { MobilePaymentResultPage } from './components/mobile/MobilePaymentResultPage';
import { MobileNotificationsPage } from './components/mobile/MobileNotificationsPage';
import { MobileFraudAlertPage } from './components/mobile/MobileFraudAlertPage';
import { MobileRefundTrackingPage } from './components/mobile/MobileRefundTrackingPage';
import { MobileProfilePage } from './components/mobile/MobileProfilePage';

export const router = createBrowserRouter([

  // ── Web Customer Flow (14 screens) ────────────────────
  {
    path: '/',
    Component: WebLayout,
    children: [
      { index: true,             element: <Navigate to="home" replace /> },
      { path: 'home',            Component: HomePage },
      { path: 'products',        Component: ProductListingPage },
      { path: 'products/:id',    Component: ProductDetailPage },
      { path: 'compare',         Component: ProductComparisonPage },
      { path: 'emi-calculator',  Component: EMICalculatorPage },
      { path: 'cart',            Component: CartPage },
      { path: 'checkout',        Component: CheckoutPage },
      { path: 'checkout/otp',    Component: OTPVerificationPage },
      { path: 'payment-success', Component: PaymentSuccessPage },
      { path: 'transactions',    Component: TransactionHistoryPage },
      { path: 'refunds',         Component: RefundPage },
      { path: 'profile',         Component: ProfilePage },
      { path: 'login',           Component: LoginPage },
      { path: 'register',        Component: RegisterPage },
    ],
  },

  // ── Admin Flow (7 screens) ─────────────────────────────
  // Standalone login page (no sidebar layout)
  {
    path: '/admin/login',
    Component: AdminLoginPage,
  },
  // Sidebar layout wrapping all admin sub-pages
  // AdminLayout already redirects /admin → /admin/dashboard internally
  {
    path: '/admin',
    Component: AdminLayout,
    children: [
      { path: 'dashboard',    Component: AdminDashboardPage },
      { path: 'inventory',    Component: AdminInventoryPage },
      { path: 'pricing',      Component: AdminPricingPage },
      { path: 'refunds',      Component: AdminRefundsPage },
      { path: 'transactions', Component: AdminTransactionsPage },
      { path: 'security',     Component: AdminSecurityPage },
    ],
  },

  // ── Mobile Preview Flow (17 screens) ──────────────────
  {
    path: '/mobile',
    Component: MobileLayout,
    children: [
      { index: true,             Component: MobileSplashPage },
      { path: 'onboarding',      Component: MobileOnboardingPage },
      { path: 'login',           Component: MobileLoginPage },
      { path: 'otp',             Component: MobileOTPPage },
      { path: 'biometric',       Component: MobileBiometricPage },
      { path: 'home',            Component: MobileHomePage },
      { path: 'browse',          Component: MobileBrowsePage },
      { path: 'product/:id',     Component: MobileProductDetailPage },
      { path: 'cart',            Component: MobileCartPage },
      { path: 'checkout',        Component: MobileCheckoutPage },
      { path: 'emi',             Component: MobileEMIPage },
      { path: 'wallet',          Component: MobileWalletPaymentPage },
      { path: 'payment-result',  Component: MobilePaymentResultPage },
      { path: 'notifications',   Component: MobileNotificationsPage },
      { path: 'fraud-alert',     Component: MobileFraudAlertPage },
      { path: 'refund-tracking', Component: MobileRefundTrackingPage },
      { path: 'profile',         Component: MobileProfilePage },
    ],
  },
]);
