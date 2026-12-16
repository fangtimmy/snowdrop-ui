export const meta = {
  order: 1,
  label: '变体',
  note: '默认、描边、纯文字、实底是同一条徽标的四种表面，只换 data-variant。',
};

export default function BadgeVariants() {
  return (
    <div className="row">
      <span className="badge">草稿</span>
      <span className="badge" data-variant="outline">描边</span>
      <span className="badge" data-variant="ghost">纯文字</span>
      <span className="badge" data-variant="solid">实底</span>
    </div>
  );
}
