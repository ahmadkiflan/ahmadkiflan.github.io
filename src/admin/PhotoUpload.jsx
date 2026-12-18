import {useState} from 'react';
import {Card} from '../components/ui.jsx';
import {describeError, uploadPhoto} from './github.js';

const PHOTO_PATH = 'public/photo.jpg'; // lokasi di repo
const SIZE = 800; // foto dipotong persegi lalu dikecilkan ke 800x800

/** Memotong foto jadi persegi (bagian tengah) dan mengubahnya ke JPEG ringan. */
async function toSquareJpeg(file) {
  const bitmap = await createImageBitmap(file);
  const side = Math.min(bitmap.width, bitmap.height);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = Math.min(SIZE, side);
  canvas
    .getContext('2d')
    .drawImage(
      bitmap,
      (bitmap.width - side) / 2,
      (bitmap.height - side) / 2,
      side,
      side,
      0,
      0,
      canvas.width,
      canvas.height,
    );
  const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
  return {dataUrl, base64: dataUrl.split(',')[1]};
}

export default function PhotoUpload({config, photo, onChange}) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null); // { ok, text }
  const [preview, setPreview] = useState(null);

  async function handleFile(event) {
    const file = event.target.files[0];
    event.target.value = ''; // supaya file yang sama bisa dipilih lagi
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setMessage({ok: false, text: 'File harus berupa gambar (JPG, PNG, atau WebP).'});
      return;
    }

    setBusy(true);
    setMessage(null);
    try {
      const {dataUrl, base64} = await toSquareJpeg(file);
      await uploadPhoto(config, PHOTO_PATH, base64);
      setPreview(dataUrl);
      // "?v=" mengubah alamat gambar supaya browser mengambil foto yang baru.
      onChange(`photo.jpg?v=${Date.now()}`);
      setMessage({
        ok: true,
        text: 'Foto terunggah. Klik Simpan di atas untuk memasangnya di situs.',
      });
    } catch (error) {
      setMessage({ok: false, text: describeError(error)});
    }
    setBusy(false);
  }

  return (
    <Card className='grid gap-4'>
      <h2 className='text-2xl font-bold'>Foto</h2>
      <div className='flex flex-wrap items-center gap-5'>
        <div className='grid size-32 shrink-0 place-items-center overflow-hidden border-3 border-ink bg-yellow font-mono text-xs font-bold text-black'>
          {preview || photo ? (
            <img
              src={preview || photo}
              alt='Foto profil saat ini'
              className='size-full object-cover'
            />
          ) : (
            'BELUM ADA'
          )}
        </div>
        <div className='grid min-w-0 gap-2'>
          <label className='inline-block w-fit cursor-pointer border-3 border-ink bg-lime px-4 py-2 font-bold text-black shadow-brutal-sm has-disabled:opacity-50 has-focus-visible:outline-4 has-focus-visible:outline-blue'>
            {busy ? 'Mengunggah…' : photo ? 'Ganti foto' : 'Pilih foto'}
            <input
              type='file'
              accept='image/*'
              className='sr-only'
              disabled={busy}
              onChange={handleFile}
            />
          </label>
          <p className='font-mono text-sm'>
            Foto otomatis dipotong persegi dari bagian tengah. Pakai foto wajah yang dekat.
          </p>
          {photo && (
            <button
              type='button'
              className='w-fit cursor-pointer font-mono text-sm underline'
              onClick={() => {
                setPreview(null);
                onChange('');
              }}
            >
              Hapus foto (kembali ke inisial)
            </button>
          )}
        </div>
      </div>
      {message && (
        <p
          role='status'
          className={`border-3 border-ink px-3 py-2 font-bold ${message.ok ? 'bg-lime text-black' : 'bg-red text-white'}`}
        >
          {message.text}
        </p>
      )}
    </Card>
  );
}
