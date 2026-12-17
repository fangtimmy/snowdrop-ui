import {
  Carousel, CarouselContent, CarouselIndicator, CarouselIndicatorGroup, CarouselItem,
  CarouselNext, CarouselPlayToggle, CarouselPrevious, CarouselViewport,
} from '@ui-sdk/react/carousel';
import { ChevronLeft, ChevronRight } from 'kubai-icons-react/line';

export const meta = {
  order: 2,
  label: '自动播放',
  note: '六秒一页，悬停或按暂停就停住；停下来以后翻页按钮照样能用。',
};

const slides = [
  { id: '01', title: '设计系统改版', meta: '林知 · 12 稿' },
  { id: '02', title: '移动端工作台', meta: '陈默 · 8 稿' },
  { id: '03', title: '计费后台', meta: '周野 · 5 稿' },
];

export default function CarouselAutoplay() {
  return (
    <div className="carousel-demo">
      <Carousel aria-label="本周精选" align="start" defaultPlaying interval={6000}>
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
          <CarouselPrevious aria-label="上一张"><ChevronLeft trigger="auto" /></CarouselPrevious>
          <CarouselNext aria-label="下一张"><ChevronRight trigger="auto" /></CarouselNext>
        </div>
        <div className="carousel-bar">
          <CarouselIndicatorGroup aria-label="选择卡片">
            {slides.map((slide) => (
              <CarouselIndicator key={slide.id} aria-label={`第 ${slide.id} 张`} />
            ))}
          </CarouselIndicatorGroup>
          <CarouselPlayToggle>
            {(state) => (state.playing ? '暂停自动播放' : '继续自动播放')}
          </CarouselPlayToggle>
        </div>
      </Carousel>
    </div>
  );
}
