# İnsan Çizmek: gösterim sunumu, kaynak

`build.js` tek kaynaktan PowerPoint ve PDF üretir (16:9):
`NODE_PATH=<pptxgenjs ve playwright yolu> node build.js <çıktı klasörü>`

| Görsel | Kaynak |
|---|---|
| `adam`, `kadin`, `sapkali`, `elveren`, `cocuk`, `s_kural`, `s_cocuk`, `s_dansci`, `s_grup` | hocanın sağladığı "all eyes are on the horizon line" çizimi; kişiler ayrıldı, yazılar silindi, **künye eksik** |
| `s_yuruyen` | hocanın sağladığı "eye line / horizon line" çizimi, yazılar silindi, **künye eksik** |
| `oran` | C. H. Weigall, *The Art of Figure Drawing*, 1852 (kılavuz çizgileri temizlendi): https://archive.org/details/artoffiguredrawi00weig |
| `l_*` | E. G. Lutz, *Practical Drawing*, 1915: https://archive.org/details/practicaldrawin00lutzgoog |

`dims.json` her kişinin göz ve ayak yüksekliğini tutar; `KISI(ad, x, gözY, ayakY)` figürü ufka göre yerleştirir.
