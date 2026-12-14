# Brainwave.io

10 pagini independente pentru desktop, pe baza machetei Figma la 1600 px. Butoanele, formularele, meniurile, filtrele și elementele video sunt doar vizuale. Nu există JavaScript în pagini.

## Pornire în WebStorm

Deschide folderul brainwave. Folosește Node.js 20.19+ sau 22.12+. În terminal rulează

```bash
npm ci
npm run dev
```

Deschide adresa Local afișată de Vite. Pentru celelalte pagini adaugă la adresă calea din tabel. De exemplu, dacă Vite pornește pe portul 5173, deschide http://localhost:5173/jobs.html pentru Job Site.

| Pagina din Figma | Calea în browser | Stiluri în src/scss |
|---|---|---|
| 01 Agency | /index.html | agency.scss |
| 02 SaaS Subscription | /saas.html | saas.scss |
| 03 Coworking | /coworking.html | coworking.scss |
| 04 Job Site | /jobs.html | jobs.scss |
| 05 Web Application | /web-app.html | web-app.scss |
| 06 ECommerce | /ecommerce.html | ecommerce.scss |
| 07 Mobile App | /mobile-app.html | mobile-app.scss |
| 08 Consultation | /consultation.html | consultation.scss |
| 09 Product | /product.html | product.scss |
| 10 B2B | /b2b.html | b2b.scss |

## Editare

Fișierele HTML de la rădăcină includ secțiunile prin Handlebars. Vite le asamblează, de aceea se deschid prin serverul de dezvoltare. Pentru prima secțiune Agency editează modules/agency-hero/agency-hero.html și modules/agency-hero/agency-hero.scss. Imaginile sunt în public/images. Cele utilizate în mai multe module se află în common.

Dimensiunile sunt fixe. Pe ecrane mai înguste poți micșora zoomul în browser pentru a vedea toată lățimea. Secțiunile au poziții absolute după machetă. Dacă schimbi înălțimea unei secțiuni, verifică poziția top a secțiunilor următoare și înălțimea totală din SCSS-ul paginii.

Fonturile locale incluse sunt DM Sans, Rubik și Dynalight. Pentru textul Gilroy se folosește fontul instalat pe calculator când este disponibil, altfel DM Sans. Unele rânduri pot avea lungimi diferite față de Figma.

## Compilare

```bash
npm run build
npm run preview
```

[Macheta Brainwave.io](https://www.figma.com/design/HyYVbOoCeKupldYforqZ7K/?node-id=0-1)
# brainwave
