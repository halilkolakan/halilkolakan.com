import { computed } from 'vue'
import portfolio from '~/developer.json'

const labels = {
  tr: {
    hello: 'Merhaba, ben',
    navigation: { hello: 'ana sayfa', about: 'hakkımda', projects: 'projeler', contact: 'iletişim' },
    language: 'Dil',
    profileLead: 'Web, mobil ve dağıtık backend uygulamaları geliştiren Full-Stack & Mobile Developer.',
    profileDetail: 'TypeScript, React/Next.js, React Native, Node.js, .NET 8 ve PostgreSQL ile fikirleri uçtan uca çalışan dijital ürünlere dönüştürüyorum.',
    focus: 'TypeScript · React / Next.js · React Native · Node.js · .NET 8 · Docker',
    contactMe: 'iletişime geç',
    viewProfile: 'profilimi incele',
    downloadCv: 'CV indir (PDF)',
    form: { name: 'adınız', email: 'e-posta adresiniz', message: 'mesajınız', submit: 'mesajı gönder', sent: 'E-posta uygulamanız açılıyor.' },
    findMe: 'bağlantılar:',
    viewProject: 'projeyi incele',
    noProjects: 'Bu teknolojiler için eşleşen proje bulunamadı.',
    codeShowcase: 'Kod örneği vitrini:',
    viewRepo: 'GitHub',
    projectLabel: 'Proje',
    game: {
      start: 'oyunu-başlat',
      over: 'OYUN BİTTİ!',
      again: 'tekrar-oyna',
      win: 'TEBRİKLER!',
      useKeyboard: '// klavyeni kullan',
      arrowsToPlay: '// yön tuşlarıyla oyna',
      foodLeft: '// kalan yem',
      skip: 'atla'
    }
  },
  en: {
    hello: 'Hi, I am',
    navigation: { hello: 'hello', about: 'about-me', projects: 'projects', contact: 'contact-me' },
    language: 'Language',
    profileLead: 'Full-Stack & Mobile Developer building end-to-end web, mobile, and distributed backend applications.',
    profileDetail: 'I turn ideas into reliable software products using TypeScript, React/Next.js, React Native, Node.js, .NET 8, and PostgreSQL.',
    focus: 'TypeScript · React / Next.js · React Native · Node.js · .NET 8 · Docker',
    contactMe: 'get in touch',
    viewProfile: 'view my profile',
    downloadCv: 'download CV (PDF)',
    form: { name: 'your name', email: 'your email', message: 'your message', submit: 'send message', sent: 'Opening your email application.' },
    findMe: 'find me in:',
    viewProject: 'view-project',
    noProjects: 'No matching projects for these technologies.',
    codeShowcase: 'Code snippet showcase:',
    viewRepo: 'GitHub',
    projectLabel: 'Project',
    game: {
      start: 'start-game',
      over: 'GAME OVER!',
      again: 'start-again',
      win: 'WELL DONE!',
      useKeyboard: '// use your keyboard',
      arrowsToPlay: '// arrows to play',
      foodLeft: '// food left',
      skip: 'skip'
    }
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
