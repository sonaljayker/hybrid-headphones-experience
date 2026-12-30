import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HybridAnimationController } from '../core/HybridAnimationController';

gsap.registerPlugin(ScrollTrigger);

export interface ScrollTimelineOptions {
  triggerElement: HTMLElement;
  controller: HybridAnimationController;
}

/**
 * Connects GSAP ScrollTrigger + native scroll fallback to the central HybridAnimationController.
 * Supports forward & reverse scrolling, interruption, and clean disposal.
 */
export function attachScrollTimeline({
  triggerElement,
  controller,
}: ScrollTimelineOptions): () => void {
  const computeNativeProgress = () => {
    const rect = triggerElement.getBoundingClientRect();
    const maxScroll = Math.max(1, triggerElement.scrollHeight - window.innerHeight);
    const scrolled = Math.max(0, Math.min(maxScroll, -rect.top));
    return scrolled / maxScroll;
  };

  const st = ScrollTrigger.create({
    trigger: triggerElement,
    start: 'top top',
    end: 'bottom bottom',
    scrub: 0.4,
    onUpdate: (self) => {
      controller.setScrollProgress(self.progress);
    },
  });

  const handleScroll = () => {
    controller.setScrollProgress(computeNativeProgress());
  };

  const handleResize = () => {
    ScrollTrigger.refresh();
    controller.setScrollProgress(computeNativeProgress());
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('resize', handleResize);
  ScrollTrigger.refresh();

  return () => {
    window.removeEventListener('scroll', handleScroll);
    window.removeEventListener('resize', handleResize);
    st.kill();
  };
}

/**
 * Smoothly scrolls the page to a normalized progress [0..1] within the scroll container.
 */
export function scrollToProgress(triggerElement: HTMLElement, targetProgress: number): void {
  const clamped = Math.max(0, Math.min(1, targetProgress));
  const rect = triggerElement.getBoundingClientRect();
  const scrollTop = window.scrollY || window.pageYOffset;
  const elementTop = rect.top + scrollTop;
  const maxScroll = Math.max(1, triggerElement.scrollHeight - window.innerHeight);
  const targetY = elementTop + clamped * maxScroll;

  window.scrollTo({
    top: targetY,
    behavior: 'smooth',
  });
}
