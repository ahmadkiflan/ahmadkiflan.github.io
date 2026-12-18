/* Ikon skill. Nama skill di content.json dicocokkan ke ikon di sini.
   Menambah ikon: impor dari react-icons, lalu tambah satu baris di ICONS.
   Nama yang belum terdaftar tetap tampil dengan ikon kode umum. */

import {
  SiAndroid, SiAxios, SiBootstrap, SiCloudflare, SiCss, SiDart, SiDjango, SiDocker, SiExpress, SiFigma,
  SiFirebase, SiFlutter, SiGit, SiGithub, SiGo, SiGraphql, SiHtml5, SiJavascript, SiJest, SiJquery,
  SiJsonwebtokens, SiKotlin, SiLaravel, SiLinux, SiMongodb, SiMongoose, SiMui, SiMysql, SiNestjs, SiNetlify,
  SiNextdotjs, SiNginx, SiNodedotjs, SiNpm, SiPhp, SiPnpm, SiPostgresql, SiPostman, SiPrettier, SiPrisma,
  SiPython, SiReact, SiRedis, SiRedux, SiSass, SiShadcnui, SiSocketdotio, SiStripe, SiSupabase,
  SiTailwindcss, SiTypescript, SiUbuntu, SiVercel, SiVite, SiVitest, SiVuedotjs, SiWebpack, SiWordpress, SiYarn,
} from 'react-icons/si'
import { FaCode } from 'react-icons/fa'
import { MdApi } from 'react-icons/md'

// [komponen ikon, warna merek]
const ICONS = {
  react: [SiReact, '#149ECA'],
  nextjs: [SiNextdotjs, '#000000'],
  nodejs: [SiNodedotjs, '#339933'],
  express: [SiExpress, '#000000'],
  mongodb: [SiMongodb, '#47A248'],
  mongoose: [SiMongoose, '#880000'],
  javascript: [SiJavascript, '#D4B900'],
  typescript: [SiTypescript, '#3178C6'],
  tailwindcss: [SiTailwindcss, '#06B6D4'],
  html: [SiHtml5, '#E34F26'],
  css: [SiCss, '#1572B6'],
  git: [SiGit, '#F05032'],
  github: [SiGithub, '#181717'],
  docker: [SiDocker, '#2496ED'],
  postgresql: [SiPostgresql, '#4169E1'],
  mysql: [SiMysql, '#4479A1'],
  figma: [SiFigma, '#F24E1E'],
  postman: [SiPostman, '#FF6C37'],
  linux: [SiLinux, '#000000'],
  ubuntu: [SiUbuntu, '#E95420'],
  laravel: [SiLaravel, '#FF2D20'],
  php: [SiPhp, '#777BB4'],
  vue: [SiVuedotjs, '#4FC08D'],
  python: [SiPython, '#3776AB'],
  django: [SiDjango, '#092E20'],
  vite: [SiVite, '#646CFF'],
  firebase: [SiFirebase, '#FFA000'],
  supabase: [SiSupabase, '#3FCF8E'],
  vercel: [SiVercel, '#000000'],
  netlify: [SiNetlify, '#00C7B7'],
  cloudflare: [SiCloudflare, '#F38020'],
  redis: [SiRedis, '#FF4438'],
  prisma: [SiPrisma, '#2D3748'],
  graphql: [SiGraphql, '#E10098'],
  nginx: [SiNginx, '#009639'],
  nestjs: [SiNestjs, '#E0234E'],
  redux: [SiRedux, '#764ABC'],
  jest: [SiJest, '#C21325'],
  vitest: [SiVitest, '#6E9F18'],
  prettier: [SiPrettier, '#F7B93E'],
  npm: [SiNpm, '#CB3837'],
  pnpm: [SiPnpm, '#F69220'],
  yarn: [SiYarn, '#2C8EBB'],
  webpack: [SiWebpack, '#2B8BB8'],
  axios: [SiAxios, '#5A29E4'],
  bootstrap: [SiBootstrap, '#7952B3'],
  sass: [SiSass, '#CC6699'],
  mui: [SiMui, '#007FFF'],
  shadcn: [SiShadcnui, '#000000'],
  jquery: [SiJquery, '#0769AD'],
  wordpress: [SiWordpress, '#21759B'],
  socketio: [SiSocketdotio, '#010101'],
  jwt: [SiJsonwebtokens, '#000000'],
  stripe: [SiStripe, '#635BFF'],
  android: [SiAndroid, '#3DDC84'],
  flutter: [SiFlutter, '#02569B'],
  dart: [SiDart, '#0175C2'],
  kotlin: [SiKotlin, '#7F52FF'],
  go: [SiGo, '#00ADD8'],
  restapi: [MdApi, '#111111'],
}

// Penulisan lain untuk skill yang sama (setelah dibersihkan: huruf kecil, tanpa simbol).
const ALIASES = {
  reactjs: 'react', next: 'nextjs', node: 'nodejs', expressjs: 'express', mongo: 'mongodb',
  js: 'javascript', ts: 'typescript', tailwind: 'tailwindcss', html5: 'html', htmlcss: 'html', css3: 'css',
  gitgithub: 'git', postgres: 'postgresql', vuejs: 'vue', golang: 'go', socketio: 'socketio',
  api: 'restapi', restfulapi: 'restapi', apis: 'restapi', shadcnui: 'shadcn', materialui: 'mui', jsonwebtoken: 'jwt',
}

const clean = (name) => name.toLowerCase().replace(/[^a-z0-9]/g, '')

/** Ikon untuk satu nama skill, dalam kotak putih bergaris supaya terbaca di tema gelap. */
export function SkillIcon({ name }) {
  const key = clean(name)
  const [Icon, color] = ICONS[ALIASES[key] ?? key] ?? [FaCode, '#111111']
  return (
    <span className="grid size-7 shrink-0 place-items-center border-2 border-ink bg-white" aria-hidden="true">
      <Icon size={16} color={color} />
    </span>
  )
}
