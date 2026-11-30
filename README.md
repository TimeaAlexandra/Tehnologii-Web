# Comunitatea de Tehnologii Web

Proiectul folosește HTML, CSS și TypeScript. Pagina aplicației este `HTML/home.html`; `index.html` păstrează exercițiile de layout din laboratorul anterior.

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
