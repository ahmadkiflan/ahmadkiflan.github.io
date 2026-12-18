import {Button, Card} from '../components/ui.jsx';
import {Field, formGrid} from './fields.jsx';
import PhotoUpload from './PhotoUpload.jsx';

export default function ProfileEditor({profile, onChange, config}) {
  const set = (key, value) => onChange({...profile, [key]: value});

  const setStat = (index, column, value) =>
    set(
      'stats',
      profile.stats.map((stat, i) =>
        i === index ? stat.map((v, c) => (c === column ? value : v)) : stat,
      ),
    );

  return (
    <div className='grid gap-6'>
      <PhotoUpload config={config} photo={profile.photo ?? ''} onChange={(v) => set('photo', v)} />

      <Card className='grid gap-4'>
        <h2 className='text-2xl font-bold'>Identitas</h2>
        <div className={formGrid}>
          <Field label='Nama' value={profile.name ?? ''} onChange={(v) => set('name', v)} />
          <Field
            label='Inisial (dipakai jika tidak ada foto)'
            value={profile.initial ?? ''}
            onChange={(v) => set('initial', v.slice(0, 2))}
          />
          <Field label='Peran' value={profile.role ?? ''} onChange={(v) => set('role', v)} />
          <Field label='Lokasi' value={profile.city ?? ''} onChange={(v) => set('city', v)} />
          <Field
            wide
            label='Status (label hijau)'
            value={profile.status ?? ''}
            onChange={(v) => set('status', v)}
          />
          <Field
            wide
            multiline
            rows={3}
            label='Pengantar singkat di hero'
            value={profile.intro ?? ''}
            onChange={(v) => set('intro', v)}
          />
        </div>
      </Card>

      <Card className='grid gap-4'>
        <h2 className='text-2xl font-bold'>Tentang</h2>
        <Field
          wide
          multiline
          rows={8}
          label='Paragraf (pisahkan dengan baris kosong)'
          value={profile.about.join('\n\n')}
          onChange={(v) => set('about', v.split(/\n\s*\n/))}
        />
      </Card>

      <Card className='grid gap-4'>
        <h2 className='text-2xl font-bold'>Angka ringkas</h2>
        {profile.stats.map(([value, label], i) => (
          <div
            key={i}
            className='grid grid-cols-[6rem_minmax(0,1fr)_auto] items-center gap-2.5 max-sm:grid-cols-[5rem_minmax(0,1fr)]'
          >
            <input
              className='w-full min-w-0 border-3 border-ink bg-bg px-3 py-2'
              aria-label='Angka'
              value={value}
              onChange={(e) => setStat(i, 0, e.target.value)}
            />
            <input
              className='w-full min-w-0 border-3 border-ink bg-bg px-3 py-2'
              aria-label='Keterangan'
              value={label}
              onChange={(e) => setStat(i, 1, e.target.value)}
            />
            <Button
              color='red'
              className='px-2.5 py-0.5 text-sm text-white! shadow-brutal-xs'
              onClick={() =>
                set(
                  'stats',
                  profile.stats.filter((_, k) => k !== i),
                )
              }
            >
              Hapus
            </Button>
          </div>
        ))}
        <div>
          <Button
            className='px-2.5 py-0.5 text-sm shadow-brutal-xs'
            onClick={() => set('stats', [...profile.stats, ['', '']])}
          >
            + Tambah angka
          </Button>
        </div>
      </Card>

      <Card className='grid gap-4'>
        <h2 className='text-2xl font-bold'>Kontak &amp; tautan</h2>
        <div className={formGrid}>
          <Field label='Email' value={profile.email ?? ''} onChange={(v) => set('email', v)} />
          <Field
            label='GitHub (URL)'
            value={profile.github ?? ''}
            onChange={(v) => set('github', v)}
          />
          <Field
            label='Instagram (URL)'
            value={profile.instagram ?? ''}
            onChange={(v) => set('instagram', v)}
          />
          <Field
            label='LinkedIn (URL)'
            value={profile.linkedin ?? ''}
            onChange={(v) => set('linkedin', v)}
          />
        </div>
      </Card>
    </div>
  );
}
