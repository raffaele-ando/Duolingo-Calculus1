# 📚 AlgebraLingo - Guida Completa

## 🎯 Cosa è stato creato

Ho sviluppato un'applicazione web completa per l'apprendimento dell'Algebra 1, con:

### ✨ Caratteristiche Principali

#### 1. **UI/UX Stile Duolingo**
- Design colorato e moderno con palette Duolingo
- Animazioni fluide e transizioni
- Path di apprendimento visuale con unità collegate
- Sistema di sblocco progressivo delle lezioni
- Feedback immediato con animazioni
- Shadow e hover effects caratteristici

#### 2. **Sistema di Gamification Completo**
- **XP (Punti Esperienza)**: Guadagni XP completando lezioni
- **Livelli**: Avanza di livello ogni 100 XP
- **Cuori/Vite**: 5 cuori, ne perdi uno per ogni errore
- **Streak**: Conta i giorni consecutivi di studio
- **Progresso Visuale**: Barre di progresso per ogni unità

#### 3. **Curriculum Completo di Algebra 1**

**6 Unità Principali con 12+ Lezioni:**

##### 📘 Unit 1: Fondamenti dell'Algebra
1. **Insiemi Numerici** (ℕ, ℤ, ℚ, ℝ)
   - Definizioni formali con notazione matematica
   - Teorema di densità dei razionali
   - Assioma di completezza di ℝ
   
2. **Proprietà delle Operazioni**
   - Proprietà commutativa, associativa, distributiva
   - Elemento neutro e inverso
   - Dimostrazioni complete

##### 📐 Unit 2: Equazioni Lineari
1. **Equazioni di Primo Grado**
   - Definizione formale: ax + b = 0
   - Teorema di esistenza e unicità
   - Principi di equivalenza
   
2. **Equazioni con Parametri**
   - Discussione parametrica completa
   - Casi: determinata, impossibile, indeterminata

##### ⚖️ Unit 3: Disequazioni
1. **Disequazioni di Primo Grado**
   - Principi di equivalenza
   - Inversione del verso
   - Teorema della tricotomia
   
2. **Sistemi di Disequazioni**
   - Risoluzione per intersezione
   - Proprietà dell'intersezione

##### 🧮 Unit 4: Polinomi
1. **Definizione e Operazioni**
   - Struttura di anello ℝ[x]
   - Teoremi sul grado
   - Principio di identità
   
2. **Divisione Euclidea**
   - Teorema della divisione
   - Teorema di Ruffini
   - Corollario sulle radici
   
3. **Fattorizzazione**
   - Prodotti notevoli (7 formule)
   - Teorema fondamentale dell'algebra
   - Scomposizione completa

##### 🎯 Unit 5: Equazioni di Secondo Grado
1. **Formula Risolutiva**
   - Derivazione tramite completamento del quadrato
   - Discriminante Δ
   - Teorema sulla natura delle soluzioni
   
2. **Relazioni di Viète**
   - Somma e prodotto delle radici
   - Dimostrazione completa
   - Forma fattorizzata
   
3. **Equazioni Parametriche**
   - Discussione completa
   - Condizioni su somma/prodotto
   - Casi speciali (radici opposte, reciproche)

##### 🔗 Unit 6: Sistemi di Equazioni
1. **Sistemi Lineari 2×2**
   - Metodi: sostituzione, confronto, riduzione
   - Teorema di Cramer
   - Classificazione dei sistemi
   
2. **Sistemi con Parametri**
   - Discussione parametrica
   - Criterio di compatibilità
   - Determinante parametrico

#### 4. **Rigore Matematico**
Ogni lezione include:
- **Definizioni formali** con quantificatori (∀, ∃, ∈, ⊂)
- **Teoremi** con enunciati precisi
- **Dimostrazioni complete** passo-passo
- **Notazione matematica rigorosa** (⟹, ⟺, ∧, ∨)
- **Assiomi e proprietà fondamentali**
- **Esempi con calcoli dettagliati**

