// All site copy lives here. Replace the contact values before going live.
export const contact = {
  phone: '[Telefon numarası]',
  email: '[E-posta adresi]',
  address: '[Şirket adresi]',
  hours: '[Çalışma saatleri]',
};

export const services = [
  {
    slug: 'it-donanim-tedariki', code: 'HW', nav: 'IT Donanım Tedariki', diagram: 'hardware', form: 'hardware',
    title: 'Kurumsal IT Donanım Tedariki',
    short: 'Sunucu, depolama, network, bilgisayar ve kurumsal IT ekipmanlarının tedariki.',
    lead: 'İşletmelerin bilgi teknolojileri altyapısında ihtiyaç duyduğu donanım ürünlerinin tedarikini gerçekleştiriyoruz. Sunucu sistemlerinden depolama çözümlerine, ağ ekipmanlarından kullanıcı bilgisayarlarına kadar geniş ürün gruplarında ihtiyaçlarınıza uygun çözümler sunuyoruz.',
    groupTitle: 'Ürün kategorileri',
    groups: [
      ['Sunucu Sistemleri', 'Rack sunucular, Tower sunucular, GPU sunucular ve yüksek performanslı sunucu sistemleri.'],
      ['Depolama Sistemleri', 'NAS, SAN, disk sistemleri ve kurumsal veri depolama çözümleri.'],
      ['Network Ekipmanları', 'Switch, router, firewall ve ağ altyapı ürünleri.'],
      ['Bilgisayar ve Çevre Birimleri', 'Laptop, masaüstü bilgisayar, workstation, monitör ve aksesuarlar.'],
    ],
    closing: 'İhtiyacınız olan donanım ürünleri için bizimle iletişime geçin. Ürün ve konfigürasyon taleplerinizi değerlendirerek teklifimizi hazırlayalım.',
    cta: 'Donanım Teklifi Al', select: 'IT Donanım',
  },
  {
    slug: 'cloud-cozumleri', code: 'CL', nav: 'Cloud Çözümleri', diagram: 'cloud', form: 'cloud',
    title: 'İşletmeniz İçin Ölçeklenebilir Cloud Çözümleri',
    short: 'İşletmelerin ihtiyaçlarına yönelik sanal sunucu, işlem gücü, depolama ve özel bulut çözümleri.',
    lead: 'İşletmelerin sunucu, işlem gücü, depolama ve altyapı ihtiyaçlarına yönelik Cloud çözümleri sunuyoruz. Fiziksel donanım yatırımı yapmadan ihtiyaç duyduğunuz kaynaklara erişmenizi sağlayan esnek altyapı seçenekleriyle işletmenizin dijital operasyonlarını destekliyoruz.',
    groupTitle: 'Hizmet başlıkları',
    groups: [
      ['Virtual Server', 'Sanal sunucu kaynakları.'],
      ['Private Cloud', 'İşletmelere özel bulut altyapısı.'],
      ['Cloud Storage', 'Bulut tabanlı depolama çözümleri.'],
      ['Backup ve Disaster Recovery', 'Yedekleme ve felaket kurtarma çözümleri.'],
    ],
    extraTitle: 'İhtiyacınıza göre değerlendirilen kaynaklar',
    extra: ['vCPU', 'RAM', 'SSD / NVMe Depolama', 'İşletim Sistemi', 'İnternet Trafiği', 'Yedekleme Kapasitesi'],
    closing: 'İşletmenizin Cloud altyapı ihtiyaçlarını belirleyelim. İhtiyacınıza uygun kaynak ve hizmet seçenekleri için bizimle iletişime geçin.',
    cta: 'Cloud Teklifi Al', select: 'Cloud',
  },
  {
    slug: 'colocation', code: 'CO', nav: 'Colocation', diagram: 'colocation', form: 'colocation',
    title: 'Sunucularınız İçin Profesyonel Colocation Çözümleri',
    short: 'Fiziksel sunucu ve IT sistemlerinin profesyonel veri merkezi ortamında barındırılması.',
    lead: 'Fiziksel sunucu ve IT sistemlerinizi profesyonel veri merkezi ortamında barındırmanız için Colocation hizmetleri sunuyoruz. İşletmenizin altyapı ihtiyaçlarına uygun kabin, enerji ve bağlantı seçenekleriyle sunucu barındırma süreçlerinizi destekliyoruz.',
    groupTitle: 'Hizmet başlıkları',
    groups: [
      ['Rack / Kabin Kiralama', 'Sunucu sistemleri için kabin alanı.'],
      ['Enerji Çözümleri', 'Sunucu sistemleri için güç ihtiyaçları.'],
      ['Bağlantı Çözümleri', 'İnternet ve ağ bağlantı seçenekleri.'],
      ['Teknik Destek', 'Uzaktan müdahale ve Hands & Eyes seçenekleri.'],
    ],
    closing: 'Sunucu altyapınızı profesyonel veri merkezi ortamında barındırmak için ihtiyaçlarınızı birlikte değerlendirelim.',
    cta: 'Colocation Teklifi Al', select: 'Colocation',
  },
  {
    slug: 'yazilim-projeleri', code: 'SW', nav: 'Yazılım Projeleri', diagram: 'software', form: 'software',
    title: 'İşletmenize Özel Yazılım Projeleri',
    short: 'İş süreçlerine uygun kurumsal yazılım, entegrasyon ve otomasyon projeleri.',
    lead: 'İşletmenizin iş süreçlerini analiz ederek ihtiyaca uygun yazılım projeleri geliştiriyoruz. Mevcut altyapınızla uyumlu, sürdürülebilir ve ölçeklenebilir uygulamalarla dijital operasyonlarınızı destekliyoruz.',
    groupTitle: 'Hizmet başlıkları',
    groups: [
      ['Kurumsal Web Uygulamaları', 'İş süreçlerine özel panel ve web tabanlı uygulamalar.'],
      ['Entegrasyon', 'Mevcut sistemler arasında veri ve süreç bağlantıları.'],
      ['Süreç Otomasyonu', 'Tekrarlayan işlerin yazılımla sadeleştirilmesi.'],
      ['Bakım ve Geliştirme', 'Yayındaki uygulamaların sürdürülmesi ve geliştirilmesi.'],
    ],
    closing: 'Yazılım ihtiyacınızı birlikte netleştirelim. Proje kapsamınızı değerlendirerek size uygun yol haritasını hazırlayalım.',
    cta: 'Yazılım Teklifi Al', select: 'Yazılım',
  },
];

