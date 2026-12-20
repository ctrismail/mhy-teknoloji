// All site copy, in Turkish (root) and English (/en/). Replace contact values before going live.
export const contact = {
  tr: { phone: "0542 411 68 67", email: "info@mhyteknoloji.com", address: "Gaziantep, Türkiye", hours: "Hafta içi 09:00–18:00" },
  en: { phone: "+90 542 411 68 67", email: "info@mhyteknoloji.com", address: "Gaziantep, Türkiye", hours: "Weekdays 09:00–18:00" },
};

// Form posts are emailed to this endpoint. FormSubmit forwards them to the corporate mailbox;
// the first submission sends an activation link to that mailbox. /worker holds a Resend alternative.
export const formEndpoint = "https://formsubmit.co/ajax/muhammedyasar@mhyteknoloji.com";

export const brands = ["Dell", "HPE", "Lenovo"];

const tr = {
  lang: "tr", locale: "tr_TR", other: "en", otherLabel: "EN", label: "TR",
  ui: {
    home: "Ana Sayfa", about: "Hakkımızda", services: "Hizmetlerimiz", contact: "İletişim", quote: "Teklif Al",
    skip: "İçeriğe geç", menuOpen: "Menüyü aç", menuClose: "Menüyü kapat", more: "Detaylı Bilgi", allServices: "Tüm hizmetleri inceleyin",
    langSwitch: "English version", needTitle: "Hangi ihtiyacınıza çözüm sunuyoruz?", scopeTitle: "Hizmet kapsamı",
    relatedTitle: "Bağlantılı çözümler", relatedText: "Hizmetlerimiz birbirinden bağımsız değil. İhtiyacınıza göre aşağıdaki çözümlerle birlikte planlanabilir.",
    ctaTitle: "İşletmenizin Teknoloji İhtiyacını Birlikte Belirleyelim.", ctaText: "İhtiyacınızı paylaşın, mevcut yapınızı değerlendirelim ve size uygun çözümü birlikte planlayalım.", ctaBtn: "Teklif Talep Edin",
    footerTag: "Kurumsal Teknoloji Çözümleri, Sistem Entegrasyonu ve Dijital Altyapı Hizmetleri.",
    corporate: "Kurumsal", kvkk: "KVKK Aydınlatma Metni", privacy: "Gizlilik Politikası", rights: "Tüm hakları saklıdır.",
    phone: "Telefon", email: "E-posta", address: "Adres", hours: "Çalışma saatleri",
  },
  form: {
    title: "Teklif ve bilgi talebi", name: "Ad Soyad", company: "Firma Adı", email: "E-posta", phone: "Telefon", service: "İlgilendiğiniz hizmet",
    other: "Diğer", message: "Mesajınız", messagePh: "İhtiyacınızı kısaca anlatın: mevcut yapınız, hedefiniz, zamanlamanız.",
    consent: (href) => `<a href="${href}">KVKK Aydınlatma Metni</a>'ni okudum. Talebimin değerlendirilmesi için benimle iletişime geçilmesini ve form bilgilerimin bu amaçla yurt dışındaki barındırma ve e-posta hizmet sağlayıcılarına aktarılmasına açık rıza veriyorum.`,
    submit: "Talebi Gönder", required: "Bu alan zorunludur.", invalidEmail: "Geçerli bir e-posta adresi girin.", consentErr: "Devam etmek için metni onaylayın.",
    ok: "Bilgileriniz doğrulandı. Bu ön çalışma sürümünde form henüz gönderim yapmıyor.", sending: "Gönderiliyor...", sent: "Talebiniz bize ulaştı. En kısa sürede sizinle iletişime geçeceğiz.", fail: "Gönderim başarısız oldu. Lütfen tekrar deneyin veya bize e-posta ile ulaşın.", subject: "Web sitesi teklif talebi",
  },
  home: {
    title: "Kurumsal Teknoloji Çözümleri", desc: "MHY Teknoloji; IT donanım, sunucu ve altyapı, bulut, veri merkezi, yazılım ve sistem entegrasyonu çözümleri sunar.",
    eyebrow: "Kurumsal Teknoloji Çözümleri ve Sistem Entegrasyonu",
    h1: "İşletmenizin Teknoloji Altyapısını Geleceğe Taşıyoruz.",
    lead: "MHY Teknoloji olarak işletmelerin değişen teknoloji ihtiyaçlarına yönelik kapsamlı çözümler sunuyoruz. Kurumsal IT donanımlarından sunucu ve altyapı sistemlerine, bulut ve veri merkezi hizmetlerinden ihtiyaca özel yazılım çözümlerine kadar geniş bir alanda hizmet veriyoruz.",
    btn1: "Hizmetlerimizi Keşfedin", btn2: "Teklif Alın",
    pillars: ["Analiz", "Planlama", "Uygulama", "Entegrasyon"],
    missionTitle: "Teknoloji ürünü değil, işletmenize uygun altyapı.",
    mission: "Amacımız yalnızca teknoloji ürünleri sunmak değil; işletmenizin ihtiyaçlarını doğru analiz ederek güvenilir, ölçeklenebilir ve sürdürülebilir teknoloji altyapıları oluşturmaktır.",
    servicesKicker: "Hizmetlerimiz", servicesTitle: "Altyapınızın her katmanı için tek çözüm ortağı.",
    servicesText: "Donanımdan buluta, veri merkezinden yazılıma kadar ihtiyaç duyduğunuz teknolojileri birbiriyle uyumlu şekilde planlıyor ve hayata geçiriyoruz.",
    intKicker: "Sistem Entegrasyonu", intTitle: "Farklı teknolojileri tek bir bütün olarak çalıştırıyoruz.",
    stepsKicker: "Çalışma yaklaşımımız", stepsTitle: "İhtiyaçtan çalışan sisteme, uçtan uca.",
    brandsKicker: "Teknoloji üreticileri", brandsTitle: "Global üreticilerin kurumsal ürün seçenekleri",
    brandsText: "Dell, HPE, Lenovo ve diğer teknoloji üreticilerinin ürün seçenekleriyle işletmenize uygun donanım konfigürasyonlarını belirliyoruz.",
    brandsMore: "ve diğer üreticiler",
  },
  steps: [
    ["İhtiyaç analizi", "Mevcut altyapınızı, iş hedeflerinizi ve kapasite ihtiyacınızı birlikte değerlendiriyoruz."],
    ["Çözüm tasarımı", "Donanım, bulut, veri merkezi ve yazılım bileşenlerini ihtiyacınıza göre bir araya getiriyoruz."],
    ["Tedarik ve uygulama", "Ürün ve hizmet süreçlerini tek noktadan yönetiyor, çözümü hayata geçiriyoruz."],
    ["Uzun vadeli iş ortaklığı", "İşletmeniz büyüdükçe altyapınızı birlikte geliştiriyoruz."],
  ],
  integration: {
    nodes: ["Donanım", "Sunucu", "Depolama", "Ağ", "Bulut", "Yazılım"],
    p1: "İşletmelerin teknoloji ihtiyaçları çoğu zaman birbirinden bağımsız sistemlerle sınırlı değildir. Donanım, sunucu, depolama, ağ, bulut ve yazılım altyapılarının birbiriyle uyumlu çalışması gerekir.",
    p2: "MHY Teknoloji olarak farklı teknoloji bileşenlerini işletmenizin ihtiyaçları doğrultusunda bir araya getiriyor, mevcut sistemlerinizle uyumlu ve sürdürülebilir teknoloji çözümleri oluşturuyoruz.",
  },
  about: {
    title: "Hakkımızda", desc: "MHY Teknoloji, işletmelerin dijital dönüşüm ve teknoloji altyapısı ihtiyaçlarına çözüm sunan bir teknoloji markasıdır.",
    h1: "Teknolojide Güvenilir Çözüm Ortağınız.",
    lead: "MHY Teknoloji, işletmelerin dijital dönüşüm ve teknoloji altyapısı ihtiyaçlarına yönelik çözümler sunmak amacıyla kurulmuş bir teknoloji markasıdır.",
    body: [
      "Kurumsal IT donanımları, sunucu ve altyapı sistemleri, bulut çözümleri, veri merkezi hizmetleri ve ihtiyaca özel yazılım geliştirme alanlarında faaliyet gösteriyoruz.",
      "Teknolojiyi yalnızca ürün bazında değil, işletmelerin bütünsel ihtiyaçları doğrultusunda değerlendiriyoruz. Doğru ürünün belirlenmesinden altyapı çözümlerinin oluşturulmasına ve farklı sistemlerin birbiriyle uyumlu çalışmasına kadar müşterilerimize çözüm odaklı bir yaklaşım sunuyoruz.",
    ],
    goalKicker: "Hedefimiz",
    goal: "Hedefimiz, işletmelerin bugünkü teknoloji ihtiyaçlarını karşılamanın yanında gelecekteki büyüme ve gelişim süreçlerine de katkı sağlayan güvenilir bir teknoloji çözüm ortağı olmaktır.",
    areasKicker: "Faaliyet alanlarımız",
    homeShort: "Teknolojiyi yalnızca ürün bazında değil, işletmelerin bütünsel ihtiyaçları doğrultusunda değerlendiriyoruz. Doğru ürünün belirlenmesinden farklı sistemlerin birbiriyle uyumlu çalışmasına kadar çözüm odaklı bir yaklaşım sunuyoruz.",
  },
  servicesPage: {
    title: "Hizmetlerimiz", desc: "IT donanım, bulut, colocation, server ve altyapı, yazılım geliştirme ve sistem entegrasyonu hizmetleri.",
    h1: "Teknoloji Altyapınız İçin Bütünleşik Çözümler.",
    lead: "Her hizmetimiz kendi başına güçlü; birlikte planlandığında ise işletmenize uyumlu, ölçeklenebilir ve sürdürülebilir bir teknoloji altyapısı oluşturur.",
  },
  contactPage: {
    title: "İletişim", desc: "MHY Teknoloji ile iletişime geçin, işletmenize özel teklif alın.",
    h1: "Bizimle İletişime Geçin.",
    lead: "Hizmetlerimiz hakkında bilgi almak veya işletmenize özel teklif talebinde bulunmak için formu doldurun. Talebinizi değerlendirerek size dönüş yapalım.",
    infoTitle: "İletişim bilgileri",
  },
  legal: {
    updated: "Son güncelleme: Aralık 2026",
    kvkk: {
      lead: "6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında, kişisel verilerinizin nasıl işlendiğine ilişkin bilgilendirme.",
      sections: [
        { h: "1. Veri sorumlusu", p: ["Bu aydınlatma metni, 6698 sayılı Kişisel Verilerin Korunması Kanunu'nun (\"KVKK\") 10. maddesi uyarınca veri sorumlusu sıfatıyla MHY Teknoloji markasıyla faaliyet gösteren Muhammed Hanifi Yaşar (\"MHY Teknoloji\") tarafından hazırlanmıştır.", "Veri sorumlusu: Muhammed Hanifi Yaşar · Konum: {address} · E-posta: {email} · Telefon: {phone}"] },
        { h: "2. İşlenen kişisel veriler", p: ["Web sitemiz, e-posta ve telefon kanalları üzerinden bizimle iletişime geçmeniz hâlinde aşağıdaki veriler işlenebilir:"], list: ["Kimlik bilgileri: ad, soyad", "İletişim bilgileri: e-posta adresi, telefon numarası, firma adı", "Talep bilgileri: ilgilendiğiniz hizmet ve ilettiğiniz mesaj içeriği", "İşlem güvenliği bilgileri: IP adresi, tarayıcı ve erişim kayıtları"] },
        { h: "3. İşleme amaçları", list: ["Teklif ve bilgi taleplerinizi almak, değerlendirmek ve size dönüş yapmak", "Hizmet ve ürün tedarik süreçlerini planlamak ve yürütmek", "Sözleşme öncesi ve sözleşme süreçlerini yönetmek", "İletişim faaliyetlerini yürütmek", "Bilgi güvenliğini sağlamak ve kötüye kullanımı önlemek", "Yasal yükümlülükleri yerine getirmek ve yetkili kurumların taleplerini karşılamak"] },
        { h: "4. Toplama yöntemi ve hukuki sebepler", p: ["Kişisel verileriniz; web sitesindeki iletişim formu, e-posta, telefon ve yüz yüze görüşmeler aracılığıyla kısmen otomatik veya otomatik olmayan yollarla toplanır.", "Verileriniz KVKK'nın 5. maddesinde yer alan şu hukuki sebeplere dayanılarak işlenir: bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması, veri sorumlusunun hukuki yükümlülüğünü yerine getirebilmesi, ilgili kişinin temel hak ve özgürlüklerine zarar vermemek kaydıyla veri sorumlusunun meşru menfaati ve gerekli hâllerde açık rızanız."] },
        { h: "5. Kişisel verilerin aktarılması", p: ["Kişisel verileriniz, yukarıdaki amaçlarla sınırlı olarak ve KVKK'nın 8. ve 9. maddelerine uygun şekilde; iş ortaklarımıza ve tedarikçilerimize, barındırma, e-posta ve form iletimi gibi bilgi teknolojisi hizmeti aldığımız hizmet sağlayıcılara ve talep edilmesi hâlinde yetkili kamu kurum ve kuruluşlarına aktarılabilir.", "Web sitesinin barındırma ve form iletimi hizmetlerinde kullanılan sağlayıcıların sunucuları yurt dışında bulunabilir. Bu aktarımlar, iletişim formunda verdiğiniz açık rızaya dayanılarak KVKK'nın 9. maddesine uygun şekilde gerçekleştirilir. Açık rızanızı dilediğiniz zaman {email} adresine yazarak geri alabilirsiniz."] },
        { h: "6. Saklama süresi", p: ["Kişisel verileriniz, işleme amacının gerektirdiği süre ve ilgili mevzuatta öngörülen yasal saklama süreleri boyunca saklanır. Sürenin sona ermesiyle birlikte verileriniz silinir, yok edilir veya anonim hâle getirilir."] },
        { h: "7. İlgili kişinin hakları", p: ["KVKK'nın 11. maddesi uyarınca MHY Teknoloji'ye başvurarak:"], list: ["Kişisel verilerinizin işlenip işlenmediğini öğrenme", "İşlenmişse buna ilişkin bilgi talep etme", "İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme", "Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme", "Eksik veya yanlış işlenmişse düzeltilmesini isteme", "KVKK'nın 7. maddesi çerçevesinde silinmesini veya yok edilmesini isteme", "Düzeltme, silme ve yok etme işlemlerinin aktarılan üçüncü kişilere bildirilmesini isteme", "Münhasıran otomatik sistemlerle analiz edilmesi sonucu aleyhinize bir sonucun ortaya çıkmasına itiraz etme", "Kanuna aykırı işleme nedeniyle zarara uğramanız hâlinde zararın giderilmesini talep etme"] },
        { h: "8. Başvuru yöntemi", p: ["Haklarınıza ilişkin taleplerinizi, Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ'e uygun olarak {email} adresine e-posta ile iletebilirsiniz. Başvurunuzda kimliğinizi tespit edici bilgiler ile talebinizin açıkça belirtilmesi gerekir.", "Başvurularınız, talebin niteliğine göre en kısa sürede ve en geç 30 gün içinde ücretsiz olarak sonuçlandırılır. İşlemin ayrıca bir maliyet gerektirmesi hâlinde Kişisel Verileri Koruma Kurulu tarafından belirlenen tarife uygulanabilir."] },
      ],
    },
    privacy: {
      lead: "MHY Teknoloji web sitesini ziyaret ettiğinizde bilgilerinizin nasıl toplandığı, kullanıldığı ve korunduğu hakkında bilgilendirme.",
      sections: [
        { h: "1. Kapsam", p: ["Bu Gizlilik Politikası, mhyteknoloji.com alan adı üzerinden sunulan web sitesinin kullanımını kapsar. Kişisel verilerin işlenmesine ilişkin ayrıntılı bilgi için KVKK Aydınlatma Metni'ni inceleyebilirsiniz."] },
        { h: "2. Topladığımız bilgiler", list: ["İletişim formu aracılığıyla bize ilettiğiniz ad soyad, firma adı, e-posta, telefon ve mesaj bilgileri", "E-posta veya telefon ile iletişime geçtiğinizde paylaştığınız bilgiler", "Barındırma altyapısı tarafından güvenlik amacıyla tutulan IP adresi ve erişim kayıtları gibi teknik bilgiler"] },
        { h: "3. Bilgilerin kullanımı", p: ["Topladığımız bilgileri yalnızca taleplerinize yanıt vermek, teklif hazırlamak, hizmetlerimizi sunmak ve web sitesinin güvenliğini sağlamak amacıyla kullanırız. Bilgileriniz satılmaz, kiralanmaz ve izniniz olmadan pazarlama amacıyla üçüncü kişilerle paylaşılmaz."] },
        { h: "4. Çerezler ve yerel depolama", p: ["Web sitemiz reklam, analiz veya takip amaçlı çerez kullanmaz. Açılış animasyonunun aynı oturumda tekrar gösterilmemesi için tarayıcınızın oturum depolama alanına yalnızca teknik bir işaret kaydedilir. Bu işaret kişisel veri içermez ve tarayıcı kapatıldığında silinir.", "Yazı tipleri ve görseller kendi sunucumuzdan sunulur; üçüncü taraf takip hizmeti kullanılmaz."] },
        { h: "5. Üçüncü taraf hizmetler", p: ["Web sitesi barındırma hizmeti ve iletişim formunun e-posta ile iletilmesi için güvenilir hizmet sağlayıcılardan yararlanılır. Bu sağlayıcılar bilgilere yalnızca hizmetin sunulması için gereken ölçüde erişir. Sitemizden bağlantı verilen diğer web sitelerinin gizlilik uygulamalarından MHY Teknoloji sorumlu değildir."] },
        { h: "6. Bilgi güvenliği", p: ["Web sitemiz HTTPS ile şifrelenmiş bağlantı üzerinden sunulur. Bilgilerinizi yetkisiz erişime, kayba ve kötüye kullanıma karşı korumak için makul teknik ve idari önlemler alınır. Bununla birlikte internet üzerinden yapılan hiçbir aktarımın tamamen güvenli olduğu garanti edilemez."] },
        { h: "7. Haklarınız", p: ["Kişisel verilerinize ilişkin bilgi talep etme, düzeltme ve silme gibi haklarınızı KVKK Aydınlatma Metni'nde belirtilen yöntemle kullanabilirsiniz."] },
        { h: "8. Değişiklikler ve iletişim", p: ["Bu politika gerektiğinde güncellenebilir. Güncel metin her zaman bu sayfada yayımlanır. Sorularınız için {email} adresinden veya {phone} numarasından bize ulaşabilirsiniz."] },
      ],
    },
  },
  services: [
    {
      slug: "it-donanim", img: "hardware", alt: "Rack sunucuda fiber ve ağ bağlantıları",
      nav: "IT Donanım ve Teknoloji Ürünleri", short: "Sunucu, depolama, ağ ve kullanıcı donanımlarında ihtiyaca uygun konfigürasyon ve tedarik.",
      h1: "Doğru Donanım, Doğru Konfigürasyon.",
      intro: [
        "İşletmelerin teknoloji altyapılarında ihtiyaç duyduğu sunucu, depolama, ağ ve kullanıcı donanımlarına yönelik ürün çözümleri sunuyoruz.",
        "Dell, HPE, Lenovo ve diğer teknoloji üreticilerinin ürün seçenekleriyle işletmenizin ihtiyaçlarına uygun donanım konfigürasyonlarının belirlenmesine ve ürünlerin temin edilmesine yardımcı oluyoruz.",
      ],
      needs: [
        "Yeni bir sistem kuruyor ya da mevcut donanımlarınızı yeniliyorsanız, iş yükünüze uygun konfigürasyonu birlikte belirliyoruz.",
        "Yapay zekâ ve yüksek işlem gücü gerektiren projeleriniz için GPU sunucu seçeneklerini değerlendiriyoruz.",
        "Farklı üreticilerin ürünlerini tek noktadan temin ederek tedarik sürecinizi sadeleştiriyoruz.",
      ],
      subs: ["Sunucu Sistemleri", "GPU Sunucuları", "Depolama Sistemleri", "Network ve Ağ Ürünleri", "Firewall ve Güvenlik Ürünleri", "Laptop ve Masaüstü Bilgisayarlar", "Kurumsal IT Donanımları"],
      feature: { img: "gpu", alt: "Yüksek performanslı grafik işlem birimleri", title: "Yapay zekâ ve yüksek performans için GPU sunucuları", text: "Yapay zekâ çalışmaları, veri analitiği ve yoğun işlem gerektiren uygulamalar için GPU sunucu ihtiyacınızı; işlem gücü, bellek ve barındırma gereksinimleriyle birlikte değerlendiriyoruz." },
      related: ["server-altyapi", "colocation", "sistem-entegrasyonu"],
    },
    {
      slug: "cloud", img: "cloud", alt: "Birbirine bağlı sanal altyapı bileşenleri",
      nav: "Cloud Çözümleri", short: "Esnek, yönetilebilir ve ölçeklenebilir sanal sunucu ve bulut altyapıları.",
      h1: "Altyapınızı Bulutun Esnekliğiyle Büyütün.",
      intro: [
        "İşletmenizin bilgi işlem kaynaklarını daha esnek, yönetilebilir ve ölçeklenebilir hale getiren bulut çözümleri sunuyoruz.",
        "İhtiyacınıza göre yapılandırılan sanal sunucu, sanal veri merkezi, yedekleme ve iş sürekliliği çözümleriyle teknoloji altyapınızın güvenilir şekilde çalışmasını destekliyoruz.",
      ],
      needs: [
        "Fiziksel donanım yatırımı yapmadan sunucu kaynaklarına ihtiyaç duyduğunuzda, ihtiyacınıza uygun bulut yapısını kurguluyoruz.",
        "Kaynaklarınızı iş yükünüze göre büyütüp küçültebileceğiniz esnek bir altyapı sağlıyoruz.",
        "Verilerinizi ve sunucularınızı yedekleme ve iş sürekliliği çözümleriyle kesintilere karşı koruyoruz.",
      ],
      subs: ["Sanal Sunucu Hizmetleri", "Sanal Veri Merkezi", "Özel Bulut Çözümleri", "Bulut Yedekleme", "Sunucu İş Sürekliliği", "Yönetilebilir Güvenlik Hizmetleri"],
      related: ["colocation", "server-altyapi", "sistem-entegrasyonu"],
    },
    {
      slug: "colocation", img: "colocation", alt: "Veri merkezinde sunucu kabinetleri",
      nav: "Colocation ve Veri Merkezi Hizmetleri", short: "Sunucularınız için profesyonel veri merkezi ortamında kabinet, enerji ve bağlantı.",
      h1: "Sunucularınız Profesyonel Bir Veri Merkezinde.",
      intro: [
        "Fiziksel sunucu ve IT ekipmanlarınızı profesyonel veri merkezi altyapısında barındırmanıza yönelik çözümler sunuyoruz.",
        "İşletmenizin ihtiyaçlarına göre kabinet kiralama, enerji, internet bağlantısı ve veri merkezi altyapı hizmetleriyle sistemlerinizin güvenilir bir ortamda çalışmasını destekliyoruz.",
      ],
      needs: [
        "Kendi sunucularınızın mülkiyetini korurken onları profesyonel bir veri merkezi ortamında barındırmak istediğinizde yanınızdayız.",
        "Ofis içi sistem odasının enerji ve bağlantı yükünü veri merkezi altyapısına taşımanıza yardımcı oluyoruz.",
        "Sistemleriniz için ihtiyacınıza uygun kabinet, enerji ve bağlantı seçeneklerini birlikte belirliyoruz.",
      ],
      subs: ["Kabinet Kiralama", "Sunucu Barındırma", "Veri Merkezi Altyapısı", "İnternet ve Ağ Bağlantıları", "Yedekli Enerji Altyapısı", "Veri Merkezi İş Sürekliliği"],
      feature: { img: "datahall", alt: "Veri merkezi koridorunda sunucu sıraları", title: "Sistemleriniz için güvenilir bir ortam", text: "Sunucularınızı ofis koşullarından çıkarıp enerji ve bağlantı altyapısı veri merkezi için tasarlanmış bir ortama taşıyın." },
      related: ["cloud", "it-donanim", "server-altyapi"],
    },
    {
      slug: "server-altyapi", img: "network", alt: "Patch panelde düzenli ağ kabloları",
      nav: "Server ve Altyapı Çözümleri", short: "Sanallaştırma, depolama, yedekleme ve felaket kurtarma çözümleri.",
      h1: "Performans, Kapasite ve Süreklilik İçin Güçlü Altyapı.",
      intro: [
        "İşletmenizin mevcut IT altyapısını analiz ederek performans, kapasite, güvenlik ve süreklilik ihtiyaçlarına uygun çözümler geliştiriyoruz.",
        "Sunucu sistemlerinden sanallaştırmaya, depolama altyapılarından felaket kurtarma çözümlerine kadar farklı ihtiyaçları tek bir bütün olarak değerlendiriyoruz.",
      ],
      needs: [
        "Mevcut altyapınız performans veya kapasite sınırına ulaştığında ihtiyacınızı analiz ediyor, uygun çözümü planlıyoruz.",
        "Sunucu kaynaklarınızı sanallaştırarak daha verimli ve merkezi şekilde yönetmenizi sağlıyoruz.",
        "Verilerinizi yedekliyor, olası bir felakete karşı iş sürekliliğinizi planlıyoruz.",
      ],
      groups: [
        { id: "sanallastirma", img: "virtual", alt: "Veri merkezinde çalışan uzmanlar", t: "Sanallaştırma", d: "Fiziksel kaynaklarınızı daha verimli, esnek ve merkezi şekilde kullanmanız için.", items: ["Sunucu Sanallaştırma", "Masaüstü Sanallaştırma", "Uygulama Sanallaştırma", "Network Sanallaştırma", "Depolama Sanallaştırma"] },
        { id: "depolama", img: "storage", alt: "Açık sabit disk mekanizması", t: "Depolama ve Yedekleme", d: "Veri büyüklüğünüze ve performans ihtiyacınıza uygun depolama ve yedekleme altyapıları.", items: ["Kurumsal Depolama Sistemleri", "Veri Yedekleme Çözümleri", "Merkezi Depolama Altyapıları", "Veri Replikasyonu"] },
        { id: "felaket-kurtarma", img: "datahall", alt: "Veri merkezi koridoru", t: "Felaket Kurtarma ve İş Sürekliliği", d: "Ciddi kesinti veya olağanüstü durumlarda operasyonlarınızın sürmesi için.", items: ["Felaket Kurtarma Merkezi", "İkincil Veri Merkezi Çözümleri", "Uzak Sunucu Yedekleme", "Veri Replikasyonu", "İş Sürekliliği Planlaması"] },
      ],
      related: ["it-donanim", "cloud", "sistem-entegrasyonu"],
    },
    {
      slug: "yazilim", img: "software", alt: "Dizüstü bilgisayarda kod düzenleyici",
      nav: "İhtiyaca Özel Yazılım Geliştirme", short: "İş süreçlerinize özel web uygulamaları, otomasyon ve entegrasyonlar.",
      h1: "İşinize Göre Tasarlanan Yazılımlar.",
      intro: [
        "Her işletmenin iş süreçleri ve operasyonel ihtiyaçları farklıdır. MHY Teknoloji olarak işletmelerin ihtiyaçlarına özel yazılım çözümleri geliştirerek iş süreçlerinin dijitalleşmesine, verimliliğin artırılmasına ve operasyonların daha kolay yönetilmesine katkı sağlıyoruz.",
        "Hazır yazılımların ihtiyaçları karşılamadığı durumlarda işletmeye özel uygulamalar, web tabanlı sistemler ve mevcut yazılımlarla entegre çalışabilen çözümler geliştiriyoruz.",
      ],
      needs: [
        "Hazır yazılımlar iş süreçlerinizi karşılamadığında, işletmenize özel bir çözüm geliştiriyoruz.",
        "Farklı sistemleriniz birbiriyle veri paylaşamadığında, onları API ve entegrasyonlarla buluşturuyoruz.",
        "Manuel ve tekrarlayan işlerinizi dijitalleştirerek operasyonlarınızı sadeleştiriyoruz.",
      ],
      subs: ["İhtiyaca Özel Web Uygulamaları", "Kurumsal Yönetim Yazılımları", "İş Süreçleri Otomasyonu", "Özel Yazılım Geliştirme", "API ve Sistem Entegrasyonları", "Mevcut Yazılımlara Özel Entegrasyonlar"],
      related: ["sistem-entegrasyonu", "cloud", "server-altyapi"],
    },
    {
      slug: "sistem-entegrasyonu", img: "integration", alt: "Geceleri birbirine bağlı şehir ışıkları",
      nav: "Sistem Entegrasyonu", short: "Donanım, ağ, bulut ve yazılımı uyumlu çalışan tek bir bütüne dönüştürüyoruz.",
      h1: "Tüm Sistemleriniz, Tek Bir Bütün.",
      intro: "integration",
      needs: [
        "Farklı tedarikçilerden gelen sistemlerinizin birlikte çalışması gerektiğinde, aralarındaki uyumu kuruyoruz.",
        "Yeni bir çözümü mevcut altyapınıza sorunsuz şekilde eklemek istediğinizde süreci baştan sona planlıyoruz.",
        "Teknoloji yatırımlarınızı parça parça değil, tek bir bütün olarak planlamanıza yardımcı oluyoruz.",
      ],
      subs: ["Donanım ve Sunucu Entegrasyonu", "Depolama ve Yedekleme Entegrasyonu", "Ağ Altyapısı Entegrasyonu", "Bulut ve Şirket İçi Sistem Uyumu", "Yazılım ve API Entegrasyonları"],
      related: ["server-altyapi", "yazilim", "cloud"],
    },
  ],
};

