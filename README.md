# Sayıştay Çizgi Kitaplığı

Gençlere KKTC Sayıştay denetim raporlarını anlaşılır, görsel ve etkileşimli bir kitap deneyimiyle sunan açık kaynaklı interaktif çizgi roman kitaplığı.

## Yayındaki Sayılar

1. **Rapor 01/2026** — *Kayıp 315.300 Doların İzinde* (K.T. Kıyı Emniyeti)
2. **MD 21/2026** — *Milyonluk Müze Turnikeleri Neden Hiç Çalışmadı?* (Eski Eserler ve Müzeler Dairesi)
3. **MD 4/2026** — *Tek Bir Parantezle Aşılan Yasa* (KKTC Kalkınma Bankası — SÜTEK & TÜK)
4. **MD 19/2026** — *20 Yıl Tek Taş Onarılmayan Tarihi Harup Ambarı* (Eski Eserler ve Müzeler Dairesi — Esentepe)
5. **MD 6/2026** — *Zamanında Takip Edilmeyen Eski Haber Borçları* (Türk Ajansı-Kıbrıs — T.A.K.)
6. **MD 10/2026** — *Acil İlaç Alımlarında Aşılan 69,7 Milyon TL’lik Tavan* (İlaç ve Eczacılık Dairesi — Sağlık Bakanlığı)
7. **MD 13/2026** — *4,3 Milyon Euro’luk Sayaç İhalesinde Eriyen Kalkan* (KIB-TEK)
8. **MD 16/2026** — *Flaş Patlıyor Ama Ceza Neden Kesilmiyor?* (Ulaştırma Bakanlığı & Polis Genel Müdürlüğü)
9. **Çevre Denetimi · Kalecik** — *Denizimiz İhmale Gelmez: Kalecik Fuel Oil Felaketi* (Çevre Koruma Dairesi & Aksa Enerji)
10. **MD 10/2025** — *Devlette Söz Uçar, Yazılı Kayıt Kalır* (KIB-TEK & Merkezi İhale Komisyonu — 143/2024 Sayaç İhalesi)

## Özellikler

- Ciltli kitap görünümü ve 3D sayfa çevirme animasyonu
- Her sayfa için genç dilinde sade özet ve **Tıkla-Öğren Sözlük** terimleri
- Yakınlaştırma (büyüteç) ve tam ekran okuma modu
- Arka kapakta **Denetim Karnesi** ve 3 soruluk **Mini Denetçi Testi**
- Klavye (`←` / `→`, `Z`, `F`) ve mobil kaydırma (swipe) desteği

## Yeni Sayı Ekleme

1. Çizgi roman sayfalarını `assets/comics/<rapor-id>/page-1.webp` ... (ve kitaplık küçük resmi için `thumb.webp`) şeklinde yerleştirin.
2. `data/comics.js` içindeki `COMIC_BOOKS` dizisine yeni rapor nesnesini ekleyin.