export const infra = [
  {
    slug: 'sanallastirma', nav: 'Sanallaştırma', diagram: 'layers',
    title: 'Sanallaştırma Çözümleri',
    lead: 'Fiziksel IT kaynaklarının daha verimli, esnek ve merkezi şekilde kullanılmasını sağlayan sanallaştırma çözümleri sunuyoruz. İşletmelerin mevcut altyapılarını optimize etmelerine ve kaynaklarını ihtiyaçlarına göre yönetmelerine yardımcı oluyoruz.',
    groups: [
      ['Sunucu Sanallaştırma', 'Fiziksel sunucular üzerinde birden fazla sanal sunucu oluşturulması.'],
      ['Uygulama Sanallaştırma', 'Uygulamaların merkezi altyapılar üzerinden çalıştırılması.'],
      ['Masaüstü Sanallaştırma', 'Kullanıcı masaüstlerinin merkezi olarak yönetilmesi.'],
      ['Network Sanallaştırma', 'Ağ kaynaklarının yazılım tabanlı olarak yapılandırılması ve yönetilmesi.'],
      ['Depolama Sanallaştırma', 'Farklı depolama kaynaklarının merkezi ve esnek şekilde yönetilmesi.'],
    ],
  },
  {
    slug: 'bulut-hizmetleri', nav: 'Bulut Hizmetleri', diagram: 'cloud',
    title: 'Bulut Hizmetleri',
    lead: 'İşletmelerin IT altyapı ihtiyaçlarına yönelik esnek ve ölçeklenebilir bulut hizmetleri sunuyoruz. Fiziksel donanım yatırımı ve altyapı yönetimi yükünü azaltmaya yönelik farklı Cloud çözümleriyle işletmelerin dijital operasyonlarını destekliyoruz.',
    groups: [
      ['Sanal Veri Merkezi', 'İşletmelerin sunucu, ağ ve depolama kaynaklarını sanal veri merkezi yapısında kullanabilmesi.'],
      ['Sunucu İş Sürekliliği', 'Sunucu altyapılarının kesintilere karşı devamlılığını destekleyen çözümler.'],
      ['Bulut Yedekleme', 'Kurumsal verilerin bulut ortamında yedeklenmesi.'],
      ['Yönetilebilir Güvenlik Hizmetleri', 'IT altyapısının güvenliğini destekleyen yönetilebilir güvenlik çözümleri.'],
    ],
  },
  {
    slug: 'depolama-yedekleme', nav: 'Depolama ve Yedekleme', diagram: 'storage',
    title: 'Depolama ve Yedekleme Çözümleri',
    lead: 'İşletmelerin veri büyüklüğü, kullanım amacı ve altyapı gereksinimlerine uygun depolama ve yedekleme çözümleri sunuyoruz. Depolama altyapıları; disk kapasitesi, disk mimarisi, bağlantı teknolojileri ve performans ihtiyaçlarına göre yapılandırılabilir.',
    groups: [
      ['NAS ve SAN', 'NAS ve SAN depolama sistemleri.'],
      ['Merkezi Veri Depolama', 'Verilerin tek noktadan yönetilen yapıda tutulması.'],
      ['Disk Tabanlı Yedekleme', 'Disk tabanlı yedekleme sistemleri.'],
      ['Kurumsal Veri Yedekleme', 'Kurumsal verilere uygun yedekleme kurguları.'],
      ['Fiber Optik Bağlantı', 'Fiber optik bağlantı altyapıları.'],
      ['Ölçeklenebilir Mimari', 'Büyümeye uygun depolama mimarileri.'],
    ],
    brands: ['IBM', 'Dell', 'HPE', 'Lenovo', 'QNAP', 'Netgear'],
  },
  {
    slug: 'felaket-kurtarma', nav: 'Felaket Kurtarma', diagram: 'recovery',
    title: 'Felaket Kurtarma (Disaster Recovery)',
    lead: 'Felaket Kurtarma, işletmelerin ana IT altyapısında meydana gelebilecek ciddi kesinti, arıza veya olağanüstü durumlarda operasyonlarını sürdürebilmelerini amaçlayan altyapı çözümleridir. Coğrafi olarak farklı bir konumda bulunan ikincil veri merkezi üzerinden sunucu, depolama ve ağ altyapılarının yedeklenmesi ve gerektiğinde devreye alınması hedeflenir.',
    groups: [
      ['İkincil Veri Merkezi', 'Ana yapıyı destekleyen ikincil veri merkezi altyapısı.'],
      ['Sunucu Replikasyonu', 'Sunucuların ikincil konuma kopyalanması.'],
      ['Veri Yedekleme ve Replikasyon', 'Verilerin farklı konumda güncel tutulması.'],
      ['Network Altyapısı', 'Konumlar arası ağ yapısının kurgulanması.'],
      ['Felaket Anında Devreye Alma', 'Felaket anında sistemlerin devreye alınması.'],
      ['İş Sürekliliği Planlaması', 'Kesinti senaryolarına göre süreç planlaması.'],
    ],
    note: 'İşletmenizin büyüklüğüne ve operasyonel ihtiyaçlarına göre farklı felaket kurtarma senaryoları oluşturulabilir. Büyük ölçekli kurumlar için ana veri merkezini destekleyen ikincil altyapılar; daha küçük işletmeler için ise uzaktaki veri merkezlerinde sunucu barındırma, veri yedekleme ve Cloud çözümleri değerlendirilebilir.',
  },
];

export const steps = [
  ['İhtiyaç Analizi', 'Mevcut yapınızı, iş hedeflerinizi ve kapasite ihtiyacınızı birlikte netleştiriyoruz.'],
  ['Çözüm Tasarımı', 'Donanım, Cloud, Colocation veya yazılım seçeneklerini ihtiyaca göre eşleştiriyoruz.'],
  ['Tedarik ve Kurulum', 'Ürün ve hizmet süreçlerini tek noktadan yönetiyoruz.'],
  ['Sürekli İş Ortaklığı', 'Değişen ihtiyaçlarınıza göre altyapınızı birlikte geliştiriyoruz.'],
];

export const brandsHome = ['HP', 'Lenovo', 'Dell', 'Huawei'];
export const brandsAll = ['HP', 'HPE', 'Dell', 'Lenovo', 'Huawei', 'IBM', 'QNAP', 'Netgear'];
