import {
  Smartphone, Monitor, Sprout, PiggyBank, BedDouble, NotebookPen,
  Armchair, Flame, Handshake, Hourglass, Glasses, Leaf, Moon, Award, Crown, Umbrella, Meh,
} from 'lucide-react-native';
import { Humor, Mood, ProfileId, Routine, Stage, ToolId } from './types';

export const STAGE_NAMES: Record<Stage, string> = {
  1: 'The Rot Era',
  2: 'The Reset Era',
  3: 'The Glow-Up Era',
};

export const STAGE_BLURB: Record<Stage, string> = {
  1: 'Dirty tank top. Pizza boxes. Total confidence.',
  2: 'Cleaner clothes, a tidier desk, still complaining.',
  3: 'Stylish, focused, convinced he is an international businessman.',
};

export const STAGE_OUTFIT: Record<Stage, string> = {
  1: 'Dirty tank top',
  2: 'Clean tank top',
  3: 'Blazer (he insists)',
};

export const TOOL_ORDER: ToolId[] = ['phone', 'focus', 'breathe', 'piggy', 'bed', 'notebook'];

export interface ToolMeta {
  id: ToolId;
  title: string;
  object: string;
  route: string;
  icon: any;
  states: [string, string, string];
  blurb: string;
  pin: { x: number; y: number };
  doneVerb: string;
}

export const TOOLS: Record<ToolId, ToolMeta> = {
  phone: {
    id: 'phone', title: 'Digital Detox', object: 'Smartphone', route: '/tools/phone', icon: Smartphone,
    states: ['Notification overload', 'Controlled', 'Intentional'],
    blurb: 'Block the apps Greg loves most.', pin: { x: 0.17, y: 0.76 }, doneVerb: 'Detox',
  },
  focus: {
    id: 'focus', title: 'Focus Mode', object: 'Desk', route: '/tools/focus', icon: Monitor,
    states: ['Chaotic', 'Organized', 'Upgraded'],
    blurb: 'A real timer. Greg pretends to work.', pin: { x: 0.84, y: 0.5 }, doneVerb: 'Focus',
  },
  breathe: {
    id: 'breathe', title: 'Breathing', object: 'Plant', route: '/tools/breathe', icon: Sprout,
    states: ['Wilted', 'Growing', 'Flowering'],
    blurb: 'One or three calm minutes.', pin: { x: 0.14, y: 0.4 }, doneVerb: 'Breathe',
  },
  piggy: {
    id: 'piggy', title: 'Financial Glow-Up', object: 'Piggy bank', route: '/tools/piggy', icon: PiggyBank,
    states: ['Empty', 'Building savings', 'Goal reached'],
    blurb: 'Save a little, or skip a purchase.', pin: { x: 0.85, y: 0.8 }, doneVerb: 'Save',
  },
  bed: {
    id: 'bed', title: 'Sleep Routine', object: 'Bed', route: '/tools/bed', icon: BedDouble,
    states: ['Messy', 'Organized', 'Peaceful'],
    blurb: 'A simple wind-down for Greg.', pin: { x: 0.5, y: 0.2 }, doneVerb: 'Wind down',
  },
  notebook: {
    id: 'notebook', title: 'Thought Dump', object: 'Notebook', route: '/tools/notebook', icon: NotebookPen,
    states: ['Unused', 'Regularly used', 'Personal collection'],
    blurb: 'A private line or two.', pin: { x: 0.2, y: 0.14 }, doneVerb: 'Write',
  },
};

export const DONE_MOOD: Record<ToolId, Mood> = {
  phone: 'proud', focus: 'overconfident', breathe: 'relaxed', piggy: 'overconfident', bed: 'sleepy', notebook: 'proud',
};

export const MOOD_META: Record<Mood, { label: string; icon: any }> = {
  lazy: { label: 'Lazy', icon: Armchair },
  scrolling: { label: 'Scrolling', icon: Smartphone },
  annoyed: { label: 'Annoyed', icon: Meh },
  angry: { label: 'Dramatically angry', icon: Flame },
  negotiating: { label: 'Negotiating', icon: Handshake },
  bored: { label: 'Bored', icon: Hourglass },
  focused: { label: 'Focused', icon: Glasses },
  relaxed: { label: 'Relaxed', icon: Leaf },
  sleepy: { label: 'Sleepy', icon: Moon },
  proud: { label: 'Secretly proud', icon: Award },
  overconfident: { label: 'Overconfident', icon: Crown },
  resting: { label: 'On holiday', icon: Umbrella },
};

export interface ProfileMeta {
  id: ProfileId;
  title: string;
  short: string;
  desc: string;
  tools: ToolId[];
}

export const PROFILES: Record<ProfileId, ProfileMeta> = {
  scroller: {
    id: 'scroller', title: 'The Professional Scroller', short: 'Scroller',
    desc: "He considers TikTok a career, hasn't cleaned his desk in weeks and believes sleep is optional.",
    tools: ['phone', 'bed', 'focus'],
  },
  procrastinator: {
    id: 'procrastinator', title: 'The Professional Procrastinator', short: 'Procrastinator',
    desc: 'A full-time excuse generator. Every plan starts on Monday. It is never Monday.',
    tools: ['focus', 'notebook', 'phone'],
  },
  overthinker: {
    id: 'overthinker', title: 'The Overthinker', short: 'Overthinker',
    desc: "He once analyzed a sandwich for three hours and still doesn't have a conclusion.",
    tools: ['breathe', 'notebook', 'bed'],
  },
  impulse: {
    id: 'impulse', title: 'The Impulse Buyer', short: 'Impulse Buyer',
    desc: 'Every unnecessary purchase is an "investment". He owns four ring lights and no ring.',
    tools: ['piggy', 'phone', 'focus'],
  },
  nightowl: {
    id: 'nightowl', title: 'The Night Owl', short: 'Night Owl',
    desc: 'Plays games at 4 AM and swears he is more productive at night. The evidence disagrees.',
    tools: ['bed', 'breathe', 'phone'],
  },
  slob: {
    id: 'slob', title: 'The Slob', short: 'Slob',
    desc: 'Lives in total chaos by choice and calls it "a system". He can find everything. Allegedly.',
    tools: ['focus', 'breathe', 'notebook'],
  },
};

