import { Button, Card } from './ui.jsx'

/** Teks yang diberi latar warna seperti stabilo. */
function Highlight({ color, children }) {
  return <span className={`${color} px-1 text-black box-decoration-clone`}>{children}</span>
}

function IdCard({ profile }) {
  const rows = [
    ['Name', profile.name],
    ['Role', profile.role],
    ['Location', profile.city],
  ]
  return (
    <Card className="max-w-sm rotate-2 bg-blue! text-black" aria-label="ID card">
      <div className="mb-3.5 grid aspect-square place-items-center overflow-hidden border-3 border-black bg-yellow text-8xl font-bold">
        {profile.photo ? (
          <img
            src={profile.photo}
            alt={`Photo of ${profile.name}`}
            className="size-full object-cover"
          />
        ) : (
          profile.initial
        )}
      </div>
      <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 font-mono text-sm">
        {rows.map(([label, value]) => (
          <div key={label} className="contents">
            <dt className="font-bold">{label}</dt>
            <dd className="min-w-0 break-words">{value}</dd>
          </div>
        ))}
      </dl>
    </Card>
  )
}

export default function Hero({ profile }) {
  return (
    <section id="top" className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 pt-14 pb-12 md:grid-cols-[1.4fr_1fr]">
      <div>
        <span className="inline-block -rotate-2 border-3 border-ink bg-lime px-2.5 py-1 font-mono text-sm font-bold text-black shadow-[3px_3px_0_var(--ink)]">
          {profile.status}
        </span>

        <h1 className="my-5 text-[clamp(2.6rem,8vw,5.6rem)] leading-[1.02] font-bold tracking-tight text-balance">
          Hi, I'm <Highlight color="bg-pink">{profile.name}</Highlight>. I build{' '}
          <Highlight color="bg-blue">web apps that work</Highlight>.
        </h1>

        <p className="max-w-[52ch] text-lg">{profile.intro}</p>

        <div className="mt-7 flex flex-wrap gap-3.5">
          <Button as="a" href="#projects">View projects</Button>
          <Button as="a" href={profile.github} target="_blank" rel="noopener noreferrer" color="pink">
            GitHub ↗
          </Button>
          <Button as="a" href="#contact" color="white">Contact me</Button>
        </div>
      </div>

      <IdCard profile={profile} />
    </section>
  )
}
