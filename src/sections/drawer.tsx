import { Button } from '@ui-sdk/react/button';
import {
  Drawer, DrawerBackdrop, DrawerClose, DrawerContent, DrawerDescription,
  DrawerHandle, DrawerTitle, DrawerTrigger,
} from '@ui-sdk/react/drawer';
import { X } from 'lucide-react';
import { Demo, Snippet } from './parts';

/** The `drawer` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'drawer',
  group: '结构',
  order: 25,
  title: '抽屉',
  note: '从屏幕边缘推出来的浮层，能被拖到半途；和对话框的区别是它不要求一次做完，收回也算一次回答。',
};

export default function Demo_drawer() {
  return (
    <>
          <Demo label="底部抽屉 · 上传附件">
            <div className="row">
              <Drawer side="bottom">
                <DrawerTrigger render={<Button data-size="sm" />}>添加附件</DrawerTrigger>
                <DrawerBackdrop />
                <DrawerContent>
                  <DrawerHandle aria-label="拖动抽屉" />
                  <div>
                    <DrawerTitle>上传设计交付</DrawerTitle>
                    <DrawerDescription>拖住手柄可以把它收起；单个文件不超过 25 MB。</DrawerDescription>
                  </div>
                  <div className="form-grid">
                    <label className="field">
                      <span className="field-label">文件名</span>
                      <input className="input" defaultValue="设计交付-v3" />
                    </label>
                    <label className="field">
                      <span className="field-label">上传到</span>
                      <input className="input" defaultValue="设计系统 / 交付" />
                    </label>
                  </div>
                  <div className="drawer-actions">
                    <DrawerClose render={<Button data-variant="ghost" />}>取消</DrawerClose>
                    <DrawerClose render={<Button data-variant="primary" />}>开始上传</DrawerClose>
                  </div>
                </DrawerContent>
              </Drawer>
              <span className="hint">按住手柄向上拖，可以把它停到大一级的位置。</span>
            </div>
          </Demo>
          <Demo label="侧边抽屉 · 成员">
            <div className="row">
              <Drawer side="end">
                <DrawerTrigger render={<Button data-size="sm" data-variant="ghost" />}>查看成员</DrawerTrigger>
                <DrawerBackdrop />
                <DrawerContent>
                  <div className="drawer-head">
                    <div>
                      <DrawerTitle>项目成员</DrawerTitle>
                      <DrawerDescription>4 位成员 · 2 位可以发布</DrawerDescription>
                    </div>
                    <DrawerClose render={<Button data-size="icon-sm" data-variant="ghost" aria-label="关闭抽屉" />}>
                      <X aria-hidden="true" />
                    </DrawerClose>
                  </div>
                  <ul className="member-list">
                    <li><span>林知</span><span className="hint">所有者</span></li>
                    <li><span>陈默</span><span className="hint">可以发布</span></li>
                    <li><span>周野</span><span className="hint">可以编辑</span></li>
                    <li><span>吴桐</span><span className="hint">只读</span></li>
                  </ul>
                </DrawerContent>
              </Drawer>
              <span className="hint">从右侧推出，Esc 或点遮罩关闭。</span>
            </div>
          </Demo>
          <Snippet code={`import { Drawer, DrawerBackdrop, DrawerClose, DrawerContent,
  DrawerHandle, DrawerTitle, DrawerTrigger } from "@ui-sdk/react/drawer";

export const UploadSheet = () => (
  <Drawer side="bottom">
    <DrawerTrigger>添加附件</DrawerTrigger>
    <DrawerBackdrop />
    <DrawerContent>
      <DrawerHandle aria-label="拖动抽屉" />
      <DrawerTitle>上传设计交付</DrawerTitle>
      <DrawerClose>取消</DrawerClose>
    </DrawerContent>
  </Drawer>
);`} />
        
    </>
  );
}
