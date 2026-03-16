import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Textarea } from '@/components/ui/textarea';
import { Calendar as CalendarIcon, Clock, ArrowLeft, Check, Scissors, Sparkles, Star } from 'lucide-react';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface BookingProps {
  onNavigate: (page: string) => void;
}

const services = [
  { id: 'service-a', name: '프리미엄 서비스 A', price: '50,000원', duration: '1시간', icon: Scissors },
  { id: 'service-b', name: '프리미엄 서비스 B', price: '80,000원', duration: '1.5시간', icon: Sparkles },
  { id: 'service-c', name: '프리미엄 서비스 C', price: '30,000원', duration: '30분', icon: Clock },
  { id: 'vip', name: 'VIP 패키지', price: '150,000원', duration: '3시간', icon: Star },
];

const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '13:00', '13:30', '14:00', '14:30', '15:00',
  '15:30', '16:00', '16:30', '17:00', '17:30', '18:00',
  '18:30', '19:00', '19:30', '20:00',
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
    notes: '',
  });

  const handleServiceSelect = (serviceId: string) => {
    setSelectedService(serviceId);
  };

  const handleNext = () => {
    if (step === 1 && !selectedService) {
      toast.error('서비스를 선택해주세요');
      return;
    }
    if (step === 2 && (!date || !time)) {
      toast.error('날짜와 시간을 선택해주세요');
      return;
    }
    if (step === 3) {
      if (!formData.name || !formData.phone) {
        toast.error('필수 정보를 입력해주세요');
        return;
      }
    }
    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const selectedServiceData = services.find(s => s.id === selectedService);

  const handleSubmit = () => {
    const serviceID = 'service_cocotripkr';
    const templateID = 'template_fcxgsif';
    const publicKey = 'f8sVlXUDk2UMg3K7W';

    const templateParams = {
        service_name: selectedServiceData?.name,
        booking_date: date ? format(date, 'PPP', { locale: ko }) : 'not selected',
        booking_time: time,
        user_name: formData.name,
        user_phone: formData.phone,
        user_email: formData.email,
        user_notes: formData.notes,
    };

    emailjs.send(serviceID, templateID, templateParams, publicKey)
      .then((response) => {
        console.log('SUCCESS!', response.status, response.text);
        toast.success('예약이 완료되었습니다! 확인 이메일을 발송했습니다.');
        setTimeout(() => {
          onNavigate('home');
        }, 2000);
      }, (err) => {
        console.log('FAILED...', err);
        toast.error('예약 처리 중 오류가 발생했습니다. 다시 시도해주세요.');
      });
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20 md:pt-24 pb-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6 md:mb-8">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            돌아가기
          </button>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
            예약하기
          </h1>
          <p className="text-gray-600 mt-2 text-sm sm:text-base">
            원하시는 서비스와 날짜를 선택해주세요.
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
                    ? 'bg-primary text-white'
                    : 'bg-gray-200 text-gray-500'
                )}
              >
                {step > s ? <Check className="w-4 h-4 sm:w-5 sm:h-5" /> : s}
              </div>
              {s < 4 && (
                <div
                  className={cn(
                    'w-8 sm:w-16 md:w-24 h-1 mx-1 sm:mx-2 transition-colors',
                    step > s ? 'bg-primary' : 'bg-gray-200'
                  )}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <Card className="shadow-lg">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg sm:text-xl">
              {step === 1 && '서비스 선택'}
              {step === 2 && '날짜 및 시간 선택'}
              {step === 3 && '정보 입력'}
              {step === 4 && '예약 확인'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* Step 1: Service Selection */}
            {step === 1 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {services.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => handleServiceSelect(service.id)}
                    className={cn(
                      'p-4 sm:p-5 rounded-xl border-2 text-left transition-all',
                      selectedService === service.id
                        ? 'border-primary bg-primary/5'
                        : 'border-gray-200 hover:border-gray-300'
                    )}
                  >
                    <div className="flex items-start">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                        <service.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 text-sm sm:text-base">{service.name}</h3>
                        <p className="text-primary font-medium text-sm mt-1">{service.price}</p>
                        <p className="text-gray-500 text-xs sm:text-sm mt-0.5">{service.duration}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* Step 2: Date & Time */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <Label className="text-sm sm:text-base mb-2 block">날짜 선택</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left font-normal"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? (
                          format(date, 'PPP', { locale: ko })
                        ) : (
                          <span>날짜를 선택하세요</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        disabled={(date) => date < new Date()}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div>
                  <Label className="text-sm sm:text-base mb-2 block">시간 선택</Label>
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        onClick={() => setTime(slot)}
                        className={cn(
                          'py-2 px-1 sm:px-2 rounded-lg text-xs sm:text-sm font-medium transition-colors',
                          time === slot
                            ? 'bg-primary text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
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
                  <Label htmlFor="name" className="text-sm sm:text-base">이름 *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="이름을 입력하세요"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="phone" className="text-sm sm:text-base">전화번호 *</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="010-0000-0000"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="text-sm sm:text-base">이메일</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="email@example.com"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="notes" className="text-sm sm:text-base">요청사항</Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="특별한 요청사항이 있으시면 적어주세요"
                    className="mt-1"
                    rows={3}
                  />
                </div>
              </div>
            )}

            {/* Step 4: Confirmation */}
            {step === 4 && (
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-900 mb-3">예약 정보</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">서비스</span>
                      <span className="font-medium">{selectedServiceData?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">가격</span>
                      <span className="font-medium">{selectedServiceData?.price}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">날짜</span>
                      <span className="font-medium">
                        {date && format(date, 'PPP', { locale: ko })}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">시간</span>
                      <span className="font-medium">{time}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-900 mb-3">예약자 정보</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">이름</span>
                      <span className="font-medium">{formData.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">전화번호</span>
                      <span className="font-medium">{formData.phone}</span>
                    </div>
                    {formData.email && (
                      <div className="flex justify-between">
                        <span className="text-gray-500">이메일</span>
                        <span className="font-medium">{formData.email}</span>
                      </div>
                    )}
                    {formData.notes && (
                      <div className="pt-2">
                        <span className="text-gray-500 block mb-1">요청사항</span>
                        <span className="text-sm">{formData.notes}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-6 pt-4 border-t">
              {step > 1 ? (
                <Button variant="outline" onClick={handleBack}>
                  이전
                </Button>
              ) : (
                <div />
              )}
              {step < 4 ? (
                <Button onClick={handleNext}>
                  다음
                </Button>
              ) : (
                <Button onClick={handleSubmit} className="bg-green-600 hover:bg-green-700">
                  예약 완료
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
