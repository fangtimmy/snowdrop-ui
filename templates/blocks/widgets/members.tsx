import { useState } from 'react';
import { Input } from '@ui-sdk/react/input';
import { Avatar, AvatarImage, AvatarFallback } from '@ui-sdk/react/avatar';

const members = [['林知', '产品设计师'], ['陈默', '前端开发'], ['周野', '项目经理']];
const portraits = ['1534528741775-53994a69daeb', '1500648767791-00dcc994a43e', '1506794778202-cad84cf45f1d']
  .map((id) => 'https://images.unsplash.com/photo-' + id + '?fit=crop&w=160&h=160&crop=faces');

export default function Members({ people = portraits }: { people?: string[] }) {
  const [query, setQuery] = useState('');
  const matches = members.filter((person) => person.join('').includes(query.trim()));
  return (
    <div className="stack" style={{ gap: 'var(--space-5)' }}>
      <div className="spread"><strong>项目成员</strong><span className="badge">{matches.length}</span></div>
      <Input type="search" placeholder="搜索成员或角色" aria-label="搜索成员或角色" value={query} onChange={(e) => setQuery(e.currentTarget.value)} />
      {members.map((person, i) => matches.includes(person) && (
        <div key={person[0]} className="spread">
          <div className="row">
            <Avatar><AvatarImage src={people[i]} alt="" /><AvatarFallback>{person[0]?.[0]}</AvatarFallback></Avatar>
            {person[0]}
          </div>
          <span className="field-hint">{person[1]}</span>
        </div>
      ))}
      {!matches.length && <span className="field-hint" role="status">没有匹配的成员</span>}
    </div>
  );
}
