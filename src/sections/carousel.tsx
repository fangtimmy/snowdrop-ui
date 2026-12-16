import {
  Carousel, CarouselContent, CarouselIndicator, CarouselIndicatorGroup, CarouselItem,
  CarouselNext, CarouselPlayToggle, CarouselPrevious, CarouselViewport,
} from '@ui-sdk/react/carousel';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Demo, Snippet } from './parts';

/** The `carousel` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'carousel',
  group: '结构',
  order: 34,
  title: '轮播',
  note: '一次一屏、按页切换的一组同权重内容；和标签页的区别是它能被拖着走，页数多也保持同一位置。',
};

const slides = [
  { id: '01', title: '设计系统改版', meta: '林知 · 12 稿' },
  { id: '02', title: '移动端工作台', meta: '陈默 · 8 稿' },
  { id: '03', title: '计费后台', meta: '周野 · 5 稿' },
] as const;

export default function Demo_carousel() {
  return (
    <>
          <Demo label="三张卡片">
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
          </Demo>
          <Demo label="自动播放 · 可以停">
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
                  <CarouselPrevious aria-label="上一张"><ChevronLeft aria-hidden="true" /></CarouselPrevious>
                  <CarouselNext aria-label="下一张"><ChevronRight aria-hidden="true" /></CarouselNext>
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
          </Demo>
          <Snippet code={`import {
  Carousel, CarouselContent, CarouselIndicator, CarouselIndicatorGroup,
  CarouselItem, CarouselNext, CarouselPrevious, CarouselViewport,
} from "@ui-sdk/react/carousel";

export const RecentWork = () => (
  <Carousel aria-label="最近的设计案例">
    <CarouselViewport>
      <CarouselContent>
        <CarouselItem>设计系统改版</CarouselItem>
        <CarouselItem>移动端工作台</CarouselItem>
      </CarouselContent>
    </CarouselViewport>
    <CarouselPrevious aria-label="上一张">上一张</CarouselPrevious>
    <CarouselNext aria-label="下一张">下一张</CarouselNext>
    <CarouselIndicatorGroup aria-label="选择卡片">
      <CarouselIndicator aria-label="第 1 张" />
      <CarouselIndicator aria-label="第 2 张" />
    </CarouselIndicatorGroup>
  </Carousel>
);`} />
        
    </>
  );
}