const en = {
  lang: "en", locale: "en_US", other: "tr", otherLabel: "TR", label: "EN",
  ui: {
    home: "Home", about: "About Us", services: "Services", contact: "Contact", quote: "Get a Quote",
    skip: "Skip to content", menuOpen: "Open menu", menuClose: "Close menu", more: "Learn More", allServices: "Explore all services",
    langSwitch: "Türkçe sürüm", needTitle: "Which needs do we address?", scopeTitle: "Service scope",
    relatedTitle: "Connected solutions", relatedText: "Our services are not isolated. Depending on your needs, they can be planned together with the solutions below.",
    ctaTitle: "Let's Define Your Technology Needs Together.", ctaText: "Share your needs, let us assess your current setup, and we will plan the right solution together.", ctaBtn: "Request a Quote",
    footerTag: "Enterprise Technology Solutions, System Integration and Digital Infrastructure Services.",
    corporate: "Company", kvkk: "Privacy Notice (KVKK)", privacy: "Privacy Policy", rights: "All rights reserved.",
    phone: "Phone", email: "Email", address: "Address", hours: "Working hours",
  },
  form: {
    title: "Quote and information request", name: "Full Name", company: "Company", email: "Email", phone: "Phone", service: "Service of interest",
    other: "Other", message: "Your message", messagePh: "Briefly describe your needs: current setup, goals and timeline.",
    consent: (href) => `I have read the <a href="${href}">Privacy Notice</a> I agree to be contacted about my request and give my explicit consent to my form details being transferred for this purpose to hosting and email service providers located abroad.`,
    submit: "Send Request", required: "This field is required.", invalidEmail: "Enter a valid email address.", consentErr: "Please accept to continue.",
    ok: "Your details are valid. In this preview version the form does not send yet.", sending: "Sending...", sent: "Your request has reached us. We will get back to you shortly.", fail: "Sending failed. Please try again or contact us by email.", subject: "Website quote request",
  },
  home: {
    title: "Enterprise Technology Solutions", desc: "MHY Teknoloji provides IT hardware, server and infrastructure, cloud, data center, software and system integration solutions.",
    eyebrow: "Enterprise Technology Solutions and System Integration",
    h1: "Taking Your Technology Infrastructure Into the Future.",
    lead: "At MHY Teknoloji, we deliver comprehensive solutions for the changing technology needs of businesses. From enterprise IT hardware to server and infrastructure systems, from cloud and data center services to custom software, we serve across a wide range of areas.",
    btn1: "Explore Our Services", btn2: "Get a Quote",
    pillars: ["Analysis", "Planning", "Delivery", "Integration"],
    missionTitle: "Not just technology products, but infrastructure that fits your business.",
    mission: "Our goal is not only to supply technology products, but to analyze your needs correctly and build reliable, scalable and sustainable technology infrastructures.",
    servicesKicker: "Services", servicesTitle: "One solution partner for every layer of your infrastructure.",
    servicesText: "From hardware to cloud, from the data center to software, we plan and deliver the technologies you need so they work together.",
    intKicker: "System Integration", intTitle: "We make different technologies work as one.",
    stepsKicker: "Our approach", stepsTitle: "From requirement to a working system, end to end.",
    brandsKicker: "Technology manufacturers", brandsTitle: "Enterprise product options from global manufacturers",
    brandsText: "With product options from Dell, HPE, Lenovo and other manufacturers, we define the hardware configurations that suit your business.",
    brandsMore: "and other manufacturers",
  },
  steps: [
    ["Needs analysis", "We assess your current infrastructure, business goals and capacity needs together."],
    ["Solution design", "We bring hardware, cloud, data center and software components together around your needs."],
    ["Supply and delivery", "We manage product and service processes from a single point and put the solution into practice."],
    ["Long-term partnership", "As your business grows, we develop your infrastructure together."],
  ],
  integration: {
    nodes: ["Hardware", "Servers", "Storage", "Network", "Cloud", "Software"],
    p1: "A business's technology needs are rarely limited to isolated systems. Hardware, servers, storage, network, cloud and software infrastructures need to work in harmony.",
    p2: "At MHY Teknoloji, we bring different technology components together around your business needs and build sustainable solutions that are compatible with your existing systems.",
  },
  about: {
    title: "About Us", desc: "MHY Teknoloji is a technology brand providing solutions for businesses' digital transformation and infrastructure needs.",
    h1: "Your Trusted Technology Solution Partner.",
    lead: "MHY Teknoloji is a technology brand founded to provide solutions for the digital transformation and technology infrastructure needs of businesses.",
    body: [
      "We operate in enterprise IT hardware, server and infrastructure systems, cloud solutions, data center services and custom software development.",
      "We look at technology not only as products, but in light of a business's needs as a whole. From choosing the right product to building infrastructure solutions and making different systems work together, we offer our customers a solution-oriented approach.",
    ],
    goalKicker: "Our goal",
    goal: "Our goal is to be a reliable technology solution partner that meets businesses' technology needs today and contributes to their growth and development in the future.",
    areasKicker: "Our areas of expertise",
    homeShort: "We look at technology not only as products, but in light of a business's needs as a whole. From choosing the right product to making different systems work together, we offer a solution-oriented approach.",
  },
  servicesPage: {
    title: "Services", desc: "IT hardware, cloud, colocation, server and infrastructure, software development and system integration services.",
    h1: "Integrated Solutions for Your Technology Infrastructure.",
    lead: "Each of our services is strong on its own. Planned together, they build a compatible, scalable and sustainable technology infrastructure for your business.",
  },
  contactPage: {
    title: "Contact", desc: "Contact MHY Teknoloji and get a quote tailored to your business.",
    h1: "Get in Touch.",
    lead: "Fill in the form to learn more about our services or to request a quote for your business. We will review your request and get back to you.",
    infoTitle: "Contact details",
  },
  legal: {
    updated: "Last updated: December 2026",
    kvkk: {
      lead: "Information on how your personal data is processed under the Turkish Personal Data Protection Law No. 6698.",
      sections: [
        { h: "1. Data controller", p: ["This notice is issued by Muhammed Hanifi Yaşar, operating under the MHY Teknoloji brand (\"MHY Teknoloji\"), as data controller under Article 10 of the Turkish Personal Data Protection Law No. 6698 (\"KVKK\").", "Data controller: Muhammed Hanifi Yaşar · Location: {address} · Email: {email} · Phone: {phone}"] },
        { h: "2. Personal data we process", p: ["When you contact us through our website, by email or by phone, we may process the following data:"], list: ["Identity data: first and last name", "Contact data: email address, phone number, company name", "Request data: the service you are interested in and the content of your message", "Transaction security data: IP address, browser and access logs"] },
        { h: "3. Purposes of processing", list: ["Receiving and reviewing your quote and information requests and replying to you", "Planning and carrying out service and product supply", "Managing pre-contract and contract processes", "Carrying out communication activities", "Ensuring information security and preventing misuse", "Meeting legal obligations and requests from authorized bodies"] },
        { h: "4. Collection method and legal basis", p: ["Your personal data is collected partly automatically or non-automatically through the website contact form, email, phone and face-to-face meetings.", "Your data is processed on the legal grounds set out in Article 5 of the KVKK: it is directly related to entering into or performing a contract, it is necessary for MHY Teknoloji to meet a legal obligation, it is necessary for MHY Teknoloji's legitimate interests provided that your fundamental rights are not harmed, and, where required, your explicit consent."] },
        { h: "5. Transfer of personal data", p: ["Limited to the purposes above and in line with Articles 8 and 9 of the KVKK, your personal data may be transferred to our business partners and suppliers, to providers of IT services we use such as hosting, email and form delivery, and to authorized public bodies on request.", "Servers of the providers used for website hosting and form delivery may be located abroad. Such transfers are based on the explicit consent you give in the contact form, in line with Article 9 of the KVKK. You can withdraw your consent at any time by writing to {email}."] },
        { h: "6. Retention period", p: ["Your personal data is kept for as long as the purpose of processing requires and for the retention periods set by applicable law. When that period ends, your data is deleted, destroyed or anonymized."] },
        { h: "7. Your rights", p: ["Under Article 11 of the KVKK, you can apply to MHY Teknoloji to:"], list: ["Learn whether your personal data is processed", "Request information if it has been processed", "Learn the purpose of processing and whether it is used for that purpose", "Know the third parties in Turkey or abroad to whom it is transferred", "Request correction if it is incomplete or inaccurate", "Request deletion or destruction under Article 7 of the KVKK", "Request that correction, deletion or destruction be notified to third parties it was transferred to", "Object to a result against you that arises from analysis solely by automated systems", "Claim compensation if you suffer damage from unlawful processing"] },
        { h: "8. How to apply", p: ["You can send requests about your rights by email to {email}, in line with the Communiqué on the Procedures and Principles of Application to the Data Controller. Your application must include information that identifies you and a clear statement of your request.", "Applications are concluded free of charge as soon as possible and within 30 days at the latest. If the process requires an additional cost, the fee set by the Personal Data Protection Board may apply."] },
      ],
    },
    privacy: {
      lead: "How your information is collected, used and protected when you visit the MHY Teknoloji website.",
      sections: [
        { h: "1. Scope", p: ["This Privacy Policy covers the use of the website served at the mhyteknoloji.com domain. For details on the processing of personal data, see the Privacy Notice (KVKK)."] },
        { h: "2. Information we collect", list: ["The name, company name, email, phone and message details you send us through the contact form", "Information you share when you contact us by email or phone", "Technical information such as IP address and access logs kept by the hosting infrastructure for security"] },
        { h: "3. How we use information", p: ["We use the information we collect only to answer your requests, prepare quotes, provide our services and keep the website secure. Your information is not sold, rented or shared with third parties for marketing without your permission."] },
        { h: "4. Cookies and local storage", p: ["Our website does not use advertising, analytics or tracking cookies. Only a technical flag is saved in your browser's session storage so that the opening animation is not shown again in the same session. This flag contains no personal data and is removed when the browser is closed.", "Fonts and images are served from our own server; no third-party tracking service is used."] },
        { h: "5. Third-party services", p: ["Trusted service providers are used to host the website and to deliver the contact form by email. These providers access information only as far as needed to provide the service. MHY Teknoloji is not responsible for the privacy practices of other websites linked from our site."] },
        { h: "6. Information security", p: ["Our website is served over an encrypted HTTPS connection. Reasonable technical and administrative measures are taken to protect your information against unauthorized access, loss and misuse. However, no transfer over the internet can be guaranteed to be fully secure."] },
        { h: "7. Your rights", p: ["You can use your rights, such as requesting information about, correcting or deleting your personal data, by the method described in the Privacy Notice (KVKK)."] },
        { h: "8. Changes and contact", p: ["This policy may be updated when needed. The current text is always published on this page. For questions, contact us at {email} or {phone}."] },
      ],
    },
  },
  services: [
    {
      slug: "it-donanim", img: "hardware", alt: "Fiber and network connections on a rack server",
      nav: "IT Hardware and Technology Products", short: "Configuration and supply of server, storage, network and end-user hardware that fits your needs.",
      h1: "The Right Hardware, the Right Configuration.",
      intro: [
        "We provide product solutions for the server, storage, network and end-user hardware that businesses need in their technology infrastructure.",
        "With product options from Dell, HPE, Lenovo and other manufacturers, we help define hardware configurations that suit your business and source the products.",
      ],
      needs: [
        "If you are building a new system or renewing your hardware, we define the configuration that fits your workload together.",
        "For artificial intelligence and compute-intensive projects, we evaluate GPU server options.",
        "We simplify your procurement by sourcing products from different manufacturers through a single point.",
      ],
      subs: ["Server Systems", "GPU Servers", "Storage Systems", "Network Products", "Firewall and Security Products", "Laptops and Desktops", "Enterprise IT Hardware"],
      feature: { img: "gpu", alt: "High-performance graphics processing units", title: "GPU servers for AI and high performance", text: "For AI workloads, data analytics and compute-intensive applications, we evaluate your GPU server needs together with compute, memory and hosting requirements." },
      related: ["server-altyapi", "colocation", "sistem-entegrasyonu"],
    },
    {
      slug: "cloud", img: "cloud", alt: "Connected virtual infrastructure components",
      nav: "Cloud Solutions", short: "Flexible, manageable and scalable virtual server and cloud infrastructures.",
      h1: "Grow Your Infrastructure With the Flexibility of the Cloud.",
      intro: [
        "We provide cloud solutions that make your computing resources more flexible, manageable and scalable.",
        "With virtual servers, virtual data centers, backup and business continuity solutions configured to your needs, we support the reliable operation of your technology infrastructure.",
      ],
      needs: [
        "When you need server resources without investing in physical hardware, we design the right cloud setup for you.",
        "We provide a flexible infrastructure that lets you scale resources up or down with your workload.",
        "We protect your data and servers against outages with backup and business continuity solutions.",
      ],
      subs: ["Virtual Server Services", "Virtual Data Center", "Private Cloud Solutions", "Cloud Backup", "Server Business Continuity", "Managed Security Services"],
      related: ["colocation", "server-altyapi", "sistem-entegrasyonu"],
    },
    {
      slug: "colocation", img: "colocation", alt: "Server cabinets in a data center",
      nav: "Colocation and Data Center Services", short: "Cabinet space, power and connectivity for your servers in a professional data center.",
      h1: "Your Servers in a Professional Data Center.",
      intro: [
        "We provide solutions for hosting your physical servers and IT equipment in a professional data center infrastructure.",
        "With cabinet rental, power, internet connectivity and data center infrastructure services tailored to your needs, we help your systems run in a reliable environment.",
      ],
      needs: [
        "When you want to keep ownership of your servers while hosting them in a professional data center, we are here to help.",
        "We help you move the power and connectivity burden of an in-office server room to data center infrastructure.",
        "We define the cabinet, power and connectivity options that suit your systems together.",
      ],
      subs: ["Cabinet Rental", "Server Hosting", "Data Center Infrastructure", "Internet and Network Connectivity", "Redundant Power Infrastructure", "Data Center Business Continuity"],
      feature: { img: "datahall", alt: "Server rows in a data center aisle", title: "A reliable environment for your systems", text: "Move your servers out of office conditions into an environment whose power and connectivity infrastructure is designed for data centers." },
      related: ["cloud", "it-donanim", "server-altyapi"],
    },
    {
      slug: "server-altyapi", img: "network", alt: "Neatly organized network cables in a patch panel",
      nav: "Server and Infrastructure Solutions", short: "Virtualization, storage, backup and disaster recovery solutions.",
      h1: "Strong Infrastructure for Performance, Capacity and Continuity.",
      intro: [
        "We analyze your existing IT infrastructure and develop solutions that meet your performance, capacity, security and continuity needs.",
        "From server systems to virtualization, from storage infrastructure to disaster recovery, we evaluate different needs as a single whole.",
      ],
      needs: [
        "When your infrastructure reaches its performance or capacity limits, we analyze your needs and plan the right solution.",
        "We virtualize your server resources so you can manage them more efficiently and centrally.",
        "We back up your data and plan your business continuity against a possible disaster.",
      ],
      groups: [
        { id: "sanallastirma", img: "virtual", alt: "Specialists working in a data center", t: "Virtualization", d: "Use your physical resources more efficiently, flexibly and centrally.", items: ["Server Virtualization", "Desktop Virtualization", "Application Virtualization", "Network Virtualization", "Storage Virtualization"] },
        { id: "depolama", img: "storage", alt: "Open hard disk mechanism", t: "Storage and Backup", d: "Storage and backup infrastructures that fit your data volume and performance needs.", items: ["Enterprise Storage Systems", "Data Backup Solutions", "Centralized Storage Infrastructure", "Data Replication"] },
        { id: "felaket-kurtarma", img: "datahall", alt: "Data center aisle", t: "Disaster Recovery and Business Continuity", d: "Keep your operations running during serious outages or emergencies.", items: ["Disaster Recovery Center", "Secondary Data Center Solutions", "Remote Server Backup", "Data Replication", "Business Continuity Planning"] },
      ],
      related: ["it-donanim", "cloud", "sistem-entegrasyonu"],
    },
    {
      slug: "yazilim", img: "software", alt: "Code editor on a laptop",
      nav: "Custom Software Development", short: "Web applications, automation and integrations built around your processes.",
      h1: "Software Designed Around Your Business.",
      intro: [
        "Every business has different processes and operational needs. At MHY Teknoloji, we develop custom software that helps digitize business processes, increase efficiency and make operations easier to manage.",
        "Where off-the-shelf software falls short, we build business-specific applications, web-based systems and solutions that integrate with your existing software.",
      ],
      needs: [
        "When off-the-shelf software does not fit your processes, we develop a solution built for your business.",
        "When your systems cannot share data, we connect them through APIs and integrations.",
        "We digitize manual and repetitive work to simplify your operations.",
      ],
      subs: ["Custom Web Applications", "Enterprise Management Software", "Business Process Automation", "Custom Software Development", "API and System Integrations", "Custom Integrations With Existing Software"],
      related: ["sistem-entegrasyonu", "cloud", "server-altyapi"],
    },
    {
      slug: "sistem-entegrasyonu", img: "integration", alt: "Connected city lights at night",
      nav: "System Integration", short: "We turn hardware, network, cloud and software into a single, compatible whole.",
      h1: "All Your Systems, One Whole.",
      intro: "integration",
      needs: [
        "When systems from different vendors need to work together, we build compatibility between them.",
        "When you want to add a new solution to your existing infrastructure, we plan the process from start to finish.",
        "We help you plan your technology investments as one whole rather than piece by piece.",
      ],
      subs: ["Hardware and Server Integration", "Storage and Backup Integration", "Network Infrastructure Integration", "Cloud and On-Premises Compatibility", "Software and API Integrations"],
      related: ["server-altyapi", "yazilim", "cloud"],
    },
  ],
};

