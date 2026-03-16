import { useState } from 'react';
import { MobileOptimizedImage } from '@/components/MobileOptimizedImage';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { X } from 'lucide-react';

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80',
    mobileSrc: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=300&q=80',
    alt: '서비스 이미지 1',
    category: 'interior',
  },
  {
    src: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=600&q=80',
    mobileSrc: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=300&q=80',
    alt: '서비스 이미지 2',
    category: 'service',
  },
  {
    src: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=600&q=80',
    mobileSrc: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=300&q=80',
    alt: '서비스 이미지 3',
    category: 'product',
  },
  {
    src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80',
    mobileSrc: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=300&q=80',
    alt: '서비스 이미지 4',
    category: 'interior',
  },
  {
    src: 'https://images.unsplash.com/photo-1519500099198-fd81846b8f03?w=600&q=80',
    mobileSrc: 'https://images.unsplash.com/photo-1519500099198-fd81846b8f03?w=300&q=80',
    alt: '서비스 이미지 5',
    category: 'service',
  },
  {
    src: 'https://images.unsplash.com/photo-1519415943484-9fa1873496d4?w=600&q=80',
    mobileSrc: 'https://images.unsplash.com/photo-1519415943484-9fa1873496d4?w=300&q=80',
    alt: '서비스 이미지 6',
    category: 'product',
  },
];

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { label: '전체', value: 'all' },
    { label: '인테리어', value: 'interior' },
    { label: '서비스', value: 'service' },
    { label: '제품', value: 'product' },
  ];

  const filteredImages = activeFilter === 'all'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeFilter);

  return (
    <section id="gallery" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10 md:mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Gallery
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
            우리의 <span className="text-primary">작품</span>을 감상핫 보세요
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
            고객님들께 제공한 서비스와 공간의 모습을 확인해 보세요.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-8 md:mb-10">
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeFilter === filter.value
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
          {filteredImages.map((image, index) => (
            <div
              key={index}
              className="group relative aspect-square overflow-hidden rounded-xl cursor-pointer"
              onClick={() => setSelectedImage(image.src)}
            >
              <MobileOptimizedImage
                src={image.src}
                mobileSrc={image.mobileSrc}
                alt={image.alt}
                className="w-full h-full transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-medium">
                  자세히 보기
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="max-w-[95vw] max-h-[95vh] p-0 bg-black/90 border-0">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-50 text-white hover:text-gray-300"
            >
              <X className="w-8 h-8" />
            </button>
            {selectedImage && (
              <img
                src={selectedImage}
                alt="Gallery preview"
                className="w-full h-full object-contain max-h-[90vh]"
              />
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
