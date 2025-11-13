# La Fabrique Materia — Manifest

## Fonte de verdade
- Branch: `dev`
- Commit: `<preencher com git rev-parse --short HEAD>`
- SiteMode: `single-page`

## Entradas principais
- Layout global: `src/layouts/Base.astro`
- Página única: `src/pages/index.astro`
- Rotas internas por âncora:
  - `/#accueil` → SectionHero.astro
  - `/#savoir-faire` → SectionSavoirFaire.astro
  - `/#a-propos` → SectionAPropos.astro
  - `/#contact` → SectionContact.astro
  - `/#mentions-legales` → link para `pages/mentions-legales.astro`

## Componentes ativos
- Hero: `src/components/SectionHero.astro`
- Savoir-Faire: `src/components/SectionSavoirFaire.astro`
- A Propos: `src/components/SectionAPropos.astro`
- Contact: `src/components/SectionContact.astro`
- Estrutura comum: `Header.astro`, `Footer.astro`, `ScrollCue.astro`, `CookieBanner.astro`, `EditableText.astro`
- Formulário standalone: `ContactForm.astro`
- Test: `HeroTest.astro` (opcional, de desenvolvimento)

## Estilos
- Global: `src/styles/global.css`
- Layout: `src/styles/layout/{base.css, header.css, footer.css, accessibility.css}`
- Páginas: `src/styles/pages/{home.css, home-hero.css, home-contact.css, home-a-propos.css, home-savoir-faire.css, legal.css, cookie-banner.css}`
- Tema: `src/styles/theme/{tokens.css, fonts.css}`
- Componentes: `src/styles/components/{editable.css, scroll-cue.css}`

## Scripts (front)
- `public/scripts/{active-nav.js, header-hero-bg.js, hero-fade-scroll.js, scroll-cue.js}`

## Backend interno
- Endpoints: `src/pages/api`
  - `auth/{login.js, logout.js, me.js, debug.js}`
  - `content/{get.js, set.js}`
  - `media/{list.js, upload.js}`
  - `ping.ts`
- Server helpers: `src/server`
  - `auth.js, guard.js, db.js, content.js, migrate.js, seed-admin.js, seed-content.js, env.js`

## Assets
- Fonts: `public/fonts/*`
- Imagens: `public/images/*`  
  Inclui: `motif-decoupe-sans-fond-bandeau-(web).png` (usada em efeitos/gráfica)
- Uploads dinâmicos: `public/uploads/` (criado via media API)

## Estrutura snapshot (2025-02)

Structure du dossier
Le numéro de série du volume est 00000007 EADE:A30F
C:\USERS\NUNOL\DESKTOP\PROJECTS\LAFABRIQUEMATERIA1\SRC
├───components
│       ContactForm.astro
│       CookieBanner.astro
│       EditableText.astro
│       Footer.astro
│       Header.astro
│       HeroTest.astro
│       ScrollCue.astro
│       SectionAPropos.astro
│       SectionContact.astro
│       SectionHero.astro
│       SectionSavoirFaire.astro
│       
├───layouts
│       Base.astro
│       
├───pages
│   │   index.astro
│   │   mentions-legales.astro
│   │   
│   ├───admin
│   │       login.astro
│   │       
│   └───api
│       │   ping.ts
│       │   
│       ├───auth
│       │       debug.js
│       │       login.js
│       │       logout.js
│       │       me.js
│       │       
│       ├───content
│       │       get.js
│       │       set.js
│       │       
│       └───media
│               list.js
│               upload.js
│               
├───server
│       auth.js
│       content.js
│       db.js
│       env.js
│       guard.js
│       migrate.js
│       seed-admin.js
│       seed-content.js
│       
└───styles
    │   global.css
    │   
    ├───components
    │       editable.css
    │       scroll-cue.css
    │       
    ├───layout
    │       accessibility.css
    │       base.css
    │       footer.css
    │       header.css
    │       
    ├───pages
    │       cookie-banner.css
    │       home-a-propos.css
    │       home-contact.css
    │       home-hero.css
    │       home-savoir-faire.css
    │       home.css
    │       legal.css
    │       
    └───theme
            fonts.css
            tokens.css
            
Structure du dossier
Le numéro de série du volume est 000000B5 EADE:A30F
C:\USERS\NUNOL\DESKTOP\PROJECTS\LAFABRIQUEMATERIA1\PUBLIC
├───fonts
│       billcorpnar-bold.ttf
│       Bodoni 72 OS-bold.ttf
│       Bodoni 72 OS-italic.ttf
│       Bodoni 72 OS-regular.ttf
│       Bodoni 72 OS.ttc
│       Poppins-Bold.ttf
│       Poppins-Light.ttf
│       Poppins-Regular.ttf
│       
├───images
│   │   facebook.svg
│   │   fototeste1.webp
│   │   hero-tail.jpg
│   │   hero.jpg
│   │   hero.webp
│   │   IMG_1541.jpg
│   │   instagram.svg
│   │   linkedin.svg
│   │   logo.png
│   │   logoblackcopy.png
│   │   logofooter.jpg
│   │   logowhite.jpg
│   │   logowhite.png
│   │   logowhite.webp
│   │   logowhitecopy.png
│   │   motif-decoupe-sans-fond-bandeau-(web).png
│   │   paravent.jpg
│   │   seta.svg
│   │   
│   ├───charte
│   │       biolines.webp
│   │       broyat.webp
│   │       cuir-texture.webp
│   │       general.webp
│   │       granispher.webp
│   │       logoblack.webp
│   │       logos.webp
│   │       logowhite.webp
│   │       
│   ├───SVG
│   │       facebook.svg
│   │       instagram.svg
│   │       linkedin.svg
│   │       
│   └───team
│           test.png
│           test2.jpg
│           test3.jpg
│           
└───scripts
        active-nav.js
        header-hero-bg.js
        hero-fade-scroll.js
        scroll-cue.js
        

## Convenções
- Branch workflow: `feature/* → dev → main`
- Tokens oficiais: em `tokens.css`
- Navegação interna: anchors no header
- A11Y: `sr-only`, aria-labels, aria-controls, aria-live nos carrosseis
- Imagens responsivas: `object-fit: cover`, preferir `.webp` quando possível
