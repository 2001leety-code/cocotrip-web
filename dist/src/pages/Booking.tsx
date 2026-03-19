import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Globe2, Phone, Calendar, Users, MapPin, Mail, MessageSquare } from 'lucide-react';

const languages = [
  { code: 'ko', label: '한국어' },
  { code: 'en', label: 'English' },
  { code: 'zh', label: '中文' },
  { code: 'ja', label: '日本語' },
];

export default function Booking() {
  const navigate = useNavigate();
  const [activeLang, setActiveLang] = useState('ko');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    countryCode: '+82',
    phone: '',
    date: '',
    people: '1',
    destination: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Send data to server
    console.log(formData);
    alert('예약이 완료되었습니다.');
    navigate('/');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-black/50 relative flex items-center justify-center p-4 sm:p-6 lg:p-8">
      {/* Background Image */}
      <div 
        className="fixed inset-0 z-[-1] bg-cover bg-center"
        style={{ backgroundImage: 'url(/hero-seoul-real.jpg)' }}
      />
      <div className="fixed inset-0 z-[-1] bg-black/60 backdrop-blur-sm" />

      {/* Modal Container */}
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl overflow-hidden relative z-10 animate-in fade-in zoom-in duration-300">
        {/* Header */}
        <div className="bg-[#0f3460] px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Tour Booking</h2>
          <button 
            onClick={() => navigate('/')}
            className="text-white/80 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {/* Language Tabs */}
          <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
            <Globe2 className="w-5 h-5 text-gray-400 shrink-0" />
            {languages.map(lang => (
              <button
                key={lang.code}
                onClick={() => setActiveLang(lang.code)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  activeLang === lang.code
                    ? 'bg-[#c0b283] text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Name */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Name</label>
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full pl-4 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0f3460] focus:border-transparent transition-all outline-none"
                    placeholder="John Doe"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Email</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="w-5 h-5 text-gray-400" />
                  </div>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0f3460] focus:border-transparent transition-all outline-none"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              {/* Phone */}
              <div className="space-y-2 sm:col-span-2">
                <label className="text-sm font-medium text-gray-700">Phone Number</label>
                <div className="flex gap-2">
                  <div className="relative w-32 shrink-0">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Phone className="w-4 h-4 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      name="countryCode"
                      value={formData.countryCode}
                      onChange={handleChange}
                      className="w-full pl-9 pr-3 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0f3460] focus:border-transparent transition-all outline-none"
                      placeholder="+82"
                    />
                  </div>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0f3460] focus:border-transparent transition-all outline-none"
                    placeholder="10-1234-5678"
                  />
                </div>
              </div>

              {/* Date */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Tour Date</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Calendar className="w-5 h-5 text-gray-400" />
                  </div>
                  <input
                    type="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0f3460] focus:border-transparent transition-all outline-none"
                  />
                </div>
              </div>

              {/* People */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Number of People</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Users className="w-5 h-5 text-gray-400" />
                  </div>
                  <select
                    name="people"
                    value={formData.people}
                    onChange={handleChange}
                    className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0f3460] focus:border-transparent transition-all outline-none appearance-none"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, '9+'].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Person' : 'People'}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Destination */}
              <div className="space-y-2 sm:col-span-2">
                <label className="text-sm font-medium text-gray-700">Preferred Destination</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <MapPin className="w-5 h-5 text-gray-400" />
                  </div>
                  <select
                    name="destination"
                    required
                    value={formData.destination}
                    onChange={handleChange}
                    className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0f3460] focus:border-transparent transition-all outline-none appearance-none"
                  >
                    <option value="" disabled>Select a destination</option>
                    <option value="seoul">Seoul</option>
                    <option value="busan">Busan</option>
                    <option value="gyeongju">Gyeongju</option>
                    <option value="jeju">Jeju Island</option>
                    <option value="other">Other / Not sure yet</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div className="space-y-2 sm:col-span-2">
                <label className="text-sm font-medium text-gray-700">Additional Requests</label>
                <div className="relative">
                  <div className="absolute top-3 left-4 pointer-events-none">
                    <MessageSquare className="w-5 h-5 text-gray-400" />
                  </div>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0f3460] focus:border-transparent transition-all outline-none resize-none"
                    placeholder="Any specific places you want to visit or dietary requirements?"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full bg-[#0f3460] text-white py-4 rounded-xl font-medium text-lg hover:bg-[#0f3460]/90 transition-colors shadow-lg shadow-[#0f3460]/20"
              >
                Book Now
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
