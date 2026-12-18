import {useEffect, useState} from 'react';
import {Button} from '../components/ui.jsx';
import ConnectForm from './ConnectForm.jsx';
import ProfileEditor from './ProfileEditor.jsx';
import SkillsEditor from './SkillsEditor.jsx';
import ProjectsEditor from './ProjectsEditor.jsx';
import {describeError, guessRepo, loadContent, saveContent} from './github.js';
import {toContent, toEditable} from './content.js';

const TABS = [
  ['profil', 'Profil'],
  ['skill', 'Skill'],
  ['project', 'Project'],
];

const messageStyle = {
  ok: 'bg-lime text-black',
  err: 'bg-red text-white',
  info: 'bg-blue text-black',
};

// Menyimpan pengaturan koneksi di browser ini saja (bukan di repo).
function storage(key, value) {
  try {
    if (value === undefined) return localStorage.getItem(key);
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    /* penyimpanan browser bisa diblokir; abaikan */
  }
  return null;
}

function initialConfig() {
  const guess = guessRepo();
  return {
    owner: storage('pf_owner') || guess.owner,
    repo: storage('pf_repo') || guess.repo,
    branch: storage('pf_branch') || 'main',
    token: storage('pf_token') || '',
    remember: true,
  };
}

export default function AdminApp() {
  const [config, setConfig] = useState(initialConfig);
  const [data, setData] = useState(null); // data form; null = belum tersambung
  const [sha, setSha] = useState(''); // versi file di GitHub, dibutuhkan saat menyimpan
  const [tab, setTab] = useState('profil');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null); // { type: 'ok' | 'err' | 'info', text }
  const [dirty, setDirty] = useState(false);

  // Peringatan jika menutup halaman saat ada perubahan yang belum disimpan.
  useEffect(() => {
    if (!dirty) return;
    const warn = (e) => e.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  const edit = (patch) => {
    setData((current) => ({...current, ...patch}));
    setDirty(true);
  };

  async function load() {
    setBusy(true);
    setMessage({type: 'info', text: 'Memuat konten…'});
    try {
      const {content, sha} = await loadContent(config);
      setData(toEditable(content));
      setSha(sha);
      setDirty(false);
      setMessage({type: 'ok', text: `Konten dimuat dari ${config.owner}/${config.repo}.`});
      storage('pf_owner', config.owner);
      storage('pf_repo', config.repo);
      storage('pf_branch', config.branch);
      storage('pf_token', config.remember ? config.token : null);
    } catch (error) {
      setMessage({type: 'err', text: describeError(error)});
    }
    setBusy(false);
  }

  async function save() {
    setBusy(true);
    setMessage({type: 'info', text: 'Menyimpan…'});
    try {
      setSha(await saveContent(config, toContent(data), sha));
      setDirty(false);
      setMessage({type: 'ok', text: 'Tersimpan. Situs diperbarui sekitar 1–2 menit lagi.'});
    } catch (error) {
      setMessage({type: 'err', text: describeError(error)});
    }
    setBusy(false);
  }

  function logout() {
    storage('pf_token', null);
    setConfig({...config, token: ''});
    setData(null);
    setMessage(null);
    setDirty(false);
  }

  return (
    <>
      <header className='sticky top-0 z-20 border-b-3 border-ink bg-yellow text-black'>
        <div className='mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2.5'>
          <h1 className='text-xl font-bold'>Admin Portfolio</h1>
          <div className='flex flex-wrap items-center gap-2.5'>
            {dirty && (
              <span className='bg-black px-2 py-0.5 font-mono text-xs font-bold text-white'>
                BELUM DISIMPAN
              </span>
            )}
            <Button
              as='a'
              href='./'
              target='_blank'
              rel='noopener noreferrer'
              color='white'
              className='px-3.5 py-1.5 text-sm shadow-brutal-xs'
            >
              Lihat situs ↗
            </Button>
            {data && (
              <>
                <Button
                  color='white'
                  disabled={busy}
                  onClick={load}
                  className='px-3.5 py-1.5 text-sm shadow-brutal-xs'
                >
                  Muat ulang
                </Button>
                <Button
                  disabled={busy || !dirty}
                  onClick={save}
                  className='px-3.5 py-1.5 text-sm shadow-brutal-xs'
                >
                  Simpan
                </Button>
                <Button
                  color='pink'
                  onClick={logout}
                  className='px-3.5 py-1.5 text-sm shadow-brutal-xs'
                >
                  Keluar
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      <div className='mx-auto max-w-4xl px-4'>
        {data && (
          <div className='flex flex-wrap gap-2 pt-5' role='group' aria-label='Bagian konten'>
            {TABS.map(([key, label]) => (
              <button
                key={key}
                type='button'
                aria-pressed={tab === key}
                onClick={() => setTab(key)}
                className='cursor-pointer border-3 border-ink bg-surface px-3.5 py-1.5 font-mono text-sm font-bold aria-pressed:bg-ink aria-pressed:text-on-ink'
              >
                {label}
              </button>
            ))}
          </div>
        )}

        <main className='grid gap-6 pt-5 pb-20'>
          {message && (
            <div
              role='status'
              className={`border-3 border-ink px-3.5 py-2.5 font-bold shadow-brutal-sm ${messageStyle[message.type]}`}
            >
              {message.text}
            </div>
          )}

          {!data && (
            <ConnectForm config={config} onChange={setConfig} onConnect={load} busy={busy} />
          )}
          {data && tab === 'profil' && (
            <ProfileEditor
              config={config}
              profile={data.profile}
              onChange={(profile) => edit({profile})}
            />
          )}
          {data && tab === 'skill' && (
            <SkillsEditor skills={data.skills} onChange={(skills) => edit({skills})} />
          )}
          {data && tab === 'project' && (
            <ProjectsEditor projects={data.projects} onChange={(projects) => edit({projects})} />
          )}
        </main>
      </div>
    </>
  );
}
