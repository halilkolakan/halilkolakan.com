import { computed } from 'vue'
import portfolio from '~/developer.json'

const labels = {
  tr: {
    hello: 'Merhaba, ben',
    navigation: { hello: 'ana sayfa', about: 'hakkımda', projects: 'projeler', contact: 'iletişim' },
    language: 'Dil',
    profileLead: 'Web ve mobil platformlarda yenilikçi çözümler üreten Full Stack Geliştirici.',
    profileDetail: 'SEO, otomasyon ve yazılım mimarisi deneyimimi ticari hedeflerle birleştirerek fikirleri uçtan uca dijital ürünlere dönüştürüyorum.',
    focus: 'React Native · TypeScript · Node.js · SEO · Otomasyon',
    contactMe: 'iletişime geç',
    viewProfile: 'profilimi incele',
    form: { name: 'adınız', email: 'e-posta adresiniz', message: 'mesajınız', submit: 'mesajı gönder', sent: 'E-posta uygulamanız açılıyor.' },
    findMe: 'Beni burada bul:',
    viewProject: 'projeyi görüntüle',
    noProjects: 'Bu teknolojiler için eşleşen proje bulunamadı.',
    codeShowcase: 'Kod örneği vitrini:'
  },
  en: {
    hello: 'Hi, I am',
    navigation: { hello: 'hello', about: 'about-me', projects: 'projects', contact: 'contact-me' },
    language: 'Language',
    profileLead: 'A Full Stack Developer building innovative solutions for web and mobile platforms.',
    profileDetail: 'I combine my experience in SEO, automation, and software architecture with commercial goals to turn ideas into end-to-end digital products.',
    focus: 'React Native · TypeScript · Node.js · SEO · Automation',
    contactMe: 'get in touch',
    viewProfile: 'view my profile',
    form: { name: 'your name', email: 'your email', message: 'your message', submit: 'send message', sent: 'Opening your email application.' },
    findMe: 'find me in:',
    viewProject: 'view-project',
    noProjects: 'No matching projects for these technologies.',
    codeShowcase: 'Code snippet showcase:'
  }
}

export function usePortfolio() {
  const locale = useState('portfolio-locale', () => 'tr')
  const content = computed(() => portfolio[locale.value])
  const text = computed(() => labels[locale.value])

  function setLocale(nextLocale) {
    if (portfolio[nextLocale]) locale.value = nextLocale
  }

  return { locale, content, text, setLocale }
}
