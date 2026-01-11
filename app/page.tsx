'use client';

import { useTelegram } from './contexts/TelegramContext';
import AuthForm from './components/AuthForm';
import WalletDashboard from './components/WalletDashboard';

export default function Home() {
  const { isAuthenticated, isLoading } = useTelegram();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return isAuthenticated ? <WalletDashboard /> : <AuthForm />;
}
