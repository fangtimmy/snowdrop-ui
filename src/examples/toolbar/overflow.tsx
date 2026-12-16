import { Button } from '@ui-sdk/react/button';
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from '@ui-sdk/react/menu';
import { Select, SelectContent, SelectItem, SelectItemIndicator, SelectTrigger, SelectValue } from '@ui-sdk/react/select';
import { Check, Ellipsis, Filter, Search } from 'lucide-react';

export const meta = {
  order: 3,
  label: '拥挤',
  note: '宽度不够时导出、归档收进「更多」菜单，项目选择器、搜索和发布仍留在栏上。',
};

const projects = [
  { value: 'release', label: '发布面板' },
  { value: 'handbook', label: '手册改版' },
  { value: 'ledger', label: '计费后台' },
  { value: 'directory', label: '成员目录' },
  { value: 'audit', label: '审计日志' },
];

export default function ToolbarOverflow() {
  return (
    <div className="toolbar-region">
      <div className="toolbar" role="toolbar" aria-label="发布面板工具栏">
        <div className="toolbar-group">
          <Select name="project" defaultValue="release" items={projects}>
            <SelectTrigger data-size="sm" aria-label="当前项目">
              <SelectValue />
            </SelectTrigger>
            <SelectContent side="bottom" align="start" sideOffset={8}>
              {projects.map((project) => (
                <SelectItem key={project.value} value={project.value} label={project.label}>
                  {project.label}
                  <SelectItemIndicator><Check aria-hidden="true" /></SelectItemIndicator>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <span className="toolbar-separator" role="separator" aria-orientation="vertical" />
        </div>
        <div className="toolbar-group">
          <Button data-variant="ghost" data-size="icon-sm" aria-label="搜索">
            <Search aria-hidden="true" />
          </Button>
          <Button data-variant="ghost" data-size="icon-sm" aria-label="筛选">
            <Filter aria-hidden="true" />
          </Button>
        </div>
        <span className="toolbar-spacer" />
        <div className="toolbar-group">
          <Menu defaultOpen modal={false}>
            <MenuTrigger data-variant="ghost" data-size="icon-sm" aria-label="更多">
              <Ellipsis aria-hidden="true" />
            </MenuTrigger>
            <MenuContent side="bottom" align="end">
              <MenuItem value="export">导出</MenuItem>
              <MenuItem value="duplicate">创建副本</MenuItem>
              <MenuItem value="archive">归档</MenuItem>
              <MenuSeparator />
              <MenuItem value="delete" destructive>删除</MenuItem>
            </MenuContent>
          </Menu>
          <Button data-variant="primary" data-size="sm">发布</Button>
        </div>
      </div>
    </div>
  );
}
