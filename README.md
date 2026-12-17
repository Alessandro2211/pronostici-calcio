# Pronostici Calcio Europa

Pagina web (installabile come app) con i pronostici 1X2, le doppie, gli Over/Under e la schedina per Serie A, Premier League, LaLiga, Bundesliga, Ligue 1, Eredivisie e Primeira Liga.
La schedina si apre dal pulsante «Schedina» di ogni campionato, oppure tenendo premuto 3 secondi il simbolo del campionato.

Le percentuali sono stime statistiche e non garantiscono nessun esito.

## Come si aggiorna da sola (senza chiavi né registrazioni)

Ogni 5 minuti un workflow di GitHub Actions (`.github/workflows/aggiorna.yml`) esegue `scripts/update.mjs`, che:

1. a ogni esecuzione legge da ESPN (API pubblica, nessuna chiave) i risultati di ieri, oggi e domani di ogni campionato;
2. ogni 30 minuti, o appena finisce l'ultima partita di una giornata, rilegge il calendario da 4 giorni fa a 8 giorni avanti e le classifiche. ESPN accetta una sola data per richiesta, quindi lo script la interroga giorno per giorno;
3. sceglie come giornata corrente la prima con almeno una partita ancora da giocare;
4. pubblica la pagina e i dati su GitHub Pages.

La pagina rilegge i dati all'apertura e ogni 10 minuti, e i risultati in diretta ogni minuto.

I marcatori arrivano dal servizio "leaders" di ESPN (primi 20 per campionato); i nomi dei giocatori vengono letti una volta e conservati in `dati.json`.

Limiti: l'API di ESPN non è ufficiale e può cambiare senza preavviso. Non fornisce il rendimento in casa/fuori. Voti dei giocatori e voto medio di squadra (Sofascore, 10 ottobre 2026) restano quelli incorporati nella pagina. Se ESPN restituisce una classifica vuota, la pagina tiene quella del 10 ottobre e lo scrive nella nota del campionato.

## Impostazioni

L'ingranaggio in alto a destra apre le impostazioni: tema (sistema, chiaro, scuro) e visualizzazione dei campionati (quadrati con la bandiera o nomi in etichette arrotondate). Le scelte restano salvate nel browser.

## Risultati in diretta

Accanto al nome di ogni squadra compaiono i gol; sotto, lo stato (Primo tempo, Intervallo, Secondo tempo con il minuto, oppure Finale) e l'Over/Under favorito per ogni linea, con ✓ centrata, ✗ sbagliata oppure «in linea» o «fuori linea» finché la partita è in corso. Il riquadro del pronostico mostra se il segno è in linea con il risultato. Nella scheda Giocate le partite finite restano salvate fino a fine stagione e si filtrano per giornata. Sopra l'elenco c'è il riepilogo della giornata, e la schedina mostra l'esito di ogni pick.

## Simulazione schedine

Il pulsante «Schedina» di ogni campionato (e «Gioca le Miste» nelle Miste) permette di giocare una schedina con denaro finto sulle partite reali: si sceglie il tipo (Segni, Doppie oppure Over/Under), le partite non ancora iniziate e l'importo. La quota di ogni partita è calcolata dalla probabilità del pronostico con un margine del 7% e resta quella del momento della giocata; la quota totale è il prodotto delle quote. Il biglietto con l'icona in alto a destra apre «Le mie schedine»: schedine in corso con esito partita per partita («in linea» o «fuori linea» mentre si gioca) e storico. Le schedine si chiudono da sole quando finiscono le partite: persa appena una partita è sbagliata, vinta quando sono tutte giuste. Tutto è salvato nel browser, non c'è nessuna scommessa vera.

### Simulatore per ogni partita e multipla

Ogni partita non ancora iniziata ha la riga «Simula»: apre le quote di Esito (1 X 2), Doppia, Under/Over 1,5 · 2,5 · 3,5 e Goal/No goal. Toccando una quota la giocata va nella multipla, anche di campionati diversi (una giocata per partita); la barra in basso mostra partite e quota totale e apre la multipla, dove scegli l'importo e giochi. Le quote vengono dai bookmaker di football-data.co.uk (media, Bet365, Pinnacle, William Hill ecc., a scelta da «Quote da»); le Doppie sono calcolate dalle quote 1X2 dello stesso bookmaker. Dove i bookmaker non le danno (altre linee Over/Under, Goal/No goal, Champions ed Europa League) la quota è una stima del modello con margine del 7% e porta un asterisco. Sisal, Eurobet e simili non hanno quote pubbliche gratuite, quindi non sono disponibili.

## Attivazione (una sola volta)

1. Il repository deve essere pubblico (con un account gratuito GitHub Pages non funziona su quelli privati).
2. **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. **Actions → Aggiorna e pubblica → Run workflow**.
4. L'indirizzo della pagina è `https://<tuo-utente>.github.io/pronostici-calcio/`.

