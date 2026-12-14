import { useMemo, useState } from 'react'
import { KATEGORILER, ornekVeri } from './categories'
import { useLocalStorage } from './useLocalStorage'

const tl = (n) => n.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 2 })
const bugunStr = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10) }
const AY_ADLARI = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık']

function HarcamaFormu({ onEkle }) {
  const [aciklama, setAciklama] = useState('')
  const [tutar, setTutar] = useState('')
  const [kategori, setKategori] = useState('Market')
  const [tarih, setTarih] = useState(bugunStr())
  const [hata, setHata] = useState('')

  const gonder = (e) => {
    e.preventDefault()
    const sayi = parseFloat(String(tutar).replace(',', '.'))
    if (!aciklama.trim()) return setHata('Bir açıklama yaz.')
    if (!sayi || sayi <= 0) return setHata('Tutar sıfırdan büyük olmalı.')
    onEkle({ id: Date.now(), aciklama: aciklama.trim(), tutar: Math.round(sayi * 100) / 100, kategori, tarih })
    setAciklama(''); setTutar(''); setHata('')
  }

  return (
    <form className="kart form" onSubmit={gonder}>
      <h2>Yeni harcama</h2>
      <label>Açıklama<input value={aciklama} onChange={(e) => setAciklama(e.target.value)} placeholder="ör. Kahve" /></label>
      <div className="satir">
        <label>Tutar (₺)<input value={tutar} onChange={(e) => setTutar(e.target.value)} inputMode="decimal" placeholder="0,00" /></label>
        <label>Tarih<input type="date" value={tarih} onChange={(e) => setTarih(e.target.value)} /></label>
      </div>
      <label>Kategori
        <div className="kategori-secim">
          {Object.entries(KATEGORILER).map(([ad, k]) => (
            <button type="button" key={ad} className={'cip' + (kategori === ad ? ' secili' : '')}
              style={{ '--renk': k.renk }} onClick={() => setKategori(ad)}>{k.ikon} {ad}</button>
          ))}
        </div>
      </label>
      {hata && <p className="hata">{hata}</p>}
      <button className="ana-buton" type="submit">Ekle</button>
    </form>
  )
}

function KategoriDagilimi({ harcamalar }) {
  const toplam = harcamalar.reduce((a, h) => a + h.tutar, 0)
  const gruplar = Object.entries(
    harcamalar.reduce((acc, h) => ({ ...acc, [h.kategori]: (acc[h.kategori] || 0) + h.tutar }), {})
  ).sort((a, b) => b[1] - a[1])
  if (!gruplar.length) return null
  return (
    <div className="kart">
      <h2>Kategori dağılımı</h2>
      {gruplar.map(([ad, t]) => (
        <div className="bar-satir" key={ad}>
          <span className="bar-ad">{KATEGORILER[ad]?.ikon} {ad}</span>
          <div className="bar"><div style={{ width: `${(t / toplam) * 100}%`, background: KATEGORILER[ad]?.renk }} /></div>
          <span className="bar-deger">{tl(t)}</span>
        </div>
      ))}
    </div>
  )
}

export default function App() {
  const [harcamalar, setHarcamalar] = useLocalStorage('cuzdan-harcamalar', ornekVeri)
  const [butce, setButce] = useLocalStorage('cuzdan-butce', 6000)
  const [filtre, setFiltre] = useState('Tümü')
  const [ay, setAy] = useState(bugunStr().slice(0, 7))

  const aylar = useMemo(() => {
    const s = new Set(harcamalar.map((h) => h.tarih.slice(0, 7))); s.add(bugunStr().slice(0, 7))
    return [...s].sort().reverse()
  }, [harcamalar])

  const ayHarcamalari = harcamalar.filter((h) => h.tarih.startsWith(ay))
  const gorunen = ayHarcamalari
    .filter((h) => filtre === 'Tümü' || h.kategori === filtre)
    .sort((a, b) => b.tarih.localeCompare(a.tarih) || b.id - a.id)
  const ayToplam = ayHarcamalari.reduce((a, h) => a + h.tutar, 0)
  const enBuyuk = ayHarcamalari.reduce((m, h) => (h.tutar > (m?.tutar || 0) ? h : m), null)
  const oran = butce > 0 ? Math.min(ayToplam / butce, 1) : 0
  const ayEtiket = (s) => `${AY_ADLARI[+s.slice(5, 7) - 1]} ${s.slice(0, 4)}`

  return (
    <div className="sayfa">
      <header>
        <div>
          <h1>Cüzdan Defteri</h1>
          <p className="alt">Harcamalarını kaydet, kategorilere ayır, bütçeni takip et. Veriler tarayıcında saklanır.</p>
        </div>
        <select value={ay} onChange={(e) => setAy(e.target.value)} aria-label="Ay seç">
          {aylar.map((a) => <option key={a} value={a}>{ayEtiket(a)}</option>)}
        </select>
      </header>

      <section className="ozet">
        <div className="kart ozet-kart vurgu">
          <span>{ayEtiket(ay)} toplamı</span>
          <strong>{tl(ayToplam)}</strong>
          <small>{ayHarcamalari.length} harcama</small>
        </div>
        <div className="kart ozet-kart">
          <span>Aylık bütçe</span>
          <strong>{tl(Math.max(butce - ayToplam, 0))} <em>kaldı</em></strong>
          <div className="ilerleme"><div className={oran > 0.85 ? 'kritik' : ''} style={{ width: `${oran * 100}%` }} /></div>
          <label className="butce">Bütçe: <input type="number" min="0" value={butce} onChange={(e) => setButce(+e.target.value || 0)} /> ₺</label>
        </div>
        <div className="kart ozet-kart">
          <span>En büyük harcama</span>
          <strong>{enBuyuk ? tl(enBuyuk.tutar) : '-'}</strong>
          <small>{enBuyuk ? `${KATEGORILER[enBuyuk.kategori]?.ikon} ${enBuyuk.aciklama}` : 'Henüz harcama yok'}</small>
        </div>
      </section>

      <main className="izgara">
        <div className="sol">
          <HarcamaFormu onEkle={(h) => setHarcamalar([h, ...harcamalar])} />
          <KategoriDagilimi harcamalar={ayHarcamalari} />
        </div>
        <div className="kart liste">
          <div className="liste-baslik">
            <h2>Harcamalar</h2>
            <select value={filtre} onChange={(e) => setFiltre(e.target.value)} aria-label="Kategori filtresi">
              <option>Tümü</option>
              {Object.keys(KATEGORILER).map((k) => <option key={k}>{k}</option>)}
            </select>
          </div>
          {gorunen.length === 0 && <p className="bos">Bu ay için kayıt yok. Soldan ilk harcamanı ekle.</p>}
          <ul>
            {gorunen.map((h) => (
              <li key={h.id}>
                <span className="rozet" style={{ background: KATEGORILER[h.kategori]?.renk }}>{KATEGORILER[h.kategori]?.ikon} {h.kategori}</span>
                <div className="bilgi"><b>{h.aciklama}</b><small>{new Date(h.tarih + 'T00:00').toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' })}</small></div>
                <span className="tutar">{tl(h.tutar)}</span>
                <button className="sil" aria-label="Sil" onClick={() => setHarcamalar(harcamalar.filter((x) => x.id !== h.id))}>✕</button>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <footer>React + Vite · LocalStorage · Yapay zeka destekli geliştirildi · İbrahim Efe Boz</footer>
    </div>
  )
}
