import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import type { StudioTheme } from '../../engine/three/StudioEnvironment';

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  angle: string;
  imageSrc: string;
  imageAlt: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'front',
    title: 'Front View',
    caption: 'Symmetrical stainless arch and articulated anodized ear cups in studio rim light.',
    angle: 'Studio Hero',
    imageSrc: '/assets/headphones/gallery/hero-rim.jpg',
    imageAlt: 'HELIOS ONE over-ear wireless headphones illuminated by a circular studio rim light',
  },
  {
    id: 'cushions',
    title: 'Ear Cushions',
    caption: 'Viscoelastic memory foam wrapped in breathable acoustic knit.',
    angle: 'Macro Detail',
    imageSrc: '/assets/headphones/gallery/cushion-macro.jpg',
    imageAlt: 'Close-up macro of HELIOS ONE breathable knit memory-foam ear cushion',
  },
  {
    id: 'headband',
    title: 'Headband',
    caption: 'Tensioned knit canopy paired with stepless telescoping arms.',
    angle: 'Crown Assembly',
    imageSrc: '/assets/headphones/gallery/headband-macro.jpg',
    imageAlt: 'Close-up of HELIOS ONE woven knit headband canopy and metallic arm hinge',
  },
  {
    id: 'exploded',
    title: 'Acoustic Architecture',
    caption: 'Outer anodized shell, acoustic chamber, dynamic driver, and magnetic cushion.',
    angle: 'Exploded View',
    imageSrc: '/assets/headphones/gallery/exploded-layers.jpg',
    imageAlt: 'Exploded view of HELIOS ONE internal acoustic driver, chamber, and ear cushion layers',
  },
  {
    id: 'controls',
    title: 'Controls & USB-C',
    caption: 'Tactile acoustic mode button, status LED, and 24-bit USB-C port.',
    angle: 'Hardware Detail',
    imageSrc: '/assets/headphones/gallery/controls-usbc.jpg',
    imageAlt: 'Close-up of HELIOS ONE tactile mode button, LED indicator, and USB-C port',
  },
  {
    id: 'lifestyle',
    title: 'Travel Case',
    caption: 'Molded ballistic hard-shell case with custom-contoured interior.',
    angle: 'Studio Case',
    imageSrc: '/assets/headphones/gallery/travel-case.jpg',
    imageAlt: 'HELIOS ONE headphones resting inside the molded hard-shell travel case',
  },
];

interface ProductGalleryProps {
  studioTheme: StudioTheme;
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({ studioTheme }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const isLight = studioTheme === 'light';

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section
      id="gallery"
      className={`relative z-10 px-6 py-[80px] transition-colors duration-200 ${
        isLight ? 'bg-[#f5f5f7] text-[#1d1d1f]' : 'bg-[#2a2a2c] text-white'
      }`}
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mx-auto max-w-[980px]">
          <p
            className={`text-[14px] font-semibold leading-[1.29] tracking-[-0.224px] ${
              isLight ? 'text-[#0066cc]' : 'text-[#2997ff]'
            }`}
          >
            Studio Gallery
          </p>
          <h2 className="apple-display-lg mt-2 text-[34px] sm:text-[40px]">
            Every angle, illuminated.
          </h2>
          <p
            className={`mt-3 text-[17px] leading-[1.47] tracking-[-0.374px] ${
              isLight ? 'text-[#333333]' : 'text-[#cccccc]'
            }`}
          >
            Select any studio frame to inspect HELIOS ONE proportions, materials, and details.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-[980px] gap-[24px] sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Inspect ${item.title}`}
              className={`apple-btn-active group overflow-hidden rounded-[18px] border text-left transition ${
                isLight ? 'border-[#e0e0e0] bg-[#ffffff]' : 'border-white/10 bg-[#252527]'
              }`}
            >
              <div className="relative h-52 w-full overflow-hidden bg-[#000000]">
                <img
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  loading="lazy"
                  className="apple-product-shadow h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 rounded-full bg-[#d2d2d7]/65 p-2 text-[#1d1d1f] opacity-0 backdrop-blur-md transition group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
                <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                  {item.angle}
                </span>
              </div>

              <div className="p-[24px]">
                <h3 className="text-[17px] font-semibold leading-[1.24] tracking-[-0.374px]">
                  {item.title}
                </h3>
                <p
                  className={`mt-1.5 text-[14px] leading-[1.43] tracking-[-0.224px] ${
                    isLight ? 'text-[#333333]' : 'text-[#cccccc]'
                  }`}
                >
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeItem.title} preview`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <div
            className={`relative w-full max-w-3xl rounded-[18px] border p-6 ${
              isLight
                ? 'border-[#e0e0e0] bg-[#ffffff] text-[#1d1d1f]'
                : 'border-white/15 bg-[#272729] text-white'
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p
                  className={`text-[12px] font-semibold uppercase tracking-[0.14em] ${
                    isLight ? 'text-[#0066cc]' : 'text-[#2997ff]'
                  }`}
                >
                  {activeItem.angle}
                </p>
                <h3 className="text-[21px] font-semibold">{activeItem.title}</h3>
              </div>
              <button
                type="button"
                aria-label="Close gallery preview"
                onClick={() => setActiveIndex(null)}
                className="apple-btn-active flex h-[44px] w-[44px] items-center justify-center rounded-full bg-[#d2d2d7]/65 text-[#1d1d1f]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 overflow-hidden rounded-[8px] bg-[#000000]">
              <img
                src={activeItem.imageSrc}
                alt={activeItem.imageAlt}
                className="apple-product-shadow max-h-[60vh] w-full object-contain"
              />
            </div>

            <div className="mt-5 flex items-center justify-between gap-4">
              <p
                className={`text-[14px] leading-[1.43] ${
                  isLight ? 'text-[#333333]' : 'text-[#cccccc]'
                }`}
              >
                {activeItem.caption}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                    )
                  }
                  className="apple-btn-active flex h-[44px] w-[44px] items-center justify-center rounded-full bg-[#d2d2d7]/65 text-[#1d1d1f]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() => setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length)}
                  className="apple-btn-active flex h-[44px] w-[44px] items-center justify-center rounded-full bg-[#d2d2d7]/65 text-[#1d1d1f]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
