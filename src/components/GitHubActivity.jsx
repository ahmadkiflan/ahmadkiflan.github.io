import {useEffect, useRef} from 'react';
import {Button, Card, Section} from './ui.jsx';
import {useContributions, usernameFromUrl} from '../hooks/useContributions.js';

const CELL = 12; // ukuran satu kotak (px)
const GAP = 3; // jarak antar kotak (px)
const STEP = CELL + GAP;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEKDAY_ROWS = {1: 'Mon', 3: 'Wed', 5: 'Fri'}; // baris ke-n (0 = Minggu)

// Tanggal dibaca sebagai UTC supaya tidak bergeser oleh zona waktu pengunjung.
const parse = (date) => new Date(`${date}T00:00:00Z`);
const formatDate = (date) =>
  parse(date).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });

/** Mengelompokkan hari menjadi kolom mingguan (Minggu di baris pertama). */
function toWeeks(days) {
  const weeks = [];
  let week = Array(parse(days[0].date).getUTCDay()).fill(null);
  for (const day of days) {
    week.push(day);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }
  if (week.length) weeks.push(week);
  return weeks;
}

/** Label bulan di atas kolom pertama tiap bulan. */
function monthLabels(weeks) {
  const labels = [];
  let last = -1;
  weeks.forEach((week, index) => {
    const first = week.find(Boolean);
    const month = parse(first.date).getUTCMonth();
    if (month !== last) {
      labels.push({index, text: MONTHS[month]});
      last = month;
    }
  });
  // Label pertama dibuang jika terlalu dekat dengan label kedua (akan bertumpuk).
  return labels.length > 1 && labels[1].index - labels[0].index < 3 ? labels.slice(1) : labels;
}

function summarize(days) {
  let total = 0;
  let active = 0;
  let best = 0;
  let run = 0;
  let longest = 0;
  for (const {count} of days) {
    total += count;
    best = Math.max(best, count);
    if (count > 0) {
      active += 1;
      run += 1;
      longest = Math.max(longest, run);
    } else {
      run = 0;
    }
  }
  return {total, active, best, longest};
}

// Level 0 = kosong; level 1-4 = makin pekat (campuran warna lime dan latar kartu).
const levelColor = (level) =>
  level === 0 ? 'var(--surface)' : `color-mix(in srgb, var(--lime) ${level * 25}%, var(--surface))`;

function Stat({value, label}) {
  return (
    <div className='border-3 border-ink bg-bg px-3 py-2'>
      <b className='block text-2xl leading-tight'>{value}</b>
      <span className='font-mono text-xs'>{label}</span>
    </div>
  );
}

function Graph({days}) {
  const weeks = toWeeks(days);
  const labels = monthLabels(weeks);
  const scroller = useRef(null);

  // Mulai dari sisi kanan supaya yang terlihat adalah aktivitas terbaru (penting di HP).
  useEffect(() => {
    if (scroller.current) scroller.current.scrollLeft = scroller.current.scrollWidth;
  }, [days]);

  return (
    <div ref={scroller} className='overflow-x-auto pb-2'>
      <div className='w-max'>
        <div className='relative mb-1.5 ml-9 h-4 font-mono text-xs'>
          {labels.map(({index, text}) => (
            <span key={index} className='absolute' style={{left: index * STEP}}>
              {text}
            </span>
          ))}
        </div>

        <div className='flex gap-2'>
          <div
            className='grid w-7 font-mono text-xs'
            style={{gridTemplateRows: `repeat(7, ${CELL}px)`, gap: GAP}}
            aria-hidden='true'
          >
            {[0, 1, 2, 3, 4, 5, 6].map((row) => (
              <span key={row} className='leading-3'>
                {WEEKDAY_ROWS[row]}
              </span>
            ))}
          </div>

          <div
            className='grid grid-flow-col'
            style={{gridTemplateRows: `repeat(7, ${CELL}px)`, gridAutoColumns: CELL, gap: GAP}}
            role='img'
            aria-label='GitHub contribution graph for the last year'
          >
            {weeks.flatMap((week, w) =>
              Array.from({length: 7}, (_, row) => {
                const day = week[row];
                if (!day) return <span key={`${w}-${row}`} />;
                return (
                  <span
                    key={day.date}
                    title={`${day.count} contribution${day.count === 1 ? '' : 's'} on ${formatDate(day.date)}`}
                    className='border border-ink/25'
                    style={{background: levelColor(day.level)}}
                  />
                );
              }),
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function GitHubActivity({profile}) {
  const username = usernameFromUrl(profile.github);
  const {status, days} = useContributions(username);

  // Tanpa link GitHub yang valid di profil, bagian ini tidak ditampilkan.
  if (!username) return null;

  const stats = status === 'ready' ? summarize(days) : null;

  return (
    <Section id='github' title='GitHub'>
      <Card className='grid min-w-0 gap-5'>
        <div className='flex flex-wrap items-center justify-between gap-3'>
          <h3 className='text-2xl leading-tight font-bold'>
            {stats
              ? `${stats.total.toLocaleString('en-US')} contributions in the last year`
              : 'Contributions in the last year'}
          </h3>
          <Button
            as='a'
            href={`https://github.com/${username}`}
            target='_blank'
            rel='noopener noreferrer'
            color='white'
            className='px-3 py-1.5 text-sm'
          >
            View profile ↗
          </Button>
        </div>

        {status === 'loading' && <p className='font-mono text-sm'>Loading activity…</p>}
        {status === 'error' && (
          <p className='font-mono text-sm'>
            The activity graph couldn't be loaded right now. You can still see it on my GitHub
            profile.
          </p>
        )}

        {status === 'ready' && (
          <>
            <Graph days={days} />

            <div className='flex flex-wrap items-center justify-end gap-1.5 font-mono text-xs'>
              Less
              {[0, 1, 2, 3, 4].map((level) => (
                <span
                  key={level}
                  className='border border-ink/25'
                  style={{width: CELL, height: CELL, background: levelColor(level)}}
                />
              ))}
              More
            </div>

            <div className='grid grid-cols-2 gap-3.5 md:grid-cols-4'>
              <Stat value={stats.total.toLocaleString('en-US')} label='contributions' />
              <Stat value={stats.active} label='active days' />
              <Stat value={`${stats.longest} days`} label='longest streak' />
              <Stat value={stats.best} label='most in one day' />
            </div>
          </>
        )}
      </Card>
    </Section>
  );
}
