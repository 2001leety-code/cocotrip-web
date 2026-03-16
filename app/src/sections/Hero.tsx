import { Button } from '@/components/ui/button';
import { ArrowRight, Calendar } from 'lucide-react';

interface HeroProps {
  onNavigate: (page: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Mobile Optimization */}
      <div className="absolute inset-0">
        <picture>
          {/* Mobile */}
          <source
            media="(max-width: 640px)"
            srcSet="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=640&q=80"
          />
          {/* Tablet */}
          <source
            media="(max-width: 1024px)"
            srcSet="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1024&q=80"
          />
          {/* Desktop */}
          <img
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1920&q=80"
            alt="Hero background"
            className="w-full h-full object-cover"
            loading="eager"
          />
        </picture>
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 leading-tight">
          특별한 순간을
          <br />
          <span className="text-primary-foreground">더욱 특별하게</span>
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-white/90 mb-6 md:mb-8 max-w-2xl mx-auto px-4">
          최고의 서비스와 편안한 분위기에서
          <br className="hidden sm:block" />
          잊지 못할 경험을 만들어 드립니다
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <Button
            size="lg"
            onClick={() => onNavigate('booking')}
            className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg"
          >
            <Calendar className="w-5 h-5 mr-2" />
            지금 예약하기
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => {
              const element = document.getElementById('about');
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-gray-900 px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg"
          >
            더 알아보기
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  );
}
