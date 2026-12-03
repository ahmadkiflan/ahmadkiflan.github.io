import { Button, Card } from '../components/ui.jsx'
import { CheckField, Field, formGrid } from './fields.jsx'

export default function ConnectForm({ config, onChange, onConnect, busy }) {
  const set = (key, value) => onChange({ ...config, [key]: value })
  const ready = config.owner && config.repo && config.token

  return (
    <Card className="grid gap-4">
      <h2 className="text-2xl font-bold">Sambungkan ke GitHub</h2>

      <ol className="grid list-decimal gap-1.5 pl-5">
        <li>Di GitHub buka Settings → Developer settings → Personal access tokens → <b>Fine-grained tokens</b> → Generate new token.</li>
        <li>Pada Repository access pilih <b>Only select repositories</b> dan pilih repo portfolio ini saja.</li>
        <li>Pada Permissions → Repository permissions, set <b>Contents</b> ke <b>Read and write</b>. Generate, lalu salin tokennya ke sini.</li>
      </ol>

      <div className={formGrid}>
        <Field label="Owner (username GitHub)" value={config.owner} onChange={(v) => set('owner', v.trim())} />
        <Field label="Nama repo" value={config.repo} onChange={(v) => set('repo', v.trim())} />
        <Field label="Branch" value={config.branch} onChange={(v) => set('branch', v.trim())} />
        <Field label="Token" type="password" placeholder="github_pat_..." value={config.token} onChange={(v) => set('token', v.trim())} />
        <CheckField
          label="Ingat token di browser ini (jangan dicentang di komputer bersama)"
          checked={config.remember}
          onChange={(v) => set('remember', v)}
        />
      </div>

      <p className="font-mono text-sm">
        Token hanya dikirim ke api.github.com dan tidak disimpan di repo. Tanpa token, halaman ini tidak bisa mengubah apa pun.
      </p>

      <div>
        <Button disabled={!ready || busy} onClick={onConnect}>
          {busy ? 'Menyambung…' : 'Sambungkan & muat'}
        </Button>
      </div>
    </Card>
  )
}
