import { Card, CardContent } from '@/components/ui/card';
import { Scissors, Sparkles, Clock, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ServicesProps {
  onNavigate: (page: string) => void;
}

const services = [
  {
    icon: Scissors,
    title: '프리미엄 서비스 A',
    description: '전문가의 섬세한 손길로 완성하는 최고급 서비스입니다.',
    price: '50,000원~',
    duration: '1시간',
  },
  {
    icon: Sparkles,
    title: '프리미엄 서비스 B',
    description: '특별한 날을 위한 맞춤형 서비스를 제공합니다.',
    price: '80,000원~',
    duration: '1.5시간',
  },
  {
    icon: Clock,
    title: '프리미엄 서비스 C',
    description: '시간이 부족하신 분들을 위한 익스프레스 서비스.',
    price: '30,000원~',
    duration: '30분',
  },
  {
    icon: Star,
    title: 'VIP 패키지',
    description: '모든 서비스를 포함한 특별한 VIP 패키지입니다.',
    price: '150,000원~',
    duration: '3시간',
  },
];

export function Services({ onNavigate }: ServicesProps) {
  return (
    <section id="services" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Our Services
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
            다양한 서비스를
            <span className="text-primary"> 경험</span>핫 보세요
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
            고객님의 필요에 맞는 다양한 서비스를 준비했습니다.
            각 서비스별 자세한 내용은 예약 시 안내해 드립니다.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 border-0 shadow-md overflow-hidden"
            >
              <CardContent className="p-5 sm:p-6">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <service.icon className="w-6 h-6 sm:w-7 sm:h-7 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {service.description}
                </p>
                <div className="flex items-center justify-between text-sm mb-4">
                  <span className="text-primary font-semibold">{service.price}</span>
                  <span className="text-gray-400 flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {service.duration}
                  </span>
                </div>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => onNavigate('booking')}
                >
                  예약하기
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
