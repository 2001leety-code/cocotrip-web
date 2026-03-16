import { MobileOptimizedImage } from '@/components/MobileOptimizedImage';
import { Award, Users, Clock, Heart } from 'lucide-react';

const stats = [
  { icon: Award, label: '업계 경험', value: '10+' },
  { icon: Users, label: '만족 고객', value: '5000+' },
  { icon: Clock, label: '운영 시간', value: '24/7' },
  { icon: Heart, label: '재방문률', value: '95%' },
];

export function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <MobileOptimizedImage
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"
                mobileSrc="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80"
                tabletSrc="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80"
                alt="About us"
                className="w-full h-[300px] sm:h-[400px] lg:h-[500px]"
                priority
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-primary text-white p-4 sm:p-6 rounded-xl shadow-lg">
              <p className="text-2xl sm:text-3xl font-bold">10+</p>
              <p className="text-xs sm:text-sm text-white/80">년의 전문성</p>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              About Us
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4 md:mb-6">
              최고의 서비스로
              <br />
              <span className="text-primary">고객 만족</span>을 약속합니다
            </h2>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6">
              저희는 10년 이상의 경험을 바탕으로 최고 품질의 서비스를 제공하고 있습니다.
              전문가 팀이 항상 고객님의 필요에 맞는 맞춤형 솔루션을 제공합니다.
            </p>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-8">
              편안한 분위기와 세심한 배려로 여러분의 특별한 순간을 더욱 빛나게 만들어 드립니다.
              지금 바로 예약하고 차원이 다른 경험을 느껴 보세요.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <div key={index} className="text-center p-3 sm:p-4 bg-gray-50 rounded-lg">
                  <stat.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary mx-auto mb-2" />
                  <p className="text-xl sm:text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-xs text-gray-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
