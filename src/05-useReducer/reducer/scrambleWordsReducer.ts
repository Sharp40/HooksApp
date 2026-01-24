export interface ScrambleWordsState {
    words: string[];
    currentWord: string;
    guess: string;
    scrambledWord: string;
    points: number;
    errorCounter: number;
    maxAllowErrors: number;
    skipCounter: number;
    maxSkips: number;
    isGameOver: boolean;
    totalWords: number;
}


export type ScrambleWordsAction = 
  | { type: 'SET_GUESS', payload: string }
  | { type: 'CHECK_ANSWER' }
  | { type: 'START_NEW_GAME', payload: ScrambleWordsState }
  | { type: 'SKIP_WORD' };

const GAME_WORDS = [
  'REACT',
  'JAVASCRIPT',
  'TYPESCRIPT',
  'HTML',
  'ANGULAR',
  'SOLID',
  'NODE',
  'VUEJS',
  'SVELTE',
  'EXPRESS',
  'MONGODB',
  'POSTGRES',
  'DOCKER',
  'KUBERNETES',
  'WEBPACK',
  'VITE',
  'TAILWIND',
];

// Esta función mezcla el arreglo para que siempre sea aleatorio
const shuffleArray = (array: string[]) => {
  return array.sort(() => Math.random() - 0.5);
};

// Esta función mezcla las letras de la palabra
const scrambleWord = (word: string = '') => {
  return word
    .split('')
    .sort(() => Math.random() - 0.5)
    .join('');
};

export const getInitialState = (): ScrambleWordsState => {
    const shuffleWords =  shuffleArray([...GAME_WORDS]);

    return {
        words: shuffleWords,
        currentWord: shuffleWords[0],
        guess: '',
        scrambledWord: scrambleWord(shuffleWords[0]),
        points: 0,
        errorCounter: 0,
        maxAllowErrors: 3,
        skipCounter: 0,
        maxSkips: 3,
        totalWords: shuffleWords.length,
        isGameOver: false
    }
};


export const scrambleWordsReducer = (
  state: ScrambleWordsState, 
  action: ScrambleWordsAction
) : ScrambleWordsState  => {
    
  switch (action.type) {
    
    case 'SET_GUESS': 
    return {
      ...state,
      guess: action.payload.trim().toUpperCase()
    };

    case 'CHECK_ANSWER': {
      if (state.currentWord === state.guess) {
        const newWords = state.words.slice(1);

        return {
          ...state,
          words: newWords,
          points: state.points + 1,
          guess: '',
          currentWord: newWords[0],
          scrambledWord: scrambleWord(newWords[0]),
        };
      }

      return {
        ...state,
        guess: '',
        errorCounter: state.errorCounter + 1,
        isGameOver: state.errorCounter + 1 >= state.maxAllowErrors,
      }
    };

    case 'SKIP_WORD': {
      if (state.skipCounter >= state.maxSkips) return state;
      
      const updatedWords = state.words.slice(1);

      return {
        ...state,
        skipCounter: state.skipCounter + 1,
        words: updatedWords,
        currentWord: updatedWords[0],
        scrambledWord: scrambleWord(updatedWords[0]),
        guess: ''
      };
    }

    case 'START_NEW_GAME': return action.payload;

    default: return state;
  }
};