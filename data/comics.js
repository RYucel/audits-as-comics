/**
 * Sayıştay Çizgi Kitaplığı — Veri Kaynağı
 * Yeni bir çizgi roman serisi eklemek için COMIC_BOOKS dizisine yeni bir nesne ekleyin
 * ve görselleri assets/comics/<id>/ klasörüne yerleştirin.
 */

export const COMIC_BOOKS = [
  {
    id: 'rapor-012026',
    reportCode: 'Rapor 01/2026',
    year: 2026,
    auditPeriod: '2021–2023 Mali Yılları',
    institution: 'K.T. Kıyı Emniyeti (K.T.K.E.)',
    title: 'Kayıp 315.300 Doların İzinde',
    subtitle: 'Bir kamu şirketi neden birden zarar etti? Römorkör faturalarının peşindeki iki denetçinin hikâyesi.',
    readingTime: '3 dk',
    coverImage: 'assets/comics/rapor-012026/page-1.webp',
    thumbImage: 'assets/comics/rapor-012026/thumb.webp',
    accentColor: '#b92b27',
    tags: ['Denizcilik', 'Kamu Zararı', 'Tüzük İhlali'],
    keyMetrics: [
      { label: '2023 Yılı Zararı', value: '3.883.624 TL', tone: 'neutral' },
      { label: '1. Bulgu (Eksik Tarife)', value: '107.400 $', tone: 'warning' },
      { label: '2. Bulgu (Römorkörsüz Sefer)', value: '207.900 $', tone: 'warning' },
      { label: 'Toplam Kamu Zararı', value: '315.300 $', tone: 'danger' },
    ],
    pages: [
      {
        number: 1,
        title: 'Bilançodaki Sürpriz Düşüş',
        image: 'assets/comics/rapor-012026/page-1.webp',
        alt: 'Sayfa 1: Genç ve kıdemli Sayıştay denetçisi K.T. Kıyı Emniyeti şirketinin 2023 zararını ve römorkör faturalarını inceliyor.',
        summary:
          '2021 ve 2022 yıllarını kârla kapatan K.T. Kıyı Emniyeti, 2023’te aniden 3,88 milyon TL zarar açıklıyor. İki denetçi faturaları açınca gemi manevra saatleri ile kesilen tutarların uyuşmadığını fark ediyor.',
        callout: 'İpucu: Bir kamu kurumunun gelir kuralları yasa ve tüzükle sabittir; keyfi değiştirilemez.',
        terms: [
          {
            term: 'Bilanço',
            definition: 'Bir kurumun belirli bir dönemdeki gelir, gider, varlık ve borçlarını gösteren mali fotoğraf.',
          },
          {
            term: 'Römorkör',
            definition: 'Dev yük gemilerini ve tankerleri limana güvenle yanaştırmak için itip çeken yüksek güçlü özel tekne.',
          },
          {
            term: 'Kılavuzluk Tüzüğü',
            definition: '83/2007 sayılı Yasa kapsamında, limanlarda verilecek kılavuzluk ve römorkör hizmetlerinin kurallarını ve ücretlerini belirleyen resmi düzenleme.',
          },
        ],
      },
      {
        number: 2,
        title: '1. Bulgu: Eksik Kesilen Faturalar',
        image: 'assets/comics/rapor-012026/page-2.webp',
        alt: 'Sayfa 2: Bir saati aşan manevralar ve yolda geçen sürenin faturaya eksik yazılmasıyla oluşan 107.400 dolarlık kayıp anlatılıyor.',
        summary:
          'Tüzük, 1 saati aşan manevraların ve yolda geçen sürenin tam ücretlendirilmesini emrediyor. Ancak eski yönetim kendi yorumuyla sabit ücret almış. Sonuç: 3 yılda tam 107.400 dolar eksik tahsilat!',
        callout: 'Yeni Müdür Kaptan Murat Salel de 27.09.2024’te iç denetimlerde aynı eksiğin tespit edildiğini doğruladı.',
        terms: [
          {
            term: 'Eksik Tahsilat',
            definition: 'Kurumun yasal olarak alması gereken bir geliri, daha düşük hesaplayarak veya hiç almayarak kasasına eksik sokması.',
          },
          {
            term: 'İç Denetim',
            definition: 'Kurumun kendi işleyişini dışarıdan biri gelmeden önce içeride kontrol ederek hataları bulma süreci.',
          },
        ],
      },
      {
        number: 3,
        title: '2. Bulgu: Römorkörsüz Yanaşan Gemiler',
        image: 'assets/comics/rapor-012026/page-3.webp',
        alt: 'Sayfa 3: Kalecik Akaryakıt, Alçı-Çimento ve Teknecik Santrali tesislerindeki zorunlu römorkör kuralı ve 3.500 Groston muafiyet hatası.',
        summary:
          'Kalecik Akaryakıt, Alçı-Çimento ve Teknecik Santrali gibi kritik tesislere gelen her gemi boyutuna bakılmaksızın römorkör almak zorunda. Fakat Limanlar Dairesi kayıtları incelenince 3.500 Groston altındaki gemilerin yasadışı biçimde muaf tutulduğu ortaya çıkıyor.',
        callout: 'Tüzük Madde 11(5)(B)’de hiçbir boyut sınırı yoktur; kritik tesislerde her gemi kapsama girer.',
        terms: [
          {
            term: 'Groston (GRT)',
            definition: 'Bir geminin kapalı iç hacmini gösteren uluslararası ölçü birimi. Geminin büyüklüğünü sınıflandırmak için kullanılır.',
          },
          {
            term: 'Muafiyet',
            definition: 'Bir yükümlülükten veya ücretten yasal olarak hariç tutulma durumu. Yasal dayanak olmadan muafiyet tanınamaz.',
          },
        ],
      },
      {
        number: 4,
        title: 'Çapraz Kontrol ve 315.300 Dolarlık Fatura',
        image: 'assets/comics/rapor-012026/page-4.webp',
        alt: 'Sayfa 4: 90 geminin 180 seferine römorkör çağrılmadığı, güvenlik riski ve toplam 315.300 dolarlık kamu zararı hesaplanıyor.',
        summary:
          'Yalnızca 2023’te 90 geminin tam 180 seferine römorkör çağrılmamış! Bu durum sadece 207.900 dolarlık ek gelir kaybı yaratmakla kalmıyor; akaryakıt ve enerji tesislerinde can ve mal güvenliğini de riske atıyor.',
        callout: 'İki bulgunun toplamı: 107.400 $ + 207.900 $ = 315.300 $ kamu kaybı.',
        terms: [
          {
            term: 'Çapraz Kontrol',
            definition: 'İki farklı kurumun kayıtlarını (ör. Limanlar Dairesi gemi listesi ile K.T.K.E. faturalarını) karşılaştırarak gizli tutarsızlıkları yakalama yöntemi.',
          },
          {
            term: 'Can ve Mal Güvenliği',
            definition: 'Özellikle yakıt tankerlerinin kıyıya çarpma veya sızıntı riskine karşı römorkör desteğiyle güvenle yanaştırılması.',
          },
        ],
      },
      {
        number: 5,
        title: 'Final Raporu ve Savcılık Süreci',
        image: 'assets/comics/rapor-012026/page-5.webp',
        alt: 'Sayfa 5: Taslak rapora cevap verilmemesi üzerine final raporuna Kamu Zararı mührü vuruluyor ve KKTC Hukuk Dairesine bildiriliyor.',
        summary:
          'Taslak rapor 14.11.2025’te kuruma gönderiliyor ama süre dolmasına rağmen tek bir yorum bile gelmiyor. Sayıştay, 41/2019 sayılı Yasa uyarınca "Kamu Zararı" tespiti yapıp dosyayı KKTC Hukuk Dairesi’ne (Savcılık) teslim ediyor.',
        callout: 'Sayıştay denetimi hesap verilebilirliğin ilk adımıdır; hukuki takip artık savcılık makamındadır.',
        terms: [
          {
            term: 'Taslak Rapor',
            definition: 'Denetim kesinleşmeden önce ilgili kuruma görüş ve savunmasını sunması için gönderilen ön rapor.',
          },
          {
            term: 'Kamu Zararı',
            definition: '41/2019 sayılı Yasa Madde 89-2(D)’ye göre kamu gelirlerinin kurala aykırı biçimde eksik tahsil edilmesi veya kamu kaynağının kayba uğratılması.',
          },
          {
            term: 'KKTC Hukuk Dairesi',
            definition: 'Devletin hukuk işlerini ve savcılık (kamu davası) süreçlerini yürüten anayasal kurum.',
          },
        ],
      },
    ],
    takeaway:
      'Kamu kurumlarının kurallara uymaması yalnızca kağıt üzerinde bir hata değildir; hem hepimizin ortak kaynağı olan kamu gelirinin eksilmesine hem de kritik tesislerde güvenlik riskine yol açar. Sayıştay denetimi bu kayıpları görünür kılar.',
    quiz: [
      {
        question: 'K.T.K.E. eski yönetimi 1. bulguda tüzüğü nasıl ihlal etti?',
        options: [
          'Römorkörleri tamamen hizmet dışı bıraktı.',
          'Tüzüğü kendi yorumlayarak aşan süre ve yol zamanını eksik faturalandırdı.',
          'Sadece yabancı gemilerden ücret aldı.',
        ],
        correctIndex: 1,
        explanation: 'Doğru! Kılavuzluk Tüzüğü aşan süre ve yol zamanının tam hesaplanmasını emrederken sabit tarife uygulanması 107.400 $ kayba yol açtı.',
      },
      {
        question: 'Kalecik Akaryakıt ve Teknecik Santrali gibi tesislerde 3.500 Groston altı gemiler römorkörden muaf mıdır?',
        options: [
          'Evet, küçük gemiler her zaman muaftır.',
          'Hayır, Tüzük Madde 11(5)(B)’de hiçbir boyut sınırı yoktur.',
          'Sadece yaz aylarında muaftır.',
        ],
        correctIndex: 1,
        explanation: 'Harika! Tüzükte boyut sınırı olmadığı için tüm gemilerin römorkör alması zorunludur; aksi hem gelir kaybı hem büyük güvenlik riskidir.',
      },
      {
        question: 'Sayıştay toplam 315.300 dolarlık kamu zararını kesinleştirdiğinde ne yaptı?',
        options: [
          'Raporu sadece arşivde sakladı.',
          'Dosyayı resmen KKTC Hukuk Dairesi’ne (Savcılık) bildirdi.',
          'Kuruma yeni römorkör satın aldı.',
        ],
        correctIndex: 1,
        explanation: 'Tam isabet! Sayıştay denetimi tamamlandığında kamu zararı bulguları hukuki işlem ve hesap verme süreci için KKTC Hukuk Dairesi’ne iletilir.',
      },
    ],
  },
  {
    id: 'rapor-md212026',
    reportCode: 'MD 21/2026',
    year: 2026,
    auditPeriod: '2019–2026 (İhale 409/2019)',
    institution: 'Eski Eserler ve Müzeler Dairesi',
    title: 'Milyonluk Müze Turnikeleri Neden Hiç Çalışmadı?',
    subtitle: 'Altı yıl boyunca tek bilet bile kesmeyen bilet makineleri, kayıp demirbaş kayıtları ve açık havada çürüyen milyonluk sistemin hikâyesi.',
    readingTime: '3 dk',
    coverImage: 'assets/comics/rapor-md212026/page-1.webp',
    thumbImage: 'assets/comics/rapor-md212026/thumb.webp',
    accentColor: '#b92b27',
    tags: ['Kültürel Miras', 'Kamu İhalesi', 'Demirbaş & Altyapı'],
    keyMetrics: [
      { label: 'Ödenen Kamu Kaynağı', value: '1.367.055 TL', tone: 'danger' },
      { label: 'Çalışmadan Geçen Süre', value: '6 Yıl', tone: 'warning' },
      { label: 'Değişen Daire Müdürü', value: '5 Müdür', tone: 'neutral' },
      { label: 'Kesilen Bilet Sayısı', value: '0 Bilet', tone: 'warning' },
    ],
    takeaway:
      'İyi bir kamu harcaması sadece ihale açıp cihaz almak değildir. Altyapı, koruma ve resmi demirbaş takibi yapılmadığında halkın vergisiyle alınan milyonluk sistemler tek bir gün bile hizmet veremeden çürüyebilir.',
    pages: [
      {
        number: 1,
        title: 'Toza Terk Edilen Bilet Makineleri',
        image: 'assets/comics/rapor-md212026/page-1.webp',
        alt: 'Sayfa 1: Sayıştay Denetçisi Buket Alioğlu Özgürlü, Lefkoşa Lüzinyan Evinde envanterde görünmeyen ve 6 yıldır çalışmayan 1.367.055,36 TL değerindeki müze turnike ve bilet makinelerini inceliyor.',
        summary:
          'Lefkoşa Lüzinyan Evi’nde yapılan denetimde, envanter listesinde bile görünmeyen bilet makineleri ve turnikeler bulunuyor. 2020 yılında tüm müzeler için KDV dahil 1.367.055,36 TL ödenmiş ama 6 yıldır tek bir bilet bile kesilmemiş!',
        callout: 'Sayıştay, devletin ortak bütçesinden çıkan her kuruşun amacına ulaşıp ulaşmadığını denetler.',
        terms: [
          {
            term: 'Envanter Listesi',
            definition: 'Bir kurumun sahip olduğu tüm cihaz, eşya ve malzemenin adet ve konum bilgisiyle kayıtlı olduğu resmi sayım listesi.',
          },
          {
            term: 'Ortak Bütçe',
            definition: 'Vatandaşların ödediği vergilerle oluşan ve müze, okul, hastane gibi kamu hizmetlerini yaşatmak için kullanılan devlet kaynağı.',
          },
        ],
      },
      {
        number: 2,
        title: 'Kayıtsız Cihazlar ve Amaç Dışı Kullanım',
        image: 'assets/comics/rapor-md212026/page-2.webp',
        alt: 'Sayfa 2: Eski Eserler ve Müzeler Dairesi Müdürü Emine Hilkat ile görüşme, demirbaş defterindeki eksik kayıtlar ve bilet bilgisayarının ofis PCsi olarak kullanılması.',
        summary:
          'Cihazlar dört bölgeye tutanakla gönderilmiş ama Daire’nin kendi demirbaş defterine hiç yazılmamış. Kayıt olmayınca takip de kopmuş: Taş Eserler Müzesi’nin bilet bilgisayarı bile Restorasyon Laboratuvarı’nda ofis bilgisayarına dönüşmüş!',
        callout: 'Demirbaş kaydı tutulmayan kamu malları kolayca amaç dışı kullanılır ve denetimden kaçar.',
        terms: [
          {
            term: 'Demirbaş Kaydı',
            definition: 'Devletin satın aldığı her kalıcı eşyanın (bilgisayar, turnike, masa vb.) nerede ve kimin sorumluluğunda olduğunu gösteren resmi takip defteri.',
          },
          {
            term: 'Tutanak',
            definition: 'Bir teslimatın veya durumun tarih ve imzalarla resmen belgelendiği yazılı kayıt.',
          },
        ],
      },
      {
        number: 3,
        title: 'Altyapı Hazırlanmadan Açılan İhale',
        image: 'assets/comics/rapor-md212026/page-3.webp',
        alt: 'Sayfa 3: Teknik sorumlu Ahmet Ercan, 409/2019 sayılı kamu ihalesinin elektrik ve internet altyapısı olmadan açıldığını, Girne Kalesindeki iki sunucunun boş yattığını ve 5 müdür değiştiğini anlatıyor.',
        summary:
          'Projenin teknik sorumlusu durumu tek cümleyle özetliyor: "Elektriği, interneti olmayan eve akıllı televizyon almak gibiydi." 409/2019 sayılı ihale altyapı ve restorasyonlar bitmeden açılmış; iki ana sunucu Girne Kalesi’nde boş yatarken 2019–2026 arasında 5 müdür değişmiş.',
        callout: 'Pandemi, bütçe darlığı ve yönetim değişiklikleriyle yarım kalan proje yıllarca ertelendi.',
        terms: [
          {
            term: 'Kamu İhalesi',
            definition: 'Devletin mal veya hizmet alırken şeffaf, rekabetçi ve kurallı biçimde en uygun teklifi seçme süreci (ör. 409/2019 sayılı ihale).',
          },
          {
            term: 'Altyapı',
            definition: 'Bir sistemin çalışabilmesi için önceden hazır olması gereken elektrik, internet, kablolama ve fiziksel ortam koşulları.',
          },
        ],
      },
      {
        number: 4,
        title: 'Güneş ve Yağmur Altında Çürüyen Turnikeler',
        image: 'assets/comics/rapor-md212026/page-4.webp',
        alt: 'Sayfa 4: Restorasyon biriminin tarihi taşlara zarar vermesin diye koruyucu tenteye izin vermemesi sonucu yaz güneşi ve kış yağmurunda paslanıp arızalanan dış mekan turnikeleri.',
        summary:
          'İhale şartnamesi dışarıdaki turnikeler için koruyucu tente istiyordu; ancak restorasyon birimi tarihi taşlara zarar vermesin diye izin vermedi. Korunaksız kalan milyonluk sistem yaz sıcağında kavruldu, kış yağmurunda su aldı ve 2024’te tamamen çürüdü.',
        callout: 'Kurum içi birimler önceden koordine olsaydı cihazlar açık havada boşa çürümezdi.',
        terms: [
          {
            term: 'Şartname',
            definition: 'Bir ihalede alınacak ürünün teknik özelliklerini, kurulum koşullarını ve koruma gereksinimlerini belirleyen resmi belge.',
          },
          {
            term: 'Restorasyon Birimi',
            definition: 'Tarihi yapıların özgün dokusunu bozmadan korunmasından ve onarım izinlerinden sorumlu uzman birim.',
          },
        ],
      },
      {
        number: 5,
        title: 'Kamu Zararı ve Hukuk Dairesi Süreci',
        image: 'assets/comics/rapor-md212026/page-5.webp',
        alt: 'Sayfa 5: 41/2019 Sayılı Yasa Madde 89/1 kapsamında kamu zararı tespiti, üç soruda özet ve dosyanın KKTC Hukuk Dairesine iletilmesi.',
        summary:
          'Sayıştay, 41/2019 sayılı Yasa Madde 89/1 uyarınca 1.367.055,36 TL’lik harcamanın amacına ulaşmadığını ve kamu zararı doğduğunu tespit ediyor. Daire demirbaş kayıtlarını düzeltecek; sorumlular hakkındaki son kararı KKTC Hukuk Dairesi verecek.',
        callout: 'Üç Soruda Özet: Altyapısız alım çürüdü → Kayıtsızlık kamu zararı doğurdu → Dosya Hukuk Dairesi’ne gidiyor.',
        terms: [
          {
            term: 'Kamu Zararı (Madde 89/1)',
            definition: '41/2019 sayılı Yasa’ya göre kasıt veya ihmal yüzünden devlet parasının boşa gitmesi ya da değerini yitirmesi.',
          },
          {
            term: 'İhmal',
            definition: 'Gerekli özen, planlama ve kontrol sorumluluğunun yerine getirilmemesi sonucu zarara yol açılması.',
          },
          {
            term: 'KKTC Hukuk Dairesi',
            definition: 'Kamu zararına neden olan sorumlular hakkında yasal işlem ve savcılık sürecini yürüten anayasal kurum.',
          },
        ],
      },
    ],
    quiz: [
      {
        question: 'Milyonluk müze turnike projesi neden daha başından aksadı?',
        options: [
          'Müzeler ziyaretçilere tamamen kapalıydı.',
          'Elektrik ve internet altyapısı ile restorasyonlar tamamlanmadan ihale açıldı.',
          'Turnikeler sadece yurt dışından kiralanmıştı.',
        ],
        correctIndex: 1,
        explanation: 'Doğru! Teknik sorumlunun dediği gibi, altyapı hazırlanmadan ihale açılması "elektriği olmayan eve akıllı TV almak" gibi oldu.',
      },
      {
        question: 'Dışarıya kurulan turnikeler 2024’e gelindiğinde neden kullanılamaz hale geldi?',
        options: [
          'Koruyucu tente izni çıkmayınca güneş ve yağmur altında kalıp çürüdüler.',
          'Ziyaretçi yoğunluğundan aşındılar.',
          'Yazılım lisansı bittiği için söküldüler.',
        ],
        correctIndex: 0,
        explanation: 'Harika! Tarihi taşlara zarar vermesin diye tenteye izin verilmeyince cihazlar açık havada sıcaktan kavruldu ve yağmurdan su aldı.',
      },
      {
        question: 'Demirbaş kaydının yapılmaması hangi soruna yol açtı?',
        options: [
          'Cihazların garantisi uzadı.',
          'Cihazların takibi koptu ve bilet bilgisayarı bile ofis PC’si olarak amaç dışı kullanıldı.',
          'Müze giriş ücretleri düştü.',
        ],
        correctIndex: 1,
        explanation: 'Tam isabet! Resmi demirbaş listesine kaydedilmeyen kamu malları denetimden kaçar ve kolayca amaç dışı kullanılır.',
      },
    ],
  },
  {
    id: 'rapor-md42026',
    reportCode: 'MD 4/2026',
    year: 2026,
    auditPeriod: '2020–2023 (2023 Hesapları Denetimi)',
    institution: 'KKTC Kalkınma Bankası (SÜTEK & TÜK)',
    title: 'Tek Bir Parantezle Aşılan Yasa',
    subtitle: 'Devlet Kefaleti ve zorunlu komite raporu olmadan kullandırılan 90 milyon TL’lik dev kredilerin perde arkası.',
    readingTime: '3 dk',
    coverImage: 'assets/comics/rapor-md42026/page-1.webp',
    thumbImage: 'assets/comics/rapor-md42026/thumb.webp',
    accentColor: '#b92b27',
    tags: ['Bankacılık', 'Devlet Kefaleti', 'Bütçe Yasası'],
    keyMetrics: [
      { label: '2020 SÜTEK Kredisi', value: '20 Milyon TL', tone: 'warning' },
      { label: '2021 SÜTEK + TÜK', value: '70 Milyon TL', tone: 'danger' },
      { label: 'Tespit Edilen İhlal', value: '3 Ayrı Yasa', tone: 'warning' },
      { label: 'Denetim Sonucu', value: 'Hukuk Dairesi', tone: 'neutral' },
    ],
    takeaway:
      'Kamu bankalarının dağıttığı milyonlarca liralık krediler, keyfi kararlarla değil sıkı yasal güvenlik kilitleriyle korunur. Bir iç yazıya eklenen parantez ve tek imza, Bakanlar Kurulu yetkisinin ve Bütçe Yasası’nın yerine geçemez.',
    pages: [
      {
        number: 1,
        title: 'Alarm Veren İki Dev Kredi Dosyası',
        image: 'assets/comics/rapor-md42026/page-1.webp',
        alt: 'Sayfa 1: Sayıştay Denetçisi Numan Önder, KKTC Kalkınma Bankasının 2023 hesaplarını incelerken SÜTEK ve TÜK kredi dosyalarında Durum Tespit Raporu ve Devlet Garantisi eksik olduğunu fark ediyor.',
        summary:
          'Sayıştay Denetçisi Numan Önder, KKTC Kalkınma Bankası’nın 2023 hesaplarını incelerken SÜTEK ve TÜK’e verilen iki dev kredi dosyasında alarm veren eksikler buluyor: Milyonlarca lira verilmeden önce zorunlu olan Durum Tespit Raporu ve devlet garantisi kilitleri bomboş!',
        callout: '45/1992 sayılı Yasa ile kurulan Kalkınma Bankası, kamu kaynağıyla kredi dağıtırken sıkı risk kurallarına uymak zorundadır.',
        terms: [
          {
            term: 'Kredi İştirak Komitesi',
            definition: 'Bankanın büyük kredileri onaylamadan önce başvuruyu teknik ve mali açıdan inceleyen uzman kurulu.',
          },
          {
            term: 'Durum Tespit Raporu',
            definition: 'Kredi alacak kurumun borcunu ödeyip ödeyemeyeceğini ve mali riskini ölçen zorunlu inceleme raporu.',
          },
        ],
      },
      {
        number: 2,
        title: 'Devlet Kefaleti Şartı ve Bütçe Sınırı',
        image: 'assets/comics/rapor-md42026/page-2.webp',
        alt: 'Sayfa 2: 2 Nisan 2020de SÜTEKe rapor olmadan verilen 20 milyon TL kredi, 18 Mayıs 2021 Bakanlar Kurulu kararında devlet kefaleti olmaması ve 1 Haziran 2021 Banka Yönetim Kurulu şartı.',
        summary:
          '2 Nisan 2020’de SÜTEK’e ilk 20 milyon TL kredi, zorunlu Durum Tespit Raporu olmadan verilmiş. 18 Mayıs 2021’de Bakanlar Kurulu yeni kredi kararları almış ama Devlet Kefaleti vermemiş. 1 Haziran 2021’de Banka Yönetim Kurulu ise mutlaka Devlet Kefaleti alınmasını şart koşmuş.',
        callout: '2021 Bütçe Yasası Madde 18 bu borçlanmalara açık sınır koyuyor; Devlet Kefaletini ise yalnızca Bakanlar Kurulu verebilir.',
        terms: [
          {
            term: 'Devlet Kefaleti',
            definition: 'Borçlu kurum krediyi ödeyemezse devletin o borcu üstleneceğine dair resmi garanti. Yalnızca Bakanlar Kurulu kararıyla verilebilir.',
          },
          {
            term: 'Bütçe Yasası',
            definition: 'Devletin o yıl ne kadar harcama yapabileceğini ve kurumların hangi sınırlarla borçlanabileceğini belirleyen temel yasa.',
          },
        ],
      },
      {
        number: 3,
        title: 'Tek Bir Parantezle Kırılan Kilit',
        image: 'assets/comics/rapor-md42026/page-3.webp',
        alt: 'Sayfa 3: 4 Haziran 2021de Genel Müdürlük talimatına eklenen parantez, tek bakan imzalı kefaletname ve temlikname ile SÜTEKe 20 milyon TL ve TÜKe 50 milyon TL kredi kullandırılması.',
        summary:
          '4 Haziran 2021’de Banka Genel Müdürlüğü, birimlere giden talimata kritik bir parantez ekliyor: Bakanlar Kurulu kararı yerine, tek bir bakanın imzaladığı "kefaletname ve temlikname" yazıları kabul ediliyor. Böylece SÜTEK’e 20 milyon TL, TÜK’e 50 milyon TL daha komite raporu olmadan veriliyor!',
        callout: 'Krediler: 27/2021 (20 milyon TL), 29/2021 (30 milyon TL) ve 35/2021 (20 milyon TL) — toplam 70 milyon TL.',
        terms: [
          {
            term: 'Kefaletname',
            definition: 'Bir borcun ödenmesine kefil olunduğunu bildiren yazılı taahhüt belgesi.',
          },
          {
            term: 'Temlikname',
            definition: 'Bir kurumun gelecekteki alacaklarını borcuna karşılık bankaya devrettiğini gösteren belge.',
          },
        ],
      },
      {
        number: 4,
        title: 'Savunma ve Cevapsız Kalan Taslak Rapor',
        image: 'assets/comics/rapor-md42026/page-4.webp',
        alt: 'Sayfa 4: 11 Temmuz 2025 Sayıştay sorusu, 8 Ağustos 2025 Genel Müdür Babalikinin Bütçe Yasasını incelemedik savunması ve 10 Kasım 2025 Taslak Raporuna yanıt gelmemesi.',
        summary:
          'Sayıştay 11 Temmuz 2025’te yazılı açıklama istiyor. Genel Müdür Babaliki, "Bakanlar Kurulu kararı varken yasanın dikkate alındığını düşündük, bu yüzden Bütçe Yasasını incelemedik" diye savunma yapıyor. 10 Kasım 2025’te gönderilen Taslak Rapor’a ise Banka müdürlüğünden tek kelime yanıt bile gelmiyor.',
        callout: 'Kamu yöneticileri, kararları uygulamadan önce ilgili yasalara uygunluğu bizzat kontrol etmekle yükümlüdür.',
        terms: [
          {
            term: 'Yazılı Savunma',
            definition: 'Denetim sırasında tespit edilen aykırılıklar için kurum yöneticilerinden resmi olarak alınan gerekçe ve açıklama.',
          },
          {
            term: 'Taslak Rapor',
            definition: 'Sayıştay raporunun kesinleşmeden önce kurumun son görüşünü eklemesi için paylaşılan ön hali.',
          },
        ],
      },
      {
        number: 5,
        title: 'Üç Yasal İhlal ve Hukuk Dairesine Sevk',
        image: 'assets/comics/rapor-md42026/page-5.webp',
        alt: 'Sayfa 5: 45/2011 sayılı Yasa Md. 10/1, Krediler Tüzüğü Md. 8 ve 2021 Bütçe Yasası Md. 18 ihlalleri ile 2 Mart 2026da Bulgu 7.1.1in KKTC Hukuk Dairesine sevk edilmesi.',
        summary:
          'Sayıştay 3 ayrı yasal ihlali kesinleştiriyor: Tek bakan yazısı Devlet Kefaleti sayılmaz (45/2011 Md. 10/1), komite raporu olmadan kredi verilemez (Krediler Tüzüğü Md. 8) ve borçlanmalar 2021 Bütçe Yasası Md. 18’e aykırıdır. 2 Mart 2026’da Bulgu 7.1.1 yasallık onayından hariç tutulup KKTC Hukuk Dairesi’ne sevk ediliyor.',
        callout: 'Kamu kaynağını koruyan yasalar, bir iç yazıdaki parantezle ve tek imzayla aşılamaz!',
        terms: [
          {
            term: 'Yasallık Onayından Hariç Tutma',
            definition: 'Sayıştay’ın, yasaya aykırı bulduğu bir mali işlemi onaylamayıp resmi raporunda şerh düşerek hukuki sürece taşıması.',
          },
          {
            term: 'Hukuk Dairesine Sevk',
            definition: 'Yasal ihlal tespit edilen bulgunun sorumlular hakkında hukuki işlem başlatılması için KKTC Hukuk Dairesi’ne iletilmesi.',
          },
        ],
      },
    ],
    quiz: [
      {
        question: 'Devletin bir borca kefil olması anlamına gelen Devlet Kefaletini kim verebilir?',
        options: [
          'Herhangi bir bakan tek başına verebilir.',
          'Yalnızca Bakanlar Kurulu verebilir.',
          'Banka Genel Müdürü iç yazıyla verebilir.',
        ],
        correctIndex: 1,
        explanation: 'Doğru! 45/2011 sayılı Yasa Madde 10(1)’e göre tek bakanın yazısı Devlet Kefaleti yerine geçmez; yetki yalnızca Bakanlar Kurulundadır.',
      },
      {
        question: 'Banka Genel Müdürlüğü 4 Haziran 2021’deki talimat yazısında nasıl bir yöntemle kredi kilidini aştı?',
        options: [
          'Talimata bir parantez ekleyerek tek bakan imzalı kefaletname ve temliknameyi Devlet Kefaleti yerine koydu.',
          'Kredileri döviz cinsinden dağıttı.',
          'Bütçe Yasası’nı Meclis’te değiştirdi.',
        ],
        correctIndex: 0,
        explanation: 'Harika! Bir iç yazıya eklenen parantezle Bakanlar Kurulu yetkisi ve komite raporu şartı fiilen devre dışı bırakıldı.',
      },
      {
        question: 'Sayıştay 2 Mart 2026’da Bulgu 7.1.1 için ne karar verdi?',
        options: [
          'Krediler ödendiği için dosyayı kapattı.',
          'Bulguyu yasallık onayından hariç tuttu ve gereği için KKTC Hukuk Dairesi’ne bildirdi.',
          'Yalnızca sözlü uyarı yapmakla yetindi.',
        ],
        correctIndex: 1,
        explanation: 'Tam isabet! 3 ayrı yasal ihlal nedeniyle bulgu yasallık onayından hariç tutuldu ve hukuki süreç için KKTC Hukuk Dairesi’ne sevk edildi.',
      },
    ],
  },
  {
    id: 'rapor-md192026',
    reportCode: 'MD 19/2026',
    year: 2026,
    auditPeriod: '2004–2026 (27 Ekim 2026 Raporu)',
    institution: 'Eski Eserler ve Müzeler Dairesi (Esentepe)',
    title: '20 Yıl Tek Taş Onarılmayan Tarihi Harup Ambarı',
    subtitle: 'Deniz kenarındaki tarihi devlet mirası, projesiz ve teminatsız komik kiralarla nasıl 20 yıl aynı şirkette kaldı?',
    readingTime: '3 dk',
    coverImage: 'assets/comics/rapor-md192026/page-1.webp',
    thumbImage: 'assets/comics/rapor-md192026/thumb.webp',
    accentColor: '#b92b27',
    tags: ['Tarihi Miras', 'Kamu İhalesi', 'Teminat & Kira'],
    keyMetrics: [
      { label: 'Onarılmadan Geçen Süre', value: '20 Yıl', tone: 'danger' },
      { label: '2018 Aylık Kira (10 Yıl)', value: '200 TL / Ay', tone: 'warning' },
      { label: '200.000 £ Söze Teminat', value: '0 TL', tone: 'danger' },
      { label: 'Denetim Sonucu', value: 'Hukuk Dairesi', tone: 'neutral' },
    ],
    takeaway:
      'Deniz kıyısındaki tarihi yapılar hepimizin ortak mirasıdır. Onaylı proje, güçlü banka teminatı ve açık ihale kuralı işletilmediğinde hem tarihi eserler çürümeye terk edilir hem de kamu hakkı korunamaz.',
    pages: [
      {
        number: 1,
        title: 'Halkın Mirası ve Üç Altın Kural',
        image: 'assets/comics/rapor-md192026/page-1.webp',
        alt: 'Sayfa 1: Sayıştay Kıdemli Denetçisi Hüseyin Özgit, Esentepe sahilindeki koruma altındaki tarihi Harup Ambarı için gereken üç temel kuralı (Onaylı Plan, Güvence Parası, Açık Yarış) anlatıyor.',
        summary:
          'Esentepe sahilindeki koruma altındaki tarihi Harup Ambarı, 20 yıl boyunca aynı şirkete kiralanmış ama tek bir taşı bile onarılmamış! Sayıştay Kıdemli Denetçisi Hüseyin Özgit, kamu mirasını koruyan 3 basit kuralı hatırlatıyor: Onaylı Plan, Güvence Parası ve Açık Yarış (İhale).',
        callout: 'Devlet malı herkesin ortak mirasıdır; ucuza kiralamak isteyen her şirket bu 3 kurala uymak zorundadır.',
        terms: [
          {
            term: 'Harup Ambarı',
            definition: 'Kıbrıs’ta tarihsel olarak keçiboynuzu (harup) ürünlerinin depolandığı ve deniz yoluyla taşındığı koruma altındaki tarihi taş yapı.',
          },
          {
            term: 'Açık Yarış (İhale)',
            definition: 'Devlet mallarının gizli anlaşmalarla değil, herkesin katılabildiği şeffaf rekabet ortamında en iyi teklife kiralanması.',
          },
        ],
      },
      {
        number: 2,
        title: 'Projesiz İmza ve Aylık 20 YTL Kira',
        image: 'assets/comics/rapor-md192026/page-2.webp',
        alt: 'Sayfa 2: 16.11.2007de Müdür Fuat Azimlinin komisyon kararını değiştirip onaylı proje olmadan aylık 20 YTLye sözleşme imzalaması ve 2007-2012 arasında tek çivi çakılmaması.',
        summary:
          '16.11.2007’de dönemin Müdürü Fuat Azimli, Kira Komisyonu’nun "proje onaylanırsa sadece restoran" kararını değiştirip projeyi beklemeden imzayı atıyor. Uzman onaylı çizim ve masraf listesi olmadan aylık kira sadece 20 YTL oluyor. 2007–2012 arası 5 yıl geçiyor, tek bir çivi bile çakılmıyor!',
        callout: 'Kira indirimi ancak uzmanların onayladığı çizim ve gerçek restorasyon masraf listesiyle yapılabilir.',
        terms: [
          {
            term: 'Kira Komisyonu',
            definition: 'Devlete ait taşınmazların hangi şartlarda ve ne kadar bedelle kiralanacağını belirleyen resmi kurul.',
          },
          {
            term: 'Masraf Listesi (Keşif)',
            definition: 'Restorasyon veya inşaat işinin gerçek maliyetini kalem kalem gösteren, uzmanlarca onaylanması gereken teknik belge.',
          },
        ],
      },
      {
        number: 3,
        title: 'Mahkeme Ara Emri ve Teminatsız Sözleşme',
        image: 'assets/comics/rapor-md192026/page-3.webp',
        alt: 'Sayfa 3: 2013te şirketin ara emri alması, 01.04.2014te Emine Pillinin aylık 100 YTL sözleşmesinde onaylı proje ve banka teminat mektubu alınmaması.',
        summary:
          '2013’te sözleşmesi biten şirket dava açıp mahkemeden "başkasına kiralanamaz" ara emri alıyor. 01.04.2014’te yeni müdür butik moteli reddedip aylık 100 YTL’ye sadece restoran-havuz sözleşmesi yapıyor; ancak yine onaylı proje ve Banka Teminat Mektubu alınmıyor. Teminat olmayınca şirket iş yapmasa da hiçbir şey kaybetmiyor!',
        callout: 'Banka teminatı, şirket sözünü tutmazsa devletin el koyabileceği güvence parasıdır.',
        terms: [
          {
            term: 'Ara Emri',
            definition: 'Bir dava sonuçlanana kadar mevcut durumun değişmesini geçici olarak durduran mahkeme kararı.',
          },
          {
            term: 'Banka Teminat Mektubu',
            definition: 'Bir şirketin sözleşmedeki yükümlülüklerini yerine getirmemesi halinde bankanın devlete ödeme yapacağını garanti eden resmi belge.',
          },
        ],
      },
      {
        number: 4,
        title: 'Arşive Kilitlenen Savcılık Uyarısı',
        image: 'assets/comics/rapor-md192026/page-4.webp',
        alt: 'Sayfa 4: 15 Kasım 2016 Kamu İhale Yasası, 25.09.2017 Hukuk Dairesinin ihalesiz kiralama yapılamaz uyarısının arşive gizlenmesi ve 13.12.2018de aylık 200 TLye 10 yıllık imza.',
        summary:
          '15 Kasım 2016’da yeni Kamu İhale Yasası yürürlüğe giriyor. Hukuk Dairesi 25.09.2017’de net bir uyarı gönderiyor: "15.11.2016 sonrası ihalesiz kiralama yapılamaz!" Ancak Müdür bu yazıyı komisyona göstermeyip arşive kilitliyor. 13.12.2018’de ihalesiz ve sıfır teminatla, aylık 200 TL’ye tam 10 yıllık imza atılıyor!',
        callout: 'Emine Pilli, 2020 yılında savcılık uyarısının gizlendiğini resmen ihbar edecekti.',
        terms: [
          {
            term: 'Kamu İhale Yasası',
            definition: 'Devlet mallarının kiralanması veya alım-satımında şeffaf, açık yarışma (ihale) zorunluluğu getiren yasa.',
          },
          {
            term: 'Hukuki Görüş (Uyarı)',
            definition: 'KKTC Hukuk Dairesi’nin bir işlemin yasaya uygun olup olmadığı konusunda kurumlara verdiği bağlayıcı hukuki yönlendirme.',
          },
        ],
      },
      {
        number: 5,
        title: 'Mühürlenen Rapor ve Savcılık Süreci',
        image: 'assets/comics/rapor-md192026/page-5.webp',
        alt: 'Sayfa 5: 21.03.2019da proje onaylansa da şirketin başlamaması, üç büyük usulsüzlük özeti ve 27 Ekim 2026da MD 19/2026 raporunun KKTC Hukuk Dairesine teslim edilmesi.',
        summary:
          '21.03.2019’da proje sonunda onaylansa da şirket yine işe başlamıyor; sonraki yöneticiler de sözleşmeyi feshetmiyor. 27 Ekim 2026’da MD 19/2026 sayılı Sayıştay raporu mühürleniyor ve usulsüzlük dosyaları KKTC Hukuk Dairesi’ne teslim ediliyor: Ya yüksek teminatla restorasyon hemen başlasın ya da sözleşme bitsin!',
        callout: '3 Büyük Usulsüzlük: Projesiz komik kiralar + 200.000 £ söze sıfır teminat + Gizlenen savcılık uyarısıyla ihalesiz 10 yıllık sözleşme.',
        terms: [
          {
            term: 'Sözleşmenin Feshi',
            definition: 'Karşı taraf taahhütlerini yerine getirmediğinde kurumun sözleşmeyi resmen sonlandırarak kamu malını geri alması.',
          },
          {
            term: 'Usulsüzlük Dosyası',
            definition: 'Yasa ve tüzüklere aykırı idari işlemlerin tüm kanıtlarıyla birlikte savcılığa (Hukuk Dairesi) sunulmak üzere derlenmiş hali.',
          },
        ],
      },
    ],
    quiz: [
      {
        question: '2014 ve 2018 sözleşmelerinde Banka Teminat Mektubu alınmaması neye yol açtı?',
        options: [
          'Restorasyon daha hızlı tamamlandı.',
          'Şirket hiçbir iş yapmasa da kaybedeceği bir güvence parası olmadı.',
          'Kira bedeli otomatik olarak yükseldi.',
        ],
        correctIndex: 1,
        explanation: 'Doğru! Banka teminatı, iş yapılmazsa devletin el koyacağı güvence parasıdır. Teminat alınmayınca şirket yıllarca hiçbir şey yapmadan bekleyebildi.',
      },
      {
        question: '25.09.2017 tarihli KKTC Hukuk Dairesi uyarısı ne diyordu ve ona ne oldu?',
        options: [
          '15.11.2016 sonrası ihalesiz kiralama yapılamaz diyordu; ancak komisyondan gizlenip arşive kilitlendi.',
          'İhalesiz 10 yıllık kiralamaya izin veriyordu.',
          'Binanın yıkılmasını öneriyordu.',
        ],
        correctIndex: 0,
        explanation: 'Harika! Hukuk Dairesi açıkça ihalesiz kiralama yapılamayacağını bildirmesine rağmen bu yazı komisyona gösterilmedi.',
      },
      {
        question: 'Sayıştay MD 19/2026 raporunda Daire’ye hangi net çağrıyı yaptı?',
        options: [
          'Kira süresini 20 yıl daha uzatın.',
          'Ya yüksek teminatla restorasyonu hemen başlatın ya da bu sözleşmeyi bitirin!',
          'Binayı tamamen kapatın.',
        ],
        correctIndex: 1,
        explanation: 'Tam isabet! Sayıştay dosyayı KKTC Hukuk Dairesi’ne teslim ederken, tarihi mirasın korunması için ya gerçek teminatla restorasyon ya da sözleşmenin feshi çağrısı yaptı.',
      },
    ],
  },
  {
    id: 'rapor-md62026',
    reportCode: 'MD 6/2026',
    year: 2026,
    auditPeriod: '2008–2023 (17 Mart 2026 Raporu)',
    institution: 'Türk Ajansı-Kıbrıs (T.A.K.)',
    title: 'Zamanında Takip Edilmeyen Eski Haber Borçları',
    subtitle: 'Yıllarca bekletilen abone faturaları zamanaşımı, tasfiye ve ulaşılamayan adresler yüzünden nasıl tahsil edilemez hale geldi?',
    readingTime: '3 dk',
    coverImage: 'assets/comics/rapor-md62026/page-1.webp',
    thumbImage: 'assets/comics/rapor-md62026/thumb.webp',
    accentColor: '#b92b27',
    tags: ['Kamu Alacakları', 'Zamanaşımı', 'Medya & Ajans'],
    keyMetrics: [
      { label: '2019 Toplam Alacak', value: '184.107 TL', tone: 'neutral' },
      { label: 'Açık Yerel Alacaklar', value: '2.888,40 TL', tone: 'warning' },
      { label: 'Yurt Dışı Alacak (I.R.N.A.)', value: '4.500 USD', tone: 'danger' },
      { label: 'Takip Yasası', value: '48/1977 Yasa', tone: 'neutral' },
    ],
    takeaway:
      'Kamu kurumlarında "vakit nakittir" sözü gerçek anlamını taşır: Zamanında takip edilmeyen faturalar zamanaşımına uğrar, şirketler kapanır ve kamu geliri kalıcı olarak kaybolur.',
    pages: [
      {
        number: 1,
        title: 'Eski Dosyalar Yeniden Masada',
        image: 'assets/comics/rapor-md62026/page-1.webp',
        alt: 'Sayfa 1: Sayıştay Uzman Denetçisi Dr. Feray Türker Yüksekbaş ve T.A.K. muhasebe görevlisi, 2008, 2009 ve 2013 yıllarından kalan ödenmemiş abone alacaklarını inceliyor.',
        summary:
          '2009 yılında yerel basına haber hizmeti ücretsiz hale gelse de 2008, 2009 ve 2013 yıllarından kalan borçlar hâlâ kapanmamış! 2019 raporu sonrası 184.107,41 TL’lik alacağın çoğu tahsil edilmiş, ancak geriye kalan yüksek riskli dosyalar 2023 hesabında hâlâ açık görünüyor.',
        callout: 'T.A.K. kamu adına haber üretir; Sayıştay ise ajansın mali hesaplarını ve alacak takibini denetler.',
        terms: [
          {
            term: 'Abone Alacağı',
            definition: 'Haber ajansının hizmet verdiği gazete, TV veya ajanslara kestiği ancak henüz tahsil edemediği fatura tutarı.',
          },
          {
            term: 'Yüksek Riskli Alacak',
            definition: 'Üzerinden uzun yıllar geçtiği veya borçlu kuruma ulaşılamadığı için tahsil edilme ihtimali iyice azalmış borç dosyası.',
          },
        ],
      },
      {
        number: 2,
        title: 'Geç Kalınınca Kapanan Hukuk Yolu',
        image: 'assets/comics/rapor-md62026/page-2.webp',
        alt: 'Sayfa 2: Havadis Gazetesine açılan davanın 31.03.2023te zamanaşımından reddedilmesi ve Akdeniz TVnin 05.10.2015te tasfiye edilip kapanması.',
        summary:
          'Ödenmeyen borçları mahkemeyle almak neden mümkün olmadı? Çünkü geç kalınınca hukuk yolu da kapanıyor! Havadis Gazetesi’ne dava geç açıldığı için mahkeme 31.03.2023’te zamanaşımından davayı reddetti; Akdeniz TV ise 05.10.2015’te tasfiye edilip kapandığı için ortada muhatap kalmadı.',
        callout: 'Zamanında takip edilmeyen her kamu alacağı doğrudan gelir kaybına dönüşür.',
        terms: [
          {
            term: 'Zamanaşımı',
            definition: 'Yasanın tanıdığı dava açma süresi dolduğunda, borç gerçek olsa bile mahkemenin talebi reddetmesi.',
          },
          {
            term: 'Tasfiye',
            definition: 'Bir şirketin mahkeme veya yasal süreçle mal varlığının dağıtılıp tüzel kişiliğinin tamamen kapatılması.',
          },
        ],
      },
      {
        number: 3,
        title: 'Adres Yoksa Tebligat da Yok',
        image: 'assets/comics/rapor-md62026/page-3.webp',
        alt: 'Sayfa 3: Ortam Gazetesinin 962,80 TL ve ART Yayıncılığın 1.925,60 TL açık borçları, faaliyet izi bulunamadığı için tebligat yapılamaması.',
        summary:
          'Kayıtlarda açık duran iki yerel dosya daha var: Ortam Gazetesi (962,80 TL) ve ART Yayıncılık (1.925,60 TL). Her iki şirket de yıllardır fiilen faaliyette değil; ART en son 2011’de zarar bildirip 2012’de GSM kulelerini satmış. Geçerli adres olmadığı için resmi tebligat yapılamıyor ve dava açılamıyor.',
        callout: 'Hukuk bürosu, fiilen faaliyette olmayan ve adresi bulunamayan şirketlere dava açamadı.',
        terms: [
          {
            term: 'Tebligat',
            definition: 'Resmi borç veya dava bildiriminin borçlu muhataba yasal usullerle ulaştırılması işlemi.',
          },
          {
            term: 'Fiili Faaliyet',
            definition: 'Bir şirketin kağıt üzerinde açık görünmesinin ötesinde, gerçekten çalışıyor ve ulaşılabilir durumda olması.',
          },
        ],
      },
      {
        number: 4,
        title: 'Tahran’a Uzanan 4.500 Dolarlık Dosya',
        image: 'assets/comics/rapor-md62026/page-4.webp',
        alt: 'Sayfa 4: Tahran merkezli I.R.N.A. haber ajansının 4.500 USD borcu, 2013 sonunda hizmetin kesilmesi ve yurt dışı takibin zorluğu.',
        summary:
          'Yurt dışından kalan tek yüksek riskli dosya ise Tahran merkezli İran haber ajansı I.R.N.A.’nın 4.500,00 USD tutarındaki borcu. T.A.K., devletin sesini dış dünyada duyurmak için bir süre ödemesiz yayın vermiş, tahsilat olmayınca 2013 sonunda hizmeti kesmiş. Merkez yurt dışında olunca hukuki takip çıkmaza girmiş.',
        callout: 'T.A.K. Yönetim Kurulu, I.R.N.A. borcu için yeniden resmi tebligat yapılmasını öneriyor.',
        terms: [
          {
            term: 'I.R.N.A.',
            definition: 'İran İslam Cumhuriyeti resmi haber ajansı (Islamic Republic News Agency — Tahran merkezli).',
          },
          {
            term: 'Yurt Dışı Hukuki Takip',
            definition: 'Farklı bir ülkedeki kuruma karşı borç tahsili ve resmi bildirim yürütmenin diplomatik ve hukuki zorlukları.',
          },
        ],
      },
      {
        number: 5,
        title: '48/1977 Sayılı Yasa ile Resmi Takip Çağrısı',
        image: 'assets/comics/rapor-md62026/page-5.webp',
        alt: 'Sayfa 5: 17 Mart 2026 tarihli MD 6/2026 Sayıştay Denetim Raporu, 48/1977 sayılı Kamu Alacakları Tahsili Usulü Yasası kapsamında takip çağrısı ve düzenli fatura takibi sözü.',
        summary:
          '17 Mart 2026 tarihli MD 6/2026 Sayıştay Raporu net bir yol çiziyor: Açık kalan Ortam Gazetesi (962,80 TL), ART Yayıncılık (1.925,60 TL) ve I.R.N.A. (4.500 USD) dosyaları için borçlularla yeniden temas kurulmalı ve 48/1977 sayılı Yasa kapsamında resmi takip yürütülmeli!',
        callout: 'Kamu kaynağını korumanın tek yolu, her faturayı yasal süresi dolmadan düzenli takip etmektir.',
        terms: [
          {
            term: '48/1977 Sayılı Yasa',
            definition: 'Kamu Alacakları Tahsili Usulü Yasası — devlet kurumlarının ödenmeyen alacaklarını yasal yollarla tahsil etmek için izlediği resmi takip düzeni.',
          },
        ],
      },
    ],
    quiz: [
      {
        question: 'Havadis Gazetesi’ne açılan alacak davası mahkeme tarafından 31.03.2023’te neden reddedildi?',
        options: [
          'Fatura yanlış para birimiyle kesilmişti.',
          'Dava geç açıldığı için zamanaşımına uğradı.',
          'Gazete borcunu peşin ödemişti.',
        ],
        correctIndex: 1,
        explanation: 'Doğru! Yasal dava açma süresi dolduğu için mahkeme talebi zamanaşımından reddetti.',
      },
      {
        question: 'ART Yayıncılık’a neden dava açılamadı?',
        options: [
          'Fiilen faaliyette olmadığı ve geçerli adresi bulunamadığı için resmi tebligat yapılamadı.',
          'Şirket borcunu taksitlendirdi.',
          'Borç tutarı yasal sınırın altındaydı.',
        ],
        correctIndex: 0,
        explanation: 'Harika! Adresi bulunamayan ve yıllar önce faaliyeti durmuş şirketlere resmi tebligat ulaştırılamadığı için takip tıkanır.',
      },
      {
        question: 'Sayıştay MD 6/2026 raporunda açık kalan alacaklar için hangi yasa kapsamında takip yapılmasını istedi?',
        options: [
          'Kılavuzluk Tüzüğü kapsamında.',
          '48/1977 sayılı Kamu Alacakları Tahsili Usulü Yasası kapsamında.',
          'Hiçbir işlem yapılmadan borçların silinmesini istedi.',
        ],
        correctIndex: 1,
        explanation: 'Tam isabet! Kamu kurumları ödenmeyen alacaklarını 48/1977 sayılı Yasa çerçevesinde zamanında takip etmekle yükümlüdür.',
      },
    ],
  },
  {
    id: 'rapor-md102026',
    reportCode: 'MD 10/2026',
    year: 2026,
    auditPeriod: '2024 Mali Yılı Denetimi (05 Mayıs 2026)',
    institution: 'İlaç ve Eczacılık Dairesi (Sağlık Bakanlığı)',
    title: 'Acil İlaç Alımlarında Aşılan 69,7 Milyon TL’lik Tavan',
    subtitle: 'Doğrudan alım sınırını aşan 20 dev ödeme, eksik hasta belgeleri ve teklifle faturası uyuşmayan kanser ilacı dosyaları.',
    readingTime: '3 dk',
    coverImage: 'assets/comics/rapor-md102026/page-1.webp',
    thumbImage: 'assets/comics/rapor-md102026/thumb.webp',
    accentColor: '#b92b27',
    tags: ['Sağlık', 'Doğrudan Alım', 'İç Kontrol'],
    keyMetrics: [
      { label: 'KDV Dahil Toplam Ödeme', value: '69.749.736 TL', tone: 'danger' },
      { label: 'Sınırı Aşan İşlem', value: '20 Ödeme', tone: 'warning' },
      { label: 'Yasal Tavan (Aralık 2024)', value: '2.021.800 TL', tone: 'neutral' },
      { label: 'Öneri 8.2 Kuralı', value: 'Teklif = Fatura', tone: 'warning' },
    ],
    takeaway:
      'Acil sağlık hizmetleri hayati önem taşır; ancak aciliyet şeffaflıktan vazgeçmek anlamına gelmez. Limit kontrolü, tam hasta belgesi ve teklif-fatura uyumu hem hastaları hem kamu bütçesini korur.',
    pages: [
      {
        number: 1,
        title: '20 Ödemede Aşılan Yasal Tavan',
        image: 'assets/comics/rapor-md102026/page-1.webp',
        alt: 'Sayfa 1: Sayıştay Denetçileri Meliha Ekinci ve Mert Latifoğlu, İlaç ve Eczacılık Dairesinin 2024 yılında 2.021.800 TL doğrudan alım sınırını aşan 20 ödemede toplam 69.749.736,45 TL ödediğini tespit ediyor.',
        summary:
          'Acil ilaç ihtiyaçlarında ihale beklenmeden "Doğrudan Alım" yapılabilir; ancak 20/2016 Kamu İhale Yasası’na göre yasal tavan brüt asgari ücretin 50 katıdır (Aralık 2024’te 2.021.800 TL). İlaç ve Eczacılık Dairesi tam 20 ödemede bu sınırı aşarak KDV dahil 69.749.736,45 TL ödeme yapmış!',
        callout: 'KDV hariç 66.428.320,43 TL, KDV dahil 69.749.736,45 TL tutarında doğrudan alım incelendi.',
        terms: [
          {
            term: 'Doğrudan Alım',
            definition: 'Acil ve zorunlu durumlarda uzun ihale süreci beklenmeden, ancak yasanın koyduğu parasal üst sınır içinde yapılan hızlı kamu alımı.',
          },
          {
            term: 'Yasal Tavan',
            definition: '20/2016 Kamu İhale Yasası md. 24(1)(Ç) gereği tek seferde doğrudan alım yapılabilecek en yüksek tutar (brüt asgari ücretin 50 katı).',
          },
        ],
      },
      {
        number: 2,
        title: 'Bakanlık Savunması ve Eksik Hasta Ekleri',
        image: 'assets/comics/rapor-md102026/page-2.webp',
        alt: 'Sayfa 2: Sağlık Bakanlığı Müsteşarı Doç. Dr. Düriye Deren Oygarın 04.08.2025 tarihli savunması, hastaların tek faturada birleştirilmesi ve bazı dosyalarda hasta listesi ile doktor yazısının eksik çıkması.',
        summary:
          'Sağlık Bakanlığı Müsteşarı, ilaçların hastaya özel ve alternatifsiz kanser ilaçları olduğunu, tedaviler aksamasın diye çok sayıda hastanın tek faturada birleştirildiğini savunuyor. Fakat denetçiler dosyaları inceleyince limiti aşmayan bazı kanser alımlarında bile hasta listesi veya doktor yazısı olmadığını fark ediyor!',
        callout: 'Her kamu harcamasının dayanağı olan belgeler (hasta listesi ve doktor yazısı) limit ne olursa olsun dosyada eksiksiz bulunmalıdır.',
        terms: [
          {
            term: 'Alternatifsiz İlaç',
            definition: 'Hastanın tedavisinde yerine başka bir eşdeğer ilacın kullanılamadığı, hastaya özel hayati ilaç.',
          },
          {
            term: 'Dayanak Belge',
            definition: 'Bir harcamanın gerçekten ihtiyaç üzerine ve kurallara uygun yapıldığını kanıtlayan doktor yazısı, hasta listesi gibi resmi ekler.',
          },
        ],
      },
      {
        number: 3,
        title: 'Kalemle Değiştirilen Adet ve Farklı Firmalar',
        image: 'assets/comics/rapor-md102026/page-3.webp',
        alt: 'Sayfa 3: 24.12.2024 tarihli Keytruda 100 mg/4 ml alımında 60 adetin kalemle çizilip 100 yapılması ve teklif Tıp-Medden gelirken faturanın Medicellden kesilmesi.',
        summary:
          'Asıl şaşırtıcı çelişki teklif ve faturalarda ortaya çıkıyor: 24.12.2024 tarihli Keytruda alımında 60 adet kalemle çizilip 100 yapılmış! Üstelik teklif Tıp-Med’den (60 adet) alınırken fatura Medicell’den (100 adet) kesilmiş. 622299, 651840 ve 663963 numaralı büyük ödemelerde de firma isimleri uyuşmuyor.',
        callout: 'Teklif veren firma ile faturayı kesen firmanın farklı olması ciddi bir denetim alarmıdır.',
        terms: [
          {
            term: 'Teklif Belgesi',
            definition: 'Bir firmanın belirli bir ürünü hangi adet ve fiyattan satacağını resmen taahhüt ettiği yazılı belge.',
          },
          {
            term: 'Fatura Uyuşmazlığı',
            definition: 'Onaylanan teklifteki miktar, fiyat veya firma adının ödeme yapılan faturadaki bilgilerle tutmaması durumu.',
          },
        ],
      },
      {
        number: 4,
        title: 'Ortak Hissedar Olması Riski Ortadan Kaldırmaz',
        image: 'assets/comics/rapor-md102026/page-4.webp',
        alt: 'Sayfa 4: Daire Müdürü Özlem Keskinoğlunun iki şirketin ortak hissedarı olduğunu belirtmesi ve denetçilerin bunun ciddi bir iç kontrol riski ve ihale mevzuatı ihlali olduğunu vurgulaması.',
        summary:
          'İlaç ve Eczacılık Dairesi Müdürü, iki şirketin ortak hissedarı olduğu için karışıklık yaşandığını söyleyip firmaları uyardıklarını belirtiyor. Denetçiler ise net: Ortak sahip olması durumu kurtarmaz! Teklifteki adet ve firma adıyla fatura tutmazsa kamu kaynağı şeffaf biçimde denetlenemez.',
        callout: 'İhale Mevzuatı İhlali ve İç Kontrol Riski: Kurallar her şirket için ayrı ve net olmalıdır.',
        terms: [
          {
            term: 'İç Kontrol Riski',
            definition: 'Bir kurumun ödeme yapmadan önce belgeleri kontrol eden mekanizmalarının zayıf kalması nedeniyle hata veya usulsüzlüğe açık hale gelmesi.',
          },
          {
            term: 'Ortak Hissedar',
            definition: 'İki farklı ticari şirketin aynı kişi veya ortaklara ait olması. Hukuken her şirket ayrı bir tüzel kişiliktir ve faturaları birbirinin yerine kullanılamaz.',
          },
        ],
      },
      {
        number: 5,
        title: 'Öneri 8.2: Acil Sağlıkta Bile Şeffaflık Şart',
        image: 'assets/comics/rapor-md102026/page-5.webp',
        alt: 'Sayfa 5: 05 Mayıs 2026 tarihli MD 10/2026 Sayıştay Denetim Raporu, Yasallık Görüşünde 20 işlemin mevzuata aykırı istisna sayılması ve Öneri 8.2 (Limit Kontrolü, Tam Belge, Teklif = Fatura).',
        summary:
          '05 Mayıs 2026 tarihli MD 10/2026 raporunda bu 20 işlem Yasallık Görüşü’nde mevzuata aykırı istisna sayıldı. Sayıştay’ın Öneri 8.2 kuralı net: Limit aşılmayacak, belgeler tam olacak, teklif ve fatura firması aynı kalacak! Bulgu 7.1.2, 41/2019 md. 89(1) kapsamındaki kamu zararı değerlendirmesine de dahil edildi.',
        callout: '3 Altın Kural (Öneri 8.2): Limit Kontrolü · Tam Belge · Teklif = Fatura.',
        terms: [
          {
            term: 'Yasallık Görüşü',
            definition: 'Sayıştay’ın bir kurumun yıllık mali işlemlerinin yasa ve mevzuata uygun olup olmadığına dair verdiği resmi denetim kararı.',
          },
          {
            term: 'Mevzuata Aykırı İstisna',
            definition: 'Denetlenen kurumun genel hesapları içinde yasa dışı bulunarak onaydan ayrı tutulan ve raporlanan spesifik işlemler.',
          },
        ],
      },
    ],
    quiz: [
      {
        question: '20/2016 Kamu İhale Yasası’na göre doğrudan alım tavanı neye göre belirlenir?',
        options: [
          'Kurum müdürünün kişisel takdirine göre.',
          'Brüt asgari ücretin 50 katı (Aralık 2024’te 2.021.800 TL) olarak.',
          'İlaç kutusu sayısına göre.',
        ],
        correctIndex: 1,
        explanation: 'Doğru! Doğrudan alım acil durumlarda hız sağlar ama yasal tavan brüt asgari ücretin 50 katıyla sınırlıdır.',
      },
      {
        question: 'Teklifi Tıp-Med’in verip faturayı Medicell’in kesmesi neden "ortak hissedar" gerekçesiyle geçerli sayılmadı?',
        options: [
          'Çünkü teklifteki adet ve firma adıyla fatura tutmazsa kamu kaynağı denetlenemez; bu ciddi bir iç kontrol riskidir.',
          'Çünkü her iki şirket de yurt dışındaydı.',
          'Çünkü fatura dövizle kesilmişti.',
        ],
        correctIndex: 0,
        explanation: 'Harika! İki şirketin ortak sahibi olsa bile hukuken ayrı tüzel kişiliklerdir; teklif veren firma ile faturayı kesen firma birebir aynı olmalıdır.',
      },
      {
        question: 'Sayıştay MD 10/2026 raporundaki Öneri 8.2 hangi üç kuralı şart koşar?',
        options: [
          'Sadece sözlü onay, tek firma, sınırsız bütçe.',
          'Limit Kontrolü, Tam Belge ve Teklif = Fatura.',
          'İhalelerin tamamen kaldırılması.',
        ],
        correctIndex: 1,
        explanation: 'Tam isabet! Acil sağlık alımlarında bile limit kontrolü, eksiksiz hasta/doktor belgeleri ve teklif-fatura uyumu şeffaflığın temelidir.',
      },
    ],
  },
  {
    id: 'rapor-md132026',
    reportCode: 'MD 13/2026',
    year: 2026,
    auditPeriod: '2024–2025 (19 Haziran 2026 Raporu)',
    institution: 'KIB-TEK (Kıbrıs Türk Elektrik Kurumu)',
    title: '4,3 Milyon Euro’luk Sayaç İhalesinde Eriyen Kalkan',
    subtitle: '34.000 elektrik sayacı ihalesinde esnetilen kurallar, ödenen 14,8 milyon TL KDV ve 20.000 sayacı korumasız bırakan sıfırlanmış teminatın hikâyesi.',
    readingTime: '3 dk',
    coverImage: 'assets/comics/rapor-md132026/page-1.webp',
    thumbImage: 'assets/comics/rapor-md132026/thumb.webp',
    accentColor: '#b92b27',
    tags: ['Enerji & İhale', 'Teminat Kalkanı', 'Kamu Zararı'],
    keyMetrics: [
      { label: 'İhale Bedeli (34.000 Sayaç)', value: '4.346.740 €', tone: 'neutral' },
      { label: 'Kurumca Ödenen KDV', value: '14.848.461 TL', tone: 'danger' },
      { label: 'Kalan Garanti Teminatı', value: '0 €', tone: 'danger' },
      { label: 'Hukuk Dairesine Giden', value: '6 Bulgu', tone: 'warning' },
    ],
    takeaway:
      'İhale sözleşmesindeki her kural —yazılı bildirim, menşe şartı, vergi kesintisi ve teminat mektubu— halkın parasını koruyan bir kalkan gibidir. Esnetilen her kural o kalkanı eritir.',
    pages: [
      {
        number: 1,
        title: '4,3 Milyon Euro’luk İhale ve 220.000 Euro’luk Kalkan',
        image: 'assets/comics/rapor-md132026/page-1.webp',
        alt: 'Sayfa 1: Sayıştay Denetçisi Elif Biryılmaz Karakaşlı ve KIB-TEK Genel Müdürü Dalman Aydın; 34.000 elektrik sayacı için 4.346.740 Euro ihale, 220.000 EUR kesin teminat kalkanı ve Eylül 2024 tayfunu.',
        summary:
          'KIB-TEK, 17 Temmuz 2024’te 34.000 elektrik sayacı için 4.346.740 Euro’luk dev bir sözleşme imzalıyor. İş yarım kalırsa veya sayaçlar 5 yıl içinde bozulursa kurumu koruyacak 220.000 Euro’luk Kesin Teminat Mektubu masada. Ancak Eylül 2024’te Uzak Doğu’dan gelen bir tayfun tüm kuralları sarsıyor!',
        callout: 'Kesin Teminat Mektubu, bir kamu ihalesinde vatandaşın parasını koruyan en kritik finansal kalkandır.',
        terms: [
          {
            term: 'Kesin Teminat Mektubu',
            definition: 'Yüklenici firma işi yarım bırakır veya garanti süresinde ürün arızalanırsa kamu kurumunun zararını karşılamak için el koyabileceği banka güvencesi.',
          },
          {
            term: 'Sevkiyat Takvimi',
            definition: 'Sözleşmede ürünlerin hangi tarihlerde ve kaç parti halinde teslim edileceğini bağlayıcı biçimde belirleyen plan.',
          },
        ],
      },
      {
        number: 2,
        title: '8 Günlük Tayfun, 30 Günlük Ek Süre',
        image: 'assets/comics/rapor-md132026/page-2.webp',
        alt: 'Sayfa 2: Bebinca Tayfunu nedeniyle 8 günlük gemi gecikmesi, tarihsiz ve 21. güne taşmış dilekçe, sözlü bildirimle verilen 30 gün ek süre ve uzatılmayan 220.000 EUR teminat.',
        summary:
          'Bebinca Tayfunu gemiyi 8 gün geciktiriyor. Mücbir sebep sayılması için 20 gün içinde yazılı başvuru şartken dilekçe tarihsiz ve 21. güne taşmış! Üstelik 8 günlük gecikmeye sözlü bildirimle tam 30 gün ek süre verilmiş; kabul tarihi kayınca 220.000 Euro’luk teminat süresi de 12.12.2029’a uzatılmamış.',
        callout: 'Sözleşmede yazılı bildirim ve süre sınırları açıkça yazılıdır; sözlü uzatmalar kamu hakkını zayıflatır.',
        terms: [
          {
            term: 'Mücbir Sebep',
            definition: 'Tayfun, deprem gibi tarafların elinde olmayan ve teslimatı engelleyen olağanüstü doğa veya hukuk olayları. Resmi belge ve yasal süre içinde bildirim gerektirir.',
          },
          {
            term: 'Paraf',
            definition: 'Bir belgenin incelendiğini veya onaylandığını gösteren yetkili kişinin kısa el imzası. Kime ait olduğu belli olmayan paraflar geçerlilik sorunu yaratır.',
          },
        ],
      },
      {
        number: 3,
        title: 'Eksik Evrakla Tam Ödeme ve 14,8 Milyon TL KDV',
        image: 'assets/comics/rapor-md132026/page-3.webp',
        alt: 'Sayfa 3: 19 Kasım 2024te 3 gün geç ve 3.000 fazla sayaç teslimi, Çin konşimentosu çelişkisi, rutin test ve garanti eksikliğiyle 89.228.241,61 TL ödeme ve 14.848.461,30 TL gümrük KDVsi.',
        summary:
          '19 Kasım 2024’te sayaçlar 3 gün geç ve 3.000 fazla geliyor; gecikme cezası unutuluyor! Şartname Çin ürününe kapalı olmasına rağmen Çin konşimentosunda "Elektrik Sayacı" yazıyor. Rutin test ve kaşeli garanti eksik olduğu halde 89,2 milyon TL tam ödeniyor; üstelik KKTC kaydı olmayan firmanın 14.848.461,30 TL’lik gümrük KDV’sini de KIB-TEK üstleniyor!',
        callout: 'KKTC vergi kaydı olmayan firmanın gümrük KDV’si kurum bütçesinden değil, firmanın alacağından kesilmeliydi.',
        terms: [
          {
            term: 'Konşimento',
            definition: 'Deniz yoluyla taşınan malların nereden yüklendiğini, cinsini ve miktarını gösteren resmi uluslararası taşıma belgesi.',
          },
          {
            term: 'Gümrük KDV’si',
            definition: 'Yurt dışından ithal edilen ürünler ülkeye girerken gümrükte ödenen katma değer vergisi.',
          },
        ],
      },
      {
        number: 4,
        title: 'Fesih, Sıfırlanan Kalkan ve Unutulan Men Bildirimi',
        image: 'assets/comics/rapor-md132026/page-4.webp',
        alt: 'Sayfa 4: 10 Ocak 2025te 2. sevkiyatın gelmemesi, firmanın konkordato talebi, 14.02.2025 sözleşme feshiyle 220.000 EUR teminatın sıfırlanması ve MİKe 1 yıl men bildirimi yapılmaması.',
        summary:
          '2. sevkiyat gelmeyince KIB-TEK ihtar gönderiyor; firma ise varlıklarına el konulduğunu ve konkordato tedbirini öne sürüyor. 14.02.2025’te sözleşme feshediliyor ama 84.930,30 EUR gecikme cezası önce firmadan istenmek yerine teminattan düşülünce 220.000 EUR kalkan tamamen sıfırlanıyor! Üstelik zorunlu 1 yıl ihalelerden men bildirimi de MİK’e gönderilmiyor.',
        callout: 'Zarar-ziyan hesabı yapılmadı ve Merkezi İhale Komisyonu’na (MİK) zorunlu men bildirimi iletilmedi.',
        terms: [
          {
            term: 'Konkordato',
            definition: 'Borçlarını ödemekte zorlanan bir şirketin mahkeme koruması altında borçlarını yeniden yapılandırması süreci.',
          },
          {
            term: 'İhalelerden Men',
            definition: 'Sözleşmesini ihlal eden bir firmanın belirli bir süre (ör. 1 yıl) yeni devlet ihalelerine katılmasının yasaklanması.',
          },
        ],
      },
      {
        number: 5,
        title: 'Teminatsız 20.000 Sayaç ve Hukuk Dairesi Süreci',
        image: 'assets/comics/rapor-md132026/page-5.webp',
        alt: 'Sayfa 5: 28.11.2029a kadar 5 yıl garantili 20.000 sayacın 0 EUR teminatla kalması, 41/2019 m. 89(1) kamu zararı tespiti ve 19 Haziran 2026 tarihli MD 13/2026 raporundaki 6 bulgunun KKTC Hukuk Dairesine iletilmesi.',
        summary:
          'Teslim alınan 20.000 sayaç 2029’a kadar 5 yıl garantili ama arızalanırlarsa KIB-TEK’i koruyacak tek bir Euro teminat kalmadı! Kurum sonraki ihalede fiyatın düştüğünü savunsa da Sayıştay, 3.6 (KDV) ve 3.12 (Teminat/Fesih) bulgularını 41/2019 m. 89(1) kapsamında Kamu Zararı saydı. 19 Haziran 2026 tarihli MD 13/2026 raporundaki 6 bulgu artık KKTC Hukuk Dairesi’nde!',
        callout: 'Esnetilen her kural kalkanı eritti: 6 denetim bulgusu resmen KKTC Hukuk Dairesi’ne sevk edildi.',
        terms: [
          {
            term: 'Garanti Teminatı',
            definition: 'Teslim edilen ürünlerin garanti süresi (5 yıl) boyunca arızalanması durumunda kurumu maddi kayıptan koruyan güvence tutarı.',
          },
          {
            term: 'Kamu Zararı (41/2019 m. 89/1)',
            definition: 'Mevzuata aykırı karar veya ihmal sonucu kamu kaynağının kayba uğratılması ya da kurumun güvencesiz bırakılması.',
          },
        ],
      },
    ],
    quiz: [
      {
        question: 'KIB-TEK’in 14.848.461,30 TL’lik gümrük KDV’sini kendisinin ödemesi neden bulgu konusu oldu?',
        options: [
          'KDV oranı yanlış hesaplandığı için.',
          'KKTC’de vergi/şirket kaydı olmayan firmanın KDV’si kurum bütçesinden değil, firmanın alacağından kesilmeliydi.',
          'Sayaçlar tamamen vergiden muaftı.',
        ],
        correctIndex: 1,
        explanation: 'Doğru! Kayıtlı olmayan firmanın gümrük KDV’si kendi alacağından kesilmediği için bu kalem Sayıştay tarafından Kamu Zararı sayıldı.',
      },
      {
        question: '14.02.2025’teki sözleşme feshinden sonra 20.000 sayacın 5 yıllık garanti kalkanı neden 0 Euro’ya düştü?',
        options: [
          'Sayaçların garanti süresi 1 aya indirildiği için.',
          'Gecikme cezası önce firmadan istenmek yerine doğrudan 220.000 Euro’luk teminattan düşülünce kalkan tamamen sıfırlandı.',
          'Banka teminat mektubu kaybolduğu için.',
        ],
        correctIndex: 1,
        explanation: 'Harika! 84.930,30 EUR ceza ve 135.069,70 EUR fesih el koymasıyla 220.000 EUR kalkan tamamen eridi ve 20.000 sayaç 2029’a kadar teminatsız kaldı.',
      },
      {
        question: 'Sayıştay MD 13/2026 raporunu tamamladığında 6 bulguyla ilgili ne yaptı?',
        options: [
          'Dosyayı KKTC Hukuk Dairesi’ne bildirdi.',
          'Yeni ihalede fiyat düştüğü için tüm bulguları kapattı.',
          'Sadece gelecek yıl için tavsiye notu yazdı.',
        ],
        correctIndex: 0,
        explanation: 'Tam isabet! 3.6 (KDV) ve 3.12 (Teminat/Fesih) bulguları Kamu Zararı sayılarak toplam 6 bulgu KKTC Hukuk Dairesi’ne iletildi.',
      },
    ],
  },
  {
    id: 'rapor-md162026',
    reportCode: 'MD 16/2026',
    year: 2026,
    auditPeriod: '2023–2026 (15 Eylül 2026 Raporu)',
    institution: 'Ulaştırma Bakanlığı & Polis Genel Müdürlüğü',
    title: 'Flaş Patlıyor Ama Ceza Neden Kesilmiyor?',
    subtitle: 'Yenilenen trafik kameralarında kopan yazılım zinciri, yenilenmeyen SSL sertifikası ve askıda kalan 600,3 milyon TL’lik cezanın hikâyesi.',
    readingTime: '3 dk',
    coverImage: 'assets/comics/rapor-md162026/page-1.webp',
    thumbImage: 'assets/comics/rapor-md162026/thumb.webp',
    accentColor: '#b92b27',
    tags: ['Trafik & Teknoloji', 'Yazılım Entegrasyonu', 'Kamu Zararı'],
    keyMetrics: [
      { label: 'Askıda Kalan Eski Cezalar', value: '600,3 Milyon TL', tone: 'danger' },
      { label: 'Testte Uçan Yeni Cezalar', value: '173,9 Milyon TL', tone: 'warning' },
      { label: 'Askıdaki GKRY Cezası', value: '19.918 Adet', tone: 'warning' },
      { label: 'Denetim Sonucu', value: 'Hukuk Dairesi', tone: 'neutral' },
    ],
    takeaway:
      'Teknoloji projeleri sadece yeni cihazı direğe takmakla bitmez; arkasındaki yazılım entegrasyonu, güvenlik sertifikaları, yasal yetki ve denetim zinciri eksiksiz kurulmadığında milyonlarca lira boşa gider.',
    pages: [
      {
        number: 1,
        title: 'Kopan Yazılım Zinciri',
        image: 'assets/comics/rapor-md162026/page-1.webp',
        alt: 'Sayfa 1: KKTC yollarında flaş patlatan hız kamerası, Sayıştay Denetçileri Selin Altınoğlu ve Metin Bayraktar; 1. Kamera Fotoğrafı, 2. Arka Ofis Yazılımı, 3. Polis Sistemi zincirinin kopması.',
        summary:
          '2006’dan beri çalışan trafik kameraları 2025’te yenilendi, sürücüler flaş patlayınca ceza geleceğini sanıyor ama tek bir ceza bile kesilmiyor! Çünkü fotoğraf çekmek yetmez: Verinin arka ofis yazılımından polisin puan sistemine akması gerekir; 2023 Protokolü ile değişim yapılırken bu zincir koptu.',
        callout: '3 Halkalı Zincir: 1) Kamera Fotoğrafı → 2) Arka Ofis Yazılımı → 3) Polis Puan Sistemi.',
        terms: [
          {
            term: 'Arka Ofis Yazılımı',
            definition: 'Kameraların çektiği hız ihlali fotoğraflarını işleyip plaka bilgisiyle eşleştirerek resmi trafik cezasına dönüştüren sistem.',
          },
          {
            term: 'Entegrasyon',
            definition: 'İki farklı bilgisayar yazılımının (ör. kamera sistemi ile polis ceza sisteminin) birbiriyle sorunsuz veri alışverişi yapabilmesi.',
          },
        ],
      },
      {
        number: 2,
        title: 'Bir SSL Anahtarı Yüzünden Kilitlenen 600,3 Milyon TL',
        image: 'assets/comics/rapor-md162026/page-2.webp',
        alt: 'Sayfa 2: Eski Gatso kameraları, lisans borcu anlaşmazlığı, 8 Nisan 2025te yıllık SSL sertifikası yenilenmeyince Xilium yazılımının kilitlenmesi ve askıda kalan 600.334.571,18 TL ile 19.918 GKRY cezası.',
        summary:
          'Yeni kameralar gelene kadar eski Gatso kameraları çalışacaktı; ancak lisans borcu anlaşmazlığında Bakanlık ödeme yapmadı. 8 Nisan 2025’te yıllık SSL güvenlik sertifikası yenilenmeyince Xilium yazılımı kilitlendi! Kameralar ihlal çekmeye devam etti ama ceza basılamadı: Tahmini 600.334.571,18 TL ve 19.918 GKRY cezası askıda kaldı!',
        callout: 'Tek bir dijital güvenlik sertifikasının (SSL) yenilenmemesi yüz milyonlarca liralık kamu gelirini kilitledi.',
        terms: [
          {
            term: 'SSL Güvenlik Sertifikası',
            definition: 'Sunucular ile yazılımlar arasındaki bağlantıyı şifreleyen ve doğrulayan dijital giriş anahtarı. Süresi dolduğunda sistem güvenlik gereği kendini kilitler.',
          },
          {
            term: 'Lisans Uyuşmazlığı',
            definition: 'Kurum ile yazılım sağlayıcı şirket (HIP Computer Ltd.) arasında bakım veya kullanım bedeli konusunda yaşanan ödeme anlaşmazlığı.',
          },
        ],
      },
      {
        number: 3,
        title: 'Törenle Açılan Ama Polise Bağlanmayan Yeni Sistem',
        image: 'assets/comics/rapor-md162026/page-3.webp',
        alt: 'Sayfa 3: 16 Ocak 2026da törenle devreye alınan 130 sabit kamera, teslim edilmeyen 20 mobil kamera, elektriksiz 6 kamera, Enforcex yazılımının 2000 model polis sistemine bağlanamaması ve 173.986.580 TL test kaybı.',
        summary:
          '130 sabit kamera kurulup 16 Ocak 2026’da törenle devreye alındı (20 mobil kamera teslim edilmedi, 6 kamera elektriksiz). Ancak yeni Enforcex yazılımı, 2000 model polis puan yazılımına ve GKRY araçlarını yakalayan Muhaceret Ağı’na bağlanmıyor! 4,5 aylık testte 173.986.580 TL ceza uçtu; lansmandan sonra da kesilen ceza sıfır!',
        callout: 'Yeni polis puan yazılımı hâlâ bitmediği için yeni kameralar veri gönderse de ceza kesilemiyor.',
        terms: [
          {
            term: 'Muhaceret Ağı',
            definition: 'Ülkeye giriş-çıkış yapan yabancı plakalı (GKRY dahil) araçların ve sürücülerin sınır kapılarında takip edildiği resmi sistem.',
          },
          {
            term: 'Trafik Puanlı İşlemler',
            definition: 'Sürücülerin işlediği trafik ihlallerinin ceza puanı ve para cezası olarak işlendiği polis veri tabanı.',
          },
        ],
      },
      {
        number: 4,
        title: 'Gece Körlüğü, Sunucu Krizi ve Atıl Depolar',
        image: 'assets/comics/rapor-md162026/page-4.webp',
        alt: 'Sayfa 4: Flaşsız kameraların gece çekimlerinde plaka seçilememesi, canlı görüntü sunucusunun 31/2018 KGYS Yasasına aykırı olarak poliste değil Bakanlıkta olması ve depoda atıl eski kameralar.',
        summary:
          'İki büyük sorun daha tespit ediliyor: 1) Flaşsız yeni kameraların siyah-beyaz gece çekimlerinde plaka ve sürücü seçilemiyor; uyarı levhaları eksik. 2) Canlı görüntü sunucusu poliste değil Bakanlıkta — oysa 31/2018 KGYS Yasası polis kontrolünü şart koşuyor! Üstelik teknik inceleme ve demirbaş belgesi yok, eski kameralar depolarda atıl bekliyor.',
        callout: 'Bakanlık, Sayıştay’ın 17 Şubat 2026 tarihli sorularına yanıt vermedi.',
        terms: [
          {
            term: '31/2018 KGYS Yasası',
            definition: 'Kent Güvenlik Yönetim Sistemi Yasası — kamusal alan ve trafik kameralarının canlı görüntü kontrolünün Polis Genel Müdürlüğü yetkisinde olmasını şart koşan yasa.',
          },
          {
            term: 'Atıl Kamu Malı',
            definition: 'Çalışır durumdayken planlama eksikliği yüzünden depoya kaldırılıp kullanılmayan ve değerini yitiren devlet ekipmanı.',
          },
        ],
      },
      {
        number: 5,
        title: '600,3 Milyon TL Kayıp ve Hukuk Dairesine Sevk',
        image: 'assets/comics/rapor-md162026/page-5.webp',
        alt: 'Sayfa 5: 10.04.2026da 134.486.034,67 TL ödeme, 41/2019 m. 89 Kamu Zararı Şüphesi ile 600,3 milyon TL kayıp ve atıl kameraların 15 Eylül 2026 tarihli MD 16/2026 raporuyla KKTC Hukuk Dairesine taşınması.',
        summary:
          'İki sistem arasındaki kopukluk yüzünden hem eski hem yeni kameralar ceza kesemedi. 10.04.2026’da 134.486.034,67 TL TC finansmanıyla ödendi; tahmini 600,3 milyon TL kayıp ceza ve atıl kameralar ise 41/2019 m. 89 kapsamında Kamu Zararı Şüphesi incelemesi için 15 Eylül 2026 tarihli MD 16/2026 raporuyla KKTC Hukuk Dairesi’ne taşındı.',
        callout: 'Teknoloji sadece kamerayı direğe takmak değil; arkasındaki yazılımı, hukuku ve denetimi eksiksiz bağlamaktır.',
        terms: [
          {
            term: 'Kamu Zararı Şüphesi',
            definition: '41/2019 Sayılı Yasa m. 89 gereği, ihmal veya plansızlık sonucu oluşan büyük gelir kaybı ve atıl harcamaların hukuki sorumluluk tespiti için savcılığa taşınması.',
          },
        ],
      },
    ],
    quiz: [
      {
        question: 'Eski Gatso kameralarının Xilium yazılımı 8 Nisan 2025’te neden kilitlendi?',
        options: [
          'Elektrik kesintisi yaşandığı için.',
          'Lisans borcu anlaşmazlığında yıllık SSL güvenlik sertifikası yenilenmediği için.',
          'Tüm sürücüler hız sınırına uyduğu için.',
        ],
        correctIndex: 1,
        explanation: 'Doğru! Yıllık SSL güvenlik sertifikası (dijital giriş anahtarı) yenilenmeyince Xilium kilitlendi ve tahmini 600,3 milyon TL ceza askıda kaldı.',
      },
      {
        question: '16 Ocak 2026’da törenle açılan yeni kameralar neden ceza kesemedi?',
        options: [
          'Yeni Enforcex yazılımı, 2000 model polis puan sistemine ve Muhaceret Ağı’na bağlanamadığı için.',
          'Kameralar sadece gece çalıştığı için.',
          'Trafik cezaları yasayla kaldırıldığı için.',
        ],
        correctIndex: 0,
        explanation: 'Harika! Yazılım entegrasyonu tamamlanmadan törenle açılış yapıldığı için 4,5 aylık testte 173,9 milyon TL ceza uçtu ve sonrasında da ceza kesilemedi.',
      },
      {
        question: '31/2018 KGYS Yasası’na göre canlı kamera görüntü sunucusunun kontrolü kimde olmalıdır?',
        options: [
          'Özel yazılım şirketinde.',
          'Polis Genel Müdürlüğü (PGM) kontrolünde.',
          'Sadece belediyelerde.',
        ],
        correctIndex: 1,
        explanation: 'Tam isabet! 31/2018 KGYS Yasası canlı görüntü sunucusunun polis kontrolünde olmasını şart koşar.',
      },
    ],
  },
  {
    id: 'rapor-kalecik',
    reportCode: 'Çevre Denetimi · Kalecik',
    year: 2013,
    auditPeriod: '2003–2013 (15 Temmuz 2013 Kazası)',
    institution: 'Çevre Koruma Dairesi & Aksa Enerji (Kalecik – Bafra)',
    title: 'Denizimiz İhmale Gelmez: Kalecik Fuel Oil Felaketi',
    subtitle: '10 yıl denetlenmeyen boru hattı, olmayan acil müdahale planı ve 13 kilometrelik kıyı şeridini karartan petrol sızıntısının dersi.',
    readingTime: '3 dk',
    coverImage: 'assets/comics/rapor-kalecik/page-1.webp',
    thumbImage: 'assets/comics/rapor-kalecik/thumb.webp',
    accentColor: '#b92b27',
    tags: ['Çevre Denetimi', 'Deniz Kirliliği', 'Kriz Yönetimi'],
    keyMetrics: [
      { label: 'Kirlenen Kıyı Şeridi', value: '12,5–13 km', tone: 'danger' },
      { label: 'Denize Akan Fuel Oil', value: '100–200 Ton', tone: 'danger' },
      { label: 'Kontamine Atık Miktarı', value: '~1.000 Ton', tone: 'warning' },
      { label: 'Kesilen İdari Ceza', value: '2 × 84.900 TL', tone: 'neutral' },
    ],
    takeaway:
      'Denizimiz, içme suyumuz ve kıyılarımız ihmale gelmez. Çevre felaketlerini önlemek için olay sonrası ceza kesmek yetmez; düzenli teknik denetim, hazır acil müdahale planları ve net yetki paylaşımı şarttır.',
    pages: [
      {
        number: 1,
        title: '10 Yıl Hiç Denetlenmeyen Boru Hattı',
        image: 'assets/comics/rapor-kalecik/page-1.webp',
        alt: 'Sayfa 1: Kalecik kıyısında genç gözlemci Deniz, balıkçı Hasan Usta ve denetim uzmanı Serkan; 2003te kurulan ve 10 yıl hiç denetlenmeyen akaryakıt boru hattı ile 11 Temmuz 2013te sızıntı yapan izinsiz yedek hat.',
        summary:
          'KKTC’nin 396 km’lik kıyı şeridi turizm, balıkçılık ve içme suyu için hayati önem taşıyor. Ancak Kalecik’te 2003’te kurulan ilk akaryakıt boru hattı tam 10 yıl hiç denetlenmemiş! Onay beklenmeden kurulan yedek hat 11 Temmuz 2013’te sızıntı yapınca, 12 Temmuz saat 15.00’te tekrar bu kontrolsüz eski hatta dönülmüş.',
        callout: '10 yıl boyunca tek bir kontrolden geçmeyen eski boru hattına dönülmesi felakete davetiye çıkardı.',
        terms: [
          {
            term: 'Akaryakıt Aktarım Hattı',
            definition: 'Açık denizdeki şamandıraya yanaşan tankerlerden kıyıdaki enerji santraline yakıt taşıyan deniz altı boru sistemi.',
          },
          {
            term: 'Periyodik Denetim',
            definition: 'Yüksek riskli sanayi ve enerji hatlarının sızıntı veya kopma yaşanmadan önce düzenli aralıklarla uzmanlarca kontrol edilmesi.',
          },
        ],
      },
      {
        number: 2,
        title: '15 Temmuz 23.43: Kopan Hat ve Olmayan Plan',
        image: 'assets/comics/rapor-kalecik/page-2.webp',
        alt: 'Sayfa 2: 15 Temmuz 2013 saat 23.43te M/T İsmail Kaptanoğlu tankerinden tahliye sürerken boru bağlantısının kopması, acil müdahale planı olmaması ve kurumların geç haber alması.',
        summary:
          '15 Temmuz 2013 saat 23.43’te M/T İsmail Kaptanoğlu tankerinden tahliye sürerken esnek ve çelik bağlantı kopuyor! Koyu ve yapışkan fuel oil denize yayılırken ne Aksa Enerji’nin ne de Kalecik bölgesinin bir Acil Müdahale Planı var. İskele Polisi, Çevre Koruma Dairesi ve Sahil Güvenlik kazayı çok geç öğreniyor; yetkili kurum bile belirsiz!',
        callout: 'Acil Müdahale Planı olmayınca kaza anında kimin aranacağı ve ilk adımı kimin atacağı bilinemedi.',
        terms: [
          {
            term: 'Fuel Oil',
            definition: 'Elektrik santrallerinde kullanılan, suda kolayca dağılmayan, koyu kıvamlı ve deniz canlılarına ağır zarar veren yapışkan petrol yakıtı.',
          },
          {
            term: 'Acil Müdahale Planı',
            definition: 'Kaza veya çevre sızıntısı anında hangi kurumun dakikalar içinde ne yapacağını, iletişim zincirini ve ekipmanı önceden belirleyen kriz rehberi.',
          },
        ],
      },
      {
        number: 3,
        title: 'Koca Gece Akan Yakıt ve Yetersiz Ekipman',
        image: 'assets/comics/rapor-kalecik/page-3.webp',
        alt: 'Sayfa 3: Müdahalenin ancak sabah 05.00te başlaması, K.T. Kıyı Emniyetinden 400 m ve Güney Kıbrıstan 600 m bariyer alınması, Martı Ltd. temizlik ekibinin 2 gün sonra ulaşması ve 100-200 ton tartışması.',
        summary:
          'Yetki karmaşası ve plansızlık yüzünden müdahale ancak sabah 05.00’te başlıyor — fuel oil koca gece denize akıyor! Eldeki ekipman yetersiz kalınca K.T. Kıyı Emniyeti’nden 400 m, Güney Kıbrıs’tan Ticaret Odası eliyle 600 m bariyer alınıyor. Türkiye’den çağrılan uzman temizlik ekibi (Martı Ltd.) ise ancak 2 gün sonra ulaşabiliyor.',
        callout: 'Resmi kayıt ~100 ton, akademisyenler ~200 ton fuel oil döküldüğünü belirtiyor; yeniden hesaplama önerisi dikkate alınmadı.',
        terms: [
          {
            term: 'Bariyer Sistemi',
            definition: 'Denize dökülen petrolün açık sulara ve kıyılara yayılmasını durdurmak için su yüzeyine serilen yüzer engel zinciri.',
          },
          {
            term: 'Yetki Karmaşası',
            definition: 'Kriz anında birden fazla kurum arasında sorumluluk sınırlarının net olmaması nedeniyle kritik saatlerin kaybedilmesi.',
          },
        ],
      },
      {
        number: 4,
        title: '13 Kilometre Kararan Kıyı ve Felç Olan Yaşam',
        image: 'assets/comics/rapor-kalecik/page-4.webp',
        alt: 'Sayfa 4: Aksadan Bafraya 12,5-13 km kıyının kirlenmesi, Tahal Ltd. su arıtma tesisinin 19 gün durması, Deepsea Fisheries balık çiftliğinin kirlenmesi ve Thalassa Resort kumsalının fuel oil kaplanması.',
        summary:
          'Aksa santralinden Bafra Turizm Bölgesi’ne uzanan 12,5–13 km kıyı şeridi (KKTC kıyılarının %3’ü) yoğun biçimde kirleniyor. Kazanın merkezindeki 1 km’de kayalarda tek bir deniz canlısı kalmıyor! Tahal Ltd. su arıtma tesisi 19 gün duruyor, su tankerlerle taşınıyor; balık avcılığı 7 Kasım 2013’e dek yasaklanıyor ve plajlar fuel oil ile kaplanıyor.',
        callout: 'Bir boru hattı ihmali aynı anda içme suyunu, balıkçılığı, deniz ekosistemini ve turizmi vurdu.',
        terms: [
          {
            term: 'Su Arıtma Tesisi',
            definition: 'Deniz suyunu arıtarak bölge halkına ve turizm tesislerine temiz kullanma/içme suyu sağlayan kritik altyapı tesisi.',
          },
          {
            term: 'Deniz Ekosistemi',
            definition: 'Kıyı kayalıklarından açık denize kadar tüm balık, yosun ve deniz canlılarının birbirine bağlı yaşam ağı.',
          },
        ],
      },
      {
        number: 5,
        title: '1.000 Ton Kontamine Atık ve Toplanmayan Komite',
        image: 'assets/comics/rapor-kalecik/page-5.webp',
        alt: 'Sayfa 5: Yaklaşık 1.000 ton kontamine atığın bertaraf edilememesi, DAÜ SAGAM izlemesi, iki tarafa kesilen 84.900er TL ceza ve Ağustos 2013te kurulan Kriz Yönetim Komitesinin hiç toplanmaması.',
        summary:
          'Yaklaşık 1.000 ton petrolle kirlenmiş kum, varil ve malzemenin bertarafı çözülemedi. Çevre Koruma Dairesi’nin denetleyecek uzmanı olmadığı için izlemeyi Aksa Enerji’nin anlaştığı DAÜ SAGAM yaptı. Mali zarar tespiti belirsiz kalırken yalnızca iki tarafa 84.900’er TL ceza kesildi; Ağustos 2013’te kurulan Kriz Yönetim Komitesi bile hiç toplanmadı!',
        callout: 'Tek başına ceza yetmez: Düzenli denetim, hazır acil müdahale planları ve net yetki paylaşımı şart.',
        terms: [
          {
            term: 'Kontamine Atık',
            definition: 'Petrol veya tehlikeli kimyasallarla kirlenmiş, doğaya geri bırakılamayan ve özel yöntemlerle bertaraf edilmesi gereken kum, varil ve malzemeler.',
          },
          {
            term: 'Kriz Yönetim Komitesi',
            definition: 'Büyük çevre veya afet olaylarında tüm kurumları tek merkezden koordine edip önleyici planlar üretmekle görevli kurul.',
          },
        ],
      },
    ],
    quiz: [
      {
        question: '15 Temmuz 2013 gecesi 23.43’te boru hattı koptuktan sonra müdahale neden ancak sabah 05.00’te başlayabildi?',
        options: [
          'Denizde şiddetli kar fırtınası vardı.',
          'Acil müdahale planı yoktu, kurumlar geç haberdar oldu ve yetki karmaşası yaşandı.',
          'Tanker kaptanı sızıntıyı 1 hafta sonra fark etti.',
        ],
        correctIndex: 1,
        explanation: 'Doğru! Ne santralin ne de bölgenin acil müdahale planı olmadığı için kurumlar geç öğrendi ve fuel oil koca gece denize aktı.',
      },
      {
        question: 'Kalecik fuel oil sızıntısı bölgedeki günlük yaşamı ve doğayı nasıl etkiledi?',
        options: [
          'Sadece santral binasının duvarı kirlendi.',
          '12,5–13 km kıyı kirlendi, su arıtma tesisi 19 gün durdu, balık avcılığı aylarca yasaklandı ve plajlar kapandı.',
          'Hiçbir canlı veya tesis etkilenmedi.',
        ],
        correctIndex: 1,
        explanation: 'Harika! Kıyıların %3’ü kirlendi; içme suyu arıtma tesisi, balıkçılık, turizm ve deniz canlıları ağır darbe aldı.',
      },
      {
        question: 'Denetim uzmanına göre bu tür çevre felaketlerinin tekrarlanmaması için asıl gereken nedir?',
        options: [
          'Yalnızca olay sonrası küçük idari cezalar kesmek.',
          'Düzenli teknik denetim, hazır acil müdahale planları ve net yetki paylaşımı.',
          'Tüm deniz taşımacılığını tamamen yasaklamak.',
        ],
        correctIndex: 1,
        explanation: 'Tam isabet! Tek başına ceza çevreyi geri getirmez; düzenli denetim, hazır kriz planı ve net sorumluluk paylaşımı şarttır.',
      },
    ],
  },
  {
    id: 'rapor-md102025',
    reportCode: 'MD 10/2025',
    year: 2025,
    auditPeriod: '143/2024 İhalesi (2024–2025 Denetimi)',
    institution: 'KIB-TEK & Merkezi İhale Komisyonu (MİK)',
    title: 'Devlette Söz Uçar, Yazılı Kayıt Kalır',
    subtitle: '34.000 sayaç ihalesinde iki haftada sözlü olarak 699.000 Euro artırılan tahmini bedel, kaybolan mühendis raporu ve kapanıştan sonra dosyaya giren belgeler.',
    readingTime: '3 dk',
    coverImage: 'assets/comics/rapor-md102025/page-1.webp',
    thumbImage: 'assets/comics/rapor-md102025/thumb.webp',
    accentColor: '#b92b27',
    tags: ['KIB-TEK & MİK', 'Kamu İhalesi', 'Şeffaflık & Kayıt'],
    keyMetrics: [
      { label: 'Sözlü Tahmini Bedel Artışı', value: '+699.000 €', tone: 'danger' },
      { label: 'İhale Sözleşme Bedeli', value: '4.346.740 €', tone: 'neutral' },
      { label: 'Kayıp Teknik Rapor', value: '10.06.2024', tone: 'warning' },
      { label: 'Hukuk Dairesine Sevk', value: '3 Ağır Bulgu', tone: 'danger' },
    ],
    takeaway:
      'Kamu ihalelerinde "şifahen araştırdık" veya "sözlü istedik" geçerli değildir. Hesap cetvelinden teknik rapora ve kapanış anındaki sertifikalara kadar yazılı kayıt zinciri koptuğunda şeffaflık ve adil yarış ortadan kalkar.',
    pages: [
      {
        number: 1,
        title: 'Tek Kalan Rakip ve Üç Ağır Kural İhlali',
        image: 'assets/comics/rapor-md102025/page-1.webp',
        alt: 'Sayfa 1: KIB-TEKin MİK üzerinden açtığı 143/2024 sayılı 34.000 elektronik sayaç ihalesi, tek rakibin çekilmesiyle Elif LPG A.Ş. ile 4.346.740 Euro sözleşme imzalanması ve Sayıştay Denetçileri Numan Önder ile Elif Biryılmaz Karakaşlının MD 10/2025 raporundaki 3 ağır ihlali incelemesi.',
        summary:
          '2024 yılında KIB-TEK, 34.000 elektronik sayaç için Merkezi İhale Komisyonu (MİK) üzerinden 143/2024 sayılı dev bir ihale açıyor. Tek rakip çekilince 17.07.2024’te KDV hariç 4.346.740 Euro bedelle sözleşme imzalanıyor. Her şey bitmiş gibi görünse de Sayıştay’ın MD 10/2025 raporu ihale sürecinde 3 ağır kural ihlali yakalıyor!',
        callout: 'Bulgu 3.4, 3.6 ve 3.8: Kamu kaynağı harcanırken sadece sonuca değil, ihalenin kurallara uygun yürütülüp yürütülmediğine de bakılır.',
        terms: [
          {
            term: 'Merkezi İhale Komisyonu (MİK)',
            definition: 'Kamu kurumlarının büyük tutarlı mal ve hizmet alım ihalelerini yasal kurallara göre yürüten ve sonuçlandıran merkezi devlet kurulu.',
          },
          {
            term: 'İhale Dosyası',
            definition: 'Tahmini maliyet hesabından tekliflere ve teknik değerlendirme raporlarına kadar tüm adımların yazılı olarak saklandığı resmi kayıt bütünü.',
          },
        ],
      },
      {
        number: 2,
        title: 'İki Haftada Sözlü Olarak +699.000 Euro Artış',
        image: 'assets/comics/rapor-md102025/page-2.webp',
        alt: 'Sayfa 2: Tahmini değerin 21.03.2024te 5.096.200 Eurodan 05.04.2024te 5.795.200 Euroya (+699.000 Euro) çıkarılması, Tahmini Değer Hesap Cetvelinin hiç olmaması ve 20/2016 Yasa Madde 44(1) yazılılık kuralı.',
        summary:
          'İhale açılmadan hemen önce tahmini değer iki haftada 5.096.200 Euro’dan 5.795.200 Euro’ya —tam 699.000 Euro— artırılmış! Ancak fiyatın nasıl hesaplandığını gösteren zorunlu "Tahmini Değer Hesap Cetveli" ne MİK ne de KIB-TEK dosyasında var. Genel Müdür "şifahen araştırma ve görüşmelerle yaptık" dese de 20/2016 sayılı Yasa sözlü tahminle ihale bedeli belirlenmesini açıkça yasaklıyor!',
        callout: '20/2016 Sayılı Yasa Md. 9, 19 ve 44(1): Kamu ihalesinde tüm bilgi, hesap ve talepler yazılı olmak zorundadır.',
        terms: [
          {
            term: 'Tahmini Değer Hesap Cetveli',
            definition: 'İhaleye çıkmadan önce alınacak malın piyasa fiyat araştırmasını ve maliyet hesabını kalem kalem gösteren zorunlu yazılı tablo.',
          },
          {
            term: 'Şifahen',
            definition: 'Yazılı belgeye dayanmadan, yalnızca sözlü görüşme veya konuşma yoluyla yapılan işlem. Kamu ihale hukukunda geçersizdir.',
          },
        ],
      },
      {
        number: 3,
        title: 'Komisyona Sunulmayan Kayıp Mühendis Raporu',
        image: 'assets/comics/rapor-md102025/page-3.webp',
        alt: 'Sayfa 3: 10.06.2024te KIB-TEK mühendisleri Hasan Yücesan ve Serkan Dokuzların ciddi eksikler içeren teknik raporu tutanaksız MİK personeline teslim etmesi, MİK Başkanı Salih Canseçin rapor bize sunulmadı demesi ve 02.07.2024 ek raporunun o rapora atıf yapması.',
        summary:
          '10.06.2024’te KIB-TEK mühendisleri teknik inceleme raporunda şartname çelişkileri, üreticiye ait test laboratuvarı şüphesi ve eksik yalıtım sınıfı tespit edip raporu tutanaksız olarak MİK personeline teslim ediyor. MİK Başkanı "böyle bir rapor Komisyonumuza hiç sunulmadı" diyor; fakat hem sendika EL-SEN raporu Sayıştay’a ulaştırıyor hem de MİK’in istediği 02.07.2024 tarihli ek rapor doğrudan o "kayıp" rapora atıf yapıyor!',
        callout: 'Resmi evraklar tutanakla teslim edilmediğinde kritik teknik uyarılar karar masasından kaybolabiliyor.',
        terms: [
          {
            term: 'Bağımsız Test Laboratuvarı',
            definition: 'Ürünü üreten firmadan tamamen bağımsız olan ve cihazın güvenlik/kalite standartlarını tarafsızca test eden yetkili kuruluş.',
          },
          {
            term: 'Yalıtım Sınıfı',
            definition: 'Elektrik sayaçlarının elektrik kaçağı, toz ve neme karşı ne kadar güvenli korunduğunu gösteren teknik standart.',
          },
        ],
      },
      {
        number: 4,
        title: 'İhale Kapandıktan Haftalar Sonra Giren Belgeler',
        image: 'assets/comics/rapor-md102025/page-4.webp',
        alt: 'Sayfa 4: Zorunlu Belge Kontrol Formunda sertifika bölümünün olmaması, 22.05.2024 ihale kapanışından haftalar sonra 04.06.2024 TSE ve 01.07.2024 Bakanlık akreditasyon belgelerinin sözlü taleple dosyaya girmesi.',
        summary:
          'Yasa Madde 64(2) gereği ihale kapanışında zorunlu sertifikaları denetleyen "Zorunlu Belge Kontrol Formu"nda sertifika bölümü hiç açılmamış! İhale 22.05.2024’te kapandığı halde laboratuvar akreditasyon belgeleri (04.06.2024 TSE ve 01.07.2024 Bakanlık yazıları) haftalar sonra "sözlü taleple" dosyaya girmiş. Oysa Yasa Madde 44(1) açık: Sözlü talep yapılamaz, kapanıştan sonra eksik zorunlu belge tamamlatılamaz!',
        callout: 'İhale kapandıktan sonra bir firmaya eksik belge tamamlama şansı verilmesi eşit rekabet kuralını bozar.',
        terms: [
          {
            term: 'Zorunlu Belge Kontrol Formu',
            definition: 'İhale teklif süresi bittiği anda her firmanın zorunlu sertifika ve belgelerinin tam olup olmadığını kayıt altına alan resmi kontrol listesi.',
          },
          {
            term: 'Akreditasyon Belgesi',
            definition: 'Bir test laboratuvarının uluslararası standartlarda ölçüm yapmaya yetkili ve güvenilir olduğunu kanıtlayan resmi onay belgesi.',
          },
        ],
      },
      {
        number: 5,
        title: 'Kopan Kayıt Zinciri ve Hukuk Dairesine Sevk',
        image: 'assets/comics/rapor-md102025/page-5.webp',
        alt: 'Sayfa 5: Bulgu 3.4 (Hesap Cetveli Yok, Sözlü Artış), Bulgu 3.6 (Kayıp Rapor Çelişkisi) ve Bulgu 3.8 (Eksik Form, Kapanış Sonrası Belge) kapsamında MD 10/2025 dosyasının KKTC Hukuk Dairesine sevk edilmesi.',
        summary:
          'Sayıştay üç kırık halkayı birleştiriyor: 1) Hesap cetveli olmadan +699.000 € sözlü artış (Bulgu 3.4), 2) Kayıp teknik rapor çelişkisi (Bulgu 3.6) ve 3) Eksik kontrol formuyla kapanış sonrası alınan belgeler (Bulgu 3.8). 20/2016 sayılı Yasa Md. 6(1)’deki şeffaflık ve hesap verilebilirlik ilkeleri ihlal edildiği için 143/2024 ihale dosyası KKTC Hukuk Dairesi’ne sevk ediliyor!',
        callout: 'Devlette söz uçar, yazılı kayıt kalır — kayıt zinciri koptuğunda konu artık hukukun işidir.',
        terms: [
          {
            term: 'Yazılı Kayıt Zinciri',
            definition: 'Kamu kararlarının kim tarafından, hangi tarihte ve hangi belgeye dayanarak alındığını baştan sona kanıtlayan kesintisiz resmi evrak izi.',
          },
          {
            term: 'Şeffaflık İlkesi (Md. 6/1)',
            definition: 'Kamu ihalelerinin gizli veya sözlü işlemlerle değil, kamuoyu ve denetim makamlarının açıkça inceleyebileceği kurallarla yürütülmesi zorunluluğu.',
          },
        ],
      },
    ],
    quiz: [
      {
        question: '143/2024 sayaç ihalesi açılmadan önce tahmini değer iki haftada 699.000 Euro artırılırken hangi zorunlu belge dosyada yoktu?',
        options: [
          'Tahmini Değer Hesap Cetveli (yazılı maliyet tablosu).',
          'Elektrik faturası örneği.',
          'Bina kira sözleşmesi.',
        ],
        correctIndex: 0,
        explanation: 'Doğru! Fiyatın nasıl hesaplandığını gösteren zorunlu Tahmini Değer Hesap Cetveli ne KIB-TEK ne de MİK dosyasında vardı; artış sözlü araştırmayla yapılmıştı.',
      },
      {
        question: '22.05.2024 ihale kapanış tarihinden haftalar sonra dosyaya eklenen laboratuvar akreditasyon belgeleri neden yasaya aykırı bulundu?',
        options: [
          'Belgeler renkli yazıcıdan çıktığı için.',
          '20/2016 sayılı Yasa’ya göre sözlü talep yapılamaz ve ihale kapandıktan sonra eksik zorunlu belge tamamlatılamaz.',
          'Belgeler çok uzun olduğu için.',
        ],
        correctIndex: 1,
        explanation: 'Harika! İhale kapandıktan sonra eksik zorunlu belgelerin sözlü taleple sonradan dosyaya eklenmesi Yasa Madde 44(1) ve eşit rekabet kurallarına aykırıdır.',
      },
      {
        question: 'Sayıştay MD 10/2025 raporunda tespit ettiği üç ağır kural ihlali (Bulgu 3.4, 3.6 ve 3.8) sonucunda ne yaptı?',
        options: [
          'Sözlü açıklama yeterli diyerek dosyayı kapattı.',
          'Dosyayı hukuki ve adli inceleme için KKTC Hukuk Dairesi’ne sevk etti.',
          'Sayaç sayısını iki katına çıkardı.',
        ],
        correctIndex: 1,
        explanation: 'Tam isabet! Yazılı kayıt zinciri ve şeffaflık kuralları ihlal edildiği için Bulgu 3.4, 3.6 ve 3.8 resmen KKTC Hukuk Dairesi’ne sevk edildi.',
      },
    ],
  },
];
