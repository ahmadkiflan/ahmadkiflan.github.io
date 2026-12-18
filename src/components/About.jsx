import {Card, Section} from './ui.jsx';

export default function About({profile}) {
  return (
    <Section id='about' title='About' note='// who I am'>
      <div className='grid gap-6 md:grid-cols-[1.5fr_1fr]'>
        <Card className='grid min-w-0 content-start gap-3.5'>
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Card>

        <Card className='min-w-0 bg-pink! text-black'>
          <ul className='grid gap-2.5 font-mono text-sm'>
            {profile.stats.map(([value, label]) => (
              <li
                key={label}
                className='border-b-2 border-dashed border-black pb-2 last:border-0 last:pb-0'
              >
                <b className='block font-display text-3xl leading-tight'>{value}</b>
                {label}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </Section>
  );
}
