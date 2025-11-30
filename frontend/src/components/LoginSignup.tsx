import React, { useState } from 'react';
import { User, Phone, Calendar, CreditCard, LogIn, UserPlus } from 'lucide-react';

interface UserData {
  name: string;
  phone: string;
  age: string;
  aadhaar: string;
}

interface LoginSignupProps {
  onLogin: (user: UserData) => void;
}

function LoginSignup({ onLogin }: LoginSignupProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState<UserData>({
    name: '',
    phone: '',
    age: '',
    aadhaar: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    // ✅ Restrict input lengths
    if (name === 'phone' && value.length > 10) return;
    if (name === 'aadhaar' && value.length > 12) return;
    if (name === 'age' && value.length > 3) return;

    // ✅ Only allow digits for number fields
    if ((name === 'phone' || name === 'aadhaar' || name === 'age') && !/^\d*$/.test(value)) {
      return;
    }

    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Shared validation
    if (formData.phone.length !== 10) {
      alert('Phone number must be exactly 10 digits');
      return;
    }
    if (formData.aadhaar.length !== 12) {
      alert('Aadhaar number must be exactly 12 digits');
      return;
    }

    // Additional validation for signup only
    if (!isLogin) {
      if (!formData.name.trim()) {
        alert('Please enter your full name');
        return;
      }
      const ageNum = Number(formData.age);
      if (!ageNum || ageNum < 1 || ageNum > 120) {
        alert('Please enter a valid age (1-120)');
        return;
      }
    }

    try {
      if (isLogin) {
        // Separate login: backend expects phone + password
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            phone: formData.phone,
            password: `${formData.phone}-${formData.aadhaar}`
          })
        });

        if (!res.ok) {
          let msg = 'Login failed. Please try again.';
          try {
            const data = await res.json();
            if (data?.message) msg = data.message;
          } catch {}
          throw new Error(msg);
        }

        const data = await res.json();
        localStorage.setItem('token', data.token);
        const userFromApi = data.user || {};
        onLogin({
          name: userFromApi.name || formData.name,
          phone: formData.phone,
          age: String(userFromApi.age ?? formData.age ?? ''),
          aadhaar: formData.aadhaar
        });
      } else {
        // Signup / upsert
        const res = await fetch('/api/auth/register-or-login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: formData.name,
            phone: formData.phone,
            age: Number(formData.age),
            aadhaar: formData.aadhaar
          })
        });

        if (!res.ok) {
          let msg = 'Sign up failed. Please try again.';
          try {
            const data = await res.json();
            if (data?.message) msg = data.message;
          } catch {}
          throw new Error(msg);
        }

        const data = await res.json();
        localStorage.setItem('token', data.token);
        const userFromApi = data.user || {};
        onLogin({
          name: userFromApi.name || formData.name,
          phone: userFromApi.phone || formData.phone,
          age: String(userFromApi.age ?? formData.age ?? ''),
          aadhaar: formData.aadhaar
        });
      }
    } catch (err) {
      console.error(err);
      alert(err instanceof Error ? err.message : (isLogin ? 'Login failed. Please try again.' : 'Sign up failed. Please try again.'));
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20">
      <div className="text-center mb-6">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
          <User className="h-8 w-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          {isLogin ? 'Login' : 'Sign Up'}
        </h2>
        <p className="text-gray-600">Access your transport services</p>
      </div>

      {/* Toggle Buttons */}
      <div className="flex mb-6 bg-gray-100 rounded-lg p-1">
        <button
          type="button"
          onClick={() => setIsLogin(true)}
          className={`flex-1 py-2 px-4 rounded-md font-medium transition-all duration-300 ${
            isLogin ? 'bg-blue-600 text-white shadow-md' : 'text-gray-600 hover:text-blue-600'
          }`}
        >
          <LogIn className="h-4 w-4 inline mr-2" />
          Login
        </button>
        <button
          type="button"
          onClick={() => setIsLogin(false)}
          className={`flex-1 py-2 px-4 rounded-md font-medium transition-all duration-300 ${
            !isLogin ? 'bg-blue-600 text-white shadow-md' : 'text-gray-600 hover:text-blue-600'
          }`}
        >
          <UserPlus className="h-4 w-4 inline mr-2" />
          Sign Up
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {!isLogin && (
          <div className="relative">
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleInputChange}
              required={!isLogin}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/80"
            />
          </div>
        )}

        <div className="relative">
          <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number (10 digits)"
            value={formData.phone}
            onChange={handleInputChange}
            required
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/80"
          />
        </div>

        {!isLogin && (
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="number"
              name="age"
              placeholder="Age (max 3 digits)"
              value={formData.age}
              onChange={handleInputChange}
              required={!isLogin}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/80"
            />
          </div>
        )}

        <div className="relative">
          <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            name="aadhaar"
            placeholder="Aadhaar Number (12 digits)"
            value={formData.aadhaar}
            onChange={handleInputChange}
            required
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/80"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          {isLogin ? 'Login' : 'Sign Up'}
        </button>
      </form>

      <div className="mt-6 text-center">
        <p className="text-gray-600 text-sm">
          By continuing, you agree to our Terms & Privacy Policy
        </p>
      </div>
    </div>
  );
}

export default LoginSignup;
