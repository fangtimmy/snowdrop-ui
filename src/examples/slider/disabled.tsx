import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack, SliderValue } from '@ui-sdk/react/slider';

export const meta = {
  order: 3,
  label: '禁用',
  note: '保留策略已经定下来的行：拇指不可聚焦、拖不动，读数仍是文字，不用指针位置去猜还剩多少天。',
};

export default function SliderRetentionDisabled() {
  return (
    <Slider defaultValue={60} min={0} max={365} disabled aria-label="审计日志保留" thumbAlignment="edge">
      <div className="spread">
        <span className="field-label">审计日志保留（天）</span>
        <SliderValue />
      </div>
      <SliderControl>
        <SliderTrack><SliderIndicator /></SliderTrack>
        <SliderThumb index={0} aria-label="审计日志保留" />
      </SliderControl>
    </Slider>
  );
}
