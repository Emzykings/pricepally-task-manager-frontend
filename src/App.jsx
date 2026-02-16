import { useEffect, useState } from 'react';
import { Toaster } from 'react-hot-toast';
import useStore from './store/useStore';
import ErrorBoundary from './components/ErrorBoundary';
import LoadingScreen from './components/LoadingScreen';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import TasksSection from './components/TasksSection';
import TaskModal from './components/TaskModal';
import TeamModal from './components/TeamModal';
import OwnerModal from './components/OwnerModal';
import DeleteModal from './components/DeleteModal';
import CommentModal from './components/CommentModal';

function App() {
  const { initializeApp } = useStore();
  const [isLoading, setIsLoading] = useState(true);
  const [initError, setInitError] = useState(null);

  useEffect(() => {
    const init = async () => {
      try {
        await initializeApp();
      } catch (error) {
        console.error('Failed to initialize app:', error);
        setInitError(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    init();
  }, []);

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (initError) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-red-600 text-2xl">!</span>
          </div>
          <h1 className="text-xl font-semibold text-slate-800 mb-2">Connection Error</h1>
          <p className="text-gray-500 mb-4">
            Unable to connect to the server. Please make sure the backend is running.
          </p>
          <code className="block bg-gray-100 p-2 rounded text-sm text-gray-600 mb-4">
            http://127.0.0.1:8000
          </code>
          <button
            onClick={() => window.location.reload()}
            className="bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 px-6 rounded-lg"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gray-50">
        {/* Toast Notifications */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#363636',
              color: '#fff',
            },
            success: {
              style: {
                background: '#22c55e',
              },
              iconTheme: {
                primary: '#fff',
                secondary: '#22c55e',
              },
            },
            error: {
              style: {
                background: '#ef4444',
              },
              iconTheme: {
                primary: '#fff',
                secondary: '#ef4444',
              },
            },
          }}
        />

        {/* Header */}
        <Header />

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Dashboard Section */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Dashboard</h2>
            <Dashboard />
          </section>

          {/* Tasks Section */}
          <TasksSection />
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-gray-500 text-sm">
                © 2026 PricePally Task Manager. Internal Operations Dashboard.
              </p>
              <p className="text-gray-400 text-xs">
                Built with React + Python + FastAPI + PostgreSQL
              </p>
            </div>
          </div>
        </footer>

        {/* Modals */}
        <TaskModal />
        <TeamModal />
        <OwnerModal />
        <DeleteModal />
        <CommentModal />
      </div>
    </ErrorBoundary>
  );
}

export default App;