import { Users, Building2, Package, Palette, UtensilsCrossed, ArrowRight } from 'lucide-react';

interface ServicesProps {
  onNavigate: (page: string) => void;
}

const services = [
  {
    id: 'private-tour',
    icon: Users,
    title: 'Private Tour',
    description: 'Expert guides carefully design itineraries and routes for individual, family, and friend trips.',
    color: 'bg-blue-500/20 text-blue-400',
  },
  {
    id: 'group-tour',
    icon: Building2,
    title: 'Group Tour',
    description: 'Professional group programs tailored for corporate events, workshops, and VIP hospitality.',
    color: 'bg-amber-500/20 text-amber-400',
  },
  {
    id: 'package-tour',
    icon: Package,
    title: 'Package Tour',
    description: 'Discover popular Korea tour packages at more reasonable prices.',
    color: 'bg-blue-600/20 text-blue-400',
  },
  {
    id: 'cultural-experience',
    icon: Palette,
    title: 'Cultural Experience',
    description: 'Experience various Korean cultures firsthand including hanbok, traditional crafts, and K-culture.',
    color: 'bg-amber-500/20 text-amber-400',
  },
  {
    id: 'culinary-tour',
    icon: UtensilsCrossed,
    title: 'Culinary Tour',
    description: 'From traditional Korean cuisine to modern fusion dishes, a gastronomic journey.',
    color: 'bg-blue-600/20 text-blue-400',
  },
];

export function Services({ onNavigate }: ServicesProps) {
  return (
    <section id="services" className="py-20 md:py-32 bg-[#1a1a1a]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            COCOTRIP <span className="text-gray-400">Custom Services</span>
          </h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-[#252525] rounded-2xl p-6 md:p-8 border border-gray-800 hover:border-gray-700 transition-all duration-300 group"
            >
              {/* Icon */}
              <div className={`w-14 h-14 rounded-xl ${service.color} flex items-center justify-center mb-6`}>
                <service.icon className="w-7 h-7" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-white mb-3">
                {service.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Learn More Button */}
              <button
                onClick={() => onNavigate('booking')}
                className="flex items-center text-amber-500 hover:text-amber-400 text-sm font-medium transition-colors group/btn"
              >
                Learn More
                <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
