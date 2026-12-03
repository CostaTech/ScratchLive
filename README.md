<p align="center">
  <img src="static/favicon.svg" width="96" alt="">
</p>

<h1 align="center">ScratchLive</h1>

<p align="center">
  <b>L'editor di Scratch dove più persone modificano lo stesso progetto, in tempo reale.</b><br>
  Come Google Docs, ma per i progetti Scratch.
</p>

<p align="center">
  👉 <a href="https://costatech.github.io/ScratchLive/"><b>Apri ScratchLive</b></a> — gratis, senza registrazione
</p>

---

## A cosa serve

Su Scratch ogni progetto ha un solo autore: per lavorare in gruppo bisogna passarsi il file
avanti e indietro, o fare remix su remix e poi unire tutto a mano.

**ScratchLive** è lo stesso editor di Scratch 3 che conosci, con in più un pulsante **Collabora**:
apri una stanza, mandi il link ai tuoi amici o compagni di classe e da quel momento lavorate
**tutti sullo stesso progetto, nello stesso momento**. Ognuno vede subito quello che fanno gli altri.

È pensato per:

- **gruppi di amici** che vogliono creare un gioco insieme;
- **classi e laboratori**, dove l'insegnante e gli studenti lavorano sullo stesso progetto;
- **chi impara**, per farsi aiutare da qualcuno che vede e modifica il progetto in diretta.

Quando il progetto è finito lo scarichi come `.sb3` e lo carichi su Scratch per pubblicarlo.

## Come si usa

1. Apri **https://costatech.github.io/ScratchLive/**
2. Premi **Collabora** nella barra viola in alto.
3. Premi **Copia link** e mandalo a chi vuoi (WhatsApp, email, chat della classe…).
4. Chi apre il link entra nella stessa stanza: in alto vedete quante persone sono online.
5. Lavorate insieme. Quando avete finito: **File → Salva sul tuo computer**.
6. Per pubblicarlo su Scratch: su [scratch.mit.edu](https://scratch.mit.edu) crea un nuovo progetto,
   poi **File → Carica dal tuo computer** e scegli il file `.sb3`.

Senza premere *Collabora* ScratchLive funziona come un normale editor Scratch, solo sul tuo computer.

## Cosa si sincronizza

| ✅ Cosa | Dettagli |
|---|---|
| **Blocchi** | aggiungere, spostare, agganciare, cancellare, cambiare valori — anche negli sprite che non stai guardando |
| **Variabili, liste e commenti** | creare, rinominare, eliminare; commenti sui blocchi e nel workspace |
| **Sprite** | aggiunti dalla libreria, disegnati, caricati, rinominati, eliminati |
| **Costumi e suoni** | dalla libreria, dal paint editor, caricati dal computer |
| **Sfondi ed estensioni** | sfondi dalla libreria o disegnati, estensioni come Penna e Musica |
| **Proprietà degli sprite** | posizione (anche trascinandoli sullo stage), dimensione, direzione, visibilità, costume |
| **Chi è online** | il numero di persone nella stanza; chi arriva dopo trova subito il progetto aggiornato |

Cose da sapere:

- **L'esecuzione è personale**: quando premi la bandiera verde il progetto gira solo sul tuo
  schermo; quando lo fermi, la posizione finale degli sprite viene condivisa con gli altri.
- Se due persone modificano **lo stesso blocco nello stesso istante**, può vincere una delle due modifiche.
- Aggiungere o modificare sprite, costumi e suoni ricarica il progetto per gli altri (si fermano gli script in esecuzione).

## Privacy e sicurezza

- Non serve un account: ogni visitatore riceve un'identità anonima.
- **Chi ha il link di una stanza può vedere e modificare il progetto.** Condividilo solo con chi vuoi
  che ci lavori, e non mettere nel progetto dati personali.
- Le stanze non si possono cercare né elencare: senza link non si trovano.
- Nessuno può scrivere a nome di un altro né cancellare la cronologia delle modifiche.
- Tieni sempre una copia: **File → Salva sul tuo computer** funziona in qualsiasi momento.

---

## Per sviluppatori

ScratchLive è un fork di [`scratch-gui`](https://github.com/scratchfoundation/scratch-gui) con
la sincronizzazione su **Firebase Realtime Database**. Il sito è statico ed è pubblicato su
**GitHub Pages**; tutto gira sui piani gratuiti.

### Avvio in locale

Serve Node.js 20 o più recente. Usa **npm**, non yarn (il progetto ha un `package-lock.json`).

```bash
npm ci
npm run collab:emulator   # terminale 1: Firebase locale (database + login) — nessun account necessario
npm start                 # terminale 2: editor su http://localhost:8601
```

In locale il collab usa sempre gli emulatori, mai il database pubblico.

### Struttura

| file | cosa fa |
|---|---|
| `src/lib/collab/collab-session.js` | sincronizzazione: eventi dei blocchi, snapshot, proprietà, asset, presenza |
| `src/lib/collab/firebase-config.js` | progetto Firebase (produzione) ed emulatori (sviluppo) |
| `src/components/collab-status/` | pulsanti *Collabora* / *Copia link* nella barra menu |
| `database.rules.json` | regole di sicurezza del database |
| `.github/workflows/deploy-pages.yml` | build e pubblicazione su GitHub Pages a ogni push su `main` |

L'architettura, i limiti e i passaggi per collegare un proprio progetto Firebase sono in
**[COLLAB.md](COLLAB.md)**.

### Pubblicazione

Ogni push su `main` ricompila e pubblica il sito. Le regole del database si pubblicano a parte:

```bash
npx firebase deploy --only database --project scratchlive-9634a
```

---

## Crediti e licenza

ScratchLive è basato su [Scratch](https://scratch.mit.edu), creato dal Lifelong Kindergarten Group
del MIT Media Lab e mantenuto dalla [Scratch Foundation](https://www.scratchfoundation.org/).
Il codice originale di `scratch-gui` e di tutte le sue librerie (`scratch-vm`, `scratch-blocks`,
`scratch-render`, `scratch-paint`…) è loro.

**ScratchLive non è affiliato, sponsorizzato né approvato da Scratch, dalla Scratch Foundation o dal MIT.**
I marchi Scratch, compresi il nome, il logo e lo Scratch Cat, sono di proprietà del MIT
(vedi [TRADEMARK](TRADEMARK)).

Distribuito con licenza **[AGPL-3.0](LICENSE)**, come il progetto originale: puoi usarlo, studiarlo,
modificarlo e ridistribuirlo, ma chi pubblica una versione modificata deve renderne disponibile il codice sorgente.
