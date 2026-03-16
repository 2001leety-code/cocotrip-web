import { Instagram, Facebook, Youtube, Twitter } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: '홈', page: 'home' },
    { label: '소개', page: 'home', section: 'about' },
    { label: '서비스', page: 'home', section: 'services' },
    { label: '예약하기', page: 'booking' },
  ];

  const handleLinkClick = (page: string, section?: string) => {
    onNavigate(page);
    if (section) {
      setTimeout(() => {
        const element = document.getElementById(section);
        element?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <h3 className="text-xl sm:text-2xl font-bold mb-4">브랜드명</h3>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-6 max-w-md">
              최고의 서비스와 편안한 분위기에서 잊지 못할 경험을 만들어 드립니다.
              고객 만족을 최우선으로 생각하는 저희와 함께하세요.
            </p>
            {/* Social Links */}
            <div className="flex space-x-4">
              {[Instagram, Facebook, Youtube, Twitter].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-9 h-9 sm:w-10 sm:h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
                >
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base sm:text-lg font-semibold mb-4">바로가기</h4>
            <ul className="space-y-2 sm:space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => handleLinkClick(link.page, link.section)}
                    className="text-gray-400 hover:text-white transition-colors text-sm sm:text-base"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-base sm:text-lg font-semibold mb-4">연락처</h4>
            <ul className="space-y-2 sm:space-y-3 text-gray-400 text-sm sm:text-base">
              <li>서울특별시 강남구 테헤란로 123</li>
              <li>02-1234-5678</li>
              <li>contact@business.com</li>
              <li className="pt-2">
                <span className="text-gray-500 text-xs sm:text-sm block">
                  평일: 09:00 - 21:00
                </span>
                <span className="text-gray-500 text-xs sm:text-sm block">
                  주말: 10:00 - 20:00
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-10 md:mt-12 pt-6 md:pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-xs sm:text-sm text-center sm:text-left">
              © {currentYear} 브랜드명. All rights reserved.
            </p>
            <div className="flex space-x-4 sm:space-x-6 text-xs sm:text-sm">
              <button className="text-gray-500 hover:text-white transition-colors">
                개인정보처리방침
              </button>
              <button className="text-gray-500 hover:text-white transition-colors">
                이용약관
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
