# Comunitatea de Tehnologii Web

Proiectul folosește HTML, CSS și TypeScript. Pagina aplicației este `HTML/home.html`; `index.html` păstrează exercițiile de layout din laboratorul anterior.

## Laboratorul 1: structură HTML și stilizare CSS

Proiectul începe cu directoarele `HTML/`, `CSS/` și `MEDIA/`. Paginile `HTML/loading.html` și `HTML/login.html` exersează structura HTML de bază, legarea foilor CSS externe și organizarea elementelor în pagină. Ecranul de încărcare folosește un logo și un spinner animat prin `CSS/loading_style.css`; pagina de autentificare este stilizată în `CSS/login_style.css`. Laboratorul introduce și validarea documentelor HTML cu validatorul W3C.

## Laboratorul 2: formular de înregistrare și pagină principală responsive

Pagina `HTML/register.html` exersează formulare cu câmpuri pentru nume, e-mail, parolă, dată, opțiuni radio, liste, checkbox-uri și fișier. `CSS/register_style.css` stilizează formularul și aranjează câmpurile în coloane. Pagina `HTML/home.html` folosește structura semantică header, main și footer, cu navigare și carduri; `CSS/home_style.css` adaptează aspectul la ecrane mai înguste prin media queries.

## Laboratorul 3: selectori CSS, layout-uri și Bootstrap

`index.html` și `CSS/lab3_style.css` reunesc exerciții despre selectori și reguli CSS concurente, Box Model (`content-box` și `border-box`), Flexbox, Grid și layout responsive. `bootstrap-gallery.html` exersează o galerie de carduri cu Bootstrap 5.3.3, folosind coloane care se adaptează la lățimea ecranului. Exemplele pot fi inspectate în browser cu Developer Tools.

## Laboratorul 4: JavaScript, validarea login-ului și chatbot

`JS/login_js.js` verifică formatul adresei UVT și complexitatea parolei la trimiterea formularului de login. `HTML/chatbot.html`, `CSS/chatbot_style.css` și `JS/chatbot_js.js` formează o conversație interactivă: afișează întrebări și opțiuni, citește răspunsul utilizatorului și oferă feedback. Scripturile sunt legate de paginile HTML corespunzătoare.

## Laboratorul 5: API-ul universităților și export CSV

Pagina `HTML/universities.html` afișează universitățile din România într-un tabel. `JS/universities_js.js` preia asincron datele de la API-ul Hipo, le filtrează după nume și oferă export în CSV prin `Blob` și URL-uri temporare. `CSS/universities_style.css` stilizează tabelul și starea de încărcare. Funcționalitatea depinde de conexiunea la API.

## Laboratorul 6

- `TS/cursor.ts` creează cursorul personalizat, îi urmărește poziția și îi animează culoarea.
- `CSS/cursor.css` definește aspectul cursorului.
- `TS/galerie.ts` schimbă automat imaginile din carusel la fiecare 3 secunde.
- `CSS/galerie.css` stilizează caruselul și tranziția dintre imagini.
- Paginile din `HTML/` sunt legate între ele prin meniuri și butoane.

## Compilare TypeScript

Din terminal, în folderul repo-ului `Tehnologii-Web`, rulează:

```powershell
npm run build
```

Comanda compilează fișierele din `TS/` în `JS/`, conform `tsconfig.json`. Dacă dependențele nu sunt instalate încă, rulează mai întâi `npm install`.

## Verificare în browser

1. Deschide `HTML/home.html` cu Live Server sau alt server local.
2. Mișcă mouse-ul: cursorul colorat trebuie să îl urmărească.
3. Deschide **Galerie**: imaginea trebuie să se schimbe automat la aproximativ 3 secunde, cu o tranziție de opacitate.
4. Folosește meniul pentru a verifica navigarea între Acasă, Galerie, Facultăți și ChatBot.

Caruselul și cursorul au nevoie de JavaScript activ. Când deschizi pagina direct cu `file://`, browserul poate limita unele funcții; Live Server evită această problemă.

## Laboratorul 8: Django

Proiectul Django este în `config/`, iar aplicația site-ului este `myapp/`. Paginile HTML au fost copiate în `myapp/templates/html/`, iar CSS-ul, JavaScript-ul și imaginile folosite de site sunt în `myapp/static/`. Rutele aplicației sunt în `myapp/urls.py`, iar funcțiile care afișează paginile sunt în `myapp/views.py`.

Pe Windows, după instalarea Python 3, deschide PowerShell în folderul repo-ului și rulează:

```powershell
py -3 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe manage.py check
.\.venv\Scripts\python.exe manage.py migrate
.\.venv\Scripts\python.exe manage.py runserver
```

Apoi deschide `http://127.0.0.1:8000/` pentru ecranul inițial sau `http://127.0.0.1:8000/home/` pentru pagina principală a comunității. Celelalte pagini sunt disponibile la `/galerie/`, `/universities/`, `/chatbot/`, `/login/` și `/register/`. Oprești serverul cu `Ctrl+C`. Django servește fișierele statice automat în modul de dezvoltare; fișierele media încărcate sunt servite din `media/` doar când `DEBUG` este activ.

## Laboratorul 9: căutare de cărți prin API

Pagina `/books/` folosește Open Library Search API. Căutarea se trimite doar când apeși butonul, salvează ultimul termen în `localStorage`, așteaptă cel mult 5 secunde pentru răspuns și afișează stări de încărcare, rezultate, lipsa rezultatelor sau erori. Rezultatele sunt construite cu `createElement` și `textContent`.

Din terminal, verifică TypeScript și Django cu:

```powershell
npm run build
.\.venv\Scripts\python.exe manage.py check
.\.venv\Scripts\python.exe manage.py test myapp
```

Pornește serverul cu `python manage.py runserver`, apoi caută un titlu la `http://127.0.0.1:8000/books/`. Pagina API face o singură cerere pentru fiecare căutare, la acțiunea utilizatorului.

## Laboratorul 10: recenzii și operații CRUD

Modelul `Review` din `myapp/models.py` reține adresa de e-mail, evaluarea de la 1 la 5, comentariul și data trimiterii. Formularul `ReviewForm` validează datele, iar pagina principală afișează recenziile de la cea mai nouă la cea mai veche. Vizitatorii pot adăuga, edita și șterge recenzii; ștergerea cere confirmare și folosește o cerere POST cu token CSRF.

Rutele sunt `/submit-review/`, `/update-review/<id>/` și `/delete-review/<id>/`. Modelul este disponibil și în Django Admin. Migrarea `0001_initial.py` creează tabelul `Review`.

## Laboratorul 11: articole și pagini de detalii

Modelul `Post` reține titlul, data publicării, imaginea, textul și detaliile suplimentare. Articolele se gestionează prin Django Admin, se afișează pe `/home/` și au pagini individuale la `/post/<id>/`. Imaginile sunt încărcate în `media/posts/`; `Pillow`, declarat în `requirements.txt`, este necesar pentru câmpul `ImageField`. Migrarea `0002_post.py` creează tabelul articolelor.

Pentru verificare locală, instalează dependențele și aplică migrațiile:

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe manage.py check
.\.venv\Scripts\python.exe manage.py migrate
.\.venv\Scripts\python.exe manage.py createsuperuser
.\.venv\Scripts\python.exe manage.py runserver
```

Autentifică-te la `http://127.0.0.1:8000/admin/`, adaugă cel puțin trei articole cu imagini și verifică-le pe `/home/` și în paginile de detalii. Testează recenziile din pagina principală prin adăugare, editare și ștergere. Migrarea pentru `Review` și cea pentru `Post` sunt aplicate în ordine.
