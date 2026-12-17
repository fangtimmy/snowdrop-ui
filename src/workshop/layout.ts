import { createElement, type ComponentType } from 'react';
import { examplesOf } from '../docs/examples';

export type Widget = {
  id: string;
  title: string;
  columns: number;
  rows: number;
  View: ComponentType;
  source: () => Promise<string>;
};

const assets = import.meta.env.BASE_URL + 'workshop/';
const photos = { cover: assets + 'alps.jpg', people: ['yin', 'mo', 'ye'].map((id) => assets + id + '.jpg') };
const blocks = import.meta.glob<ComponentType<typeof photos>>('../../templates/blocks/widgets/*.tsx', {
  eager: true, import: 'default',
});
const sources = import.meta.glob<string>('../../templates/blocks/widgets/*.tsx', { query: '?raw', import: 'default' });
const examples = import.meta.glob<string>('../examples/*/*.tsx', { query: '?example-code', import: 'default' });

function widget(id: string, title: string, columns = 1, rows = 1): Widget {
  const [section, slug] = id.split('/');
  if (slug) {
    const entry = examplesOf(section!).find((item) => item.slug === slug)!;
    return { id, title, columns, rows, View: entry.Preview, source: examples['../examples/' + id + '.tsx']! };
  }
  const path = '../../templates/blocks/widgets/' + id + '.tsx';
  const Block = blocks[path]!;
  return { id, title, columns, rows, View: () => createElement(Block, photos), source: sources[path]! };
}

// The opening composition keeps every primary control close to the editor.
// Each subsequent tile has the same proportions and a different permutation.
const opening = [
  widget('cover', '冬季共创', 2, 2), widget('visits', '访问趋势', 2), widget('profile', '个人资料'), widget('day', '日期'),
  widget('project', '项目名称', 2), widget('completion', '本月完成率'), widget('volume', '提醒音量'),
  widget('tasks', '今日任务'), widget('timer', '专注时间'), widget('notifications', '通知设置', 2), widget('storage', '存储空间'), widget('status', '免打扰'),
  widget('otp-input/filled', '验证码', 2), widget('slider/range', '月度预算', 2), widget('invite', '邀请成员', 2),
];

export const widgets = [
  ...opening, widget('feedback', '使用体验'), widget('boards', '工作区', 1, 2), widget('agenda', '当日安排', 1, 2),
  widget('summary', '任务统计', 2, 2), widget('members', '成员目录', 2, 2), widget('folders', '共享文件夹', 2, 2),
  widget('comment', '设计评审', 2, 2), widget('dates/inline', '日历', 2, 2), widget('timeline/activity', '最近活动', 2, 2),
  widget('tree/roles', '编辑者权限', 2, 2), widget('table/projects', '项目预算', 3, 2), widget('tabs/project', '项目信息', 2, 2),
  widget('accordion/basics', '常见问题', 2, 2), widget('toggle/align', '对齐方式'), widget('toggle/format', '文字格式'),
  widget('number-input/quantity', '数量'), widget('meter/quota', '团队配额'), widget('progress/synced', '同步状态'),
  widget('slider/canary', '灰度发布', 2), widget('password-input/empty', '密码', 2), widget('field/invalid', '邮箱校验', 2),
  widget('file-input/dropzone', '文件上传', 2, 2), widget('color-picker/compact', '标签颜色', 2), widget('token-input/comment', '评审留言', 2),
  widget('notices/usage', '项目提示', 2), widget('buttons/group', '切换周', 2), widget('segmented/views', '视图切换', 2),
  widget('progress/indeterminate', '同步中', 2), widget('choices/sdk-controls', '日历设置', 2), widget('buttons/states', '提交状态', 2),
];

export const pitch = 216;
export const gap = 16;
const width = 6;
const height = 4;
const tileWidth = width * pitch;
const tileHeight = height * pitch;

export type Placement = { key: string; widget: Widget; x: number; y: number };
export type Camera = { x: number; y: number; zoom: number };
export type Size = { width: number; height: number };

function randomStream(seed: number) {
  let state = seed | 0;
  return () => {
    state = Math.imul(1664525, state) + 1013904223 | 0;
    return (state >>> 0) / 4294967296;
  };
}

// Fill from the first open cell. The occupancy map makes placement local to
// each tile, so the result is independent of pan direction and visit order.
function tile(seed: number, col: number, row: number) {
  const start = seed === 0 && col === 0 && row === 0;
  const random = randomStream(seed ^ Math.imul(col, 73856093) ^ Math.imul(row, 19349663));
  const cells = Array<boolean>(width * height).fill(false);
  const output: Placement[] = [];
  const available = start ? [...opening] : widgets.map((widget) => ({ widget, rank: random() }))
    .sort((a, b) => a.rank - b.rank).map(({ widget }) => widget);
  let large = 0;
  for (let index = 0; index < cells.length; index++) {
    if (cells[index]) continue;
    const x = index % width;
    const y = Math.floor(index / width);
    const fits = (item: Widget) => {
      if (x + item.columns > width || y + item.rows > height) return false;
      if (item.columns * item.rows >= 4 && large >= 2) return false;
      for (let i = 0; i < item.columns; i++) if (cells[index + i]) return false;
      return true;
    };
    const next = available.findIndex(fits);
    const item = next === -1 ? widgets.find(fits)! : available.splice(next, 1)[0]!;
    if (item.columns * item.rows >= 4) large++;
    for (let j = 0; j < item.rows; j++) {
      const offset = index + j * width;
      cells.fill(true, offset, offset + item.columns);
    }
    output.push({ key: [seed, col, row, index].join(':'), widget: item, x: col * tileWidth + x * pitch, y: row * tileHeight + y * pitch });
  }
  return output;
}

export function visibleTiles(seed: number, camera: Camera, size: Size) {
  // Quantize the window to one grid cell so a drag only moves the transform
  // between crossings. Widgets keep their React identity across boundaries.
  const left = Math.floor(-camera.x / pitch) * pitch;
  const top = Math.floor(-camera.y / pitch) * pitch;
  const right = left + size.width / camera.zoom + pitch;
  const bottom = top + size.height / camera.zoom + pitch;
  const items: Placement[] = [];
  for (let y = Math.floor(top / tileHeight); y <= Math.floor(bottom / tileHeight); y++) {
    for (let x = Math.floor(left / tileWidth); x <= Math.floor(right / tileWidth); x++) {
      for (const item of tile(seed, x, y)) {
        if (item.x + item.widget.columns * pitch <= left || item.x >= right ||
            item.y + item.widget.rows * pitch <= top || item.y >= bottom) continue;
        items.push(item);
      }
    }
  }
  // Maintain a stable reading order across tile boundaries.
  return items.sort((a, b) => a.y - b.y || a.x - b.x);
}
