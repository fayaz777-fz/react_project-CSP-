import React, { useState, useEffect } from 'react';
import { Camera, AlertTriangle, Clock, MapPin } from 'lucide-react';

function TrafficChecker() {
  const [violations, setViolations] = useState([
    {
      id: 1,
      vehicleNumber: 'KA-01-AB-1234',
      type: 'Car',
      color: 'White',
      violation: 'Signal Jump',
      location: 'MG Road Signal',
      time: new Date().toLocaleTimeString(),
      camera: 'CAM-001'
    },
    {
      id: 2,
      vehicleNumber: 'KA-02-CD-5678',
      type: 'Bike',
      color: 'Red',
      violation: 'Over Speed (65 km/h in 50 km/h zone)',
      location: 'Brigade Road',
      time: new Date(Date.now() - 300000).toLocaleTimeString(),
      camera: 'CAM-045'
    },
    {
      id: 3,
      vehicleNumber: 'KA-03-EF-9012',
      type: 'Bus',
      color: 'Blue',
      violation: 'Wrong Lane',
      location: 'Silk Board Junction',
      time: new Date(Date.now() - 600000).toLocaleTimeString(),
      camera: 'CAM-078'
    }
  ]);

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      const newViolation = {
        id: violations.length + 1,
        vehicleNumber: `KA-${Math.floor(Math.random() * 99)}-${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}-${Math.floor(Math.random() * 9999)}`,
        type: ['Car', 'Bike', 'Bus', 'Truck', 'Auto'][Math.floor(Math.random() * 5)],
        color: ['White', 'Black', 'Red', 'Blue', 'Silver'][Math.floor(Math.random() * 5)],
        violation: ['Signal Jump', 'Over Speed', 'Wrong Lane', 'No Helmet', 'Phone Usage'][Math.floor(Math.random() * 5)],
        location: ['MG Road', 'Brigade Road', 'Koramangala', 'Indiranagar', 'Jayanagar'][Math.floor(Math.random() * 5)],
        time: new Date().toLocaleTimeString(),
        camera: `CAM-${Math.floor(Math.random() * 100).toString().padStart(3, '0')}`
      };

      setViolations(prev => [newViolation, ...prev.slice(0, 9)]);
    }, 15000); // Add new violation every 15 seconds

    return () => clearInterval(interval);
  }, [violations.length]);

  const getViolationColor = (violation: string) => {
    if (violation.includes('Signal Jump')) return 'text-red-600 bg-red-50';
    if (violation.includes('Speed')) return 'text-orange-600 bg-orange-50';
    if (violation.includes('Wrong')) return 'text-purple-600 bg-purple-50';
    if (violation.includes('Helmet')) return 'text-blue-600 bg-blue-50';
    return 'text-gray-600 bg-gray-50';
  };

  return (
    <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          📹 TRAFFIC CHECKER - CC CAMERA MONITORING
        </h2>
        <p className="text-gray-600">Real-time traffic violations detected by smart cameras</p>
      </div>

      {/* Live Status */}
      <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse mr-2"></div>
            <span className="font-semibold text-green-800">LIVE MONITORING ACTIVE</span>
          </div>
          <div className="text-sm text-gray-600">
            {violations.length} violations detected today
          </div>
        </div>
      </div>

      {/* Camera Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
          <Camera className="h-8 w-8 text-blue-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-blue-800">127</div>
          <div className="text-sm text-gray-600">Active Cameras</div>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center">
          <AlertTriangle className="h-8 w-8 text-red-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-red-800">{violations.length}</div>
          <div className="text-sm text-gray-600">Today's Violations</div>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
          <Clock className="h-8 w-8 text-green-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-green-800">24/7</div>
          <div className="text-sm text-gray-600">Monitoring</div>
        </div>
      </div>

      {/* Recent Violations */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Violations</h3>
        
        {violations.map((violation) => (
          <div key={violation.id} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <Camera className="h-6 w-6 text-red-600" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-gray-800">{violation.vehicleNumber}</h4>
                  <p className="text-sm text-gray-600">{violation.type} • {violation.color}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-500">{violation.camera}</div>
                <div className="text-sm font-medium text-gray-700">{violation.time}</div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className={`p-3 rounded-lg ${getViolationColor(violation.violation)}`}>
                <div className="font-semibold">Violation:</div>
                <div>{violation.violation}</div>
              </div>
              <div className="flex items-center">
                <MapPin className="h-4 w-4 text-gray-500 mr-2" />
                <span className="text-gray-700">{violation.location}</span>
              </div>
            </div>
            <div className="mt-4 text-right">
              <button
                onClick={async () => {
                  try {
                    const token = localStorage.getItem('token');
                    if (!token) { alert('Please login first'); return; }
                    const res = await fetch('/api/violations', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
                      body: JSON.stringify({
                        vehicleNumber: violation.vehicleNumber,
                        type: violation.type,
                        color: violation.color,
                        violation: violation.violation,
                        location: violation.location,
                        time: new Date(),
                        camera: violation.camera
                      })
                    });
                    if (!res.ok) throw new Error('Failed');
                    // Reflect the reported violation immediately in UI
                    setViolations(prev => {
                      const newId = (prev[0]?.id ?? 0) + 1;
                      const entry = {
                        ...violation,
                        id: newId,
                        time: new Date().toLocaleTimeString()
                      };
                      return [entry, ...prev];
                    });
                    alert('Violation reported');
                  } catch {
                    alert('Failed to report violation');
                  }
                }}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors font-semibold"
              >
                Report
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Camera Locations */}
      <div className="mt-8 bg-gray-50 rounded-xl p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Active Camera Locations</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
          <div>MG Road Junction</div>
          <div>Brigade Road Signal</div>
          <div>Silk Board Junction</div>
          <div>Electronic City</div>
          <div>Koramangala Ring Road</div>
          <div>Indiranagar Metro</div>
          <div>Jayanagar 4th Block</div>
          <div>Whitefield Main Road</div>
        </div>
      </div>
    </div>
  );
}

export default TrafficChecker;