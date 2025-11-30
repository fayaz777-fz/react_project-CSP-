import React from 'react';

interface InfoSectionProps {
  section: string;
}

function InfoSection({ section }: InfoSectionProps) {
  const getContent = () => {
    switch (section) {
      case 'about':
        return {
          title: 'About Transport & Publicity',
          content: [
            'Welcome to the comprehensive Transport and Publicity platform, your one-stop solution for all transportation needs and advertising opportunities.',
            'Our platform integrates cutting-edge technology with traditional transport services to provide seamless experiences for users across India.',
            'We offer vehicle management, traffic monitoring, emergency services, and innovative advertising solutions for businesses.',
            'With real-time tracking, smart traffic management, and 24/7 customer support, we are revolutionizing the transport industry.',
            'Our mission is to make transportation safer, more efficient, and accessible to everyone while creating new opportunities for businesses to reach their target audience.'
          ]
        };
      case 'service':
        return {
          title: 'Our Services',
          content: [
            '🚗 Vehicle Registration & Management - Complete vehicle lifecycle management',
            '📱 Real-time Vehicle Tracking - GPS-enabled monitoring and route optimization',
            '🎯 Digital Advertising Solutions - Strategic ad placements on vehicles and digital platforms',
            '🚨 Emergency Response System - 24/7 emergency services with instant response',
            '📹 Traffic Monitoring - AI-powered traffic violation detection and management',
            '🎫 Challan & Fine Management - Digital challan processing and payment systems',
            '📋 License & Documentation - Complete documentation services for drivers and vehicles',
            '🚌 Public Transport Integration - Seamless integration with public transportation systems'
          ]
        };
      case 'feedback':
        return {
          title: 'We Value Your Feedback',
          content: [
            'Your feedback is crucial for improving our services and ensuring we meet your transportation needs effectively.',
            'Please share your experiences, suggestions, and any issues you may have encountered while using our platform.',
            'We actively review all feedback and implement improvements based on user suggestions.',
            'You can reach us through multiple channels:',
            '📧 Email: feedback@transportpublicity.com',
            '📞 Phone: +91 1800-123-4567 (Toll-free)',
            '💬 Live Chat: Available 24/7 on our platform',
            '📝 Online Form: Submit detailed feedback through our website'
          ]
        };
      case 'contact':
        return {
          title: 'Contact Information',
          content: [
            '📍 Head Office: Transport & Publicity Solutions Pvt. Ltd.',
            'Address: 123, Tech Park, Electronic City, Bangalore - 560100, Karnataka, India',
            '',
            '📞 Customer Support: +91 1800-123-4567 (24/7 Toll-free)',
            '📧 General Inquiries: info@transportpublicity.com',
            '📧 Technical Support: support@transportpublicity.com',
            '📧 Business Partnerships: partners@transportpublicity.com',
            '',
            '🕐 Business Hours: Monday to Friday, 9:00 AM to 6:00 PM IST',
            '🆘 Emergency Support: Available 24/7',
            '',
            '🌐 Website: www.transportpublicity.com',
            '📱 Mobile App: Available on Google Play Store and Apple App Store'
          ]
        };
      default:
        return { title: '', content: [] };
    }
  };

  const { title, content } = getContent();

  return (
    <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20 mt-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">{title}</h2>
      </div>
      
      <div className="space-y-4 text-gray-700 leading-relaxed">
        {content.map((paragraph, index) => (
          <p key={index} className={paragraph.startsWith('�') ? 'font-medium' : ''}>
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
}

export default InfoSection;