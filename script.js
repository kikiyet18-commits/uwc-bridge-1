// الترجمة لعشر لغات
const translations = {
  en: {
    home: "Home",
    about: "About",
    team: "Team",
    projects: "Projects",
    events: "Events",
    podcast: "Podcast",
    contact: "Contact",
    home_title: "Welcome to UWC Club",
    home_text: "A community for UWC and beyond, where students support and inspire each other.",
    about_title: "About Us",
    about_text: "Founded by a student with a vision to support peers through friendship, language learning, and projects.",
    team_title: "Our Team",
    team_text: "Karim Raafat & Mostafa Abu Assi",
    projects_title: "Projects",
    projects_text: "Our club will work on environmental and scientific projects.",
    events_title: "Events",
    events_text: "Stay tuned for our upcoming events and activities!",
    podcast_title: "Podcast",
    podcast_text: "We will share inspiring talks and student experiences through podcasts.",
    contact_title: "Contact",
    contact_text: "Facebook: Karim Raafat Elshershaby"
  },
  ar: {
    home: "الرئيسية",
    about: "من نحن",
    team: "الفريق",
    projects: "المشروعات",
    events: "الفعاليات",
    podcast: "البودكاست",
    contact: "تواصل",
    home_title: "مرحباً بكم في نادي UWC",
    home_text: "مجتمع لطلاب UWC وخارجها لدعم بعضهم وإلهام بعضهم البعض.",
    about_title: "من نحن",
    about_text: "أُسس النادي على يد طالب برؤية لدعم زملائه من خلال الصداقة وتعلم اللغة والمشروعات.",
    team_title: "الفريق",
    team_text: "كريم رأفت و مصطفى أبو عاصي",
    projects_title: "المشروعات",
    projects_text: "النادي سيعمل على مشروعات تخص البيئة والعلوم.",
    events_title: "الفعاليات",
    events_text: "تابعونا لمعرفة فعالياتنا القادمة!",
    podcast_title: "البودكاست",
    podcast_text: "سنشارككم حوارات ملهمة وتجارب الطلاب عبر البودكاست.",
    contact_title: "التواصل",
    contact_text: "فيسبوك: كريم رأفت الشرشابي"
  },
  fr: { home: "Accueil", about: "À propos", team: "Équipe", projects: "Projets", events: "Événements", podcast: "Podcast", contact: "Contact", home_title: "Bienvenue au Club UWC", home_text: "Une communauté pour UWC et au-delà...", about_title: "À propos de nous", about_text: "Fondé par un étudiant...", team_title: "Notre équipe", team_text: "Karim Raafat & Mostafa Abu Assi", projects_title: "Projets", projects_text: "Notre club travaillera...", events_title: "Événements", events_text: "Restez à l'écoute...", podcast_title: "Podcast", podcast_text: "Nous partagerons...", contact_title: "Contact", contact_text: "Facebook: Karim Raafat Elshershaby" },
  es: { home: "Inicio", about: "Sobre nosotros", team: "Equipo", projects: "Proyectos", events: "Eventos", podcast: "Podcast", contact: "Contacto", home_title: "Bienvenido al Club UWC", home_text: "Una comunidad para UWC...", about_title: "Sobre nosotros", about_text: "Fundado por un estudiante...", team_title: "Nuestro equipo", team_text: "Karim Raafat & Mostafa Abu Assi", projects_title: "Proyectos", projects_text: "Nuestro club trabajará...", events_title: "Eventos", events_text: "¡Mantente atento!", podcast_title: "Podcast", podcast_text: "Compartiremos charlas...", contact_title: "Contacto", contact_text: "Facebook: Karim Raafat Elshershaby" },
  de: { home: "Startseite", about: "Über uns", team: "Team", projects: "Projekte", events: "Veranstaltungen", podcast: "Podcast", contact: "Kontakt", home_title: "Willkommen im UWC Club", home_text: "Eine Gemeinschaft für UWC...", about_title: "Über uns", about_text: "Gegründet von einem Studenten...", team_title: "Unser Team", team_text: "Karim Raafat & Mostafa Abu Assi", projects_title: "Projekte", projects_text: "Unser Club wird an Projekten...", events_title: "Veranstaltungen", events_text: "Bleiben Sie dran!", podcast_title: "Podcast", podcast_text: "Wir teilen inspirierende...", contact_title: "Kontakt", contact_text: "Facebook: Karim Raafat Elshershaby" },
  it: { home: "Home", about: "Chi siamo", team: "Team", projects: "Progetti", events: "Eventi", podcast: "Podcast", contact: "Contatto", home_title: "Benvenuti al Club UWC", home_text: "Una comunità per UWC...", about_title: "Chi siamo", about_text: "Fondato da uno studente...", team_title: "Il nostro team", team_text: "Karim Raafat & Mostafa Abu Assi", projects_title: "Progetti", projects_text: "Il nostro club lavorerà...", events_title: "Eventi", events_text: "Rimani aggiornato!", podcast_title: "Podcast", podcast_text: "Condivideremo esperienze...", contact_title: "Contatto", contact_text: "Facebook: Karim Raafat Elshershaby" },
  zh: { home: "首页", about: "关于我们", team: "团队", projects: "项目", events: "活动", podcast: "播客", contact: "联系", home_title: "欢迎来到 UWC 俱乐部", home_text: "为 UWC 及更广泛的学生...", about_title: "关于我们", about_text: "由一名学生创立...", team_title: "我们的团队", team_text: "Karim Raafat & Mostafa Abu Assi", projects_title: "项目", projects_text: "我们的俱乐部将从事...", events_title: "活动", events_text: "敬请期待!", podcast_title: "播客", podcast_text: "我们将分享鼓舞人心的...", contact_title: "联系", contact_text: "Facebook: Karim Raafat Elshershaby" },
  ja: { home: "ホーム", about: "私たちについて", team: "チーム", projects: "プロジェクト", events: "イベント", podcast: "ポッドキャスト", contact: "連絡先", home_title: "UWCクラブへようこそ", home_text: "UWCの学生のためのコミュニティ...", about_title: "私たちについて", about_text: "学生によって設立...", team_title: "私たちのチーム", team_text: "Karim Raafat & Mostafa Abu Assi", projects_title: "プロジェクト", projects_text: "環境や科学のプロジェクト...", events_title: "イベント", events_text: "最新の活動にご期待ください!", podcast_title: "ポッドキャスト", podcast_text: "インスピレーションを共有...", contact_title: "連絡先", contact_text: "Facebook: Karim Raafat Elshershaby" },
  ru: { home: "Главная", about: "О нас", team: "Команда", projects: "Проекты", events: "События", podcast: "Подкаст", contact: "Контакты", home_title: "Добро пожаловать в клуб UWC", home_text: "Сообщество для студентов UWC...", about_title: "О нас", about_text: "Основан студентом...", team_title: "Наша команда", team_text: "Karim Raafat & Mostafa Abu Assi", projects_title: "Проекты", projects_text: "Наш клуб будет работать...", events_title: "События", events_text: "Следите за новостями!", podcast_title: "Подкаст", podcast_text: "Мы поделимся опытом...", contact_title: "Контакты", contact_text: "Facebook: Karim Raafat Elshershaby" },
  pt: { home: "Início", about: "Sobre", team: "Equipe", projects: "Projetos", events: "Eventos", podcast: "Podcast", contact: "Contato", home_title: "Bem-vindo ao Clube UWC", home_text: "Uma comunidade para UWC...", about_title: "Sobre nós", about_text: "Fundado por um estudante...", team_title: "Nossa equipe", team_text: "Karim Raafat & Mostafa Abu Assi", projects_title: "Projetos", projects_text: "Nosso clube trabalhará...", events_title: "Eventos", events_text: "Fique atento!", podcast_title: "Podcast", podcast_text: "Compartilharemos experiências...", contact_title: "Contato", contact_text: "Facebook: Karim Raafat Elshershaby" }
};

// إضافة اللغات في القائمة
const languageSwitcher = document.getElementById("languageSwitcher");
for (let lang in translations) {
  const option = document.createElement("option");
  option.value = lang;
  option.textContent = lang.toUpperCase();
  languageSwitcher.appendChild(option);
}

// تغيير اللغة
languageSwitcher.addEventListener("change", (e) => {
  const selectedLang = e.target.value;
  document.querySelectorAll("[data-translate]").forEach(el => {
    const key = el.getAttribute("data-translate");
    el.textContent = translations[selectedLang][key] || el.textContent;
  });
});