export const langs = { tr, en };

// Search titles (shown in Google and browser tabs) and meta descriptions per page.
// Keep titles under ~60 characters and descriptions around 140-160 characters.
export const seo = {
  tr: {
    "index.html": ["MHY Teknoloji | Kurumsal IT ve Bulut Çözümleri, Gaziantep", "Gaziantep merkezli MHY Teknoloji; IT donanım tedariki, sunucu ve altyapı, bulut, colocation, özel yazılım ve sistem entegrasyonu hizmetleri sunar."],
    "hizmetlerimiz.html": ["IT Hizmetleri: Donanım, Bulut, Sunucu, Yazılım | MHY Teknoloji", "Kurumsal IT donanım, bulut sunucu, colocation, sanallaştırma ve yedekleme, özel yazılım ve sistem entegrasyonu hizmetleri. Gaziantep ve tüm Türkiye."],
    "it-donanim.html": ["Kurumsal IT Donanım ve Sunucu Tedariki | MHY Teknoloji", "Sunucu, depolama, ağ ve kullanıcı donanımlarında ihtiyaca uygun konfigürasyon ve tedarik. İşletmeniz için doğru donanımı birlikte planlayalım."],
    "cloud.html": ["Bulut Sunucu ve Sanal Altyapı Çözümleri | MHY Teknoloji", "Esnek, ölçeklenebilir ve yönetilebilir bulut sunucu ve sanal altyapı çözümleri. İşletmenize uygun kaynak planlama, kurulum ve yönetim desteği."],
    "colocation.html": ["Colocation ve Veri Merkezi Hizmetleri | MHY Teknoloji", "Sunucularınız için profesyonel veri merkezi ortamında kabinet, enerji ve bağlantı. Colocation ihtiyacınıza uygun çözüm için teklif alın."],
    "server-altyapi.html": ["Sunucu, Sanallaştırma ve Yedekleme Çözümleri | MHY Teknoloji", "Sanallaştırma, depolama, yedekleme ve felaket kurtarma çözümleriyle performanslı, ölçeklenebilir ve sürekliliği destekleyen sunucu altyapısı."],
    "yazilim.html": ["Özel Yazılım Geliştirme ve Otomasyon | MHY Teknoloji", "İş süreçlerinize özel web uygulamaları, iş akışı otomasyonu ve sistem entegrasyonları. İhtiyaç analizinden canlıya geçişe yazılım geliştirme."],
    "sistem-entegrasyonu.html": ["Sistem Entegrasyonu ve BT Altyapı Uyumu | MHY Teknoloji", "Donanım, ağ, bulut ve yazılım bileşenlerinizi uyumlu çalışan tek bir bütüne dönüştüren sistem entegrasyonu hizmetleri: planlama, kurulum, devreye alma."],
    "hakkimizda.html": ["Hakkımızda | MHY Teknoloji, Gaziantep", "MHY Teknoloji, Gaziantep merkezli bir teknoloji markasıdır. İşletmelerin IT altyapısı, bulut ve yazılım ihtiyaçlarına uçtan uca çözüm sunar."],
    "iletisim.html": ["İletişim ve Teklif Al | MHY Teknoloji", "IT donanım, sunucu, bulut, colocation ve yazılım ihtiyaçlarınız için MHY Teknoloji'den teklif alın. Telefon: 0542 411 68 67, info@mhyteknoloji.com"],
    "kvkk.html": ["KVKK Aydınlatma Metni | MHY Teknoloji", "MHY Teknoloji web sitesi ve iletişim formu kapsamında kişisel verilerin işlenmesine ilişkin 6698 sayılı KVKK aydınlatma metni."],
    "gizlilik.html": ["Gizlilik Politikası | MHY Teknoloji", "MHY Teknoloji web sitesinde bilgilerin nasıl toplandığı, kullanıldığı ve korunduğuna ilişkin gizlilik politikası."],
  },
  en: {
    "index.html": ["MHY Teknoloji | Enterprise IT and Cloud Solutions, Türkiye", "MHY Teknoloji, based in Gaziantep, Türkiye, offers IT hardware supply, server and infrastructure, cloud, colocation, custom software and system integration."],
    "hizmetlerimiz.html": ["IT Services: Hardware, Cloud, Servers, Software | MHY Teknoloji", "Enterprise IT hardware, cloud servers, colocation, virtualization and backup, custom software and system integration services across Türkiye."],
    "it-donanim.html": ["Enterprise IT Hardware and Server Supply | MHY Teknoloji", "Configuration and supply of servers, storage, networking and end-user hardware to fit your needs. Let us plan the right hardware for your business."],
    "cloud.html": ["Cloud Servers and Virtual Infrastructure | MHY Teknoloji", "Flexible, scalable and manageable cloud servers and virtual infrastructure, with resource planning, setup and management support for your business."],
    "colocation.html": ["Colocation and Data Center Services | MHY Teknoloji", "Cabinet space, power and connectivity for your servers in a professional data center environment. Request a quote for your colocation needs."],
    "server-altyapi.html": ["Servers, Virtualization and Backup | MHY Teknoloji", "High-performance, scalable server infrastructure with virtualization, storage, backup and disaster recovery solutions that support business continuity."],
    "yazilim.html": ["Custom Software Development and Automation | MHY Teknoloji", "Web applications, workflow automation and integrations built around your business processes, from needs analysis to go-live."],
    "sistem-entegrasyonu.html": ["System Integration and IT Infrastructure | MHY Teknoloji", "System integration services that turn your hardware, network, cloud and software into one well-matched whole: planning, setup and commissioning."],
    "hakkimizda.html": ["About Us | MHY Teknoloji, Gaziantep", "MHY Teknoloji is a technology brand based in Gaziantep, Türkiye, providing end-to-end solutions for business IT infrastructure, cloud and software needs."],
    "iletisim.html": ["Contact and Get a Quote | MHY Teknoloji", "Get a quote from MHY Teknoloji for IT hardware, servers, cloud, colocation and software. Phone: +90 542 411 68 67, info@mhyteknoloji.com"],
    "kvkk.html": ["Privacy Notice (KVKK) | MHY Teknoloji", "Notice on the processing of personal data under Turkish Law No. 6698 (KVKK) for the MHY Teknoloji website and contact form."],
    "gizlilik.html": ["Privacy Policy | MHY Teknoloji", "How information is collected, used and protected on the MHY Teknoloji website."],
  },
};
