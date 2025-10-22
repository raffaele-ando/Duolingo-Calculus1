import { Unit } from '../types';

export const curriculum: Unit[] = [
  {
    id: 'unit-1',
    title: 'Fondamenti dell\'Algebra',
    description: 'Numeri, operazioni e proprietà fondamentali',
    color: 'bg-duo-green',
    icon: '🔢',
    lessons: [
      {
        id: 'lesson-1-1',
        title: 'Insiemi Numerici',
        description: 'Naturali, Interi, Razionali, Reali',
        theory: [
          'DEFINIZIONE: Un insieme è una collezione di oggetti ben definiti chiamati elementi.',
          'I principali insiemi numerici sono:',
          '• ℕ = {0, 1, 2, 3, ...} - Numeri Naturali',
          '• ℤ = {..., -2, -1, 0, 1, 2, ...} - Numeri Interi',
          '• ℚ = {p/q | p, q ∈ ℤ, q ≠ 0} - Numeri Razionali',
          '• ℝ - Numeri Reali (unione di razionali e irrazionali)',
          'Vale la relazione di inclusione: ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ'
        ],
        theorems: [
          'TEOREMA (Densità dei Razionali): ∀a, b ∈ ℝ con a < b, ∃q ∈ ℚ tale che a < q < b',
          'ASSIOMA (Completezza di ℝ): Ogni insieme non vuoto di numeri reali limitato superiormente ha un estremo superiore in ℝ'
        ],
        examples: [
          'Es. 1: 5 ∈ ℕ, quindi 5 ∈ ℤ, 5 ∈ ℚ, 5 ∈ ℝ',
          'Es. 2: -3 ∈ ℤ, -3 ∈ ℚ, -3 ∈ ℝ, ma -3 ∉ ℕ',
          'Es. 3: 2/3 ∈ ℚ, 2/3 ∈ ℝ, ma 2/3 ∉ ℤ',
          'Es. 4: √2 ∈ ℝ, ma √2 ∉ ℚ (numero irrazionale)'
        ],
        exercises: [
          {
            id: 'ex-1-1-1',
            type: 'multiple-choice',
            question: 'Quale delle seguenti affermazioni è VERA?',
            options: [
              'Ogni numero naturale è un numero intero',
              'Ogni numero reale è un numero razionale',
              'π è un numero razionale',
              'ℚ ⊄ ℝ'
            ],
            correctAnswer: 'Ogni numero naturale è un numero intero',
            explanation: 'Per definizione, ℕ ⊂ ℤ, quindi ogni numero naturale appartiene anche all\'insieme degli interi.',
            hint: 'Ricorda la relazione di inclusione tra gli insiemi numerici.'
          },
          {
            id: 'ex-1-1-2',
            type: 'true-false',
            question: '∀x ∈ ℚ, ∃n, m ∈ ℤ con m ≠ 0 tale che x = n/m',
            correctAnswer: 'true',
            explanation: 'Questa è la definizione stessa di numero razionale.',
            hint: 'Rileggi la definizione di numero razionale.'
          },
          {
            id: 'ex-1-1-3',
            type: 'multiple-choice',
            question: 'Quale numero NON appartiene a ℚ?',
            options: ['0.333...', '√4', '√3', '22/7'],
            correctAnswer: '√3',
            explanation: '√3 è irrazionale. 0.333... = 1/3, √4 = 2, 22/7 sono tutti razionali.',
            hint: 'Un numero irrazionale non può essere espresso come frazione.'
          }
        ],
        xp: 10
      },
      {
        id: 'lesson-1-2',
        title: 'Proprietà delle Operazioni',
        description: 'Commutativa, associativa, distributiva',
        theory: [
          'DEFINIZIONE: Le operazioni fondamentali in ℝ sono addizione (+) e moltiplicazione (×)',
          'Proprietà dell\'ADDIZIONE:',
          '1. COMMUTATIVA: ∀a, b ∈ ℝ, a + b = b + a',
          '2. ASSOCIATIVA: ∀a, b, c ∈ ℝ, (a + b) + c = a + (b + c)',
          '3. ELEMENTO NEUTRO: ∃0 ∈ ℝ tale che ∀a ∈ ℝ, a + 0 = a',
          '4. ELEMENTO INVERSO: ∀a ∈ ℝ, ∃(-a) ∈ ℝ tale che a + (-a) = 0',
          'Proprietà della MOLTIPLICAZIONE:',
          '1. COMMUTATIVA: ∀a, b ∈ ℝ, a × b = b × a',
          '2. ASSOCIATIVA: ∀a, b, c ∈ ℝ, (a × b) × c = a × (b × c)',
          '3. ELEMENTO NEUTRO: ∃1 ∈ ℝ tale che ∀a ∈ ℝ, a × 1 = a',
          '4. ELEMENTO INVERSO: ∀a ∈ ℝ\\{0}, ∃a⁻¹ ∈ ℝ tale che a × a⁻¹ = 1'
        ],
        theorems: [
          'TEOREMA (Proprietà Distributiva): ∀a, b, c ∈ ℝ, a × (b + c) = a × b + a × c',
          'DIMOSTRAZIONE: Deriva dagli assiomi di campo dei numeri reali.',
          'TEOREMA: ∀a ∈ ℝ, a × 0 = 0',
          'DIMOSTRAZIONE: a × 0 = a × (0 + 0) = a × 0 + a × 0. Sottraendo a × 0 da entrambi i membri: 0 = a × 0'
        ],
        examples: [
          'Es. 1 (Commutativa): 3 + 5 = 5 + 3 = 8',
          'Es. 2 (Associativa): (2 + 3) + 4 = 2 + (3 + 4) = 9',
          'Es. 3 (Distributiva): 2 × (3 + 4) = 2 × 3 + 2 × 4 = 6 + 8 = 14',
          'Es. 4 (Inverso): 5 + (-5) = 0, 5 × (1/5) = 1'
        ],
        exercises: [
          {
            id: 'ex-1-2-1',
            type: 'multiple-choice',
            question: 'Quale proprietà giustifica l\'uguaglianza: 3 × (4 + 5) = 3 × 4 + 3 × 5?',
            options: [
              'Proprietà Commutativa',
              'Proprietà Associativa',
              'Proprietà Distributiva',
              'Proprietà dell\'Elemento Neutro'
            ],
            correctAnswer: 'Proprietà Distributiva',
            explanation: 'La proprietà distributiva afferma che a × (b + c) = a × b + a × c',
            hint: 'Quale proprietà collega moltiplicazione e addizione?'
          },
          {
            id: 'ex-1-2-2',
            type: 'input',
            question: 'Calcola usando le proprietà: 7 × 98 = 7 × (100 - 2) = ?',
            correctAnswer: '686',
            explanation: '7 × (100 - 2) = 7 × 100 - 7 × 2 = 700 - 14 = 686',
            hint: 'Usa la proprietà distributiva.'
          },
          {
            id: 'ex-1-2-3',
            type: 'true-false',
            question: '∀a ∈ ℝ, a × 0 = 0 è un teorema derivabile dagli assiomi di campo.',
            correctAnswer: 'true',
            explanation: 'Questo è un teorema fondamentale che si dimostra usando la proprietà distributiva e l\'elemento neutro dell\'addizione.',
            hint: 'Ricorda la dimostrazione vista nella teoria.'
          }
        ],
        xp: 15
      }
    ]
  },
  {
    id: 'unit-2',
    title: 'Equazioni Lineari',
    description: 'Risoluzione e teoria delle equazioni di primo grado',
    color: 'bg-duo-blue',
    icon: '📐',
    lessons: [
      {
        id: 'lesson-2-1',
        title: 'Equazioni di Primo Grado',
        description: 'Definizione e metodi di risoluzione',
        theory: [
          'DEFINIZIONE: Un\'equazione lineare in una variabile è un\'equazione della forma:',
          'ax + b = 0, dove a, b ∈ ℝ e a ≠ 0',
          'DEFINIZIONE: Una soluzione è un valore x₀ ∈ ℝ tale che ax₀ + b = 0',
          'Principi di equivalenza:',
          '1. Aggiungendo o sottraendo lo stesso termine ad entrambi i membri si ottiene un\'equazione equivalente',
          '2. Moltiplicando o dividendo entrambi i membri per uno stesso numero ≠ 0 si ottiene un\'equazione equivalente'
        ],
        theorems: [
          'TEOREMA (Esistenza e Unicità): L\'equazione ax + b = 0 con a ≠ 0 ha una e una sola soluzione x = -b/a',
          'DIMOSTRAZIONE: ax + b = 0 ⟹ ax = -b ⟹ x = -b/a (dividendo per a ≠ 0)',
          'Unicità: Se x₁ e x₂ sono soluzioni, allora ax₁ = -b e ax₂ = -b ⟹ ax₁ = ax₂ ⟹ x₁ = x₂',
          'TEOREMA: Due equazioni sono equivalenti se e solo se hanno lo stesso insieme di soluzioni'
        ],
        examples: [
          'Es. 1: 2x + 6 = 0 ⟹ 2x = -6 ⟹ x = -3',
          'Es. 2: 3x - 9 = 0 ⟹ 3x = 9 ⟹ x = 3',
          'Es. 3: -5x + 15 = 0 ⟹ -5x = -15 ⟹ x = 3',
          'Es. 4: (1/2)x + 3 = 0 ⟹ (1/2)x = -3 ⟹ x = -6'
        ],
        exercises: [
          {
            id: 'ex-2-1-1',
            type: 'input',
            question: 'Risolvi: 5x - 15 = 0',
            correctAnswer: '3',
            explanation: '5x - 15 = 0 ⟹ 5x = 15 ⟹ x = 15/5 = 3',
            hint: 'Isola il termine con x e poi dividi.'
          },
          {
            id: 'ex-2-1-2',
            type: 'multiple-choice',
            question: 'Quale principio giustifica il passaggio: 2x + 5 = 11 ⟹ 2x = 6?',
            options: [
              'Primo principio di equivalenza',
              'Secondo principio di equivalenza',
              'Proprietà transitiva',
              'Proprietà commutativa'
            ],
            correctAnswer: 'Primo principio di equivalenza',
            explanation: 'Sottraendo 5 da entrambi i membri (primo principio)',
            hint: 'Hai aggiunto/sottratto o moltiplicato/diviso?'
          },
          {
            id: 'ex-2-1-3',
            type: 'input',
            question: 'Risolvi: -3x + 12 = 0',
            correctAnswer: '4',
            explanation: '-3x + 12 = 0 ⟹ -3x = -12 ⟹ x = -12/(-3) = 4',
            hint: 'Attenzione ai segni!'
          }
        ],
        xp: 15
      },
      {
        id: 'lesson-2-2',
        title: 'Equazioni con Parametri',
        description: 'Equazioni lineari parametriche',
        theory: [
          'DEFINIZIONE: Un\'equazione parametrica è un\'equazione che contiene, oltre all\'incognita, una o più costanti arbitrarie dette parametri',
          'Forma generale: ax + b = 0, dove a e b possono dipendere da parametri',
          'ANALISI DEI CASI:',
          '• Se a ≠ 0: equazione determinata con soluzione unica x = -b/a',
          '• Se a = 0 e b ≠ 0: equazione impossibile (0 = b con b ≠ 0)',
          '• Se a = 0 e b = 0: equazione indeterminata (0 = 0, ∀x ∈ ℝ è soluzione)'
        ],
        theorems: [
          'TEOREMA (Discussione Parametrica): Data l\'equazione (k-1)x + 2k = 0:',
          '1. Se k ≠ 1: equazione determinata con x = -2k/(k-1)',
          '2. Se k = 1: equazione impossibile (0 = 2)',
          'TEOREMA: Un\'equazione parametrica può avere 0, 1 o infinite soluzioni a seconda del valore del parametro'
        ],
        examples: [
          'Es. 1: kx - 3 = 0, k ≠ 0 ⟹ x = 3/k',
          'Es. 2: (m-2)x + 4 = 0, m ≠ 2 ⟹ x = -4/(m-2)',
          'Es. 3: (a-1)x + (a-1) = 0. Se a ≠ 1: x = -1. Se a = 1: 0 = 0 (indeterminata)',
          'Es. 4: px + p = 0. Se p ≠ 0: x = -1. Se p = 0: 0 = 0 (indeterminata)'
        ],
        exercises: [
          {
            id: 'ex-2-2-1',
            type: 'multiple-choice',
            question: 'Per quale valore di k l\'equazione kx - 5 = 0 è impossibile?',
            options: ['k = 0', 'k = 5', 'k = -5', 'Nessun valore'],
            correctAnswer: 'k = 0',
            explanation: 'Se k = 0, l\'equazione diventa 0 = 5, che è falsa.',
            hint: 'Quando il coefficiente di x è zero?'
          },
          {
            id: 'ex-2-2-2',
            type: 'input',
            question: 'Data (m+2)x - 6 = 0 con m = 1, trova x:',
            correctAnswer: '2',
            explanation: 'Sostituendo m = 1: (1+2)x - 6 = 0 ⟹ 3x = 6 ⟹ x = 2',
            hint: 'Sostituisci il valore del parametro.'
          },
          {
            id: 'ex-2-2-3',
            type: 'true-false',
            question: 'L\'equazione (a-3)x + (a-3) = 0 è indeterminata per a = 3',
            correctAnswer: 'true',
            explanation: 'Per a = 3: (3-3)x + (3-3) = 0 ⟹ 0 = 0, vera ∀x ∈ ℝ',
            hint: 'Sostituisci a = 3 nell\'equazione.'
          }
        ],
        xp: 20
      }
    ]
  },
  {
    id: 'unit-3',
    title: 'Disequazioni',
    description: 'Teoria e risoluzione delle disequazioni lineari',
    color: 'bg-duo-purple',
    icon: '⚖️',
    lessons: [
      {
        id: 'lesson-3-1',
        title: 'Disequazioni di Primo Grado',
        description: 'Definizioni e principi di equivalenza',
        theory: [
          'DEFINIZIONE: Una disequazione lineare in una variabile ha la forma:',
          'ax + b < 0 (oppure ≤, >, ≥), dove a, b ∈ ℝ e a ≠ 0',
          'DEFINIZIONE: L\'insieme delle soluzioni è S = {x ∈ ℝ | ax + b < 0}',
          'Principi di equivalenza per disequazioni:',
          '1. Aggiungendo o sottraendo lo stesso termine ad entrambi i membri si ottiene una disequazione equivalente',
          '2a. Moltiplicando o dividendo per un numero POSITIVO: la disequazione rimane equivalente',
          '2b. Moltiplicando o dividendo per un numero NEGATIVO: si INVERTE il verso della disequazione'
        ],
        theorems: [
          'TEOREMA: Per a > 0, ax + b < 0 ⟺ x < -b/a',
          'TEOREMA: Per a < 0, ax + b < 0 ⟺ x > -b/a',
          'DIMOSTRAZIONE: Dividendo per a ≠ 0:',
          '• Se a > 0: x < -b/a (verso invariato)',
          '• Se a < 0: x > -b/a (verso invertito)',
          'TEOREMA (Tricotomia): ∀x, y ∈ ℝ, vale esattamente una delle seguenti: x < y, x = y, x > y'
        ],
        examples: [
          'Es. 1: 3x - 6 < 0 ⟹ 3x < 6 ⟹ x < 2. Soluzione: S = (-∞, 2)',
          'Es. 2: -2x + 8 < 0 ⟹ -2x < -8 ⟹ x > 4. Soluzione: S = (4, +∞)',
          'Es. 3: 5x + 10 ≥ 0 ⟹ 5x ≥ -10 ⟹ x ≥ -2. Soluzione: S = [-2, +∞)',
          'Es. 4: -x - 3 > 0 ⟹ -x > 3 ⟹ x < -3. Soluzione: S = (-∞, -3)'
        ],
        exercises: [
          {
            id: 'ex-3-1-1',
            type: 'multiple-choice',
            question: 'Risolvi: 4x - 12 > 0',
            options: ['x > 3', 'x < 3', 'x > -3', 'x < -3'],
            correctAnswer: 'x > 3',
            explanation: '4x - 12 > 0 ⟹ 4x > 12 ⟹ x > 3',
            hint: 'Isola x dividendo per 4 > 0'
          },
          {
            id: 'ex-3-1-2',
            type: 'multiple-choice',
            question: 'Risolvi: -3x + 9 ≤ 0',
            options: ['x ≤ 3', 'x ≥ 3', 'x ≤ -3', 'x ≥ -3'],
            correctAnswer: 'x ≥ 3',
            explanation: '-3x + 9 ≤ 0 ⟹ -3x ≤ -9 ⟹ x ≥ 3 (verso invertito)',
            hint: 'Dividi per -3 e INVERTI il verso!'
          },
          {
            id: 'ex-3-1-3',
            type: 'true-false',
            question: 'Moltiplicando entrambi i membri di una disequazione per un numero negativo, il verso della disequazione si inverte.',
            correctAnswer: 'true',
            explanation: 'Questo è il secondo principio di equivalenza per le disequazioni.',
            hint: 'Es: -1 < 2, moltiplicando per -1: 1 > -2'
          }
        ],
        xp: 15
      },
      {
        id: 'lesson-3-2',
        title: 'Sistemi di Disequazioni',
        description: 'Risoluzione per intersezione',
        theory: [
          'DEFINIZIONE: Un sistema di disequazioni è un insieme di disequazioni che devono essere verificate simultaneamente',
          'Notazione: {d₁, d₂, ..., dₙ} dove dᵢ sono disequazioni',
          'DEFINIZIONE: La soluzione di un sistema è l\'INTERSEZIONE delle soluzioni singole:',
          'S = S₁ ∩ S₂ ∩ ... ∩ Sₙ',
          'Casi possibili:',
          '• Sistema possibile: S ≠ ∅',
          '• Sistema impossibile: S = ∅'
        ],
        theorems: [
          'TEOREMA: L\'intersezione di intervalli aperti/chiusi segue le regole:',
          '(a, b) ∩ (c, d) = (max{a,c}, min{b,d}) se max{a,c} < min{b,d}, altrimenti ∅',
          'TEOREMA: Se I₁ ⊆ I₂, allora I₁ ∩ I₂ = I₁',
          'PROPRIETÀ: L\'intersezione è commutativa e associativa:',
          'A ∩ B = B ∩ A',
          '(A ∩ B) ∩ C = A ∩ (B ∩ C)'
        ],
        examples: [
          'Es. 1: {x > 2, x < 5} ⟹ S = (2, 5)',
          'Es. 2: {x ≥ 1, x ≤ 3} ⟹ S = [1, 3]',
          'Es. 3: {x > 3, x < 1} ⟹ S = ∅ (impossibile)',
          'Es. 4: {2x - 4 > 0, x + 1 < 5} ⟹ {x > 2, x < 4} ⟹ S = (2, 4)'
        ],
        exercises: [
          {
            id: 'ex-3-2-1',
            type: 'multiple-choice',
            question: 'Risolvi: {x > 1, x < 4}',
            options: ['(1, 4)', '[1, 4]', '(-∞, 1) ∪ (4, +∞)', '∅'],
            correctAnswer: '(1, 4)',
            explanation: 'L\'intersezione di x > 1 e x < 4 è l\'intervallo (1, 4)',
            hint: 'Trova l\'intersezione dei due intervalli.'
          },
          {
            id: 'ex-3-2-2',
            type: 'multiple-choice',
            question: 'Risolvi: {x ≥ 3, x ≤ 2}',
            options: ['[2, 3]', '(2, 3)', '(-∞, 2] ∪ [3, +∞)', '∅'],
            correctAnswer: '∅',
            explanation: 'Non esiste x tale che x ≥ 3 E x ≤ 2 contemporaneamente',
            hint: 'Gli intervalli si sovrappongono?'
          },
          {
            id: 'ex-3-2-3',
            type: 'input',
            question: 'Risolvi {2x - 6 > 0, x + 1 < 5}. Scrivi l\'estremo inferiore dell\'intervallo soluzione:',
            correctAnswer: '3',
            explanation: '{2x > 6, x < 4} ⟹ {x > 3, x < 4} ⟹ S = (3, 4)',
            hint: 'Risolvi ogni disequazione separatamente, poi interseca.'
          }
        ],
        xp: 20
      }
    ]
  },
  {
    id: 'unit-4',
    title: 'Polinomi',
    description: 'Algebra dei polinomi e fattorizzazione',
    color: 'bg-duo-yellow',
    icon: '🧮',
    lessons: [
      {
        id: 'lesson-4-1',
        title: 'Definizione e Operazioni',
        description: 'Struttura algebrica dei polinomi',
        theory: [
          'DEFINIZIONE: Un polinomio in una variabile x a coefficienti in ℝ è un\'espressione della forma:',
          'P(x) = aₙxⁿ + aₙ₋₁xⁿ⁻¹ + ... + a₁x + a₀',
          'dove aᵢ ∈ ℝ sono i coefficienti e n ∈ ℕ',
          'DEFINIZIONE: Il grado di P(x) è deg(P) = max{i | aᵢ ≠ 0}',
          'DEFINIZIONE: P(x) è monico se il coefficiente direttivo aₙ = 1',
          'OPERAZIONI:',
          'Somma: (P + Q)(x) = P(x) + Q(x)',
          'Prodotto: (P · Q)(x) = P(x) · Q(x)',
          'ℝ[x] con queste operazioni forma un anello commutativo unitario'
        ],
        theorems: [
          'TEOREMA: deg(P + Q) ≤ max{deg(P), deg(Q)}',
          'TEOREMA: deg(P · Q) = deg(P) + deg(Q) se P, Q ≠ 0',
          'DIMOSTRAZIONE: Se P(x) = aₙxⁿ con aₙ ≠ 0 e Q(x) = bₘxᵐ con bₘ ≠ 0,',
          'allora il termine di grado massimo in P·Q è aₙbₘxⁿ⁺ᵐ con aₙbₘ ≠ 0',
          'TEOREMA (Principio di identità): P(x) = Q(x) ∀x ∈ ℝ ⟺ i coefficienti corrispondenti sono uguali'
        ],
        examples: [
          'Es. 1: P(x) = 3x² - 2x + 1, deg(P) = 2',
          'Es. 2: (x² + 2x) + (x² - x + 3) = 2x² + x + 3',
          'Es. 3: (x + 1)(x - 2) = x² - 2x + x - 2 = x² - x - 2',
          'Es. 4: deg(x³ + 1) + deg(x² - 1) = 3 + 2 = 5 = deg((x³+1)(x²-1))'
        ],
        exercises: [
          {
            id: 'ex-4-1-1',
            type: 'input',
            question: 'Qual è il grado di P(x) = 5x⁴ - 3x² + 7?',
            correctAnswer: '4',
            explanation: 'Il grado è l\'esponente massimo della variabile, che è 4.',
            hint: 'Cerca l\'esponente più grande.'
          },
          {
            id: 'ex-4-1-2',
            type: 'multiple-choice',
            question: 'Se deg(P) = 3 e deg(Q) = 5, quanto vale deg(P · Q)?',
            options: ['8', '15', '2', '3'],
            correctAnswer: '8',
            explanation: 'Per il teorema: deg(P · Q) = deg(P) + deg(Q) = 3 + 5 = 8',
            hint: 'Usa il teorema sul grado del prodotto.'
          },
          {
            id: 'ex-4-1-3',
            type: 'input',
            question: 'Calcola: (x + 2)(x - 3). Qual è il coefficiente di x?',
            correctAnswer: '-1',
            explanation: '(x + 2)(x - 3) = x² - 3x + 2x - 6 = x² - x - 6. Coefficiente di x: -1',
            hint: 'Moltiplica termine a termine.'
          }
        ],
        xp: 15
      },
      {
        id: 'lesson-4-2',
        title: 'Divisione Euclidea',
        description: 'Teorema della divisione e algoritmo',
        theory: [
          'TEOREMA (Divisione Euclidea): Dati P(x), D(x) ∈ ℝ[x] con D(x) ≠ 0,',
          '∃! Q(x), R(x) ∈ ℝ[x] tali che:',
          'P(x) = D(x) · Q(x) + R(x)',
          'con deg(R) < deg(D) oppure R(x) = 0',
          'Q(x) è il quoziente, R(x) è il resto',
          'DEFINIZIONE: P(x) è divisibile per D(x) ⟺ R(x) = 0',
          'Notazione: D(x) | P(x) significa "D divide P"'
        ],
        theorems: [
          'TEOREMA (Ruffini): P(x) diviso per (x - a) dà resto R = P(a)',
          'DIMOSTRAZIONE: P(x) = (x - a)Q(x) + R con deg(R) < 1, quindi R ∈ ℝ',
          'Valutando in x = a: P(a) = (a - a)Q(a) + R = R',
          'COROLLARIO: (x - a) | P(x) ⟺ P(a) = 0',
          'DEFINIZIONE: a ∈ ℝ è una radice di P(x) se P(a) = 0',
          'TEOREMA: Se a è radice di P(x), allora P(x) = (x - a)Q(x) per qualche Q(x)'
        ],
        examples: [
          'Es. 1: x³ - 1 = (x - 1)(x² + x + 1) + 0. Resto = 0, quindi (x-1) | (x³-1)',
          'Es. 2: x² + 3x + 5 diviso per (x - 1): P(1) = 1 + 3 + 5 = 9 è il resto',
          'Es. 3: x³ - 8 diviso per (x - 2): P(2) = 8 - 8 = 0. Quindi (x-2) | (x³-8)',
          'Es. 4: (x⁴ - 1) = (x - 1)(x³ + x² + x + 1)'
        ],
        exercises: [
          {
            id: 'ex-4-2-1',
            type: 'input',
            question: 'Calcola il resto della divisione di P(x) = x² - 5x + 7 per (x - 2):',
            correctAnswer: '1',
            explanation: 'Per Ruffini: R = P(2) = 4 - 10 + 7 = 1',
            hint: 'Usa il teorema di Ruffini.'
          },
          {
            id: 'ex-4-2-2',
            type: 'true-false',
            question: '(x - 3) divide x² - 9',
            correctAnswer: 'true',
            explanation: 'P(3) = 9 - 9 = 0, quindi per il corollario di Ruffini, (x-3) | P(x)',
            hint: 'Verifica se 3 è una radice.'
          },
          {
            id: 'ex-4-2-3',
            type: 'multiple-choice',
            question: 'Se P(x) = D(x)Q(x) + 5 e deg(D) = 2, quale affermazione è VERA?',
            options: [
              'D(x) divide P(x)',
              'Il resto è 5',
              'deg(R) = 2',
              'P(x) è divisibile per D(x)'
            ],
            correctAnswer: 'Il resto è 5',
            explanation: 'Il resto della divisione è R(x) = 5',
            hint: 'Confronta con la forma P(x) = D(x)Q(x) + R(x)'
          }
        ],
        xp: 20
      },
      {
        id: 'lesson-4-3',
        title: 'Fattorizzazione',
        description: 'Prodotti notevoli e scomposizione',
        theory: [
          'PRODOTTI NOTEVOLI:',
          '1. (a + b)² = a² + 2ab + b²',
          '2. (a - b)² = a² - 2ab + b²',
          '3. (a + b)(a - b) = a² - b² (differenza di quadrati)',
          '4. (a + b)³ = a³ + 3a²b + 3ab² + b³',
          '5. (a - b)³ = a³ - 3a²b + 3ab² - b³',
          '6. a³ + b³ = (a + b)(a² - ab + b²) (somma di cubi)',
          '7. a³ - b³ = (a - b)(a² + ab + b²) (differenza di cubi)',
          'DEFINIZIONE: Fattorizzare un polinomio significa scriverlo come prodotto di polinomi di grado minore'
        ],
        theorems: [
          'TEOREMA: Ogni polinomio di grado n ha al più n radici reali (contate con molteplicità)',
          'TEOREMA (Fattorizzazione): Se P(x) ha grado n e radici r₁, r₂, ..., rₙ, allora:',
          'P(x) = aₙ(x - r₁)(x - r₂)...(x - rₙ) dove aₙ è il coefficiente direttivo',
          'TEOREMA FONDAMENTALE DELL\'ALGEBRA: Ogni polinomio di grado n ≥ 1 ha esattamente n radici complesse',
          'DEFINIZIONE: Un polinomio è irriducibile su ℝ se non può essere fattorizzato in ℝ[x]'
        ],
        examples: [
          'Es. 1: x² - 9 = (x - 3)(x + 3)',
          'Es. 2: x² + 6x + 9 = (x + 3)²',
          'Es. 3: x³ - 27 = (x - 3)(x² + 3x + 9)',
          'Es. 4: x² - 5x + 6 = (x - 2)(x - 3)',
          'Es. 5: 2x² - 8 = 2(x² - 4) = 2(x - 2)(x + 2)'
        ],
        exercises: [
          {
            id: 'ex-4-3-1',
            type: 'multiple-choice',
            question: 'Fattorizza: x² - 16',
            options: ['(x - 4)²', '(x + 4)²', '(x - 4)(x + 4)', '(x - 8)(x + 8)'],
            correctAnswer: '(x - 4)(x + 4)',
            explanation: 'Differenza di quadrati: x² - 16 = x² - 4² = (x - 4)(x + 4)',
            hint: 'Usa la formula a² - b²'
          },
          {
            id: 'ex-4-3-2',
            type: 'multiple-choice',
            question: 'Quale prodotto notevole rappresenta x² + 10x + 25?',
            options: ['(x + 5)²', '(x - 5)²', '(x + 5)(x - 5)', '(x + 10)²'],
            correctAnswer: '(x + 5)²',
            explanation: 'x² + 10x + 25 = x² + 2·5·x + 5² = (x + 5)²',
            hint: 'Cerca il quadrato di un binomio.'
          },
          {
            id: 'ex-4-3-3',
            type: 'input',
            question: 'Fattorizza x³ - 8. Quanti fattori lineari ha in ℝ?',
            correctAnswer: '1',
            explanation: 'x³ - 8 = (x - 2)(x² + 2x + 4). Solo (x - 2) è lineare in ℝ',
            hint: 'Usa la differenza di cubi. x² + 2x + 4 non ha radici reali.'
          }
        ],
        xp: 20
      }
    ]
  },
  {
    id: 'unit-5',
    title: 'Equazioni di Secondo Grado',
    description: 'Teoria completa delle equazioni quadratiche',
    color: 'bg-duo-red',
    icon: '🎯',
    lessons: [
      {
        id: 'lesson-5-1',
        title: 'Formula Risolutiva',
        description: 'Derivazione e applicazione della formula quadratica',
        theory: [
          'DEFINIZIONE: Un\'equazione di secondo grado è della forma:',
          'ax² + bx + c = 0, con a ≠ 0',
          'TEOREMA (Formula Risolutiva): Le soluzioni sono:',
          'x = (-b ± √Δ) / (2a)',
          'dove Δ = b² - 4ac è il discriminante',
          'DIMOSTRAZIONE (Completamento del quadrato):',
          'ax² + bx + c = 0',
          'x² + (b/a)x + c/a = 0',
          'x² + (b/a)x = -c/a',
          '(x + b/(2a))² - b²/(4a²) = -c/a',
          '(x + b/(2a))² = b²/(4a²) - c/a = (b² - 4ac)/(4a²) = Δ/(4a²)',
          'x + b/(2a) = ± √(Δ/(4a²)) = ± √Δ/(2a)',
          'x = -b/(2a) ± √Δ/(2a) = (-b ± √Δ)/(2a)'
        ],
        theorems: [
          'TEOREMA (Natura delle Soluzioni):',
          '1. Δ > 0 ⟹ due soluzioni reali distinte',
          '2. Δ = 0 ⟹ una soluzione reale doppia (x = -b/(2a))',
          '3. Δ < 0 ⟹ nessuna soluzione reale (due soluzioni complesse coniugate)',
          'DIMOSTRAZIONE: Dalla formula risolutiva, l\'esistenza di soluzioni reali dipende da √Δ ∈ ℝ ⟺ Δ ≥ 0'
        ],
        examples: [
          'Es. 1: x² - 5x + 6 = 0. Δ = 25 - 24 = 1 > 0. x = (5 ± 1)/2 = 3, 2',
          'Es. 2: x² - 4x + 4 = 0. Δ = 16 - 16 = 0. x = 4/2 = 2 (doppia)',
          'Es. 3: x² + x + 1 = 0. Δ = 1 - 4 = -3 < 0. Nessuna soluzione reale',
          'Es. 4: 2x² - 3x - 2 = 0. Δ = 9 + 16 = 25. x = (3 ± 5)/4 = 2, -1/2'
        ],
        exercises: [
          {
            id: 'ex-5-1-1',
            type: 'input',
            question: 'Risolvi x² - 7x + 12 = 0. Somma delle soluzioni:',
            correctAnswer: '7',
            explanation: 'Δ = 49 - 48 = 1. x = (7 ± 1)/2 = 4, 3. Somma: 4 + 3 = 7',
            hint: 'Usa la formula risolutiva.'
          },
          {
            id: 'ex-5-1-2',
            type: 'multiple-choice',
            question: 'Per quale valore di k l\'equazione x² + 4x + k = 0 ha una soluzione doppia?',
            options: ['k = 4', 'k = -4', 'k = 2', 'k = 16'],
            correctAnswer: 'k = 4',
            explanation: 'Per soluzione doppia: Δ = 0 ⟹ 16 - 4k = 0 ⟹ k = 4',
            hint: 'Imponi Δ = 0'
          },
          {
            id: 'ex-5-1-3',
            type: 'true-false',
            question: 'Se Δ < 0, l\'equazione ax² + bx + c = 0 ha due soluzioni complesse coniugate.',
            correctAnswer: 'true',
            explanation: 'Per il teorema fondamentale dell\'algebra, le radici complesse di polinomi a coefficienti reali vengono sempre in coppie coniugate.',
            hint: 'Pensa al teorema fondamentale dell\'algebra.'
          }
        ],
        xp: 20
      },
      {
        id: 'lesson-5-2',
        title: 'Relazioni di Viète',
        description: 'Somma e prodotto delle radici',
        theory: [
          'TEOREMA (Relazioni di Viète): Data ax² + bx + c = 0 con radici x₁, x₂:',
          'x₁ + x₂ = -b/a (somma delle radici)',
          'x₁ · x₂ = c/a (prodotto delle radici)',
          'DIMOSTRAZIONE: Da x₁ = (-b + √Δ)/(2a) e x₂ = (-b - √Δ)/(2a):',
          'x₁ + x₂ = (-b + √Δ)/(2a) + (-b - √Δ)/(2a) = -2b/(2a) = -b/a',
          'x₁ · x₂ = [(-b + √Δ)/(2a)] · [(-b - √Δ)/(2a)]',
          '       = [(-b)² - (√Δ)²]/(4a²)',
          '       = [b² - (b² - 4ac)]/(4a²)',
          '       = 4ac/(4a²) = c/a',
          'FORMA FATTORIZZATA: ax² + bx + c = a(x - x₁)(x - x₂)'
        ],
        theorems: [
          'TEOREMA: Se x₁ e x₂ sono le radici di x² + px + q = 0, allora:',
          'x₁ + x₂ = -p e x₁x₂ = q',
          'TEOREMA INVERSO: Date due numeri α e β, esiste un\'equazione di secondo grado che li ha come radici:',
          'x² - (α + β)x + αβ = 0',
          'COROLLARIO: Le radici hanno segni concordi ⟺ c/a > 0',
          'Le radici hanno segni discordi ⟺ c/a < 0'
        ],
        examples: [
          'Es. 1: x² - 5x + 6 = 0. S = 5, P = 6. Radici: 2, 3 (infatti 2+3=5, 2·3=6)',
          'Es. 2: Trova l\'eq. con radici 4 e -1: x² - 3x - 4 = 0',
          'Es. 3: 2x² + 6x - 8 = 0. S = -6/2 = -3, P = -8/2 = -4',
          'Es. 4: Se x₁ = 3 e x₁x₂ = 12, allora x₂ = 4'
        ],
        exercises: [
          {
            id: 'ex-5-2-1',
            type: 'input',
            question: 'Data x² - 8x + 15 = 0, calcola il prodotto delle radici:',
            correctAnswer: '15',
            explanation: 'Per Viète: x₁x₂ = c/a = 15/1 = 15',
            hint: 'Usa la formula x₁x₂ = c/a'
          },
          {
            id: 'ex-5-2-2',
            type: 'input',
            question: 'Scrivi l\'equazione con radici 5 e 2. Coefficiente di x:',
            correctAnswer: '-7',
            explanation: 'x² - (5+2)x + 5·2 = 0 ⟹ x² - 7x + 10 = 0. Coeff. di x: -7',
            hint: 'Usa x² - (somma)x + (prodotto) = 0'
          },
          {
            id: 'ex-5-2-3',
            type: 'true-false',
            question: 'Se il prodotto delle radici è negativo, allora le radici hanno segni discordi.',
            correctAnswer: 'true',
            explanation: 'Se x₁x₂ < 0, necessariamente una radice è positiva e l\'altra negativa.',
            hint: 'Quando il prodotto di due numeri è negativo?'
          }
        ],
        xp: 20
      },
      {
        id: 'lesson-5-3',
        title: 'Equazioni Parametriche',
        description: 'Discussione parametrica completa',
        theory: [
          'FORMA GENERALE: ax² + bx + c = 0 dove a, b, c possono dipendere da parametri',
          'PROCEDIMENTO DI DISCUSSIONE:',
          '1. Imporre a ≠ 0 per avere un\'equazione di secondo grado',
          '2. Se a = 0, discutere l\'equazione lineare risultante',
          '3. Se a ≠ 0, calcolare Δ in funzione del parametro',
          '4. Studiare il segno di Δ per determinare la natura delle soluzioni',
          '5. Scrivere le soluzioni in funzione del parametro',
          'CASI SPECIALI:',
          '• Condizioni su somma/prodotto delle radici',
          '• Radici coincidenti (Δ = 0)',
          '• Radici opposte (S = 0)',
          '• Radici reciproche (P = 1)'
        ],
        theorems: [
          'TEOREMA: L\'equazione kx² + (k-1)x + 1 = 0 ha:',
          '• Se k = 0: eq. lineare -x + 1 = 0 ⟹ x = 1',
          '• Se k ≠ 0: Δ = (k-1)² - 4k = k² - 6k + 1',
          'TEOREMA: Per avere due radici reali distinte in (k+1)x² - 2kx + (k-1) = 0:',
          'Deve essere k + 1 ≠ 0 e Δ > 0',
          'TEOREMA: Se le radici sono opposte, allora b = 0',
          'DIMOSTRAZIONE: x₁ + x₂ = 0 ⟹ -b/a = 0 ⟹ b = 0'
        ],
        examples: [
          'Es. 1: (m-2)x² + 3x - 1 = 0. Se m = 2: 3x - 1 = 0 ⟹ x = 1/3',
          'Es. 2: kx² - 2x + k = 0. Per Δ = 0: 4 - 4k² = 0 ⟹ k = ±1',
          'Es. 3: x² + mx + 4 = 0 con radici opposte: m = 0',
          'Es. 4: Per radici reciproche in x² + 3x + k = 0: k = 1'
        ],
        exercises: [
          {
            id: 'ex-5-3-1',
            type: 'input',
            question: 'Per quale valore di k l\'eq. kx² + 2x + 1 = 0 ha Δ = 0?',
            correctAnswer: '1',
            explanation: 'Δ = 4 - 4k = 0 ⟹ k = 1',
            hint: 'Imponi b² - 4ac = 0'
          },
          {
            id: 'ex-5-3-2',
            type: 'multiple-choice',
            question: 'Data x² + mx + 9 = 0 con radici opposte, quanto vale m?',
            options: ['m = 0', 'm = 9', 'm = 3', 'm = -3'],
            correctAnswer: 'm = 0',
            explanation: 'Radici opposte ⟹ x₁ + x₂ = 0 ⟹ -m = 0 ⟹ m = 0',
            hint: 'Usa la condizione sulla somma.'
          },
          {
            id: 'ex-5-3-3',
            type: 'true-false',
            question: 'L\'equazione (a-1)x² + 2x + 1 = 0 con a = 1 diventa un\'equazione lineare.',
            correctAnswer: 'true',
            explanation: 'Per a = 1: 0x² + 2x + 1 = 0 ⟹ 2x + 1 = 0 (lineare)',
            hint: 'Cosa succede quando il coefficiente di x² è zero?'
          }
        ],
        xp: 25
      }
    ]
  },
  {
    id: 'unit-6',
    title: 'Sistemi di Equazioni',
    description: 'Sistemi lineari e metodi di risoluzione',
    color: 'bg-gradient-to-r from-duo-green to-duo-blue',
    icon: '🔗',
    lessons: [
      {
        id: 'lesson-6-1',
        title: 'Sistemi Lineari 2×2',
        description: 'Metodi di sostituzione, confronto, riduzione',
        theory: [
          'DEFINIZIONE: Un sistema lineare 2×2 ha la forma:',
          '{a₁x + b₁y = c₁',
          '{a₂x + b₂y = c₂',
          'dove aᵢ, bᵢ, cᵢ ∈ ℝ sono coefficienti noti e x, y sono le incognite',
          'METODI DI RISOLUZIONE:',
          '1. SOSTITUZIONE: Ricavare una variabile e sostituire nell\'altra equazione',
          '2. CONFRONTO: Ricavare la stessa variabile da entrambe le equazioni e uguagliare',
          '3. RIDUZIONE: Combinare linearmente le equazioni per eliminare una variabile',
          '4. CRAMER: Usare i determinanti (metodo matriciale)'
        ],
        theorems: [
          'TEOREMA (Classificazione dei Sistemi):',
          'Sia D = a₁b₂ - a₂b₁ il determinante dei coefficienti',
          '1. D ≠ 0 ⟹ Sistema determinato (unica soluzione)',
          '2. D = 0 e sistema compatibile ⟹ Sistema indeterminato (∞ soluzioni)',
          '3. D = 0 e sistema incompatibile ⟹ Sistema impossibile (nessuna soluzione)',
          'TEOREMA DI CRAMER: Se D ≠ 0, le soluzioni sono:',
          'x = Dₓ/D, y = Dᵧ/D',
          'dove Dₓ = c₁b₂ - c₂b₁ e Dᵧ = a₁c₂ - a₂c₁'
        ],
        examples: [
          'Es. 1: {x + y = 5, x - y = 1}. Sommando: 2x = 6 ⟹ x = 3, y = 2',
          'Es. 2: {2x + y = 7, x + y = 4}. Sottraendo: x = 3, y = 1',
          'Es. 3: {x + y = 3, 2x + 2y = 6}. D = 0, sistema indeterminato',
          'Es. 4: {x + y = 1, 2x + 2y = 5}. D = 0, sistema impossibile'
        ],
        exercises: [
          {
            id: 'ex-6-1-1',
            type: 'input',
            question: 'Risolvi {x + y = 8, x - y = 2}. Valore di x:',
            correctAnswer: '5',
            explanation: 'Sommando le due eq.: 2x = 10 ⟹ x = 5',
            hint: 'Prova il metodo di riduzione.'
          },
          {
            id: 'ex-6-1-2',
            type: 'multiple-choice',
            question: 'Il sistema {x + 2y = 3, 2x + 4y = 6} è:',
            options: ['Determinato', 'Impossibile', 'Indeterminato', 'Non lineare'],
            correctAnswer: 'Indeterminato',
            explanation: 'D = 4 - 4 = 0 e la seconda eq. è multipla della prima',
            hint: 'Calcola il determinante.'
          },
          {
            id: 'ex-6-1-3',
            type: 'input',
            question: 'Risolvi {2x + y = 9, x + y = 5}. Valore di y:',
            correctAnswer: '1',
            explanation: 'Sottraendo: x = 4. Sostituendo: 4 + y = 5 ⟹ y = 1',
            hint: 'Sottrai le equazioni per eliminare y.'
          }
        ],
        xp: 20
      },
      {
        id: 'lesson-6-2',
        title: 'Sistemi con Parametri',
        description: 'Discussione parametrica dei sistemi',
        theory: [
          'FORMA GENERALE: I coefficienti dipendono da un parametro k',
          '{a₁(k)x + b₁(k)y = c₁(k)',
          '{a₂(k)x + b₂(k)y = c₂(k)',
          'PROCEDIMENTO:',
          '1. Calcolare D(k) = a₁b₂ - a₂b₁',
          '2. Trovare i valori di k per cui D(k) = 0',
          '3. Per k tale che D(k) ≠ 0: sistema determinato',
          '4. Per k tale che D(k) = 0: verificare compatibilità',
          'CASI SPECIALI:',
          '• Soluzioni coincidenti con un punto dato',
          '• Condizioni su somma/prodotto delle soluzioni'
        ],
        theorems: [
          'TEOREMA: Il sistema parametrico ha:',
          '• Soluzione unica per quasi tutti i valori del parametro (tranne un numero finito)',
          '• Per i valori critici del parametro, può essere impossibile o indeterminato',
          'CRITERIO DI COMPATIBILITÀ: Se D = 0, il sistema è compatibile ⟺',
          'Le tre equazioni ottenute sono proporzionali:',
          'a₁/a₂ = b₁/b₂ = c₁/c₂'
        ],
        examples: [
          'Es. 1: {kx + y = 2, x + ky = 2}. D = k² - 1',
          '  k ≠ ±1: det., k = 1: ind., k = -1: imp.',
          'Es. 2: {(m-1)x + y = 3, x + y = 2}. D = m - 2',
          '  m ≠ 2: det. con x = 1/(m-2), m = 2: imp.',
          'Es. 3: {hx + 2y = 4, 2x + hy = h}. D = h² - 4',
          '  h ≠ ±2: determinato'
        ],
        exercises: [
          {
            id: 'ex-6-2-1',
            type: 'input',
            question: 'Per quale valore di k il sistema {kx + y = 1, x + y = 1} è indeterminato?',
            correctAnswer: '1',
            explanation: 'D = k - 1 = 0 ⟹ k = 1. Verificando: entrambe le eq. diventano x + y = 1',
            hint: 'Imponi D = 0 e verifica la compatibilità.'
          },
          {
            id: 'ex-6-2-2',
            type: 'multiple-choice',
            question: 'Il sistema {mx + y = 2, x + my = 2} con m = -1 è:',
            options: ['Determinato', 'Indeterminato', 'Impossibile', 'Dipende dal termine noto'],
            correctAnswer: 'Impossibile',
            explanation: 'Per m = -1: D = 1 - 1 = 0. Le eq. diventano: -x + y = 2 e x - y = 2 (incompatibili)',
            hint: 'Sostituisci m = -1 e controlla.'
          },
          {
            id: 'ex-6-2-3',
            type: 'true-false',
            question: 'Un sistema lineare 2×2 può avere esattamente 2 soluzioni.',
            correctAnswer: 'false',
            explanation: 'Un sistema lineare ha 0, 1 o infinite soluzioni, mai un numero finito > 1',
            hint: 'Quante soluzioni può avere geometricamente l\'intersezione di due rette?'
          }
        ],
        xp: 25
      }
    ]
  }
];