#### 5. **Sistema di Esercizi Interattivo**
- **Scelta Multipla**: 4 opzioni con feedback visivo
- **Input Numerico**: Inserimento di risposte calcolate
- **Vero/Falso**: Valutazione di affermazioni matematiche

Ogni esercizio ha:
- Domanda chiara
- Suggerimento opzionale
- Spiegazione dettagliata della soluzione
- Feedback immediato (verde per corretto, rosso per errato)

#### 6. **Persistenza dei Dati**
- Salvataggio automatico in localStorage
- Progresso tracciato per ogni lezione
- XP, livello e streak conservati
- Cuori e stato delle lezioni persistiti

## 🚀 Come Avviare

### Metodo 1: Script Automatico
```bash
./start.sh
```

### Metodo 2: Manuale
```bash
# Installa dipendenze
npm install

# Avvia server di sviluppo
npm run dev

# Apri http://localhost:5173 nel browser
```

### Build per Produzione
```bash
npm run build
npm run preview
```

## 🎮 Come Usare l'App

### 1. **Schermata Principale - Learning Path**
- Visualizzi tutte le 6 unità di Algebra 1
- Ogni unità mostra:
  - Titolo e descrizione
  - Icona colorata
  - Progresso (X/Y lezioni completate)
  - Barra di avanzamento
- Le lezioni sono disposte in un percorso visuale
- Solo le lezioni sbloccate sono cliccabili

### 2. **Vista Lezione - Teoria**
Quando clicchi su una lezione:
- **Sezione Teoria**: Definizioni, assiomi, proprietà
- **Sezione Teoremi**: Teoremi fondamentali con dimostrazioni
- **Sezione Esempi**: Esercizi svolti passo-passo
- Pulsante "Inizia gli Esercizi" in fondo

### 3. **Vista Esercizi**
- Barra progresso in alto
- Cuori visibili
- Domanda con tipo di esercizio
- Pulsante suggerimento
- Controllo risposta
- Feedback con spiegazione
- Navigazione prossimo esercizio

### 4. **Schermata Completamento**
Al termine della lezione:
- Trofeo animato
- Statistiche: risposte corrette, precisione, XP guadagnati
- Pulsante per tornare al percorso

### 5. **Header Persistente**
Sempre visibile in alto:
- Logo AlgebraLingo
- Streak con icona fiamma
- Livello con trofeo
- XP totali con stella
- Cuori rimanenti

## 📊 Sistema di Progressione

### XP e Livelli
- Ogni lezione vale 10-25 XP
- Livello = XP totali / 100 + 1
- Più alto il livello, più sei esperto!

### Cuori/Vite
- Inizi con 5 cuori
- Perdi 1 cuore per ogni errore
- A 0 cuori, devi riposarti

### Streak
- Aumenta di 1 ogni giorno che studi
- Si resetta se salti un giorno
- Mantieni lo streak per motivarti!

### Sblocco Progressivo
- Devi completare le lezioni in ordine
- Completa tutte le lezioni di un'unità per passare alla successiva
- Questo garantisce solide fondamenta

## 🎨 Palette Colori Duolingo

- **Verde** (`#58CC02`): Successi, completamenti
- **Blu** (`#1CB0F6`): Azioni primarie, link
- **Rosso** (`#FF4B4B`): Errori, cuori
- **Giallo** (`#FFC800`): XP, premi
- **Viola** (`#CE82FF`): Teoremi speciali
- **Grigio** (`#E5E5E5`): Elementi disabilitati

## 🏗️ Architettura Tecnica

### Stack Tecnologico
- **React 18** con hooks moderni
- **TypeScript** per type safety
- **Vite** per build veloce
- **Tailwind CSS** per styling
- **Context API** per state management
- **Lucide React** per icone

