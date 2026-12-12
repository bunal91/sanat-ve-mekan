# Sunumdaki gerçek çizim örnekleri

Bu klasördeki görseller Dr. Betül Ünal'ın derse eklemek üzere sağladığı ekran görüntülerinden
hazırlandı: ekran arayüzü simgeleri (büyüt, ara, geri) ve gömülü İngilizce yazılar temizlendi, kırpıldı.
`dims.json` dosyası her görselin piksel boyutunu verir; `lib.js` içindeki `IMG()` yardımcısı bunu kullanır.

**Künye eksik:** Görsellerin çizeri ve kaynağı bilinmiyor. Sunumu paylaşmadan önce kaynakları ekleyin.

| Dosya | İçerik | Slayt |
|---|---|---|
| ufuk_yuruyen | yürüyen insanlar, göz hizası | Ufuk çizgisi |
| ufuk_kural | tüm gözler ufukta, iki istisna | Ufuk kuralı |
| goz_yuk_a | yukarıdan · göz hizası · oturarak · alçaktan | Göz yüksekliği değişirse |
| goz_yuk_b | aynı konu, çizim anı | Alıştırma: ufuk şeridi |
| fig_corbusier, fig_gehry, fig_foster, fig_piano | mimar figürleri | İnsanı tek çizgiye indirmek |
| agac_adim1–4 | gövde → taç → gölge alanı → tarama | Ağaç nasıl çizilir? |
| agac_isik | küre → taç, mürekkep | Taç bir küredir |
| agac_notlar | taç = küre kümesi (Vietnamca notlar) | Taç = küre kümesi |
| agac_plan_simge, agac_plan_suluboya | plan ağaç sembolleri | Planda ağaç |
| agac_kesit | kesit ağaç eskizleri | Kesitte ağaç |
| agac_insan | ağaç ve insan, mürekkep | Ağaç ve insan |
| agac_hiza | kesit–plan hizası, bitki adları | Aynı ağaç: kesit ve plan |

Yeni görsel eklemek için dosyayı bu klasöre koyun, `dims.json`'a boyutunu yazın ve
`slides_d.js` içinde `IMG("anahtar", x, y, w, h)` ile yerleştirin.
