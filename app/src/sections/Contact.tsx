import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';

const contactInfo = [
  {
    icon: MapPin,
    title: '주소',
    content: '서울특별시 강남구 테헤란로 123',
    subContent: '비즈니스타워 5층',
  },
  {
    icon: Phone,
    title: '전화',
    content: '02-1234-5678',
    subContent: '예약 및 문의',
  },
  {
    icon: Clock,
    title: '영업시간',
    content: '평일: 09:00 - 21:00',
    subContent: '주말: 10:00 - 20:00',
  },
  {
    icon: Mail,
    title: '이메일',
    content: 'contact@business.com',
    subContent: '24시간 이메일 문의',
  },
];

export function Contact() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10 md:mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Contact Us
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
            언제든 <span className="text-primary">연락</span>주세요
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
            궁금한 점이 있으시면 언제든 연락 주세요.
            친절히 답변해 드리겠습니다.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {contactInfo.map((info, index) => (
            <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-5 sm:p-6 text-center">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <info.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
                  {info.title}
                </h3>
                <p className="text-gray-700 text-sm sm:text-base">{info.content}</p>
                <p className="text-gray-500 text-xs sm:text-sm mt-1">{info.subContent}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Map Placeholder */}
        <div className="mt-10 md:mt-12 rounded-2xl overflow-hidden shadow-lg">
          <div className="bg-gray-200 h-[250px] sm:h-[300px] md:h-[400px] flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-10 h-10 sm:w-12 sm:h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500 text-sm sm:text-base">지도 영역</p>
              <p className="text-gray-400 text-xs sm:text-sm mt-1">
                실제 서비스 시 카카오맵/구글맵 연동
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
