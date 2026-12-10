import React, { useRef, useState } from 'react';

interface MobileSnapRowProps {
  itemCount: number;
  desktopGridClass: string;
  ariaLabel: string;
  children: React.ReactNode;
}

/**
 * Trên màn hình điện thoại (< 768px): hiển thị dạng trượt ngang mượt (snap-x snap-mandatory)
 * hé lộ mép thẻ kế tiếp (~82% chiều rộng) kèm dấu chấm điều hướng đồng bộ.
 * Trên máy tính bảng / desktop (>= 768px): tự chuyển về lưới Grid chuẩn.
 */
export const MobileSnapRow: React.FC<MobileSnapRowProps> = ({
  itemCount,
  desktopGridClass,
  ariaLabel,
  children,
}) => {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el || itemCount <= 1) return;
    const firstChild = el.firstElementChild as HTMLElement | null;
    const step = firstChild ? firstChild.offsetWidth + 16 : el.clientWidth * 0.82;
    if (step <= 0) return;
    const idx = Math.round(el.scrollLeft / step);
    setActiveIndex(Math.max(0, Math.min(itemCount - 1, idx)));
  };

  const scrollToIndex = (index: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const target = el.children[index] as HTMLElement | undefined;
    if (target) {
      el.scrollTo({
        left: target.offsetLeft - 16,
        behavior: 'smooth',
      });
    }
    setActiveIndex(index);
  };

  return (
    <div>
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        aria-label={ariaLabel}
        className={`flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-4 px-4 pb-3 no-scrollbar md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:grid ${desktopGridClass}`}
      >
        {children}
      </div>

      {/* Dấu chấm điều hướng chỉ hiển thị trên Mobile (< 768px) */}
      {itemCount > 1 && (
        <div className="mt-2 flex items-center justify-center gap-2 md:hidden" role="tablist" aria-label={`Chuyển thẻ ${ariaLabel}`}>
          {Array.from({ length: itemCount }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={activeIndex === idx}
              aria-label={`Xem mục ${idx + 1}`}
              onClick={() => scrollToIndex(idx)}
              className="flex h-6 items-center justify-center px-1"
            >
              <span
                className={`block h-2 rounded-full transition-all duration-300 ${
                  activeIndex === idx
                    ? 'w-6 bg-[#F97316]'
                    : 'w-2 bg-slate-300 dark:bg-slate-600'
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
