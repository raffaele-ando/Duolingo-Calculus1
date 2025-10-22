# 🎓 AlgebraLingo - Impara Algebra 1 con Stile Duolingo

Un'applicazione web completa per l'apprendimento dell'Algebra 1, con interfaccia utente ispirata a Duolingo e contenuti matematici rigorosi.

## ✨ Caratteristiche

### 🎮 Gamification Completa
- **Sistema XP**: Guadagna punti esperienza completando lezioni
- **Livelli**: Avanza di livello accumulando XP
- **Vite/Cuori**: Sistema di vite che si perdono con risposte sbagliate
- **Streak**: Mantieni la tua serie di giorni consecutivi di studio
- **Trofei e Premi**: Celebra i tuoi successi

### 📚 Curriculum Completo di Algebra 1

#### Unit 1: Fondamenti dell'Algebra
- Insiemi Numerici (ℕ, ℤ, ℚ, ℝ)
- Proprietà delle Operazioni (Commutativa, Associativa, Distributiva)

#### Unit 2: Equazioni Lineari
- Equazioni di Primo Grado
- Equazioni con Parametri
- Esistenza e Unicità delle Soluzioni

#### Unit 3: Disequazioni
- Disequazioni di Primo Grado
- Sistemi di Disequazioni
- Principi di Equivalenza

#### Unit 4: Polinomi
- Definizione e Operazioni sui Polinomi
- Divisione Euclidea e Teorema di Ruffini
- Fattorizzazione e Prodotti Notevoli

#### Unit 5: Equazioni di Secondo Grado
- Formula Risolutiva e Discriminante
- Relazioni di Viète
- Equazioni Parametriche

#### Unit 6: Sistemi di Equazioni
- Sistemi Lineari 2×2
- Metodi di Risoluzione (Sostituzione, Confronto, Riduzione, Cramer)
- Sistemi con Parametri

### 🎯 Tipi di Esercizi
- **Scelta Multipla**: Seleziona la risposta corretta tra le opzioni
- **Input Numerico**: Inserisci la risposta calcolata
- **Vero/Falso**: Valuta l'affermazione matematica

### 📖 Contenuti Didattici
- **Teoria Rigorosa**: Definizioni formali e assiomi
- **Teoremi Fondamentali**: Con dimostrazioni complete
- **Esempi Pratici**: Esercizi svolti passo-passo
- **Spiegazioni**: Feedback dettagliato per ogni risposta

### 💾 Persistenza dei Dati
- Salvataggio automatico del progresso in localStorage
- Tracciamento delle lezioni completate
- Conservazione di XP, livello e streak

### 🎨 UI/UX Stile Duolingo
- Design colorato e accattivante
- Animazioni fluide e transizioni
- Path di apprendimento visuale
- Feedback immediato sulle risposte
- Celebrazioni per i successi

## 🚀 Avvio Rapido

### Prerequisiti
- Node.js (versione 16 o superiore)
- npm o yarn

### Installazione

1. Installa le dipendenze:
```bash
npm install
```

2. Avvia il server di sviluppo:
```bash
npm run dev
```

3. Apri il browser all'indirizzo indicato (solitamente http://localhost:5173)

### Build per Produzione

```bash
npm run build
```

I file ottimizzati saranno generati nella cartella `dist/`.

### Anteprima della Build

```bash
npm run preview
```

## 🏗️ Architettura

### Struttura del Progetto

```
src/
├── components/           # Componenti React
│   ├── exercises/       # Componenti per i diversi tipi di esercizi
│   │   ├── MultipleChoiceExercise.tsx
│   │   ├── InputExercise.tsx
│   │   └── TrueFalseExercise.tsx
│   ├── Header.tsx       # Barra superiore con stats
│   ├── LearningPath.tsx # Visualizzazione del percorso
│   ├── LessonView.tsx   # Vista della lezione
│   └── ExerciseView.tsx # Vista degli esercizi
├── context/             # Context API per stato globale
│   └── AppContext.tsx   # Gestione progresso utente
├── data/                # Dati del curriculum
│   └── curriculum.ts    # Contenuti completi di Algebra 1
├── types.ts             # TypeScript interfaces
├── App.tsx              # Componente principale
├── main.tsx             # Entry point
└── index.css            # Stili globali con Tailwind

```

### Tecnologie Utilizzate

- **React 18**: Framework UI
- **TypeScript**: Type safety
- **Vite**: Build tool velocissimo
- **Tailwind CSS**: Styling utility-first
- **Lucide React**: Icone moderne
- **Context API**: State management

## 📐 Contenuti Matematici

Tutti i contenuti sono scritti con rigore matematico:
- Uso di notazione formale (∀, ∃, ∈, ⟹, ⟺)
- Definizioni precise
- Teoremi con dimostrazioni
- Proprietà e assiomi fondamentali
- Esempi con passaggi dettagliati

## 🎓 Come Usare l'App

1. **Inizia dal Path**: Visualizza tutte le unità e lezioni disponibili
2. **Sblocca Progressivamente**: Completa le lezioni in ordine per sbloccarne di nuove
3. **Studia la Teoria**: Leggi attentamente le definizioni, i teoremi e gli esempi
4. **Fai gli Esercizi**: Metti in pratica ciò che hai imparato
5. **Guadagna XP**: Accumula esperienza e avanza di livello
6. **Mantieni lo Streak**: Studia ogni giorno per mantenere la serie

## 🔧 Personalizzazione

### Aggiungere Nuove Lezioni

Modifica il file `src/data/curriculum.ts` per aggiungere nuove unità o lezioni:

```typescript
{
  id: 'lesson-id',
  title: 'Titolo Lezione',
  description: 'Descrizione breve',
  theory: ['Teoria...'],
  theorems: ['Teoremi...'],
  examples: ['Esempi...'],
  exercises: [
    {
      id: 'ex-id',
      type: 'multiple-choice',
      question: 'Domanda?',
      options: ['A', 'B', 'C', 'D'],
      correctAnswer: 'A',
      explanation: 'Spiegazione...',
      hint: 'Suggerimento...'
    }
  ],
  xp: 20
}
```

### Modificare i Colori

Modifica `tailwind.config.js` per personalizzare la palette:

```javascript
colors: {
  'duo-green': '#58CC02',
  'duo-blue': '#1CB0F6',
  // ...
}
```

## 📱 Responsive Design

L'applicazione è completamente responsive e funziona su:
- 💻 Desktop
- 📱 Tablet
- 📱 Mobile

## 🤝 Contribuire

Sentiti libero di contribuire al progetto:
1. Fork del repository
2. Crea un branch per la tua feature
3. Commit delle modifiche
4. Push al branch
5. Apri una Pull Request

## 📄 Licenza

Questo progetto è stato creato per scopi educativi.

## 🎯 Roadmap Futura

- [ ] Sistema di ricompense e badge
- [ ] Modalità pratica infinita
- [ ] Leaderboard e sfide con amici
- [ ] Supporto LaTeX per formule complesse
- [ ] Modalità dark mode
- [ ] Salvataggio su cloud
- [ ] App mobile nativa
- [ ] Più tipi di esercizi (matching, ordinamento, proof completion)
- [ ] Espansione ad Algebra 2, Geometria, Calcolo

## 💡 Ispirazione

Questo progetto è ispirato a:
- **Duolingo**: Per l'eccellente UX e gamification
- **Khan Academy**: Per l'approccio educativo
- **Brilliant**: Per il rigore matematico

---

**Buono studio! 📚✨**

Made with ❤️ and ⚛️ React
