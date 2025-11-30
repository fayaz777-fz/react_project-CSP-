import React, { useState } from 'react';
import { Shield, FileText, CreditCard, X } from 'lucide-react';

function VerificationServices() {
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const handleSectionClick = (section: string) => {
    setActiveSection(activeSection === section ? null : section);
  };

  const services = [
    {
      key: 'tollgate',
      title: 'TOLLGATE VERIFICATION',
      icon: Shield,
      bgImage: 'https://blog.planview.com/wp-content/uploads/2018/10/The-Power-of-the-Project-Tollgate.jpg'
    },
    {
      key: 'certificate',
      title: 'VEHICLE CERTIFICATES',
      icon: FileText,
      bgImage: 'https://mtbd.net/assets/uploads/smart-toll-solution-bd.jpg'
    },
    {
      key: 'license',
      title: 'LICENSE',
      icon: CreditCard,
      bgImage: 'https://tse1.mm.bing.net/th/id/OIP.seskoq_mHnG-fWEo0RvPkAHaEK?pid=Api&P=0&h=180'
    }
  ];

  const getTollgateData = () => ({
    recentTollgate: 'Electronic City Toll Plaza',
    lastJourney: 'Bangalore to Chennai - Jan 25, 2024',
    currentLocation: 'Hosur Road, KM 45',
    tollgatesVisited: [
      { name: 'Electronic City Toll', time: '10:30 AM', amount: '₹85' },
      { name: 'Attibele Toll', time: '11:15 AM', amount: '₹45' },
      { name: 'Krishnagiri Toll', time: '12:45 PM', amount: '₹65' }
    ]
  });

  const getCertificateData = () => ({
    rcCertificate: 'Valid until Dec 2025',
    insurance: 'ICICI Lombard - Valid until Mar 2024',
    pollution: 'Valid until Jun 2024',
    purchaseDetails: {
      date: 'Jan 15, 2020',
      dealer: 'Premium Motors Pvt Ltd',
      amount: '₹8,50,000'
    }
  });

  const getLicenseData = () => ({
    licenseNumber: 'KA-0220110012345',
    issueDate: 'Feb 10, 2015',
    expiryDate: 'Feb 10, 2035',
    category: 'Light Motor Vehicle',
    llrApproved: 'Yes - Jan 20, 2015'
  });

  return (
    <>
      <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            🔒 VERIFICATION SERVICES
          </h2>
          <p className="text-gray-600">Secure and reliable verification services</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <button
                key={service.key}
                onClick={() => handleSectionClick(service.key)}
                className={`relative overflow-hidden bg-white rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border-2 hover:border-blue-500 ${
                  activeSection === service.key ? 'border-blue-500 ring-4 ring-blue-200' : 'border-gray-200'
                }`}
                style={{
                  backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('${service.bgImage}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  minHeight: '200px'
                }}
              >
                <div className="relative z-10 p-6 h-full flex flex-col justify-center items-center text-white">
                  <IconComponent className="h-12 w-12 mb-4" />
                  <h3 className="text-lg font-bold text-center">{service.title}</h3>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Inline Content Display */}
      {activeSection && (
        <div className="mt-8 bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-gray-800">
              {activeSection === 'tollgate' && 'Tollgate Verification'}
              {activeSection === 'certificate' && 'Vehicle Certificates'}
              {activeSection === 'license' && 'License Information'}
            </h3>
            <button
              onClick={() => setActiveSection(null)}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {activeSection === 'tollgate' && (
            <div className="space-y-6">
              {(() => {
                const data = getTollgateData();
                return (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <strong className="text-blue-800">Recent Tollgate:</strong>
                        <div className="text-gray-700">{data.recentTollgate}</div>
                      </div>
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <strong className="text-blue-800">Last Journey:</strong>
                        <div className="text-gray-700">{data.lastJourney}</div>
                      </div>
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <strong className="text-blue-800">Current Location:</strong>
                        <div className="text-gray-700">{data.currentLocation}</div>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold mb-4 text-gray-800">Tollgates Visited Today:</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {data.tollgatesVisited.map((toll, index) => (
                          <div key={index} className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-xl border border-green-200">
                            <div className="flex justify-between items-center mb-2">
                              <span className="font-semibold text-gray-800">{toll.name}</span>
                              <span className="text-green-600 font-bold">{toll.amount}</span>
                            </div>
                            <div className="text-sm text-gray-600">{toll.time}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          )}

          {activeSection === 'certificate' && (
            <div className="space-y-6">
              {(() => {
                const data = getCertificateData();
                return (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                        <strong className="text-green-800 text-lg">RC Certificate</strong>
                        <div className="text-gray-700 mt-2">{data.rcCertificate}</div>
                      </div>
                      <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
                        <strong className="text-blue-800 text-lg">Insurance</strong>
                        <div className="text-gray-700 mt-2">{data.insurance}</div>
                      </div>
                      <div className="bg-yellow-50 p-6 rounded-xl border border-yellow-200">
                        <strong className="text-yellow-800 text-lg">Pollution Certificate</strong>
                        <div className="text-gray-700 mt-2">{data.pollution}</div>
                      </div>
                    </div>
                    <div className="bg-gray-50 p-6 rounded-xl">
                      <h4 className="text-xl font-semibold mb-4 text-gray-800">Purchase Details:</h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <strong className="text-gray-800">Date:</strong>
                          <div className="text-gray-600">{data.purchaseDetails.date}</div>
                        </div>
                        <div>
                          <strong className="text-gray-800">Dealer:</strong>
                          <div className="text-gray-600">{data.purchaseDetails.dealer}</div>
                        </div>
                        <div>
                          <strong className="text-gray-800">Amount:</strong>
                          <div className="text-gray-600">{data.purchaseDetails.amount}</div>
                        </div>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          )}

          {activeSection === 'license' && (
            <div className="space-y-6">
              {(() => {
                const data = getLicenseData();
                return (
                  <div className="space-y-6">
                    <div className="bg-gray-50 p-6 rounded-xl text-center">
                      <strong className="text-gray-800 text-xl">License Number:</strong>
                      <div className="text-2xl font-bold text-blue-600 mt-2">{data.licenseNumber}</div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-blue-50 p-6 rounded-xl">
                        <strong className="text-blue-800 text-lg">Issue Date:</strong>
                        <div className="text-gray-700 text-xl mt-2">{data.issueDate}</div>
                      </div>
                      <div className="bg-red-50 p-6 rounded-xl">
                        <strong className="text-red-800 text-lg">Expiry Date:</strong>
                        <div className="text-gray-700 text-xl mt-2">{data.expiryDate}</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-purple-50 p-6 rounded-xl">
                        <strong className="text-purple-800 text-lg">Category:</strong>
                        <div className="text-gray-700 mt-2">{data.category}</div>
                      </div>
                      <div className="bg-green-50 p-6 rounded-xl">
                        <strong className="text-green-800 text-lg">LLR Approved:</strong>
                        <div className="text-gray-700 mt-2">{data.llrApproved}</div>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}
        </div>
      )}
    </>
  );
}

export default VerificationServices;