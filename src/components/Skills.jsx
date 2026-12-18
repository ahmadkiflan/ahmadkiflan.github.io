import {Card, Section, SkillChip} from './ui.jsx';
import {bgClass} from '../lib/colors.js';

export default function Skills({skills}) {
  return (
    <Section id='skills' title='Skills' note='// what I use'>
      <div className='grid gap-6 md:grid-cols-3'>
        {skills.map((group) => (
          <Card key={group.group} className='min-w-0 p-0'>
            <h3
              className={`border-b-3 border-ink px-5 py-3 text-2xl font-bold text-black ${bgClass[group.color]}`}
            >
              {group.group}
            </h3>
            <div className='flex flex-wrap gap-2.5 p-5'>
              {group.items.map((item) => (
                <SkillChip key={item} name={item} />
              ))}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
