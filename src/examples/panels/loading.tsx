import { useState } from 'react';
import { Button } from '@ui-sdk/react/button';

export const meta = {
  order: 3,
  label: '加载占位',
  note: '内容区标记忙碌，骨架只占位；状态文字保留在忙碌区外，读屏不必等加载结束。',
};

export default function ProjectSummary() {
  const [loading, setLoading] = useState(true);
  return (
    <section className="panel" aria-label="发布摘要">
      <div className="panel-head">
        <h3 className="panel-title">发布面板</h3>
        <span role="status" className="field-hint">{loading ? '正在载入' : '已同步'}</span>
      </div>
      <div className="panel-body" aria-busy={loading}>
        {loading ? (
          <div className="stack" aria-hidden="true">
            <span className="skeleton" style={{ inlineSize: '45%' }} />
            <span className="skeleton" />
            <span className="skeleton" style={{ inlineSize: '70%' }} />
          </div>
        ) : (
          <div className="stack">
            <strong>设计系统 2.0</strong>
            <span>林知完成了组件验收，陈默正在更新使用手册。</span>
            <span className="field-hint">2026-11-12 · 剩余两项检查</span>
          </div>
        )}
      </div>
      <div className="panel-footer">
        <Button data-size="sm" onClick={() => setLoading(!loading)}>
          {loading ? '显示数据' : '查看加载态'}
        </Button>
      </div>
    </section>
  );
}
