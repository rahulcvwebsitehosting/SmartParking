
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HomeView from './views/HomeView';
import AuthView from './views/AuthView';
import MapPage from './views/MapPage';
import ListingDetail from './views/ListingDetail';
import PaymentPage from './views/PaymentPage';
import BookingSuccess from './views/BookingSuccess';
import MyBookings from './views/MyBookings';
import LandownerDashboard from './views/LandownerDashboard';
import AdminDashboard from './views/AdminDashboard';
import AddListingView from './views/AddListingView';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import { UserRole } from './types';

const AppContent: React.FC = () => {
  const [currentView, setCurrentView] = useState('home');
  const [viewParam, setViewParam] = useState<string | undefined>();
  const { currentUser } = useAuth();

  const navigate = (view: string, param?: string) => {
    setCurrentView(view);
    setViewParam(param);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const city = params.get('city');
    if (city && currentView === 'home') {
      navigate('map', city);
    }
  }, []);

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <HomeView onNavigate={navigate} />;
      case 'login':
        return <AuthView type="login" onNavigate={navigate} />;
      case 'register':
        return <AuthView type="register" onNavigate={navigate} />;
      case 'map':
        return (
          <ProtectedRoute onNavigate={navigate}>
            <MapPage onNavigate={navigate} initialCity={viewParam} />
          </ProtectedRoute>
        );
      case 'listing-detail':
        return (
          <ProtectedRoute onNavigate={navigate}>
            <ListingDetail listingId={viewParam || ''} onNavigate={navigate} />
          </ProtectedRoute>
        );
      case 'payment':
        return (
          <ProtectedRoute onNavigate={navigate}>
            <PaymentPage bookingId={viewParam || ''} onNavigate={navigate} />
          </ProtectedRoute>
        );
      case 'booking-success':
        return (
          <ProtectedRoute onNavigate={navigate}>
            <BookingSuccess bookingId={viewParam || ''} onNavigate={navigate} />
          </ProtectedRoute>
        );
      case 'my-bookings':
        return (
          <ProtectedRoute onNavigate={navigate}>
            <MyBookings onNavigate={navigate} />
          </ProtectedRoute>
        );
      case 'landowner-dash':
        return (
          <ProtectedRoute onNavigate={navigate} allowedRoles={[UserRole.LANDOWNER]}>
            <LandownerDashboard onNavigate={navigate} />
          </ProtectedRoute>
        );
      case 'add-listing':
        return (
          <ProtectedRoute onNavigate={navigate} allowedRoles={[UserRole.LANDOWNER]}>
            <AddListingView onNavigate={navigate} />
          </ProtectedRoute>
        );
      case 'admin-dash':
        return (
          <ProtectedRoute onNavigate={navigate} allowedRoles={[UserRole.ADMIN]}>
            <AdminDashboard />
          </ProtectedRoute>
        );
      default:
        return <HomeView onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header user={currentUser} onNavigate={navigate} />
      <main className="flex-grow">
        {renderView()}
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;
