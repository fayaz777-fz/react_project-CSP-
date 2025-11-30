import React from 'react';

interface SelectedVehicle {
  type: string;
  name: string;
}

interface VehicleSelectionProps {
  selectedVehicle: SelectedVehicle | null;
  setSelectedVehicle: (vehicle: SelectedVehicle) => void;
}

function VehicleSelection({ selectedVehicle, setSelectedVehicle }: VehicleSelectionProps) {
  const vehicles = [
    { 
      type: 'bike', 
      name: 'BIKE', 
      image: 'https://imgd.aeplcdn.com/1280x720/n/cw/ec/51186/yamaha-fz-left-front-three-quarter0.jpeg?wm=2&q=75'
    },
    { 
      type: 'car', 
      name: 'CAR', 
      image: 'https://expatliving.sg/wp-content/uploads/2019/04/buying-car-in-singapore.jpg'
    },
    { 
      type: 'lorry', 
      name: 'LORRY', 
      image: 'https://cvimg1.cardekho.com/news/14748c32e9.jpg'
    },
    { 
      type: 'trolly', 
      name: 'TROLLY', 
      image: 'https://www.autobics.com/wp-content/uploads/2022/05/2022-Tata-Ace-EV-Speed-Range.jpg'
    },
    { 
      type: 'bus', 
      name: 'BUS', 
      image: 'https://youmedia-cdn.leeds-list.com/wp-content/uploads/2022/09/15154919/first-bus-apr-2022-ellie-hodgson-24-copy.jpg'
    },
    { 
      type: 'mini_truck', 
      name: 'MINI TRUCK', 
      image: 'https://img.freepik.com/premium-photo/truck-containers_835197-7050.jpg'
    }
  ];

  return (
    <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          🚗 SELECT THE VEHICLE PARTICULAR TYPE
        </h2>
        <p className="text-gray-600 text-lg">Choose your vehicle type to continue</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {vehicles.map((vehicle) => (
          <button
            key={vehicle.type}
            onClick={() => setSelectedVehicle(vehicle)}
            className={`group relative overflow-hidden rounded-2xl border-2 transition-all duration-300 hover:scale-105 hover:shadow-xl ${
              selectedVehicle?.type === vehicle.type
                ? 'border-green-500 bg-green-50'
                : 'border-gray-200 bg-white hover:border-blue-500'
            }`}
          >
            <div className="p-4">
              <img
                src={vehicle.image}
                alt={vehicle.name}
                loading="lazy"
                decoding="async"
                className="w-full h-56 object-cover object-center rounded-xl"
              />
            </div>
            <div className={`p-4 ${
              selectedVehicle?.type === vehicle.type 
                ? 'bg-green-500 text-white' 
                : 'bg-gray-50 group-hover:bg-blue-50'
            }`}>
              <h3 className="text-xl font-bold text-center">{vehicle.name}</h3>
            </div>
            {selectedVehicle?.type === vehicle.type && (
              <div className="absolute top-2 right-2 bg-green-500 text-white rounded-full p-2">
                <span className="text-sm font-bold">✓</span>
              </div>
            )}
          </button>
        ))}
      </div>

      {selectedVehicle && (
        <div className="mt-8 text-center">
          <div className="inline-block bg-green-500 text-white px-8 py-3 rounded-full font-bold text-lg shadow-lg">
            Selected: {selectedVehicle.name}
          </div>
        </div>
      )}
    </div>
  );
}

export default VehicleSelection;