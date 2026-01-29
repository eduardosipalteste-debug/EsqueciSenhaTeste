import React, { useState } from 'react';
import { AppView, type RecoveryDetails } from './types';
import Layout from './components/Layout';
import { generateRecoveryMessage } from './services/geminiService';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.LOGIN);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [recoveryDetails, setRecoveryDetails] = useState<RecoveryDetails | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Simulação de login: ${email}`);
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      alert('Informe o e-mail');
      return;
    }

    setIsLoading(true);
    const message = await generateRecoveryMessage(email);
    setRecoveryDetails({ email, aiMessage: message });
    setIsLoading(false);
    setView(AppView.RECOVERY_SENT);
  };

  const renderView = () => {
    switch (view) {
      case AppView.LOGIN:
        return (
          <Layout title="Bem-vindo" subtitle="Acesse sua conta">
            <form onSubmit={handleLogin} className="space-y-4">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border p-2 rounded"
              />

              <input
                type="password"
                placeholder="Senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border p-2 rounded"
              />

              <button className="w-full bg-indigo-600 text-white py-2 rounded">
                Entrar
              </button>

              <button
                type="button"
                onClick={() => setView(AppView.FORGOT_PASSWORD)}
                className="text-indigo-600 text-sm"
              >
                Esqueceu a senha?
              </button>
            </form>
          </Layout>
        );

      case AppView.FORGOT_PASSWORD:
        return (
          <Layout title="Recuperar senha">
            <form onSubmit={handleForgotPassword} className="space-y-4">
              <input
                type="email"
                placeholder="Seu e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border p-2 rounded"
              />

              <button
                disabled={isLoading}
                className="w-full bg-indigo-600 text-white py-2 rounded"
              >
                {isLoading ? 'Enviando...' : 'Enviar'}
              </button>

              <button
                type="button"
                onClick={() => setView(AppView.LOGIN)}
                className="text-sm text-gray-500"
              >
                Voltar
              </button>
            </form>
          </Layout>
        );

      case AppView.RECOVERY_SENT:
        return (
          <Layout title="Email enviado">
            <p className="mb-4 whitespace-pre-line">
              {recoveryDetails?.aiMessage}
            </p>

            <button
              onClick={() => setView(AppView.LOGIN)}
              className="w-full bg-indigo-600 text-white py-2 rounded"
            >
              Voltar ao login
            </button>
          </Layout>
        );

      default:
        return null;
    }
  };

  return <>{renderView()}</>;
};

export default App;
