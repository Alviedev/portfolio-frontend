// Interface strings: navigation, headings, buttons. Page content (about text, projects) lives in
// src/site/ next to the data it describes.

export const ui = {
  // Navigation
  "nav.home": { en: "Home", es: "Inicio" },
  "nav.about": { en: "About", es: "Sobre mí" },
  "nav.projects": { en: "Projects", es: "Proyectos" },
  "nav.blog": { en: "Blog", es: "Blog" },
  "nav.cv": { en: "CV", es: "CV" },
  "nav.contact": { en: "Contact", es: "Contacto" },
  "nav.manage": { en: "Manage", es: "Editar" },
  "nav.label": { en: "Main", es: "Principal" },
  "nav.skip": { en: "Skip to content", es: "Saltar al contenido" },
  "lang.label": { en: "Language", es: "Idioma" },
  "lang.switchTo": { en: "Ver en español", es: "View in English" },

  // Home
  "home.hello": { en: "Hi! I'm", es: "¡Hola! Soy" },
  "home.ctaSoftware": { en: "Software work", es: "Software" },
  "home.ctaGames": { en: "Games", es: "Videojuegos" },
  "home.twoSides": { en: "Two sides, one person", es: "Dos lados, una persona" },
  "home.softwareTitle": { en: "Software engineering", es: "Ingeniería de software" },
  "home.softwareBody": {
    en: "Full-stack web apps for clients across the U.S. and Latin America, and production software of my own with AI in the loop.",
    es: "Aplicaciones web full-stack para clientes en EE. UU. y Latinoamérica, y software propio en producción con IA integrada.",
  },
  "home.gamesTitle": { en: "Games & community", es: "Videojuegos y comunidad" },
  "home.gamesBody": {
    en: "Small games in Godot and PICO-8, mostly made at game jams with friends, and EnControl, the game dev community I co-founded.",
    es: "Juegos pequeños en Godot y PICO-8, casi siempre hechos en game jams con amigos, y EnControl, la comunidad de desarrollo de videojuegos que cofundé.",
  },
  "home.featured": { en: "Featured", es: "Destacado" },
  "home.seeAll": { en: "See all", es: "Ver todo" },
  "home.latestPost": { en: "Latest from the blog", es: "Lo último del blog" },
  "home.sayHi": { en: "Want to work together, or just say hi?", es: "¿Quieres trabajar juntos, o solo saludar?" },
  "home.getInTouch": { en: "Get in touch", es: "Escríbeme" },

  // About
  "about.title": { en: "About me", es: "Sobre mí" },
  "about.facts": { en: "Quick facts", es: "En corto" },
  "about.based": { en: "Based in", es: "Vivo en" },
  "about.work": { en: "Day job", es: "Trabajo" },
  "about.stack": { en: "Usual stack", es: "Stack habitual" },
  "about.studied": { en: "Studied", es: "Estudié" },
  "about.engines": { en: "Game engines", es: "Motores de juego" },
  "about.community": { en: "Community", es: "Comunidad" },
  "about.scribble": { en: "that's me!", es: "¡ese soy yo!" },

  // Projects
  "projects.title": { en: "Projects", es: "Proyectos" },
  "projects.subtitle": {
    en: "Two kinds of work. Pick a tab.",
    es: "Dos tipos de trabajo. Elige una pestaña.",
  },
  "projects.tabsLabel": { en: "Kind of work", es: "Tipo de trabajo" },
  "projects.highlights": { en: "Highlights", es: "Lo más destacado" },

  // Blog
  "blog.title": { en: "Blog", es: "Blog" },
  "blog.subtitle": {
    en: "Thoughts on shows, games and making things.",
    es: "Ideas sobre series, juegos y crear cosas.",
  },
  "blog.all": { en: "All", es: "Todo" },
  "blog.readMore": { en: "Read more", es: "Leer más" },
  "blog.empty": { en: "No posts yet.", es: "Todavía no hay artículos." },
  "blog.minRead": { en: "min read", es: "min de lectura" },
  "blog.back": { en: "Back to blog", es: "Volver al blog" },
  "blog.notFound": { en: "Post not found", es: "Artículo no encontrado" },
  "blog.inEnglish": {
    en: "",
    es: "Este artículo está escrito en inglés.",
  },

  // Contact
  "contact.title": { en: "Contact", es: "Contacto" },
  "contact.subtitle": {
    en: "The fastest way to reach me is email. I'm also around on these:",
    es: "La forma más rápida de contactarme es por correo. También estoy en:",
  },
  "contact.email": { en: "Email me", es: "Mándame un correo" },

  // CV
  "cv.title": { en: "My CV", es: "Mi CV" },
  "cv.subtitle": { en: "One page, the short version.", es: "Una página, la versión corta." },
  "cv.download": { en: "Download PDF", es: "Descargar PDF" },
  "cv.inEnglish": { en: "", es: "El CV está en inglés." },
  "cv.viewerLabel": { en: "CV preview", es: "Vista previa del CV" },

  // 404
  "notFound.title": { en: "Nothing here!", es: "¡Aquí no hay nada!" },
  "notFound.body": {
    en: "This page wandered off. Let's get you back somewhere fun.",
    es: "Esta página se fue a pasear. Volvamos a algún lugar divertido.",
  },
  "notFound.home": { en: "Back home", es: "Volver al inicio" },
  "notFound.gameLabel": {
    en: "A tiny game: help Sunny jump over the flowers. Press Space or tap to jump.",
    es: "Un minijuego: ayuda a Sunny a saltar las flores. Presiona Espacio o toca para saltar.",
  },
  "notFound.gameStart": { en: "Space or tap to play", es: "Espacio o toca para jugar" },
  "notFound.gameOver": { en: "Oops! Again?", es: "¡Ups! ¿Otra vez?" },
  "notFound.gameScore": { en: "Score", es: "Puntos" },
  "notFound.gameBest": { en: "Best", es: "Récord" },
  "notFound.whileHere": { en: "While you're here…", es: "Ya que estás aquí…" },

  // Footer
  "footer.made": { en: "Made by hand in Monterrey", es: "Hecho a mano en Monterrey" },
} satisfies Record<string, { en: string; es: string }>;

export type UiKey = keyof typeof ui;
