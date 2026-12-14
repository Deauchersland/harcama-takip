import { useEffect, useState } from 'react'

// Durumu tarayıcının LocalStorage'ında saklayan küçük bir hook
export function useLocalStorage(anahtar, baslangic) {
  const [deger, setDeger] = useState(() => {
    try {
      const kayit = localStorage.getItem(anahtar)
      return kayit !== null ? JSON.parse(kayit) : (typeof baslangic === 'function' ? baslangic() : baslangic)
    } catch {
      return typeof baslangic === 'function' ? baslangic() : baslangic
    }
  })
  useEffect(() => {
    try { localStorage.setItem(anahtar, JSON.stringify(deger)) } catch { /* depolama kapalıysa sessiz geç */ }
  }, [anahtar, deger])
  return [deger, setDeger]
}
