import { Question, GenreInfo } from '../types';
import { MUSE_QUESTIONS } from './questions/muse';
import { GREENDAY_QUESTIONS } from './questions/greenday';
import { MCR_QUESTIONS } from './questions/mcr';
import { EMO_QUESTIONS } from './questions/emo';
import { POSTHARDCORE_QUESTIONS } from './questions/posthardcore';
import { LYRICS_QUESTIONS } from './questions/lyrics';
import { ALBUMSLORE_QUESTIONS } from './questions/albumslore';
import { BSIDES_QUESTIONS } from './questions/bsides';

export const GENRE_SPOTLIGHTS: GenreInfo[] = [
  {
    id: 'muse_mastery',
    title: 'Muse & Space Rock Anthems',
    subtitle: 'Matt Bellamy, Fuzz Factory & Cinematic Stadium Riffs',
    tagline: 'Origin of Symmetry, Absolution, Black Holes & Revelations, Wembley & Knights of Cydonia',
    icon: 'Zap',
    color: '#00D2FF',
    bgAccent: 'bg-[#00D2FF]/10 border-[#00D2FF]',
    badge: '🚀 Space Rock God',
    artists: [
      'Muse',
      'Matt Bellamy',
      'Chris Wolstenholme',
      'Dominic Howard',
      'The Jaded Hearts Club',
      'Biffy Clyro',
      'Royal Blood',
      'Queens of the Stone Age',
      'Placebo',
      'Radiohead',
    ],
  },
  {
    id: 'greenday_chronicles',
    title: 'Green Day & Punk Rock Royalty',
    subtitle: 'From 924 Gilman Street to American Idiot & Broadway',
    tagline: 'Dookie, Nimrod, American Idiot, 21st Century Breakdown & Billie Joe Armstrong Lore',
    icon: 'Flame',
    color: '#10B981',
    bgAccent: 'bg-[#10B981]/10 border-[#10B981]',
    badge: '💣 Idiot Nation',
    artists: [
      'Green Day',
      'Billie Joe Armstrong',
      'Mike Dirnt',
      'Tré Cool',
      'Foxboro Hot Tubs',
      'The Network',
      'Pinhead Gunpowder',
      'Blink-182',
      'Sum 41',
      'The Offspring',
    ],
  },
  {
    id: 'mcr_black_parade',
    title: 'My Chemical Romance & The Black Parade',
    subtitle: 'Helena, Three Cheers, The Black Parade & Killjoys',
    tagline: 'Gerard Way, Frank Iero, Ray Toro, Mikey Way & 2000s Theatrical Emo Royalty',
    icon: 'Crown',
    color: '#FF4B4B',
    bgAccent: 'bg-[#FF4B4B]/10 border-[#FF4B4B]',
    badge: '🖤 Killjoy Legend',
    artists: [
      'My Chemical Romance',
      'Gerard Way',
      'Frank Iero',
      'Ray Toro',
      'Mikey Way',
      'Leathermouth',
      'L.S. Dunes',
      'The Used',
      'AFI',
      'Alkaline Trio',
    ],
  },
  {
    id: 'noughties_emo_anthems',
    title: 'Noughties Emo Classics (2000-2009)',
    subtitle: 'Side-Swept Bangs, Skinny Jeans, Myspace & Screaming Choruses',
    tagline: 'Fall Out Boy, Paramore, Panic! At The Disco, Jimmy Eat World, Taking Back Sunday',
    icon: 'Heart',
    color: '#EC4899',
    bgAccent: 'bg-[#EC4899]/10 border-[#EC4899]',
    badge: '💔 Rawr xD Emo Royalty',
    artists: [
      'Fall Out Boy',
      'Paramore',
      'Panic! At The Disco',
      'Jimmy Eat World',
      'Taking Back Sunday',
      'The Used',
      'Hawthorne Heights',
      'The All-American Rejects',
      'Dashboard Confessional',
      'Brand New',
    ],
  },
  {
    id: 'post_hardcore_pop_punk',
    title: '2000s Pop-Punk & Post-Hardcore',
    subtitle: 'Warped Tour, Breakdown Riffs & Dual Vocalists',
    tagline: 'Funeral for a Friend, Alexisonfire, Underoath, Silverstein, Simple Plan, Good Charlotte',
    icon: 'Mic',
    color: '#FFE600',
    bgAccent: 'bg-[#FFE600]/20 border-[#FFE600]',
    badge: '⚡ Warped Tour Veteran',
    artists: [
      'Funeral for a Friend',
      'Alexisonfire',
      'Silverstein',
      'Underoath',
      'Senses Fail',
      'Simple Plan',
      'Good Charlotte',
      'Yellowcard',
      'New Found Glory',
      'Story of the Year',
    ],
  },
];

