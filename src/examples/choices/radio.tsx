export const meta = {
  order: 2,
  label: '单选',
  note: '单选项下面可以带一句说明；同组只有一个能被选中。',
};

const densities = [
  { value: 'comfortable', label: '舒适', hint: '默认行高，适合阅读。' },
  { value: 'compact', label: '紧凑', hint: '一屏显示更多条目。' },
  { value: 'detailed', label: '详细', hint: '显示摘要和更新时间。' },
];

export default function ChoicesRadio() {
  return (
    <div className="choice-stack">
      {densities.map((density) => (
        <label className="choice" key={density.value}>
          <input
            className="radio"
            type="radio"
            name="density"
            value={density.value}
            defaultChecked={density.value === 'comfortable'}
          />
          <span>
            {density.label}
            <span className="choice-hint">{density.hint}</span>
          </span>
        </label>
      ))}
    </div>
  );
}
