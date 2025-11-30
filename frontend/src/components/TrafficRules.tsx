import React, { useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';

function TrafficRules() {
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const handleSectionClick = (section: string) => {
    setActiveSection(activeSection === section ? null : section);
  };

  const trafficRules = [
    {
      key: 'school_zone',
      title: 'SCHOOL ZONE',
      image: 'https://thumbs.dreamstime.com/z/slow-down-school-zones-warning-poster-drivers-close-up-view-two-school-kids-yellow-road-sign-slow-down-school-242089551.jpg',
      rules: [
        'Maximum speed limit: 25 km/h during school hours',
        'No honking in school zones',
        'Complete stop for school buses with stop sign',
        'Extra caution for children crossing',
        'Fine: ₹2000 for violations'
      ]
    },
    {
      key: 'speed_limit',
      title: 'SPEED LIMIT',
      image: 'https://s.driving-tests.org/wp-content/uploads/2020/03/shutterstock_173964668.jpg',
      rules: [
        'City roads: 50 km/h maximum',
        'Highways: 100 km/h for cars, 80 km/h for trucks',
        'Residential areas: 30 km/h',
        'Speed cameras monitor violations',
        'Fine: ₹1000-5000 based on excess speed'
      ]
    },
    {
      key: 'traffic_signals',
      title: 'TRAFFIC SIGNALS',
      image: 'https://www.carparts.com/blog/wp-content/uploads/2022/11/multiple-stoplights-visible-1536x1075.jpg',
      rules: [
        'Red means complete stop behind the line',
        'Yellow means prepare to stop',
        'Green means proceed with caution',
        'No right turn on red unless signage permits',
        'Fine: ₹2000 for signal jumping'
      ]
    },
    {
      key: 'junction_road',
      title: 'JUNCTION ROAD',
      image: 'https://www.unimelb.edu.au/__data/assets/image/0013/4003204/Intersection.jpg',
      rules: [
        'Give way to traffic on main road',
        'Use indicators before turning',
        'Check blind spots before merging',
        'Maintain safe following distance',
        'Fine: ₹500-1000 for improper junction behavior'
      ]
    },
    {
      key: 'no_parking',
      title: 'NO PARKING ZONE',
      image: 'https://static.epermittest.com/media/filer_public_thumbnails/filer_public/17/e0/17e0b6dc-571d-46b8-a21a-9eb6c48153c3/parking-restrictions.jpg__1920x0_q100_subsampling-2_upscale.jpg',
      rules: [
        'No parking within 15m of traffic signals',
        'No parking on main roads during peak hours',
        'Emergency vehicles need clear access',
        'Use designated parking areas only',
        'Fine: ₹200-500 for illegal parking'
      ]
    },
    {
      key: 'go_slow',
      title: 'GO SLOW ZONE',
      image: 'https://www.shutterstock.com/image-photo/go-slow-sign-board-on-260nw-2203383411.jpg',
      rules: [
        'Reduce speed to 20 km/h or less',
        'Common near hospitals, schools, construction',
        'Watch for pedestrians and cyclists',
        'Maintain extra following distance',
        'Fine: ₹1000 for not slowing down'
      ]
    }
  ];

  return (
    <>
      <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4 flex items-center justify-center">
            🚦 TRAFFIC RULES & ROAD SIGNS
          </h2>
          <p className="text-gray-600">Stay safe and follow traffic regulations</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trafficRules.map((rule) => (
            <button
              key={rule.key}
              onClick={() => handleSectionClick(rule.key)}
              className={`group relative overflow-hidden bg-white rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border-2 hover:border-orange-500 ${
                activeSection === rule.key ? 'border-orange-500 ring-4 ring-orange-200' : 'border-gray-200'
              }`}
            >
              <div className="aspect-w-16 aspect-h-10">
                <img
                  src={rule.image}
                  alt={rule.title}
                  className="w-full h-40 object-cover"
                />
              </div>
              <div className="p-4 bg-gradient-to-r from-orange-500 to-red-600 text-white">
                <h3 className="text-lg font-bold text-center flex items-center justify-center">
                  <AlertTriangle className="h-5 w-5 mr-2" />
                  {rule.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Inline Content Display */}
      {activeSection && (
        <div className="mt-8 bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-orange-600">
              {trafficRules.find(r => r.key === activeSection)?.title}
            </h3>
            <button
              onClick={() => setActiveSection(null)}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {(() => {
            const rule = trafficRules.find(r => r.key === activeSection);
            if (!rule) return null;
            
            return (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <img
                    src={rule.image}
                    alt={rule.title}
                    className="w-full h-64 object-cover rounded-xl shadow-lg"
                  />
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-4 text-orange-600">Rules & Regulations:</h4>
                  <div className="space-y-3">
                    {rule.rules.map((ruleText, index) => (
                      <div key={index} className="flex items-start bg-orange-50 p-3 rounded-lg">
                        <span className="text-orange-500 mr-3 text-lg">•</span>
                        <span className="text-gray-700">{ruleText}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </>
  );
}

export default TrafficRules;