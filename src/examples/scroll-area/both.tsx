import {
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from '@ui-sdk/react/scroll-area';

export const meta = {
  order: 4,
  label: '双向滚动',
  note: '横向查看各端，纵向查看组件；只有还有内容的边缘才会渐隐。',
};

const platforms = ['桌面网页', '移动网页', '桌面客户端', '移动客户端', '手册预览', '设计稿'];
const components = ['按钮', '开关', '滑块', '选择器', '日期选择', '菜单', '对话框', '工具栏', '滚动区', '可拖拽分栏'];
const cell = { minInlineSize: '9rem', paddingInline: 'var(--space-3)', textAlign: 'start' } as const;

export default function ScrollAreaBoth() {
  return (
    <ScrollArea style={{ blockSize: 'calc(5 * var(--row-sm))' }}>
      <ScrollAreaViewport role="region" aria-label="组件适配进度">
        <ScrollAreaContent>
          <table style={{ borderSpacing: 0, fontSize: 'var(--text-sm)' }}>
            <thead>
              <tr style={{ height: 'var(--row-sm)' }}>
                <th scope="col" style={cell}>组件</th>
                {platforms.map((platform) => <th key={platform} scope="col" style={cell}>{platform}</th>)}
              </tr>
            </thead>
            <tbody>
              {components.map((component, row) => (
                <tr key={component} style={{ height: 'var(--row-sm)' }}>
                  <th scope="row" style={cell}>{component}</th>
                  {platforms.map((platform, column) => (
                    <td key={platform} style={cell}>{(row + column) % 4 === 0 ? '待验收' : '已适配'}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </ScrollAreaContent>
      </ScrollAreaViewport>
      <ScrollAreaScrollbar><ScrollAreaThumb /></ScrollAreaScrollbar>
      <ScrollAreaScrollbar orientation="horizontal"><ScrollAreaThumb /></ScrollAreaScrollbar>
    </ScrollArea>
  );
}
