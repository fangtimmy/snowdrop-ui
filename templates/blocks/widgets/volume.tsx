import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack, SliderValue } from '@ui-sdk/react/slider';
import { Volume2 } from 'kubai-icons-react/line';

export default function Volume() {
  return (
    <Slider defaultValue={64} min={0} max={100} aria-label="提醒音量" thumbAlignment="edge">
      <div className="spread">
        <span className="row"><Volume2 size={18} trigger="auto" />音量</span>
        <SliderValue />
      </div>
      <SliderControl>
        <SliderTrack><SliderIndicator /></SliderTrack>
        <SliderThumb index={0} aria-label="音量" />
      </SliderControl>
    </Slider>
  );
}
