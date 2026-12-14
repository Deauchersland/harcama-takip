export const KATEGORILER = {
  'Market': { renk: '#16a34a', ikon: '🛒' },
  'Ulaşım': { renk: '#2563eb', ikon: '🚇' },
  'Yeme-İçme': { renk: '#ea580c', ikon: '☕' },
  'Fatura': { renk: '#7c3aed', ikon: '💡' },
  'Eğlence': { renk: '#db2777', ikon: '🎮' },
  'Eğitim': { renk: '#0891b2', ikon: '📚' },
  'Diğer': { renk: '#64748b', ikon: '📦' },
}

export const ornekVeri = () => {
  const bugun = new Date()
  const g = (gunOnce) => {
    const d = new Date(bugun); d.setDate(d.getDate() - gunOnce)
    return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
  }
  return [
    { id: 1, aciklama: 'Haftalık market alışverişi', tutar: 845.5, kategori: 'Market', tarih: g(1) },
    { id: 2, aciklama: 'İstanbulkart dolum', tutar: 400, kategori: 'Ulaşım', tarih: g(2) },
    { id: 3, aciklama: 'Kahve ve sandviç', tutar: 210, kategori: 'Yeme-İçme', tarih: g(2) },
    { id: 4, aciklama: 'İnternet faturası', tutar: 449.9, kategori: 'Fatura', tarih: g(5) },
    { id: 5, aciklama: 'Football Manager DLC', tutar: 329, kategori: 'Eğlence', tarih: g(6) },
    { id: 6, aciklama: 'SQL kitabı', tutar: 375, kategori: 'Eğitim', tarih: g(9) },
    { id: 7, aciklama: 'Akşam yemeği, Kadıköy', tutar: 980, kategori: 'Yeme-İçme', tarih: g(11) },
  ]
}