export const PROFILE_ORDER: ProfileId[] = ['scroller', 'procrastinator', 'overthinker', 'impulse', 'nightowl', 'slob'];

export const GOALS: { id: string; label: string; tool: ToolId }[] = [
  { id: 'focus', label: 'Focus', tool: 'focus' },
  { id: 'screen', label: 'Less screen time', tool: 'phone' },
  { id: 'calm', label: 'Calmer mind', tool: 'breathe' },
  { id: 'money', label: 'Money habits', tool: 'piggy' },
  { id: 'sleep', label: 'Better sleep', tool: 'bed' },
  { id: 'home', label: 'Tidier home', tool: 'focus' },
];

export interface Option {
  label: string;
  w?: Partial<Record<ProfileId, number>>;
  goal?: string;
  humor?: Humor;
  routine?: Routine;
}
export interface Question {
  id: string;
  prompt: string;
  hint?: string;
  options: Option[];
}

export const QUESTIONS: Question[] = [
  {
    id: 'scroll',
    prompt: 'How long do you scroll when you meant to do something else?',
    options: [
      { label: 'A few minutes. I have willpower.' },
      { label: 'About an hour. Maybe two.', w: { scroller: 1 } },
      { label: 'Entire evenings disappear', w: { scroller: 3 } },
      { label: 'Time is a social construct', w: { scroller: 2, nightowl: 1 } },
    ],
  },
  {
    id: 'struggle',
    prompt: 'What do you struggle with most?',
    options: [
      { label: 'Starting things', w: { procrastinator: 3 } },
      { label: 'Putting my phone down', w: { scroller: 3 } },
      { label: 'Overthinking everything', w: { overthinker: 3 } },
      { label: 'Spending too easily', w: { impulse: 3 } },
      { label: 'Going to sleep', w: { nightowl: 3 } },
      { label: 'Keeping my space tidy', w: { slob: 3 } },
    ],
  },
  {
    id: 'evening',
    prompt: 'What does your typical evening look like?',
    options: [
      { label: 'Scrolling in bed, lights off', w: { scroller: 2, nightowl: 1 } },
      { label: 'Games or shows until 3 AM', w: { nightowl: 3 } },
      { label: 'Planning to start something. Tomorrow.', w: { procrastinator: 2, overthinker: 1 } },
      { label: 'Browsing online shops "just to look"', w: { impulse: 2 } },
      { label: 'Surrounded by cups and laundry', w: { slob: 3 } },
    ],
  },
  {
    id: 'regret',
    prompt: 'How often do you buy things you later regret?',
    options: [
      { label: 'Basically never' },
      { label: 'Once in a while', w: { impulse: 1 } },
      { label: 'More than I would like', w: { impulse: 2 } },
      { label: 'Tracking parcels is my cardio', w: { impulse: 3 } },
    ],
  },
  {
    id: 'goal',
    prompt: 'What would you most like to improve?',
    options: [
      { label: 'My focus', goal: 'focus', w: { procrastinator: 1 } },
      { label: 'My screen time', goal: 'screen', w: { scroller: 2 } },
      { label: 'My calm', goal: 'calm', w: { overthinker: 2 } },
      { label: 'My money habits', goal: 'money', w: { impulse: 2 } },
      { label: 'My sleep', goal: 'sleep', w: { nightowl: 2 } },
      { label: 'My home', goal: 'home', w: { slob: 2 } },
    ],
  },
  {
    id: 'routine',
    prompt: 'What kind of routine would actually fit your life?',
    options: [
      { label: 'Tiny. Five minutes, tops.', routine: 'tiny' },
      { label: 'Steady. A little every day.', routine: 'steady' },
      { label: 'Ambitious. Give me a challenge.', routine: 'ambitious' },
    ],
  },
  {
    id: 'humor',
    prompt: 'What kind of humor do you enjoy?',
    hint: 'Greg is only ever dramatic about himself. You can change this later.',
    options: [
      { label: 'Gentle. Warm and cozy.', humor: 'gentle' },
      { label: 'Sarcastic. Dry and quick.', humor: 'sarcastic' },
      { label: 'Chaotic. Turn it all the way up.', humor: 'chaotic' },
    ],
  },
];

export const APPS = ['TikTok', 'Instagram', 'YouTube', 'X', 'Reddit', 'Snapchat', 'Netflix', 'Games'];

export const PROMPTS = [
  'What is one small thing that went okay today?',
  'What is taking up space in your head right now?',
  'What would make tomorrow 5% easier?',
  'Who or what are you grateful for today?',
  'What did you avoid today, and why?',
  'Describe your day in one sentence.',
  'What would Greg complain about today?',
  'What is one thing you want to remember?',
  'What did your body ask for today?',
  'What is a tiny win you are overlooking?',
];

export const BEDTIMES = ['21:30', '22:00', '22:30', '23:00', '23:30', '00:00', '00:30'];
export const WIND_DOWN = ['Dim the lights', 'Phone away from the bed', 'Glass of water', 'Three slow breaths'];
