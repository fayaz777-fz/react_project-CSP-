import React from 'react';

function About() {
  const paragraphs = [
    'Welcome to the comprehensive Transport and Publicity platform, your one-stop solution for all transportation needs and advertising opportunities.',
    'Our platform integrates cutting-edge technology with traditional transport services to provide seamless experiences for users across India.',
    'We offer vehicle management, traffic monitoring, emergency services, and innovative advertising solutions for businesses.',
    'With real-time tracking, smart traffic management, and 24/7 customer support, we are revolutionizing the transport industry.',
    'Our mission is to make transportation safer, more efficient, and accessible to everyone while creating new opportunities for businesses to reach their target audience.'
  ];

  return (
    <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20 mt-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">About Transport & Publicity</h2>
      </div>
      <div className="space-y-4 text-gray-700 leading-relaxed">
        {paragraphs.map((text, idx) => (
          <p key={idx}>{text}</p>
        ))}
      </div>
    </div>
  );
}

export default About;




