// src/components/3d/Product360Viewer.tsx
// Industry-Standard 360° Image Spin Viewer (Like Amazon/Flipkart)
// Lightweight, mobile-friendly, and requires NO expensive AI processing.

'use client';

import { useState, useRef, useEffect } from 'react';

interface Product360ViewerProps {
  images: string[]; // Array of 12-24 images taken at different angles
  productName: string;
}

export default function Product360Viewer({ images, productName }: Product360ViewerProps) {
  // If there's only 1 image or no images, fall back to a standard image display
  if (!images || images.length < 2) {
    return (
      <div className="w-full aspect-square bg-gray-100 rounded-2xl overflow-hidden border border-gray-200 flex items-center justify-center">
        {images[0] ? (
          <img src={images[0]} alt={productName} className="w-full h-full object-cover" />
        ) : (
          <span className="text-gray-400">No image available</span>
        )}
      </div>
    );
  }

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-rotate slowly when not interacting (optional, adds premium feel)
  useEffect(() => {
    if (isDragging) return;
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 3000); // Rotate every 3 seconds
    return () => clearInterval(interval);
  }, [isDragging, images.length]);

  const handleMouseDown = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDragging(true);
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    setStartX(clientX);
  };

  const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return;
    
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const diff = startX - clientX;
    
    // Sensitivity: Change image every 30 pixels of drag
    if (Math.abs(diff) > 30) {
      if (diff > 0) {
        // Dragged left, go to next image
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
      } else {
        // Dragged right, go to previous image
        setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
      }
      setStartX(clientX); // Reset start position for continuous dragging
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div className="relative w-full aspect-square bg-gray-50 rounded-2xl overflow-hidden border border-gray-200 group">
      {/* 360 Badge */}
      <div className="absolute top-4 left-4 z-10 bg-black/70 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-2 shadow-lg">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
        360° View
      </div>

      {/* Interactive Image Container */}
      <div
        ref={containerRef}
        className="w-full h-full cursor-grab active:cursor-grabbing select-none"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleMouseDown}
        onTouchMove={handleMouseMove}
        onTouchEnd={handleMouseUp}
      >
        <img
          src={images[currentImageIndex]}
          alt={`${productName} - Angle ${currentImageIndex + 1}`}
          className="w-full h-full object-cover transition-opacity duration-150"
          draggable={false} // Prevent native image dragging
        />
      </div>

      {/* Drag Hint Overlay (fades out after first interaction) */}
      {!isDragging && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-semibold px-4 py-2 rounded-full shadow-lg border border-gray-200 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          👆 Drag to rotate
        </div>
      )}

      {/* Image Counter / Progress Dots */}
      <div className="absolute bottom-4 right-4 flex gap-1.5">
        {images.slice(0, 8).map((_, idx) => ( // Show max 8 dots to keep UI clean
          <div
            key={idx}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === currentImageIndex % 8 ? 'w-6 bg-emerald-600' : 'w-1.5 bg-gray-300'
            }`}
          />
        ))}
        {images.length > 8 && (
          <span className="text-[10px] font-bold text-gray-500 flex items-center">+{images.length - 8}</span>
        )}
      </div>
    </div>
  );
}