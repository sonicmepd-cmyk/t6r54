import { useState } from 'react';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { HomeView } from './components/HomeView';
import { EventRegistrationView } from './components/EventRegistrationView';
import { PrayerRequestView } from './components/PrayerRequestView';
import { ContactView } from './components/ContactView';
import { GivingView } from './components/GivingView';
import { AdminPortalView } from './components/AdminPortalView';
import { AccountView } from './components/AccountView';
import { GalleryModal } from './components/GalleryModal';
import { LoginModal } from './components/LoginModal';
import { INITIAL_REQUESTS, SANCTUARY_PHOTOS } from './data/initialData';
import { ChurchRequest, RequestStatus, SanctuaryPhoto } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<string>('home');
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [isLoggedInAdmin, setIsLoggedInAdmin] = useState<boolean>(false);
  const [showLoginModal, setShowLoginModal] = useState<boolean>(false);

  const [requests, setRequests] = useState<ChurchRequest[]>(INITIAL_REQUESTS);
  const [photos, setPhotos] = useState<SanctuaryPhoto[]>(SANCTUARY_PHOTOS);
  const [selectedPhoto, setSelectedPhoto] = useState<SanctuaryPhoto | null>(null);

  // Photo handlers
  const handleAddPhoto = (newPhoto: SanctuaryPhoto) => {
    setPhotos((prev) => [newPhoto, ...prev]);
  };

  const handleDeletePhoto = (id: string) => {
    setPhotos((prev) => prev.filter((p) => p.id !== id));
  };

  // Login handler
  const handleLoginSuccess = () => {
    setIsLoggedInAdmin(true);
    setIsAdmin(true);
    setCurrentView('admin');
    setShowLoginModal(false);
  };

  // Logout handler
  const handleLogout = () => {
    setIsLoggedInAdmin(false);
    setIsAdmin(false);
    setCurrentView('home');
  };

  // Add new request from forms
  const handleAddRequest = (newReq: ChurchRequest) => {
    setRequests((prev) => [newReq, ...prev]);
  };

  // Update status from Admin Portal
  const handleUpdateRequestStatus = (id: string, newStatus: RequestStatus) => {
    setRequests((prev) =>
      prev.map((req) => (req.id === id ? { ...req, status: newStatus } : req))
    );
  };

  // Delete request from Admin Portal
  const handleDeleteRequest = (id: string) => {
    setRequests((prev) => prev.filter((req) => req.id !== id));
  };

  const newRequestsCount = requests.filter((r) => r.status === 'Nuevo').length;

  return (
    <div className="min-h-screen flex flex-col bg-spiritual-gradient text-[#111c2c]">
      
      {/* Top Header */}
      <Header
        currentView={currentView}
        setCurrentView={(view) => {
          if (view === 'admin' || view === 'account') {
            if (isLoggedInAdmin) {
              setIsAdmin(true);
              setCurrentView('admin');
            } else {
              setIsAdmin(false);
              setCurrentView('account');
            }
          } else {
            setIsAdmin(false);
            setCurrentView(view);
          }
        }}
        isAdmin={isAdmin}
        isLoggedInAdmin={isLoggedInAdmin}
        onOpenLoginModal={() => setShowLoginModal(true)}
        onLogout={handleLogout}
        newRequestsCount={newRequestsCount}
      />

      {/* Main Container */}
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        
        {isAdmin && isLoggedInAdmin && (currentView === 'admin' || currentView === 'account') ? (
          <AdminPortalView
            requests={requests}
            onUpdateRequestStatus={handleUpdateRequestStatus}
            onAddRequest={handleAddRequest}
            onDeleteRequest={handleDeleteRequest}
            onLogout={handleLogout}
            photos={photos}
            onAddPhoto={handleAddPhoto}
            onDeletePhoto={handleDeletePhoto}
          />
        ) : (
          <>
            {currentView === 'home' && (
              <HomeView
                setCurrentView={setCurrentView}
                onOpenPhoto={(photo) => setSelectedPhoto(photo)}
                photos={photos}
              />
            )}

            {currentView === 'events' && (
              <EventRegistrationView
                onAddRequest={handleAddRequest}
                setCurrentView={setCurrentView}
              />
            )}

            {currentView === 'prayer' && (
              <PrayerRequestView
                onAddRequest={handleAddRequest}
                setCurrentView={setCurrentView}
              />
            )}

            {currentView === 'contact' && (
              <ContactView
                onAddRequest={handleAddRequest}
                setCurrentView={setCurrentView}
              />
            )}

            {currentView === 'giving' && <GivingView />}

            {(currentView === 'account' || currentView === 'admin') && (
              <AccountView
                isLoggedInAdmin={isLoggedInAdmin}
                onOpenLoginModal={() => setShowLoginModal(true)}
                onLogout={handleLogout}
                setCurrentView={setCurrentView}
                requests={requests}
              />
            )}
          </>
        )}

      </main>

      {/* Desktop Footer */}
      <footer className="hidden lg:block bg-[#001731] text-blue-100 py-8 border-t border-blue-900 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-amber-500 text-[#0d2c4d] flex items-center justify-center font-bold">
              <span className="material-symbols-outlined text-lg filled">local_fire_department</span>
            </div>
            <div>
              <p className="font-bold text-white text-sm">Iglesia Templo de la Restauración Familiar</p>
              <p className="text-blue-300">Ministerio Asamblea de Dios • Presidente Franco, Paraguay</p>
            </div>
          </div>

          <div className="flex items-center gap-6 text-blue-300 font-medium">
            <button onClick={() => { setIsAdmin(false); setCurrentView('home'); }} className="hover:text-white transition-colors cursor-pointer">Inicio</button>
            <button onClick={() => { setIsAdmin(false); setCurrentView('events'); }} className="hover:text-white transition-colors cursor-pointer">Eventos</button>
            <button onClick={() => { setIsAdmin(false); setCurrentView('prayer'); }} className="hover:text-white transition-colors cursor-pointer">Oración</button>
            <button onClick={() => { setIsAdmin(false); setCurrentView('contact'); }} className="hover:text-white transition-colors cursor-pointer">Contacto</button>
            <button onClick={() => { setIsAdmin(false); setCurrentView('giving'); }} className="hover:text-white transition-colors cursor-pointer">Ofrendar</button>
            {isLoggedInAdmin ? (
              <button onClick={() => { setIsAdmin(true); setCurrentView('admin'); }} className="text-amber-400 hover:text-amber-300 font-bold cursor-pointer">Portal Admin</button>
            ) : (
              <button onClick={() => setShowLoginModal(true)} className="text-amber-400 hover:text-amber-300 font-bold cursor-pointer">Acceso Admin</button>
            )}
          </div>

          <p className="text-slate-400">© 2026 Iglesia T.R.F. Todos los derechos rese'rvados.</p>
        </div>
      </footer>

      {/* Floating Bottom Navigation Bar for Mobile */}
      <BottomNav
        currentView={currentView}
        setCurrentView={(view) => {
          if (view === 'admin' || view === 'account') {
            if (isLoggedInAdmin) {
              setIsAdmin(true);
              setCurrentView('admin');
            } else {
              setIsAdmin(false);
              setCurrentView('account');
            }
          } else {
            setIsAdmin(false);
            setCurrentView(view);
          }
        }}
        isAdmin={isAdmin}
        isLoggedInAdmin={isLoggedInAdmin}
        onOpenLoginModal={() => setShowLoginModal(true)}
      />

      {/* Fullscreen Photo Lightbox Modal */}
      <GalleryModal
        photo={selectedPhoto}
        onClose={() => setSelectedPhoto(null)}
      />

      {/* Login Modal for Admin Access */}
      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLoginSuccess={handleLoginSuccess}
      />

    </div>
  );
}