export const CATEGORIES_META = [
  { id: 'all', label: 'All Noughties Emo & Rock (160 Qs)', icon: 'Sparkles', desc: 'Complete mix of Muse, Green Day, MCR, Pop-Punk & Emo' },
  { id: 'muse_mastery', label: 'Muse Mastery & Space Rock (20 Qs)', icon: 'Zap', desc: 'Bellamy riffs, Plug In Baby, Knights of Cydonia, Absolution' },
  { id: 'greenday_chronicles', label: 'Green Day & Punk Opera (20 Qs)', icon: 'Flame', desc: 'American Idiot, Boulevard of Broken Dreams, Dookie & lore' },
  { id: 'mcr_black_parade', label: 'My Chemical Romance Vault (20 Qs)', icon: 'Crown', desc: 'The Black Parade, Three Cheers, Helena, Gerard Way & Killjoys' },
  { id: 'noughties_emo_anthems', label: 'Noughties Emo Anthems (25 Qs)', icon: 'Heart', desc: 'Fall Out Boy, Paramore, Panic!, Taking Back Sunday, Jimmy Eat World' },
  { id: 'post_hardcore_pop_punk', label: 'Post-Hardcore & Pop-Punk (25 Qs)', icon: 'Mic', desc: 'Funeral for a Friend, The Used, Yellowcard, Alexisonfire, Warped Tour' },
  { id: 'complete_the_lyric', label: 'Complete The Emo Lyric (20 Qs)', icon: 'Music', desc: 'Finish iconic lyrics from the greatest 2000s rock anthems' },
  { id: 'albums_and_lore', label: 'Albums, Concept Lore & Art (15 Qs)', icon: 'Disc', desc: 'Cover art secrets, concept storylines, tour trivia & Myspace era' },
  { id: 'b_sides_and_trivia', label: 'Deep Cuts & Secret B-Sides (15 Qs)', icon: 'ShieldAlert', desc: 'Rare B-sides, side projects, demo tapes & true superfan trivia' },
];

/**
 * Master questions database containing 160 curated questions
 */
export const QUESTIONS_DATABASE: Question[] = [
  ...MUSE_QUESTIONS,
  ...GREENDAY_QUESTIONS,
  ...MCR_QUESTIONS,
  ...EMO_QUESTIONS,
  ...POSTHARDCORE_QUESTIONS,
  ...LYRICS_QUESTIONS,
  ...ALBUMSLORE_QUESTIONS,
  ...BSIDES_QUESTIONS,
];

/**
 * Shuffles the 4 options of a single question and updates correctIndex accordingly.
 * Supports custom PRNG (e.g. Mulberry32) for deterministic daily challenges.
 */
export function shuffleQuestionOptions(
  question: Question,
  rng: () => number = Math.random
): Question {
  const rawOptions = [...question.options];
  const correctText = rawOptions[question.correctIndex] ?? rawOptions[0];

  const items = rawOptions.map((text, idx) => ({
    text,
    isCorrect: idx === question.correctIndex || text === correctText,
  }));

  // Fisher-Yates shuffle
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }

  const newOptions = items.map((item) => item.text);
  const newCorrectIndex = items.findIndex((item) => item.isCorrect);

  return {
    ...question,
    options: newOptions,
    correctIndex: newCorrectIndex >= 0 ? newCorrectIndex : 0,
  };
}

/**
 * Shuffles an array of questions AND shuffles each question's 4 options.
 */
export function shuffleQuestionsAndOptions(
  questions: Question[],
  rng: () => number = Math.random
): Question[] {
  const pool = [...questions];

  // Shuffle question order
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  // Shuffle each question's internal choices
  return pool.map((q) => shuffleQuestionOptions(q, rng));
}
