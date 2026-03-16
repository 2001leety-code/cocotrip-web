import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Textarea } from '@/components/ui/textarea';
import { Calendar as CalendarIcon, Clock, ArrowLeft, Check, Users, Building2, Package, Palette, UtensilsCrossed } from 'lucide-react';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface BookingProps {
  onNavigate: (page: string) => void;
}

const services = [
  { id: 'private-tour', name: 'Private Tour', price: 'From 300,000 KRW', duration: '4-8 hours', icon: Users },
  { id: 'group-tour', name: 'Group Tour', price: 'From 500,000 KRW', duration: '4-8 hours', icon: Building2 },
  { id: 'package-tour', name: 'Package Tour', price: 'From 800,000 KRW', duration: '1-7 days', icon: Package },
  { id: 'cultural-experience', name: 'Cultural Experience', price: 'From 150,000 KRW', duration: '2-4 hours', icon: Palette },
  { id: 'culinary-tour', name: 'Culinary Tour', price: 'From 200,000 KRW', duration: '3-5 hours', icon: UtensilsCrossed },
];

const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '13:00', '13:30', '14:00', '14:30', '15:00',
  '15:30', '16:00', '16:30', '17:00', '17:30', '18:00',
];

export function Booking({ onNavigate }: BookingProps) {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState('');
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    guests: '2',
    notes: '',
  });

  const handleServiceSelect = (serviceId: string) => {
    setSelectedService(serviceId);
  };

  const handleNext = () => {
    if (step === 1 && !selectedService) {
      toast.error('Please select a service');
      return;
    }
    if (step === 2 && (!date || !time)) {
      toast.error('Please select date and time');
      return;
    }
    if (step === 3) {
      if (!formData.name || !formData.phone) {
        toast.error('Please fill in required information');
        return;
      }
    }
    setStep(step + 1);
  };

  const handleBack = () => {
    if (step === 1) {
      onNavigate('home');
    } else {
      setStep(step - 1);
    }
  };

  const handleSubmit = () => {
    toast.success('Reservation completed! We will send you a confirmation email.');
    setTimeout(() => {
      onNavigate('home');
    }, 2000);
  };

  const selectedServiceData = services.find(s => s.id === selectedService);

  return (
    <div className="min-h-screen bg-[#1a1a1a] pt-20 md:pt-24 pb-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6 md:mb-8">
          <button
            onClick={handleBack}
            className="flex items-center text-gray-400 hover:text-white mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </button>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
            Book Your Experience
          </h1>
          <p className="text-gray-400 mt-2 text-sm sm:text-base">
            Select your preferred service and schedule.
          </p>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-between mb-6 md:mb-8">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center">
              <div
                className={cn(
                  'w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-colors',
                  step >= s
                    ? 'bg-amber-500 text-white'
                    : 'bg-gray-700 text-gray-400'
                )}
              >
                {step > s ? <Check className="w-4 h-4 sm:w-5 sm:h-5" /> : s}
              </div>
              {s < 4 && (
                <div
                  className={cn(
                    'w-8 sm:w-16 md:w-24 h-1 mx-1 sm:mx-2 transition-colors',
                    step > s ? 'bg-amber-500' : 'bg-gray-700'
                  )}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <Card className="shadow-lg bg-[#252525] border-gray-800">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg sm:text-xl text-white">
              {step === 1 && 'Select Service'}
              {step === 2 && 'Select Date & Time'}
              {step === 3 && 'Your Information'}
              {step === 4 && 'Confirm Booking'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* Step 1: Service Selection */}
            {step === 1 && (
              <div className="grid grid-cols-1 gap-3">
                {services.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => handleServiceSelect(service.id)}
                    className={cn(
                      'p-4 sm:p-5 rounded-xl border-2 text-left transition-all flex items-center',
                      selectedService === service.id
                        ? 'border-amber-500 bg-amber-500/10'
                        : 'border-gray-700 hover:border-gray-600'
                    )}
                  >
                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gray-800 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                      <service.icon className="w-6 h-6 sm:w-7 sm:h-7 text-amber-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-white text-sm sm:text-base">{service.name}</h3>
                      <p className="text-amber-500 font-medium text-sm mt-1">{service.price}</p>
                      <p className="text-gray-500 text-xs sm:text-sm mt-0.5">{service.duration}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* Step 2: Date & Time */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <Label className="text-sm sm:text-base mb-2 block text-gray-300">Select Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left font-normal bg-[#1a1a1a] border-gray-700 text-white hover:bg-gray-800"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4 text-amber-500" />
                        {date ? (
                          format(date, 'PPP', { locale: ko })
                        ) : (
                          <span className="text-gray-400">Choose a date</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 bg-[#252525] border-gray-700" align="start">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        disabled={(date) => date < new Date()}
                        initialFocus
                        className="bg-[#252525] text-white"
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div>
                  <Label className="text-sm sm:text-base mb-2 block text-gray-300">Select Time</Label>
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        onClick={() => setTime(slot)}
                        className={cn(
                          'py-2 px-1 sm:px-2 rounded-lg text-xs sm:text-sm font-medium transition-colors',
                          time === slot
                            ? 'bg-amber-500 text-white'
                            : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                        )}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Personal Info */}
            {step === 3 && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name" className="text-sm sm:text-base text-gray-300">Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    className="mt-1 bg-[#1a1a1a] border-gray-700 text-white placeholder:text-gray-500"
                  />
                </div>
                <div>
                  <Label htmlFor="phone" className="text-sm sm:text-base text-gray-300">Phone *</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+82 10-0000-0000"
                    className="mt-1 bg-[#1a1a1a] border-gray-700 text-white placeholder:text-gray-500"
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="text-sm sm:text-base text-gray-300">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your@email.com"
                    className="mt-1 bg-[#1a1a1a] border-gray-700 text-white placeholder:text-gray-500"
                  />
                </div>
                <div>
                  <Label htmlFor="guests" className="text-sm sm:text-base text-gray-300">Number of Guests</Label>
                  <Input
                    id="guests"
                    type="number"
                    min="1"
                    max="20"
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    className="mt-1 bg-[#1a1a1a] border-gray-700 text-white"
                  />
                </div>
                <div>
                  <Label htmlFor="notes" className="text-sm sm:text-base text-gray-300">Special Requests</Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Any special requests or notes..."
                    className="mt-1 bg-[#1a1a1a] border-gray-700 text-white placeholder:text-gray-500"
                    rows={3}
                  />
                </div>
              </div>
            )}

            {/* Step 4: Confirmation */}
            {step === 4 && (
              <div className="space-y-4">
                <div className="bg-[#1a1a1a] p-4 rounded-lg border border-gray-700">
                  <h3 className="font-semibold text-white mb-3">Booking Details</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Service</span>
                      <span className="font-medium text-white">{selectedServiceData?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Price</span>
                      <span className="font-medium text-amber-500">{selectedServiceData?.price}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Date</span>
                      <span className="font-medium text-white">
                        {date && format(date, 'PPP', { locale: ko })}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Time</span>
                      <span className="font-medium text-white">{time}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Guests</span>
                      <span className="font-medium text-white">{formData.guests} people</span>
                    </div>
                  </div>
                </div>

                <div className="bg-[#1a1a1a] p-4 rounded-lg border border-gray-700">
                  <h3 className="font-semibold text-white mb-3">Contact Information</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Name</span>
                      <span className="font-medium text-white">{formData.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Phone</span>
                      <span className="font-medium text-white">{formData.phone}</span>
                    </div>
                    {formData.email && (
                      <div className="flex justify-between">
                        <span className="text-gray-400">Email</span>
                        <span className="font-medium text-white">{formData.email}</span>
                      </div>
                    )}
                    {formData.notes && (
                      <div className="pt-2">
                        <span className="text-gray-400 block mb-1">Special Requests</span>
                        <span className="text-sm text-gray-300">{formData.notes}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-6 pt-4 border-t border-gray-700">
              <Button 
                variant="outline" 
                onClick={handleBack}
                className="bg-transparent border-gray-600 text-gray-300 hover:bg-gray-800"
              >
                {step === 1 ? 'Cancel' : 'Back'}
              </Button>
              {step < 4 ? (
                <Button 
                  onClick={handleNext}
                  className="bg-amber-500 hover:bg-amber-600 text-white"
                >
                  Next
                </Button>
              ) : (
                <Button 
                  onClick={handleSubmit} 
                  className="bg-green-600 hover:bg-green-700 text-white"
                >
                  Complete Booking
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