Nota: GitHub sospende i workflow programmati dopo 60 giorni senza attività nel repository. Se succede, riattivali dalla scheda Actions.

## APK

Con la pagina online, vai su [pwabuilder.com](https://www.pwabuilder.com), incolla l'indirizzo della pagina, scegli **Package for stores → Android** e scarica l'APK. Icona e manifest sono già inclusi (`site/icons`, `site/manifest.webmanifest`).

## Struttura

- `site/index.html`: pagina e modello di previsione
- `site/names.js`: abbina i nomi delle squadre dell'API a quelli della pagina
- `site/sw.js`, `site/manifest.webmanifest`, `site/icons/`: installazione come app
- `scripts/update.mjs`: scarica i dati da ESPN
- `desktop/`: app per Windows (Electron), apre la pagina online

## Partite giocate
La scheda **Giocate** di ogni campionato elenca tutte le partite finite della stagione, per giornata, con il risultato reale e i pronostici (segno, doppia, Over/Under 1,5 · 2,5 · 3,5). Verde con ✓ se il pronostico coincide con il risultato, rosso con ✗ se non coincide, più le percentuali di segni e doppie centrati.
Lo script salva le partite finite in `site/data/storico.json`: la prima volta legge tutta la stagione (una richiesta per giorno), poi solo gli ultimi giorni. Il pronostico di ogni partita è ricalcolato con la classifica ricostruita fino al giorno prima; non usa voti Sofascore né marcatori, che sono dati di oggi.

## App per Windows
Il flusso di lavoro **App Windows** (Actions) compila `Pronostici-Calcio-Setup.exe` su un computer Windows di GitHub e lo pubblica nelle Releases con indirizzo fisso:
`https://github.com/Alessandro2211/pronostici-calcio/releases/download/windows-latest/Pronostici-Calcio-Setup.exe`.
L'app apre la pagina online, quindi dati, tema e impostazioni sono quelli della versione web e non serve reinstallare per gli aggiornamenti. In più legge i risultati direttamente da ESPN ogni 30 secondi (ogni minuto se non ci sono partite in corso) e mostra in alto il riquadro «In diretta ora» con tutte le partite in corso di tutti i campionati. Il file `live.json` pubblicato da GitHub resta più lento: le esecuzioni programmate di GitHub Actions partono solo ogni 3-5 ore, quindi nel browser e sul telefono i risultati in diretta possono essere vecchi. Se manca la connessione mostra un avviso e riprova ogni 15 secondi. Il file non è firmato: Windows può mostrare l'avviso SmartScreen (Ulteriori informazioni, poi Esegui comunque).
Si ricompila da Actions con «Run workflow», oppure da solo quando cambia qualcosa in `desktop/`.

## Risultati in diretta nel browser
Durante le partite la pagina prova a leggere ESPN direttamente (ogni 30 secondi, solo per i campionati con partite in corso o in arrivo). Se ESPN non lo permette dal browser, la pagina usa `live.json` di GitHub e riprova dopo 30 minuti. La riga in fondo alla pagina dice quale fonte è in uso.

## Statistiche di partita nel modello

Appena una partita finisce, lo script legge da ESPN (`summary?event=ID`) tiri, tiri in porta, ammonizioni ed espulsioni e li salva in `storico.json` (campo `st`). La pagina li somma per squadra e li usa nella forza (tiri in porta, altri tiri, ammonizioni). Pesi e vantaggio casa per campionato sono stati scelti con una prova a ritroso su 4 stagioni (log-loss 1,0052 → 0,9925; le statistiche da sole aggiungono circa −0,004). Senza statistiche la pagina usa i pesi precedenti (classifica + differenza reti + voti Sofascore).

## Marcatori, ammonizioni e assenze (ESPN, subito a fine giornata)

Il tabellone ESPN di ogni partita contiene gol (con marcatore) ed espulsioni; il riepilogo contiene chi è sceso in campo. Lo script li salva in `storico.json` (`g` gol, `rc` espulsi, `pl` formazioni delle ultime 25 giornate) e la pagina ricava da lì la classifica marcatori, che quindi si aggiorna appena finisce l'ultima partita, senza aspettare la classifica marcatori ESPN. Se un marcatore importante o un giocatore con rating alto (≥ 7,4) non è sceso in campo nell'ultima gara della sua squadra, o è stato espulso, lo considera assente probabile: non conta più nel bonus marcatori e toglie fino all'8% dei gol attesi. Il peso dell'assenza è prudente e non è stato verificato su stagioni passate; ESPN non fornisce infortuni per il calcio, quindi un turno di riposo può essere scambiato per assenza.

## Seconda fonte: football-data.co.uk (statistiche e quote)

`scripts/fd.mjs` legge i file CSV gratuiti di football-data.co.uk (nessuna chiave) e scrive `data/fd.json`: tiri, tiri in porta, falli, corner, cartellini e quote medie dei bookmaker (1X2, Over/Under 2,5) per i sette campionati, comprese le partite della prossima giornata (`fixtures.csv`). I nomi delle squadre sono abbinati con gli stessi alias del resto del sito. La pagina usa queste statistiche per le partite che ESPN non copre, e le quote nel pronostico: 85% quote e 15% modello sul 1X2 (prova a ritroso su 8.600 partite 2022–2027: log-loss modello 0,9925, quote 0,9743, mescolanza 85/15 circa 0,975), 70/30 sull'Over/Under 2,5 (non verificato). Il file si aggiorna di solito con un giorno di ritardo; senza quote vale il solo modello.

## Campionato «Miste»

Accanto ai sette campionati c'è un ottavo riquadro, «Miste»: le 10 partite non ancora iniziate, di qualunque campionato, con la doppia chance più probabile, mostrate come le partite di un campionato (schede complete, raggruppate per giorno, con il campionato sopra ogni scheda). La nota in alto indica la probabilità che le dieci doppie siano tutte giuste, calcolata come se fossero indipendenti.

## Champions League ed Europa League

Un solo riquadro «Coppe europee» (selettore Champions League / Europa League nel pannello), con partite, classifica della fase a girone, marcatori, partite giocate e schedina come i campionati. I dati vengono da ESPN (`uefa.champions`, `uefa.europa`). La forza di ogni squadra parte da quella che ha nel proprio campionato (per le squadre dei sette campionati seguiti, con una piccola correzione per Ligue 1, Eredivisie e Primeira Liga) oppure da una stima fissa per le altre, e si sposta con i risultati europei (peso g/(g+10)). Football-data non ha quote per queste partite: il pronostico è del solo modello, che nelle prove sui campionati andava peggio delle quote. Le coppe non entrano nel riquadro «Miste».

### Schermata biglietto
La multipla e «Gioca questa schedina» hanno ora il layout da biglietto: carte con campionato, squadre, data, tipo di giocata e quota a destra; pannello scuro con la sola puntata (− / +) e la «Vincita possibile». Nessun saldo, perdita o altro valore. Solo denaro finto.

### Tutte le partite
Il pulsante a elenco in alto apre «Tutte le partite»: tutte le gare ancora da giocare di ogni campionato e di Champions/Europa League, raggruppate per giorno o per campionato. Si scelgono le quote a mano oppure «Compila» con Segni, Doppie o Under/Over del sito; poi «Importo e gioca» apre la multipla con la vincita possibile. Si possono mescolare giorni e campionati.

### Altre giocate nella scheda partita
Ogni partita ha «Altre giocate»: Multigol (1-3, 1-4, 2-4, 2-5, 3-5), marcatori più probabili, cartellini medi attesi con Over/Under, calci d'angolo medi attesi con Over/Under e Handicap (±1,5). Multigol e Handicap vengono dal modello dei gol; cartellini e angoli dalle medie delle due squadre (ESPN e football-data), con la media del campionato o una media generale se mancano dati. La percentuale più alta di ogni gruppo è evidenziata e riassunta in alto.

### Miste: tutte le giocate
Nelle Miste, sotto i pulsanti, una riga di scelta: Doppie (come prima), Tutte le giocate (per ogni partita la giocata più probabile tra esiti, doppie, gol, multigol, handicap, cartellini, angoli e marcatori) oppure una sola categoria (Esiti 1X2, Gol, Multigol, Handicap, Cartellini, Angoli, Marcatori). Le 10 partite con la percentuale più alta entrano nella schedina da giocare. Gli handicap +1,5 sono esclusi perché quasi sempre banali. Multigol e handicap si chiudono dal risultato; cartellini, angoli e marcatori quando la partita è finita e ci sono le statistiche. Le quote di queste giocate sono stimate dal modello (margine 7
### Miste: tutte le giocate
Nelle Miste, sotto i pulsanti, una riga di scelta: Doppie (come prima), Tutte le giocate (per ogni partita la giocata più probabile tra esiti, doppie, gol, multigol, handicap, cartellini, angoli e marcatori) oppure una sola categoria (Esiti 1X2, Gol, Multigol, Handicap, Cartellini, Angoli, Marcatori). Le 10 partite con la percentuale più alta entrano nella schedina da giocare. Gli handicap +1,5 sono esclusi perché quasi sempre banali. Multigol e handicap si chiudono dal risultato; cartellini, angoli e marcatori quando la partita è finita e ci sono le statistiche. Le quote di queste giocate sono stimate dal modello (margine 7%).
