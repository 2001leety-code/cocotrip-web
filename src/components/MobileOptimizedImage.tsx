import { useState, useEffect } from 'react';

interface MobileOptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  mobileSrc?: string;
  tabletSrc?: string;
  priority?: boolean;
}

export function MobileOptimizedImage({
  src,
  alt,
  className = '',
  mobileSrc,
  tabletSrc,
  priority = false,
}: MobileOptimizedImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const updateImageSrc = () => {
      const width = window.innerWidth;
      if (width < 640 && mobileSrc) {
        setCurrentSrc(mobileSrc);
      } else if (width < 1024 && tabletSrc) {
        setCurrentSrc(tabletSrc);
      } else {
        setCurrentSrc(src);
      }
    };

    updateImageSrc();
    window.addEventListener('resize', updateImageSrc);
    return () => window.removeEventListener('resize', updateImageSrc);
  }, [src, mobileSrc, tabletSrc]);

  const handleLoad = () => {
    setIsLoaded(true);
  };

  const handleError = () => {
    setHasError(true);
    setIsLoaded(true);
  };

  if (hasError) {
    return (
      <div className={`bg-gray-200 flex items-center justify-center ${className}`}>
        <span className="text-gray-400 text-sm">이미지를 불러올 수 없습니다</span>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={`${className} ${isLoaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-300`}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      onLoad={handleLoad}
      onError={handleError}
      style={{
        objectFit: 'cover',
        objectPosition: 'center',
        maxWidth: '100%',
        height: 'auto',
      }}
    />
  );
}
