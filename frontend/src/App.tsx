import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import Navbar from './components/Layout/Navbar';
import Sidebar from './components/Layout/Sidebar';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import Dashboard from './pages/Dashboard/Dashboard';
import TransactionsList from './pages/Transactions/TransactionsList';
import SchoolTransactions from './pages/Transactions/SchoolTransactions';
import TransactionStatus from './pages/Transactions/TransactionStatus';
import CreatePayment from './pages/Payment/CreatePayment';

const queryClient = new QueryClient();

interface PrivateRouteProps {
  children: React.ReactNode;
}

const PrivateRoute = ({ children }: PrivateRouteProps) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
};

const PublicRoute = ({ children }: PrivateRouteProps) => {
  const { isAuthenticated } = useAuth();
  return !isAuthenticated ? <>{children}</> : <Navigate to="/dashboard" />;
};

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout = ({ children }: AppLayoutProps) => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      <div className="flex pt-16 h-screen">
        <Sidebar />
        <main className="flex-1 ml-64 p-6 overflow-y-auto h-full">
          {children}
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <Router>
            <div className="App">
              <Routes>
                <Route path="/login" element={
                  <PublicRoute>
                    <Login />
                  </PublicRoute>
                } />
                <Route path="/register" element={
                  <PublicRoute>
                    <Register />
                  </PublicRoute>
                } />
                <Route path="/dashboard" element={
                  <PrivateRoute>
                    <AppLayout>
                      <Dashboard />
                    </AppLayout>
                  </PrivateRoute>
                } />
                <Route path="/transactions" element={
                  <PrivateRoute>
                    <AppLayout>
                      <TransactionsList />
                    </AppLayout>
                  </PrivateRoute>
                } />
                <Route path="/transactions/school/:schoolId" element={
                  <PrivateRoute>
                    <AppLayout>
                      <SchoolTransactions />
                    </AppLayout>
                  </PrivateRoute>
                } />
                <Route path="/transaction-status" element={
                  <PrivateRoute>
                    <AppLayout>
                      <TransactionStatus />
                    </AppLayout>
                  </PrivateRoute>
                } />
                <Route path="/create-payment" element={
                  <PrivateRoute>
                    <AppLayout>
                      <CreatePayment />
                    </AppLayout>
                  </PrivateRoute>
                } />
                <Route path="/" element={<Navigate to="/dashboard" />} />
              </Routes>
              <Toaster 
                position="top-right"
                toastOptions={{
                  duration: 4000,
                  style: {
                    background: '#363636',
                    color: '#fff',
                  },
                }}
              />
            </div>
          </Router>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
