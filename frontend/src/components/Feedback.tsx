import React, { useState } from 'react';

function Feedback() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [details, setDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!details.trim()) {
      alert('Please write your feedback.');
      return;
    }
    try {
      setSubmitting(true);
      const token = localStorage.getItem('token');
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify({ name, phone, location: location || 'N/A', message: details, category: 'general' })
      });
      if (!res.ok) throw new Error('Failed to send feedback');
      alert('Thank you for your feedback!');
      setName(''); setPhone(''); setLocation(''); setDetails('');
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to send feedback');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20 mt-8">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">Feedback</h2>
        <p className="text-gray-600">Share your experience and suggestions</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input className="w-full border border-gray-300 rounded-lg px-4 py-3" placeholder="Your Name (optional)" value={name} onChange={e => setName(e.target.value)} />
        <input className="w-full border border-gray-300 rounded-lg px-4 py-3" placeholder="Phone (optional)" value={phone} onChange={e => setPhone(e.target.value)} />
        <input className="w-full border border-gray-300 rounded-lg px-4 py-3" placeholder="Location (optional)" value={location} onChange={e => setLocation(e.target.value)} />
        <textarea className="w-full border border-gray-300 rounded-lg px-4 py-3 min-h-[120px]" placeholder="Write your feedback (required)" value={details} onChange={e => setDetails(e.target.value)} required />
        <button disabled={submitting} type="submit" className={`w-full ${submitting ? 'opacity-70' : ''} bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors`}>
          {submitting ? 'Sending...' : 'Send Feedback'}
        </button>
      </form>
    </div>
  );
}

export default Feedback;