### Componenti Principali
```
App (router)
├── Header (stats globali)
└── Views
    ├── LearningPath (mappa delle lezioni)
    ├── LessonView (teoria)
    └── ExerciseView (esercizi)
        ├── MultipleChoiceExercise
        ├── InputExercise
        └── TrueFalseExercise
```

### State Management
- `AppContext`: progresso utente, XP, cuori, streak
- `lessonState`: stato corrente della lezione
- `localStorage`: persistenza automatica

## 📈 Statistiche del Progetto

- **6 Unità** di Algebra 1
- **12+ Lezioni** complete
- **36+ Esercizi** interattivi
- **50+ Teoremi** con dimostrazioni
- **100+ Esempi** pratici
- **1000+ righe** di contenuto matematico rigoroso
- **2000+ righe** di codice TypeScript/React

## 🎓 Contenuti Matematici Avanzati

### Notazione Utilizzata
- ∀ (per ogni), ∃ (esiste)
- ∈ (appartiene), ⊂ (contenuto)
- ⟹ (implica), ⟺ (se e solo se)
- ∧ (and), ∨ (or), ¬ (not)
- ℕ, ℤ, ℚ, ℝ, ℂ (insiemi numerici)

### Approccio Pedagogico
1. **Definizioni formali** prima
2. **Teoremi** con enunciati precisi
3. **Dimostrazioni** complete
4. **Esempi** applicativi
5. **Esercizi** graduali

## 🔮 Possibili Estensioni Future

### Contenuti
- [ ] Algebra 2 (logaritmi, esponenziali)
- [ ] Geometria analitica
- [ ] Trigonometria
- [ ] Calcolo differenziale e integrale

### Features
- [ ] Rendering LaTeX per formule
- [ ] Grafici interattivi
- [ ] Modalità dark mode
- [ ] Multiplayer e sfide
- [ ] Leaderboard globale
- [ ] Badge e achievement
- [ ] Esercizi con grafico
- [ ] Esercizi di dimostrazione step-by-step

### Tecnico
- [ ] Backend con API
- [ ] Database per utenti
- [ ] Autenticazione
- [ ] Sync multi-dispositivo
- [ ] App mobile (React Native)
- [ ] PWA con offline mode

## 🎯 Filosofia del Progetto

Questo progetto unisce:
1. **Rigore Matematico** (stile università)
2. **Gamification** (stile Duolingo)
3. **UX Eccellente** (stile moderne app)
4. **Open Source** (educational purpose)

L'obiettivo è rendere l'Algebra 1 **accessibile, divertente e rigorosa** allo stesso tempo.

## 💡 Tips per Studenti

### Studia Efficacemente
1. Leggi attentamente la teoria
2. Comprendi le dimostrazioni
3. Analizza gli esempi
4. Fai gli esercizi senza fretta
5. Usa i suggerimenti se necessario
6. Rileggi le spiegazioni

### Mantieni lo Streak
- Studia 15-30 minuti al giorno
- Meglio poco ma costante
- Non saltare giorni
- Rivedi concetti difficili

### Progredisci Gradualmente
- Non saltare lezioni
- Assicurati di capire prima di proseguire
- Ripeti lezioni se necessario
- Costruisci basi solide

## 📞 Supporto

Per problemi tecnici:
1. Controlla che Node.js sia installato
2. Esegui `npm install` di nuovo
3. Cancella `node_modules` e reinstalla
4. Verifica la console del browser per errori

## 🌟 Conclusione

**AlgebraLingo** è un'applicazione educativa completa che porta l'apprendimento dell'Algebra 1 al livello successivo, combinando:

✅ Contenuti matematici universitari rigorosi  
✅ UI/UX moderna e coinvolgente  
✅ Gamification motivante  
✅ Sistema di progressione strutturato  
✅ Esercizi interattivi vari  
✅ Feedback immediato e costruttivo  

**Buono studio e buon divertimento! 🎓✨**

---

*Made with ❤️ for mathematical education*
