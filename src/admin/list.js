// Fungsi kecil untuk mengubah array tanpa memutasinya (dipakai semua editor).

export const patchItem = (list, index, patch) =>
  list.map((item, i) => (i === index ? { ...item, ...patch } : item))

export const removeItem = (list, index) => list.filter((_, i) => i !== index)

export function moveItem(list, index, delta) {
  const target = index + delta
  if (target < 0 || target >= list.length) return list
  const copy = [...list]
  ;[copy[index], copy[target]] = [copy[target], copy[index]]
  return copy
}
