import React, { useState, useRef, useEffect } from 'react';
import { Truck, Menu, X, Shield, FileText, CreditCard, User, Car, Bike, Bus, MapPin, Phone, Camera, AlertTriangle } from 'lucide-react';
import Header from './components/Header';
import LoginSignup from './components/LoginSignup';
import VehicleSelection from './components/VehicleSelection';
import VehicleActions from './components/VehicleActions';
import VerificationServices from './components/VerificationServices';
import TrafficRules from './components/TrafficRules';
import PromotionsAds from './components/PromotionsAds';
import BookingTracking from './components/BookingTracking';
import EmergencyHelp from './components/EmergencyHelp';
import TrafficChecker from './components/TrafficChecker';
import InfoSection from './components/InfoSection';
import About from './components/About';
import Service from './components/Service';
import Feedback from './components/Feedback';
import Contact from './components/Contact';

interface User {
  name: string;
  phone: string;
  age: string;
  aadhaar: string;
}

interface SelectedVehicle {
  type: string;
  name: string;
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [activeSection, setActiveSection] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState<SelectedVehicle | null>(null);
  const infoRef = useRef<HTMLDivElement | null>(null);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    setActiveSection('');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    setUser(null);
    setSelectedVehicle(null);
    setActiveSection('');
  };

  const handleSectionClick = (section: string) => {
    setActiveSection(section);
  };


  useEffect(() => {
    if (activeSection && infoRef.current) {
      infoRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [activeSection]);

  // Simple Profile Component
  const ProfileComponent = () => (
    <div className="bg-white rounded-xl shadow-lg p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">User Profile</h2>
      {user && (
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16" />
            <div>
              <h3 className="text-xl font-semibold text-gray-800">{user.name}</h3>
              <p className="text-gray-600">Verified User</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border rounded-lg p-4">
              <h4 className="font-medium text-gray-700">Phone Number</h4>
              <p className="text-gray-900">{user.phone}</p>
            </div>
            <div className="border rounded-lg p-4">
              <h4 className="font-medium text-gray-700">Aadhaar Number</h4>
              <p className="text-gray-900">{user.aadhaar}</p>
            </div>
            <div className="border rounded-lg p-4">
              <h4 className="font-medium text-gray-700">Age</h4>
              <p className="text-gray-900">{user.age} years</p>
            </div>
            <div className="border rounded-lg p-4">
              <h4 className="font-medium text-gray-700">Member Since</h4>
              <p className="text-gray-900">2023</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  // Simple Challans Component
  const ChallansComponent = () => (
    <div className="bg-white rounded-xl shadow-lg p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">My Challans</h2>
      <div className="text-center py-8">
        <FileText className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-2 text-lg font-medium text-gray-900">No challans found</h3>
        <p className="mt-1 text-gray-500">You don't have any pending challans at this time.</p>
      </div>
    </div>
  );

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-fixed"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://wallpapercave.com/wp/wp4685843.jpg')`
      }}
    >
      <Header 
        onSectionClick={handleSectionClick}
        userName={user?.name || null}
        onLogout={handleLogout}
        onSignupClick={() => setActiveSection('about')}
      />
      
      <div className="container mx-auto px-4 py-8">
        {!isLoggedIn && (
          <LoginSignup onLogin={handleLogin} />
        )}
        
        {isLoggedIn && (
          <div className="space-y-8">
            <VehicleSelection 
              selectedVehicle={selectedVehicle}
              setSelectedVehicle={setSelectedVehicle}
            />
            
            {selectedVehicle && (
              <VehicleActions selectedVehicle={selectedVehicle} />
            )}
            
            <VerificationServices />
            <TrafficRules />
            <PromotionsAds />
            <BookingTracking />
            <EmergencyHelp />
            <TrafficChecker />
          </div>
        )}

        {activeSection && (
          <div ref={infoRef}>
            {activeSection === 'about' && <About />}
            {activeSection === 'service' && <Service />}
            {activeSection === 'feedback' && <Feedback />}
            {activeSection === 'contact' && <Contact />}
            {activeSection === 'profile' && <ProfileComponent />}
            {activeSection === 'challans' && <ChallansComponent />}
            {['about','service','feedback','contact','profile','challans'].includes(activeSection) ? null : (
              <InfoSection section={activeSection} />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;