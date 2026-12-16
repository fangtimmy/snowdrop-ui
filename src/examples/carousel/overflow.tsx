import {
  Carousel, CarouselContent, CarouselIndicator, CarouselIndicatorGroup, CarouselItem,
  CarouselNext, CarouselPrevious, CarouselViewport,
} from '@ui-sdk/react/carousel';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const meta = {
  order: 3,
  label: '窄屏',
  note: '窄容器里一屏一张，翻页钮和指示点都留在可视区内；四张卡片停在第 2 张。',
};

// A carousel in a phone-width column, not across the page.
const column = { inlineSize: '100%', maxInlineSize: '20rem' };

const slides = [
  { id: '01', title: '手册改版', meta: '林知 · 12 稿' },
  { id: '02', title: '发布面板', meta: '陈默 · 8 稿' },
  { id: '03', title: '审计日志', meta: '周野 · 5 稿' },
  { id: '04', title: '成员目录', meta: '吴桐 · 3 稿' },
];

export default function CarouselOverflow() {
  return (
    <div style={column}>
      <Carousel aria-label="窄屏下的最近案例" align="start" defaultPage={2}>
        <div className="carousel-stage">
          <CarouselViewport>
            <CarouselContent>
              {slides.map((slide) => (
                <CarouselItem key={slide.id}>
                  <span className="carousel-cover" aria-hidden="true">
                    {/* A slide's min-content is its cover's tallest line, and the row asks
                        for the sum: at --text-3xl four ids want ~440px and this 320 column
                        would overflow, so the id keeps hint size. */}
                    <span className="field-hint">{slide.id}</span>
                  </span>
                  <p className="carousel-caption">{slide.title}</p>
                  <p className="field-hint">{slide.meta}</p>
                </CarouselItem>
              ))}
            </CarouselContent>
          </CarouselViewport>
          <CarouselPrevious aria-label="上一张"><ChevronLeft aria-hidden="true" /></CarouselPrevious>
          <CarouselNext aria-label="下一张"><ChevronRight aria-hidden="true" /></CarouselNext>
        </div>
        <div className="carousel-bar">
          <CarouselIndicatorGroup aria-label="选择卡片">
            {slides.map((slide) => (
              <CarouselIndicator key={slide.id} aria-label={`第 ${slide.id} 张`} />
            ))}
          </CarouselIndicatorGroup>
        </div>
      </Carousel>
    </div>
  );
}
