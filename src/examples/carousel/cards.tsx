import {
  Carousel, CarouselContent, CarouselIndicator, CarouselIndicatorGroup, CarouselItem,
  CarouselNext, CarouselPrevious, CarouselViewport,
} from '@ui-sdk/react/carousel';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const meta = {
  order: 1,
  label: '三张卡片',
  note: '一次一屏，翻页按钮和圆点说的是同一件事；页数变了，按钮还在原位。',
};

const slides = [
  { id: '01', title: '设计系统改版', meta: '林知 · 12 稿' },
  { id: '02', title: '移动端工作台', meta: '陈默 · 8 稿' },
  { id: '03', title: '计费后台', meta: '周野 · 5 稿' },
];

export default function CarouselCards() {
  return (
    <div className="carousel-demo">
      <Carousel aria-label="最近的设计案例" align="start">
        <div className="carousel-stage">
          <CarouselViewport>
            <CarouselContent>
              {slides.map((slide) => (
                <CarouselItem key={slide.id}>
                  <span className="carousel-cover" aria-hidden="true">{slide.id}</span>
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
