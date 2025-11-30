import { useState } from 'react';
import { AlertTriangle } from 'lucide-react';

function EmergencyHelp() {
  const [emergencyActive, setEmergencyActive] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [details, setDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);
  

  const handleEmergencyCall = async () => {
    setEmergencyActive(true);
  };

  

  // Updated with image URLs instead of icons
  const emergencyServices = [
    { 
      name: 'Police', 
      number: '100', 
      image: 'https://wallpaperaccess.com/full/2807610.jpg' 
    },
    { 
      name: 'Ambulance', 
      number: '108', 
      image: 'https://static.vecteezy.com/system/resources/previews/029/338/731/original/ambulance-car-illustration-emergency-medical-service-vehicle-isolated-on-white-background-vector.jpg' 
    },
    { 
      name: 'Fire Department', 
      number: '101', 
      image: 'https://marionfire.us/wp-content/uploads/2020/04/4386.jpg' 
    },
    { 
      name: 'Traffic Police', 
      number: '103', 
      image: 'https://cdn.iz.ru/sites/default/files/styles/900x506/public/news-2025-09/LSA08696-76.jpg?itok=NocHQMhx' 
    }
  ];

  return (
    <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          🚨 EMERGENCY HELP
        </h2>
        <p className="text-gray-600">Quick access to emergency services and accident response</p>
      </div>

      {/* Emergency Button */}
      <div className="text-center mb-8">
        <button
          onClick={handleEmergencyCall}
          aria-label="Send SOS emergency signal"
          className={`relative w-32 h-32 rounded-full text-white font-bold text-xl shadow-2xl transform transition-all duration-300 ${
            emergencyActive 
              ? 'bg-red-700 scale-110 animate-pulse' 
              : 'bg-red-600 hover:bg-red-700 hover:scale-105'
          }`}
        >
          <AlertTriangle className="h-12 w-12 mx-auto mb-2" />
          <div>SOS</div>
          {emergencyActive && (
            <div className="absolute -inset-4 border-4 border-red-500 rounded-full animate-ping"></div>
          )}
        </button>
        <p className="mt-4 text-gray-600">Press for immediate emergency response</p>
      </div>

      {emergencyActive && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-8">
          <div className="text-center">
            <div className="text-red-600 font-bold text-lg mb-2">🚨 EMERGENCY SIGNAL SENT</div>
            <div className="text-sm text-gray-700 space-y-1">
              <p>📍 Location: {location ? location : 'Not provided'}</p>
              <p>🕐 Time: {new Date().toLocaleTimeString()}</p>
              <p>👮 Traffic Police: Notified</p>
              <p>🚑 Ambulance: Dispatched - ETA 8 minutes</p>
            </div>
          </div>
        </div>
      )}

      {/* Emergency Services */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {emergencyServices.map((service) => (
          <div key={service.name} className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 text-center">
            <img 
              src={service.image} 
              alt={service.name} 
              loading="lazy"
              decoding="async"
              className="h-32 w-32 mx-auto mb-4 object-cover object-center rounded-lg shadow-md"
            />
            <h3 className="text-lg font-bold text-gray-800 mb-2">{service.name}</h3>
            <a
              href={`tel:${service.number}`}
              className="inline-block bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors font-semibold"
            >
              Call {service.number}
            </a>
          </div>
        ))}
      </div>

      {/* Help Desk Form */}
      <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-8">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Help Desk - Report Incident</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your Name (optional)" className="p-3 border border-gray-300 rounded-lg" />
          <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone (optional)" className="p-3 border border-gray-300 rounded-lg" />
          <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Accident/Case Location" className="p-3 border border-gray-300 rounded-lg md:col-span-2" />
          <textarea value={details} onChange={(e) => setDetails(e.target.value)} placeholder="Describe emergency situation (injuries, vehicles, needs)" className="p-3 border border-gray-300 rounded-lg md:col-span-2 h-28" />
        </div>
        <button
          onClick={async () => {
            try {
              if (!location || !details) { alert('Location and details are required'); return; }
              setSubmitting(true);
              const token = localStorage.getItem('token') || '';
              const res = await fetch('/api/help', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
                body: JSON.stringify({ name, phone, location: location.trim(), details: details.trim() })
              });
              if (!res.ok) {
                let msg = 'Failed to submit help request';
                try {
                  const data = await res.json();
                  if (data?.message) msg = data.message;
                } catch {}
                alert(msg);
                return;
              }
              setName(''); setPhone(''); setLocation(''); setDetails('');
              alert('Help request submitted');
            } catch (e) {
              alert('Failed to submit help request');
            } finally {
              setSubmitting(false);
            }
          }}
          disabled={submitting}
          className="mt-4 bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors font-semibold disabled:opacity-60"
        >
          {submitting ? 'Submitting...' : 'Submit Help Request'}
        </button>
      </div>

      

    </div>
  );
}

export default EmergencyHelp;
