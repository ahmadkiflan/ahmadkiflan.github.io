import {useState} from 'react';
import {Button, Card, Section} from './ui.jsx';

export default function Contact({profile}) {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // The browser may refuse clipboard access; the email stays visible to copy by hand.
    }
  }

  return (
    <Section id='contact' title='Contact' note="// let's talk">
      <Card className='bg-lime! text-black'>
        <h3 className='mb-4 text-[clamp(2rem,6vw,4rem)] leading-none font-bold'>
          Got an idea? Let's build it.
        </h3>
        <p>Get in touch about a project, a collaboration, or just to talk about the stack.</p>

        <div className='mt-5 flex flex-wrap items-center gap-3'>
          <code className='border-3 border-black bg-white px-3 py-2 font-mono font-bold break-all'>
            {profile.email}
          </code>
          <Button color='white' onClick={copyEmail}>
            {copied ? 'Copied ✓' : 'Copy email'}
          </Button>
        </div>

        <div className='mt-4 flex flex-wrap gap-3'>
          <Button as='a' href={profile.github} target='_blank' rel='noopener noreferrer'>
            GitHub ↗
          </Button>
          <Button
            as='a'
            href={profile.instagram}
            target='_blank'
            rel='noopener noreferrer'
            color='pink'
          >
            Instagram ↗
          </Button>
          {/* <Button as="a" href={profile.linkedin} target="_blank" rel="noopener noreferrer" color="white">LinkedIn ↗</Button> */}
        </div>
      </Card>
    </Section>
  );
}
