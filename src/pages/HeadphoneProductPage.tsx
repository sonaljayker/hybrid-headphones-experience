import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import type { StudioTheme } from '../engine/three/StudioEnvironment';
import { PRODUCT_SPEC_SECTIONS } from '../products/headphones/headphone.config';
import { StoreCatalogSection } from '../products/headphones/StoreCatalogSection';
import { CartDrawer } from '../components/CartDrawer';
import { Navbar } from '../components/layout/Navbar';
import { MobileMenu } from '../components/layout/MobileMenu';
import { Footer } from '../components/layout/Footer';
import { ProductFeatures } from '../components/product/ProductFeatures';
import { ProductGallery } from '../components/product/ProductGallery';
import { ProductReviewsAndFAQ } from '../components/product/ProductReviewsAndFAQ';
import { useCart } from '../store/CartContext';

const HeadphoneExperience = lazy(() =>
  import('../products/headphones/HeadphoneExperience').then((mod) => ({
    default: mod.HeadphoneExperience,
  }))
);

export const HeadphoneProductPage: React.FC = () => {
  const [studioTheme, setStudioTheme] = useState<StudioTheme>('dark');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalCount, openCart } = useCart();

  useEffect(() => {
    document.documentElement.setAttribute('data-studio-theme', studioTheme);
    document.documentElement.classList.toggle('dark', studioTheme === 'dark');
  }, [studioTheme]);

  const isLight = studioTheme === 'light';

  const handleNavigate = useCallback((targetId: string) => {
    if (targetId === 'experience') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isLight ? 'bg-[#f5f5f7] text-[#111216]' : 'bg-[#080808] text-[#ffffff]'
      }`}
    >
      {/* 1. Sticky Responsive Navigation */}
      <Navbar
        studioTheme={studioTheme}
        onToggleTheme={() => setStudioTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        totalCount={totalCount}
        onOpenCart={openCart}
        onNavigate={handleNavigate}
        mobileOpen={mobileMenuOpen}
        onToggleMobile={() => setMobileMenuOpen((prev) => !prev)}
      />

      <MobileMenu
        open={mobileMenuOpen}
        studioTheme={studioTheme}
        onClose={() => setMobileMenuOpen(false)}
        onNavigate={handleNavigate}
      />

      <main>
        {/* 2–7. Hybrid Cinematic + Interactive 3D Experience */}
        <div id="experience">
          <Suspense
            fallback={
              <div
                className={`flex h-screen w-full items-center justify-center ${
                  isLight ? 'bg-[#f4f5f7] text-zinc-600' : 'bg-[#080808] text-zinc-400'
                }`}
              >
                <div className="flex flex-col items-center gap-3">
                  <div className="h-7 w-7 animate-spin rounded-full border-2 border-current border-t-transparent" />
                  <span className="text-xs font-medium uppercase tracking-widest">
                    Initializing HELIOS ONE 3D Studio
                  </span>
                </div>
              </div>
            }
          >
            <HeadphoneExperience studioTheme={studioTheme} />
          </Suspense>
        </div>

        {/* 8. Intelligent Features */}
        <ProductFeatures studioTheme={studioTheme} />

        {/* 9. Product Gallery */}
        <ProductGallery studioTheme={studioTheme} />

        {/* 10. Engineering & Technical Specifications */}
        <section
          id="product-overview"
          className={`relative z-10 px-6 py-[80px] transition-colors duration-200 ${
            isLight
              ? 'bg-[#ffffff] text-[#1d1d1f]'
              : 'bg-[#272729] text-white'
          }`}
        >
          <div className="mx-auto max-w-[980px]">
            <div className="max-w-2xl">
              <p
                className={`text-[14px] font-semibold leading-[1.29] tracking-[-0.224px] ${
                  isLight ? 'text-[#0066cc]' : 'text-[#2997ff]'
                }`}
              >
                HELIOS Engineering &amp; Specifications
              </p>
              <h2 className="apple-display-lg mt-2 text-[34px] sm:text-[40px]">
                Every layer, considered.
              </h2>
              <p
                className={`mt-3 text-[17px] leading-[1.47] tracking-[-0.374px] ${
                  isLight ? 'text-[#333333]' : 'text-[#cccccc]'
                }`}
              >
                Demonstration product profile for HELIOS ONE, powered by the Hybrid Cinematic +
                Interactive 3D Engine.
              </p>
            </div>

            <div className="mt-12 grid gap-[24px] md:grid-cols-2">
              {PRODUCT_SPEC_SECTIONS.map((section) => (
                <article
                  key={section.id}
                  id={section.id}
                  className={`rounded-[18px] border p-[24px] transition ${
                    isLight
                      ? 'border-[#e0e0e0] bg-[#ffffff]'
                      : 'border-white/10 bg-[#252527]'
                  }`}
                >
                  <p
                    className={`text-[11px] font-semibold uppercase tracking-[0.2em] ${
                      isLight ? 'text-blue-600' : 'text-blue-400'
                    }`}
                  >
                    {section.category}
                  </p>
                  <h3
                    className={`mt-2 text-xl font-semibold ${
                      isLight ? 'text-zinc-950' : 'text-white'
                    }`}
                  >
                    {section.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      isLight ? 'text-zinc-600' : 'text-zinc-400'
                    }`}
                  >
                    {section.summary}
                  </p>

                  <dl
                    className={`mt-6 space-y-2.5 border-t pt-4 ${
                      isLight ? 'border-black/10' : 'border-white/10'
                    }`}
                  >
                    {section.details.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center justify-between gap-4 text-xs"
                      >
                        <dt className="text-zinc-500">{item.label}</dt>
                        <dd
                          className={`text-right font-medium ${
                            isLight ? 'text-zinc-900' : 'text-zinc-200'
                          }`}
                        >
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 11. Sample Reviews & FAQ */}
        <ProductReviewsAndFAQ studioTheme={studioTheme} />

        {/* 12. Purchase Section & Lineup */}
        <StoreCatalogSection
          studioTheme={studioTheme}
          onJumpToStudio={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        />
      </main>

      <Footer studioTheme={studioTheme} onNavigate={handleNavigate} />

      <CartDrawer studioTheme={studioTheme} />
    </div>
  );
};
