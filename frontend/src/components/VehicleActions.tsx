import React, { useEffect, useState } from 'react';
import { Car, FileText, Shield, User, X } from 'lucide-react';

interface SelectedVehicle {
  type: string;
  name: string;
}

interface VehicleActionsProps {
  selectedVehicle: SelectedVehicle;
}

function VehicleActions({ selectedVehicle }: VehicleActionsProps) {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [violationType, setViolationType] = useState<string>("");
  const [fineAmount, setFineAmount] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [apiChallans, setApiChallans] = useState<any[]>([]);
  const [loadingChallans, setLoadingChallans] = useState<boolean>(false);

  const handleSectionClick = (section: string) => {
    setActiveSection(activeSection === section ? null : section);
  };

  const getVehicleDetails = () => {
    const details = {
      bike: {
        type: 'Two Wheeler',
        model: 'Honda Activa 6G',
        vehicleNumber: 'KA-01-AB-1234',
        condition: 'Excellent',
        fuelType: 'Petrol',
        engineCapacity: '109.51 cc',
        mileage: '60 km/l'
      },
      car: {
        type: 'Four Wheeler',
        model: 'Maruti Suzuki Swift',
        vehicleNumber: 'KA-02-CD-5678',
        condition: 'Good',
        fuelType: 'Petrol',
        engineCapacity: '1197 cc',
        mileage: '23 km/l'
      },
      lorry: {
        type: 'Heavy Vehicle',
        model: 'Tata 407',
        vehicleNumber: 'KA-03-EF-9012',
        condition: 'Fair',
        fuelType: 'Diesel',
        engineCapacity: '3800 cc',
        loadCapacity: '3.2 Tons'
      },
      trolly: {
        type: 'Utility Vehicle',
        model: 'Mahindra Bolero Pickup',
        vehicleNumber: 'KA-04-GH-3456',
        condition: 'Good',
        fuelType: 'Diesel',
        engineCapacity: '2523 cc',
        loadCapacity: '1 Ton'
      },
      bus: {
        type: 'Passenger Vehicle',
        model: 'Ashok Leyland Viking',
        vehicleNumber: 'KA-05-IJ-7890',
        condition: 'Good',
        fuelType: 'Diesel',
        engineCapacity: '5660 cc',
        seatCapacity: '49 Passengers'
      },
      mini_truck: {
        type: 'Light Commercial Vehicle',
        model: 'Tata Ace',
        vehicleNumber: 'KA-06-KL-2468',
        condition: 'Excellent',
        fuelType: 'Diesel',
        engineCapacity: '702 cc',
        loadCapacity: '750 kg'
      }
    };
    return details[selectedVehicle.type as keyof typeof details] || details.car;
  };

  const getChallanDetails = () => {
    const challans = {
      bike: [
        {
          date: '2024-01-15',
          time: '14:30',
          location: 'MG Road Signal',
          type: 'No Helmet',
          amount: '₹500',
          status: 'Pending'
        }
      ],
      car: [
        {
          date: '2024-01-20',
          time: '16:45',
          location: 'Brigade Road',
          type: 'Over Speed',
          amount: '₹1000',
          status: 'Paid'
        },
        {
          date: '2024-01-25',
          time: '09:15',
          location: 'Silk Board Junction',
          type: 'Signal Jump',
          amount: '₹2000',
          status: 'Pending'
        }
      ],
      lorry: [
        {
          date: '2024-01-18',
          time: '11:20',
          location: 'Outer Ring Road',
          type: 'Overload',
          amount: '₹5000',
          status: 'Pending'
        }
      ],
      trolly: [
        {
          date: '2024-01-22',
          time: '13:30',
          location: 'Bannerghatta Road',
          type: 'Wrong Parking',
          amount: '₹300',
          status: 'Paid'
        }
      ],
      bus: [
        {
          date: '2024-01-19',
          time: '08:45',
          location: 'Majestic Bus Stand',
          type: 'Route Violation',
          amount: '₹2500',
          status: 'Pending'
        }
      ],
      mini_truck: [
        {
          date: '2024-01-21',
          time: '17:15',
          location: 'Electronic City',
          type: 'No Entry',
          amount: '₹800',
          status: 'Paid'
        }
      ]
    };
    return challans[selectedVehicle.type as keyof typeof challans] || [];
  };

  // Fetch challans from API when switching to challan tab
  useEffect(() => {
    const vehicle = getVehicleDetails();
    if (activeSection === 'challan' && vehicle?.vehicleNumber) {
      const token = localStorage.getItem('token');
      if (!token) return;
      setLoadingChallans(true);
      fetch(`/api/challan/vehicle/${encodeURIComponent(vehicle.vehicleNumber)}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then((r) => (r.ok ? r.json() : Promise.reject(r)))
        .then(async (data) => {
          let list = Array.isArray(data) ? data : [];
          // Ensure at least 2 challans by auto-creating missing ones
          if (list.length < 2) {
            const needed = 2 - list.length;
            for (let i = 0; i < needed; i++) {
              await fetch('/api/challan', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
                body: JSON.stringify({
                  vehicleNumber: vehicle.vehicleNumber,
                  ownerName: 'Owner',
                  offense: i % 2 === 0 ? 'Signal Jump' : 'Over Speed',
                  amount: i % 2 === 0 ? 2000 : 1000
                })
              }).catch(() => {});
            }
            // re-fetch
            const r2 = await fetch(`/api/challan/vehicle/${encodeURIComponent(vehicle.vehicleNumber)}`, { headers: { Authorization: `Bearer ${token}` } });
            list = (r2.ok ? await r2.json() : []);
          }
          setApiChallans(list);
        })
        .catch(() => setApiChallans([]))
        .finally(() => setLoadingChallans(false));
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSection, selectedVehicle?.type]);

  const handleIssueFine = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('Please login first');
        return;
      }
      const vehicle = getVehicleDetails();
      if (!violationType || !fineAmount || !vehicle?.vehicleNumber) {
        alert('Please fill violation type and fine amount');
        return;
      }
      const res = await fetch('/api/challan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          vehicleNumber: vehicle.vehicleNumber,
          ownerName: 'Owner',
          offense: violationType,
          amount: Number(fineAmount),
          notes
        })
      });
      if (!res.ok) throw new Error('Failed');
      setViolationType("");
      setFineAmount("");
      setNotes("");
      // refresh challans
      setActiveSection('challan');
      alert('Challan created');
    } catch (e) {
      alert('Failed to create challan');
    }
  };

  const getDriverDetails = () => {
    return {
      name: 'Rajesh Kumar',
      age: 35,
      phone: '+91 9876543210',
      maritalStatus: 'Married',
      state: 'Karnataka',
      city: 'Bangalore',
      licenseNumber: 'KA-0220110012345',
      experience: '10 Years',
      bloodGroup: 'O+'
    };
  };

  const vehicleDetails = getVehicleDetails();
  const challanDetails = getChallanDetails();
  const driverDetails = getDriverDetails();

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <button
          onClick={() => handleSectionClick('details')}
          className={`bg-gradient-to-br from-blue-500 to-blue-700 text-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 group ${
            activeSection === 'details' ? 'ring-4 ring-blue-300' : ''
          }`}
        >
          <Car className="h-8 w-8 mx-auto mb-3 group-hover:scale-110 transition-transform" />
          <h3 className="text-lg font-bold">VEHICLE DETAILS</h3>
        </button>

        <button
          onClick={() => handleSectionClick('challan')}
          className={`bg-gradient-to-br from-red-500 to-red-700 text-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 group ${
            activeSection === 'challan' ? 'ring-4 ring-red-300' : ''
          }`}
        >
          <FileText className="h-8 w-8 mx-auto mb-3 group-hover:scale-110 transition-transform" />
          <h3 className="text-lg font-bold">CHALLAN CHECK</h3>
        </button>

        <button
          onClick={() => handleSectionClick('driver')}
          className={`bg-gradient-to-br from-green-500 to-green-700 text-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 group ${
            activeSection === 'driver' ? 'ring-4 ring-green-300' : ''
          }`}
        >
          <User className="h-8 w-8 mx-auto mb-3 group-hover:scale-110 transition-transform" />
          <h3 className="text-lg font-bold">DRIVER INFORMATION</h3>
        </button>

        <button
          onClick={() => handleSectionClick('crosscheck')}
          className={`bg-gradient-to-br from-purple-500 to-purple-700 text-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 group ${
            activeSection === 'crosscheck' ? 'ring-4 ring-purple-300' : ''
          }`}
        >
          <Shield className="h-8 w-8 mx-auto mb-3 group-hover:scale-110 transition-transform" />
          <h3 className="text-lg font-bold">CROSS CHECK</h3>
        </button>
      </div>

      {/* Inline Content Display */}
      {activeSection && (
        <div className="mt-8 bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-gray-800">
              {activeSection === 'details' && 'Vehicle Details'}
              {activeSection === 'challan' && 'Challan Information'}
              {activeSection === 'driver' && 'Driver Information'}
              {activeSection === 'crosscheck' && 'Cross Check & Fine'}
            </h3>
            <button
              onClick={() => setActiveSection(null)}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {activeSection === 'details' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <strong className="text-blue-800">Type:</strong>
                  <div className="text-gray-700">{vehicleDetails.type}</div>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <strong className="text-blue-800">Model:</strong>
                  <div className="text-gray-700">{vehicleDetails.model}</div>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <strong className="text-blue-800">Vehicle Number:</strong>
                  <div className="text-gray-700">{vehicleDetails.vehicleNumber}</div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <strong className="text-blue-800">Condition:</strong>
                  <div className="text-gray-700">{vehicleDetails.condition}</div>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <strong className="text-blue-800">Fuel Type:</strong>
                  <div className="text-gray-700">{vehicleDetails.fuelType}</div>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <strong className="text-blue-800">Engine:</strong>
                  <div className="text-gray-700">{vehicleDetails.engineCapacity}</div>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'challan' && (
            <div className="space-y-4">
              {loadingChallans && (
                <div className="text-center py-8 text-gray-500">Loading challans...</div>
              )}
              {(!loadingChallans && apiChallans.length > 0) ? (
                apiChallans.map((challan, index) => (
                  <div key={index} className="border-2 border-red-200 rounded-xl p-6 bg-red-50">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <div><strong className="text-red-800">Issued:</strong> <span className="text-gray-700">{new Date(challan.issuedAt || challan.createdAt).toLocaleString()}</span></div>
                        <div><strong className="text-red-800">Vehicle:</strong> <span className="text-gray-700">{challan.vehicleNumber}</span></div>
                      </div>
                      <div className="space-y-2">
                        <div><strong className="text-red-800">Type:</strong> <span className="text-gray-700">{challan.offense}</span></div>
                        <div><strong className="text-red-800">Amount:</strong> <span className="text-gray-700">₹{challan.amount}</span></div>
                        <div>
                          <strong className="text-red-800">Status:</strong> 
                          <span className={`ml-2 px-3 py-1 rounded-full text-sm font-semibold ${
                            challan.status === 'paid' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                          }`}>
                            {challan.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500 text-lg">No challans found for this vehicle</p>
                </div>
              )}
            </div>
          )}

          {activeSection === 'driver' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="bg-green-50 p-4 rounded-lg">
                  <strong className="text-green-800">Name:</strong>
                  <div className="text-gray-700">{driverDetails.name}</div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <strong className="text-green-800">Age:</strong>
                  <div className="text-gray-700">{driverDetails.age}</div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <strong className="text-green-800">Phone:</strong>
                  <div className="text-gray-700">{driverDetails.phone}</div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <strong className="text-green-800">Blood Group:</strong>
                  <div className="text-gray-700">{driverDetails.bloodGroup}</div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-green-50 p-4 rounded-lg">
                  <strong className="text-green-800">Marital Status:</strong>
                  <div className="text-gray-700">{driverDetails.maritalStatus}</div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <strong className="text-green-800">State:</strong>
                  <div className="text-gray-700">{driverDetails.state}</div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <strong className="text-green-800">City:</strong>
                  <div className="text-gray-700">{driverDetails.city}</div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <strong className="text-green-800">License:</strong>
                  <div className="text-gray-700">{driverDetails.licenseNumber}</div>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'crosscheck' && (
            <div className="max-w-2xl mx-auto">
              <h4 className="text-xl font-semibold text-purple-800 mb-6">Issue Fine for Traffic Violation</h4>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Violation Type</label>
                  <select value={violationType} onChange={(e) => setViolationType(e.target.value)} className="w-full p-4 border-2 border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                    <option value="">Select Violation Type</option>
                    <option value="Over Speed">Over Speed</option>
                    <option value="Signal Jump">Signal Jump</option>
                    <option value="Wrong Parking">Wrong Parking</option>
                    <option value="No Helmet/Seatbelt">No Helmet/Seatbelt</option>
                    <option value="Phone Usage">Phone Usage</option>
                    <option value="Wrong Lane">Wrong Lane</option>
                    <option value="No Entry">No Entry</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Fine Amount</label>
                  <input
                    type="text"
                    placeholder="Enter fine amount (₹)"
                    value={fineAmount}
                    onChange={(e) => setFineAmount(e.target.value)}
                    className="w-full p-4 border-2 border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Additional Notes</label>
                  <textarea
                    placeholder="Enter additional details about the violation"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full p-4 border-2 border-purple-200 rounded-lg h-24 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  ></textarea>
                </div>
                <button onClick={handleIssueFine} className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white py-4 rounded-lg font-semibold hover:from-purple-700 hover:to-purple-800 transition-all duration-300 shadow-lg hover:shadow-xl">
                  Issue Fine & Generate Challan
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}

export default VehicleActions;