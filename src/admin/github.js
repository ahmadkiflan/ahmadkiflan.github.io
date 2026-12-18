/* Semua komunikasi dengan GitHub ada di file ini.
   Admin membaca dan menulis file public/content.json di repo lewat GitHub Contents API. */

// Lokasi file konten di dalam repo.
export const CONTENT_PATH = 'public/content.json';

/** Menebak owner dan repo dari alamat USERNAME.github.io[/nama-repo]/admin.html. */
export function guessRepo() {
  const {hostname, pathname} = window.location;
  if (!hostname.endsWith('.github.io')) return {owner: '', repo: ''};

  const owner = hostname.split('.')[0];
  const parts = pathname.split('/').filter(Boolean);
  const firstIsFile = parts.length === 1 && /\.html?$/.test(parts[0]);
  const repo = parts.length === 0 || firstIsFile ? `${owner}.github.io` : parts[0];
  return {owner, repo};
}

// Base64 yang aman untuk huruf non-ASCII (é, emoji, dst).
const toBase64 = (text) => btoa(String.fromCharCode(...new TextEncoder().encode(text)));
const fromBase64 = (b64) =>
  new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\s/g, '')), (c) => c.charCodeAt(0)));

async function request(cfg, method, body, path = CONTENT_PATH) {
  const url = `https://api.github.com/repos/${cfg.owner}/${cfg.repo}/contents/${path}`;
  const headers = {
    Authorization: `Bearer ${cfg.token}`,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  if (body) headers['Content-Type'] = 'application/json';

  const res = await fetch(method === 'GET' ? `${url}?ref=${encodeURIComponent(cfg.branch)}` : url, {
    method,
    headers,
    body: body && JSON.stringify(body),
    cache: 'no-store',
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(json.message || `HTTP ${res.status}`);
    error.status = res.status;
    throw error;
  }
  return json;
}

/** Mengambil content.json. Mengembalikan { content, sha }. */
export async function loadContent(cfg) {
  const file = await request(cfg, 'GET');
  return {content: JSON.parse(fromBase64(file.content)), sha: file.sha};
}

/** Menyimpan content.json. Mengembalikan sha versi baru. */
export async function saveContent(cfg, content, sha) {
  const result = await request(cfg, 'PUT', {
    message: 'Update konten via admin',
    content: toBase64(JSON.stringify(content, null, 2) + '\n'),
    sha,
    branch: cfg.branch,
  });
  return result.content.sha;
}

/** Mengunggah foto (base64 tanpa awalan data:) ke repo. Menimpa file lama jika ada. */
export async function uploadPhoto(cfg, path, base64) {
  let sha;
  try {
    sha = (await request(cfg, 'GET', undefined, path)).sha;
  } catch (error) {
    if (error.status !== 404) throw error; // 404 = belum ada, itu normal
  }
  await request(
    cfg,
    'PUT',
    {message: 'Update foto via admin', content: base64, sha, branch: cfg.branch},
    path,
  );
}

/** Mengubah error GitHub menjadi kalimat yang jelas untuk pengguna. */
export function describeError(error) {
  switch (error.status) {
    case 401:
      return 'Token salah atau sudah kedaluwarsa. Buat token baru.';
    case 403:
      return 'Token tidak punya izin. Pastikan izin Contents diset ke Read and write untuk repo ini.';
    case 404:
      return `Repo atau ${CONTENT_PATH} tidak ditemukan. Cek owner, nama repo, branch, dan pastikan file itu ada di repo.`;
    case 409:
    case 422:
      return 'Konflik versi: file di GitHub berubah. Klik Muat ulang, lalu ulangi perubahanmu.';
    default:
      return error instanceof TypeError
        ? 'Tidak bisa menghubungi GitHub. Cek koneksi internet.'
        : error.message;
  }
}
