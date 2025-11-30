import React, { useState } from 'react';
import { Search, MapPin, Clock, Users, IndianRupee, Car, Bike, Bus } from 'lucide-react';

function BookingTracking() {
  const [selectedVehicleType, setSelectedVehicleType] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showResults, setShowResults] = useState(false);

  const vehicleTypes = [
    { type: 'car', name: 'Car', icon: Car, image: 'https://tse4.mm.bing.net/th/id/OIP.5oUI5Mt_g6pxjgxJdOlHEQHaE5?pid=Api&P=0&h=180' },
    { type: 'bike', name: 'Bike', icon: Bike, image: 'https://tse4.mm.bing.net/th/id/OIP.z7rcrW4msJk3TkT8dPsxDQHaEK?pid=Api&P=0&h=180' },
    { type: 'bus', name: 'Bus', icon: Bus, image: 'https://tse3.mm.bing.net/th/id/OIP.Ryzx9cfpUvbCAHdUoz9jrQHaE8?pid=Api&P=0&h=180' },
    { type: 'van', name: 'Van', icon: Car, image: 'https://images.squarespace-cdn.com/content/v1/57ef0117579fb34c2451c73b/08d124cb-5074-4633-b33f-1dde914ad51b/20221024-IMG_9753.jpg' },
    { type: 'jeep', name: 'Jeep', icon: Car, image: 'http://www.team-bhp.com/forum/attachments/vintage-cars-classics-india/375300d1277550832-jeep-willys-img_6535.jpg' },
    { type: 'mini_bus', name: 'Mini Bus', icon: Bus, image: 'https://kevinsmithgroup.com/wp-content/uploads/2017/04/Mini-Bus-602-1-1024x683.jpg' }
  ];

  const getAvailableVehicles = (type: string) => {
    const vehicles = {
      car: [
        { id: 1, model: 'Swift Dzire', time: '2 hours', seats: 4, price: '₹2000', location: 'MG Road', image: 'https://tse1.mm.bing.net/th/id/OIP.dKLjv96ezIhkDHky5UWOwQHaEK?pid=Api&P=0&h=180' },
        { id: 2, model: 'Honda City', time: '1 hour', seats: 4, price: '₹2500', location: 'Brigade Road', image: 'https://motorshow.com.br/wp-content/uploads/sites/2/2023/04/fullsize-5f8a2372b-0-scaled.jpg?x71212' },
        { id: 3, model: 'Hyundai Verna', time: '4 hours', seats: 4, price: '₹3500', location: 'Koramangala', image: 'https://tse1.mm.bing.net/th/id/OIP.844mvkMaGjkadm1JxjCdiwHaDo?pid=Api&P=0&h=180' },
        { id: 4, model: 'Toyota Innova', time: '5 hours', seats: 7, price: '₹4000', location: 'Electronic City', image: 'https://cdni.autocarindia.com/ExtraImages/20220822010016_20220105033033_innova_crysta.jpg' }
      ],
      bike: [
        { id: 1, model: 'Honda Activa', time: '20 mins', seats: 2, price: '₹120', location: 'Indiranagar', image: 'https://bd.gaadicdn.com/processedimages/honda/activa-6g/source/activa-6g63ce6a450dd74.jpg' },
        { id: 2, model: 'TVS Jupiter', time: '30 mins', seats: 2, price: '₹150', location: 'Jayanagar', image: 'http://www.autobics.com/wp-content/uploads/2017/03/2017-TVS-Jupiter-Mystic-Gold.jpg' },
        { id: 3, model: 'Bajaj Pulsar', time: '10 mins', seats: 2, price: '₹180', location: 'Whitefield', image: 'https://ic1.maxabout.us/autos/tw_india/B/2020/5/bajaj-pulsar-150-twin-disc-side-view.jpg' },
        { id: 4, model: 'Royal Enfield', time: '15 mins', seats: 2, price: '₹220', location: 'HSR Layout', image: 'https://mobilidade.estadao.com.br/wp-content/uploads/2022/08/Hunter-350-Branca.jpg' }
      ],
      bus: [
        { id: 1, model: 'Volvo AC Bus', time: '5 hours', seats: 45, price: '₹850', location: 'Majestic', image: 'https://1.bp.blogspot.com/-HH8FxwH-ILM/V_SrZBfALsI/AAAAAAAAAFc/nmoVhh5gu9ERvVQvT431-5vJshKyrpksQCLcB/s1600/volvo-bus.jpg' },
        { id: 2, model: 'BMTC Bus', time: '5 hours', seats: 40, price: '₹800', location: 'Silk Board', image: 'https://fottam.com/wp-content/uploads/2015/06/White-BMTC-Volvo-bus.jpg' },
        { id: 3, model: 'Luxury Coach', time: '4 hours', seats: 35, price: '₹1200', location: 'Airport Road', image: 'https://www.millenniumluxurycoaches.com/wp-content/uploads/DSC09863-scaled.jpg' }
      ],
      van: [
        { id: 1, model: 'Maruti Omni', time: '2 hours', seats: 8, price: '₹150', location: 'Electronic City', image: 'https://stimg2.cardekho.com/images/carNewsEditorImages/930x620/20181101_150918/22692/oem-name0.jpg' },
        { id: 2, model: 'Force Tempo', time: '15 mins', seats: 12, price: '₹400', location: 'Banashankari', image: 'https://www.pngitem.com/pimgs/m/25-256954_price-force-tempo-traveller-hd-png-download.png' },
        { id: 3, model: 'Mahindra Bolero', time: '3 hours', seats: 9, price: '₹480', location: 'Marathahalli', image: 'https://motoroctane.com/wp-content/uploads/2020/05/mahindra-bolero-1200x675.jpeg?x85717' }
      ],
      jeep: [
        { id: 1, model: 'Mahindra Thar', time: '1 hour', seats: 4, price: '₹750', location: 'Hebbal', image: 'https://www.team-bhp.com/carpics/2020-mahindra-thar/l/exterior/2020-mahindra-thar-01.jpg' },
        { id: 2, model: 'Force Gurkha', time: '1.5 hours', seats: 6, price: '₹850', location: 'Yelahanka', image: 'http://www.team-bhp.com/forum/attachments/indian-car-scene/1620498d1489993633-2017-force-gurkha-newforcegurkha3doorfrontthreequarterpressimage1024x683.jpg' },
        { id: 3, model: 'Maruti Gypsy', time: '3 hours', seats: 8, price: '₹650', location: 'Sarjapur', image: 'http://bharathautos.com/wp-content/uploads/2013/11/maruti-gypsy-updated-suv-india.jpg' }
      ],
      mini_bus: [
        { id: 1, model: 'Tata Magic', time: '5 hours', seats: 18, price: '₹480', location: 'JP Nagar', image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=200&h=120&fit=crop' },
        { id: 2, model: 'Brisbane Mini Bus', time: '6 hours', seats: 16, price: '₹380', location: 'BTM Layout', image: 'https://brisbaneminibus.com.au/wp-content/uploads/2023/07/13-seat-side-1-scaled.jpg' },
        { id: 3, model: 'Force Traveller', time: '3 hours', seats: 28, price: '₹450', location: 'Rajajinagar', image: 'https://cdni.autocarindia.com/Utils/ImageResizer.ashx?n=http://img.haymarketsac.in/autocarpro/3ab34e02-9da0-44b2-a41c-977af7a0cb5b_IMG_20221121_130956.jpg' }
      ]
    };
    return vehicles[type as keyof typeof vehicles] || [];
  };

  const handleVehicleSelect = (type: string) => {
    setSelectedVehicleType(type);
    setShowResults(true);
  };

  const handleSearch = () => {
    if (selectedVehicleType) {
      setShowResults(true);
    }
  };

  return (
    <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          🚗 BOOKING & TRACKINGS
        </h2>
        <p className="text-gray-600">Book your ride and track in real-time</p>
      </div>

      {/* Search Bar */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Where are you going?"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <button
          onClick={handleSearch}
          className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
        >
          Search
        </button>
      </div>

      {/* Vehicle Type Selection */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        {vehicleTypes.map((vehicle) => {
          const IconComponent = vehicle.icon;
          return (
            <button
              key={vehicle.type}
              onClick={() => handleVehicleSelect(vehicle.type)}
              className={`p-4 rounded-xl border-2 transition-all duration-300 hover:scale-105 ${
                selectedVehicleType === vehicle.type
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              <img
                src={vehicle.image}
                alt={vehicle.name}
                className="w-full h-20 object-cover rounded-lg mb-2"
              />
              <IconComponent className="h-6 w-6 mx-auto mb-2 text-gray-600" />
              <h3 className="text-sm font-semibold text-gray-800">{vehicle.name}</h3>
            </button>
          );
        })}
      </div>

      {/* Available Vehicles - Show immediately when vehicle type is selected */}
      {selectedVehicleType && (
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Available {vehicleTypes.find(v => v.type === selectedVehicleType)?.name}s
          </h3>
          
          {getAvailableVehicles(selectedVehicleType).map((vehicle) => (
            <div key={vehicle.id} className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
              <img
                src={vehicle.image}
                alt={vehicle.model}
                loading="lazy"
                decoding="async"
                className="w-24 h-24 object-cover object-center rounded-lg"
              />
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800">{vehicle.model}</h4>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {vehicle.time}
                      </div>
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        {vehicle.seats} seats
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {vehicle.location}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-green-600 flex items-center">
                    {vehicle.price}
                  </div>
                  <div className="text-sm text-gray-500">Complete Journey</div>
                  <button
                    onClick={async () => {
                      try {
                        const token = localStorage.getItem('token');
                        if (!token) {
                          alert('Please login first');
                          return;
                        }
                        const res = await fetch('/api/bookings', {
                          method: 'POST',
                          headers: {
                            'Content-Type': 'application/json',
                            Authorization: `Bearer ${token}`
                          },
                          body: JSON.stringify({
                            vehicleType: selectedVehicleType,
                            model: vehicle.model,
                            price: vehicle.price,
                            location: vehicle.location
                          })
                        });
                        if (!res.ok) throw new Error('Failed');
                        alert('Booking created');
                      } catch (e) {
                        alert('Failed to create booking');
                      }
                    }}
                    className="mt-2 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors font-semibold"
                  >
                    Book Now
                  </button>
                </div>
              </div>
              
              {/* Live Tracking Section */}
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Distance:</span>
                    <div className="font-semibold">37 km</div>
                  </div>
                  <div>
                    <span className="text-gray-500">Duration:</span>
                    <div className="font-semibold">45 mins</div>
                  </div>
                  <div>
                    <span className="text-gray-500">Route:</span>
                    <div className="font-semibold"> Ring Road</div>
                  </div>
                  <div>
                    <span className="text-gray-500">Safety:</span>
                    <div className="font-semibold text-green-600">Full Controlled</div>
                  </div>
                </div>
                
                {/* Mini Map Placeholder */}
                <div className="mt-3 bg-gray-100 rounded-lg h-32 flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <MapPin className="h-8 w-8 mx-auto mb-2" />
                    <p>Live Map & Route Tracking</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default BookingTracking;