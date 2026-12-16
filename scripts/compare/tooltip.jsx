import { createRoot } from 'react-dom/client';
import { Tooltip, TooltipContent, TooltipTrigger } from '@ui-sdk/react/tooltip';

// The same three questions as `scripts/compare/hero/tooltip.jsx`, in the same
// order: a bubble on each of the four sides, copy long enough to wrap at the max
// width, and a trigger that cannot be pressed but still gets its hint. Our
// triggers are the buttons themselves, so a disabled-looking one is
// `aria-disabled` — the SDK's own advice, because a disabled button never reaches
// the keyboard and its tooltip would be lost with it.
const view = location.pathname.slice(1);

// The bubbles are portalled out of the fixture, so the pair image has to be a box
// that they are painted *over*: a 360 stage that holds all four of them, which is
// also the widest bubble plus room to see its edges.
const root = { display: 'flex', justifyContent: 'center' };
const stage = { display: 'grid', justifyItems: 'center', gap: 64, paddingBlock: 56, inlineSize: 'min(360px, calc(100vw - 48px))' };
const column = { display: 'grid', justifyItems: 'center', gap: 96, paddingBlock: 56, inlineSize: 'min(360px, calc(100vw - 48px))' };

const sides = [
  { side: 'top', trigger: '新建项目', copy: '⌘N · 新建项目' },
  { side: 'left', trigger: '导出', copy: '导出为 CSV' },
  { side: 'right', trigger: '命令', copy: '⌘K · 命令面板' },
  { side: 'bottom', trigger: '切换侧栏', copy: '⌘B · 折叠导航' },
];

function Bubble({ side, trigger, copy, disabled }) {
  return (
    <Tooltip defaultOpen>
      <TooltipTrigger aria-disabled={disabled || undefined}>{trigger}</TooltipTrigger>
      <TooltipContent side={side}>{copy}</TooltipContent>
    </Tooltip>
  );
}

function Sides() {
  return (
    <div style={root}>
      <div id="stage" style={stage}>
        {sides.map((bubble) => <Bubble key={bubble.trigger} {...bubble} />)}
      </div>
    </div>
  );
}

function Long() {
  return (
    <div style={root}>
      <div id="stage" style={column}>
        <Bubble
          side="bottom"
          trigger="归档规则"
          copy="这条规则作用于「设计系统」下的全部 12 个项目：成员目录、计费后台和发布面板会在下次发布后一起更新，已经归档的项目不受影响。"
        />
        <Bubble
          side="bottom"
          trigger="审计日志"
          copy="audit-log-2026-11-12-members-csv-全部成员导出-含已离场成员.csv"
        />
      </div>
    </div>
  );
}

function Hold() {
  return (
    <div style={root}>
      <div id="stage" style={stage}>
        <Bubble side="bottom" trigger="归档项目" copy="归档后 30 天内可以从回收站恢复。" disabled />
      </div>
    </div>
  );
}

createRoot(document.querySelector('main')).render(
  view === 'long' ? <Long /> : view === 'hold' ? <Hold /> : <Sides />,
);
