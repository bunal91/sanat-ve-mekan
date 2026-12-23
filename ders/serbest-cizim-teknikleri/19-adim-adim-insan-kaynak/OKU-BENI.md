# Adım Adım İnsan: kaynak

Çizimlerin tamamı bu ders için üretildi (dış kaynak yok). Dört adım düzeni hocanın gönderdiği diyagramdan esinlendi;
önden görünüşün konturu o diyagramdaki oranlara göre yeniden çizildi.

- `araclar/figur.py`: tek iskeletten dört adımı (elips, blok, eklem, kontur) ve üstten bakışı üretir. Yeni poz için `POZ` ve `UST` sözlüklerine açı ekleyin.
- `araclar/uret.py`: bütün çizimleri ve plan sahnelerini SVG olarak yazar; `araclar/png.js` PNG'ye çevirir.
- `svg/`: düzenlenebilir vektör çizimler (Illustrator, Inkscape, AutoCAD).
- `buildS.js` sunumu, `buildA.js` öğrenci sayfalarını üretir: `NODE_PATH=<pptxgenjs ve playwright yolu> node buildS.js <çıktı klasörü>`

Birim cm'dir, insan boyu 175 cm.
