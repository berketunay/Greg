import { Mood, ToolId } from './types';

export interface Episode {
  id: string;
  title: string;
  pose: Mood;
  triggers: (ToolId | 'any')[];
  situation: string;
  a: { label: string; reply: string };
  b: { label: string; reply: string };
  consequence: string;
}

// 12 short comedy episodes. Each reads in under 30 seconds. Choices only flavor Greg's personality.
export const EPISODES: Episode[] = [
  {
    id: 'business', title: 'Greg Started a Business', pose: 'overconfident', triggers: ['focus', 'any'],
    situation: 'After your focus session, Greg decided to create a company. He has no product, no customers and no business plan. But he has already called himself CEO.',
    a: { label: 'Greg, maybe find a job first.', reply: '"A job is just a business with a boss. I am skipping the boss." (He writes it down anyway.)' },
    b: { label: "I'm proud of you, bro.", reply: '"Wait, really? Nobody has ever said that to a CEO before." He needs a minute.' },
    consequence: 'Greg now carries a laminated business card that says "Founder & Thinker".',
  },
  {
    id: 'influencer', title: 'Greg Became a Financial Influencer', pose: 'overconfident', triggers: ['piggy', 'any'],
    situation: 'Greg saw you save a little and filmed a 9-part series called "How I Beat Money". He has saved the same amount as a vending-machine coin.',
    a: { label: 'Maybe teach after you have a plan.', reply: '"Plans are for people who can not improvise." He opens a spreadsheet and gets lost in it.' },
    b: { label: 'Sub count?', reply: '"Four. Three are me." He is thrilled anyway.' },
    consequence: 'His first piece of advice: "Buy less. Nap more." It is, annoyingly, fine.',
  },
  {
    id: 'meditation', title: 'Greg Discovered Meditation', pose: 'relaxed', triggers: ['breathe', 'any'],
    situation: 'Greg sat very still for 40 seconds and now calls himself a monk. He is wearing a bedsheet as a robe.',
    a: { label: 'Monks usually do the dishes.', reply: '"The dishes are a state of mind." He leaves them in that state.' },
    b: { label: 'Teach me, sensei.', reply: '"Step one: stop talking." He lasts 4 seconds.' },
    consequence: 'The plant seems slightly more upright. Coincidence. Probably.',
  },
  {
    id: 'clean', title: 'Greg Attempted to Clean', pose: 'focused', triggers: ['focus', 'bed', 'any'],
    situation: 'Greg picked up one sock, held it like a trophy, and announced the apartment is "basically spotless".',
    a: { label: 'There is more than one sock.', reply: '"The other 40 are called atmosphere."' },
    b: { label: 'One sock is a start.', reply: '"EXACTLY. Thank you. Someone gets it." He picks up a second sock out of pride.' },
    consequence: 'The corner by the couch is visibly clearer. Greg claims credit for the entire room.',
  },
  {
    id: 'tiktok', title: 'Greg Lost Access to TikTok', pose: 'angry', triggers: ['phone', 'any'],
    situation: 'Greg is holding a phone that will not open his favorite apps. He is arguing with it as if it were a landlord.',
    a: { label: 'The phone is not a landlord.', reply: '"Everything is a landlord if you are brave enough." He puts the phone down. Sulking begins.' },
    b: { label: 'Want to look out the window?', reply: '"There are PEOPLE out there. Moving around. Why." He watches a pigeon for 20 minutes.' },
    consequence: 'Greg has discovered that the sky changes colors. He is mad about it.',
  },
  {
    id: 'philosopher', title: 'Greg Became a Philosopher', pose: 'bored', triggers: ['notebook', 'any'],
    situation: 'After reading two pages of something, Greg now speaks only in questions. "What is a couch, really?"',
    a: { label: 'A couch is a couch, Greg.', reply: '"Typical. Surface-level thinking." He is quietly impressed with himself.' },
    b: { label: 'What IS a couch, really?', reply: '"A DIFFERENT PERSPECTIVE ON THE FLOOR." He cries a little.' },
    consequence: 'He has written a quote on the wall in marker: "Naps are the opposite of war."',
  },
  {
    id: 'sleep', title: 'Greg Declared Himself a Sleep Expert', pose: 'sleepy', triggers: ['bed', 'any'],
    situation: 'Greg has now slept on schedule once and is giving seminars to the plant. Topic: "Dreams and Beyond".',
    a: { label: 'The plant already sleeps well.', reply: '"The plant is not applying the strategies." He keeps teaching anyway.' },
    b: { label: 'Do you take questions?', reply: '"Only about me." He pulls a chair up for you.' },
    consequence: 'Greg now insists on "pillow alignment". It is oddly effective.',
  },
  {
    id: 'contract', title: 'Greg Negotiated a Phone Contract', pose: 'negotiating', triggers: ['phone', 'any'],
    situation: 'Greg wants a deal: 5 minutes of scrolling per 25 minutes of life. He has drawn up terms on a napkin.',
    a: { label: 'Counter-offer: 3 minutes.', reply: '"You drive a hard bargain." He signs with a drawn heart.' },
    b: { label: 'Fine, I accept the napkin.', reply: '"Pleasure doing business." He hands you a corner of the napkin.' },
    consequence: 'The napkin is stuck on the fridge. It is legally meaningless and emotionally important.',
  },
  {
    id: 'sock', title: 'Greg Found a Missing Sock', pose: 'proud', triggers: ['any'],
    situation: 'Greg found the sock he lost three months ago, behind the desk, next to the other sock he lost four months ago.',
    a: { label: 'Time to do laundry.', reply: '"Laundry is an emotional event. I need warning." He is not ready.' },
    b: { label: 'A reunion!', reply: '"The two of them are never leaving each other again." He means the socks.' },
    consequence: 'Two matching socks. Greg is wearing both. He is feeling like a new man.',
  },
  {
    id: 'podcast', title: 'Greg Started a Motivational Podcast', pose: 'overconfident', triggers: ['focus', 'breathe', 'any'],
    situation: 'Greg has launched "Wake Up Greg", a podcast with one guest and zero listeners. Episode 1: "Why Mondays Are My Fault".',
    a: { label: 'You need a topic.', reply: '"My topic is me. It is a big topic." He retakes the intro 14 times.' },
    b: { label: "I'll be your first listener.", reply: '"This is the best day of my career." He hugs the microphone.' },
    consequence: 'Greg is now very careful about how he sounds. You hear him practicing "good morning" in the bathroom.',
  },
  {
    id: 'plant', title: 'Greg Discovered a Forgotten Plant', pose: 'proud', triggers: ['breathe', 'any'],
    situation: 'Greg noticed the plant has been alive this whole time. He feels guilty and a bit scared of it.',
    a: { label: 'Maybe give it some water.', reply: '"Water. Right. Like a pet but greener." He fills a mug and over-waters generously.' },
    b: { label: 'It forgives you, Greg.', reply: '"It does?" He seems a little emotional. He names the plant Gerald.' },
    consequence: 'Gerald now has a leaf pointing up. It might be a thumbs-up.',
  },
  {
    id: 'holiday', title: 'Greg Declared an Official Holiday', pose: 'resting', triggers: ['bed', 'notebook', 'any'],
    situation: 'Greg has announced Roommate Appreciation Day. The agenda is: nap, snack, nap. You are the guest of honor.',
    a: { label: 'Can I skip the nap?', reply: '"Absolutely not. Attendance is mandatory." He hands you a pillow.' },
    b: { label: 'Count me in.', reply: '"Finally, someone with vision." He stretches out and pats the cushion.' },
    consequence: 'A tiny banner appears over the couch. It says HAPPY HOLIDAY in dubious spelling.',
  },
];

export function nextEpisode(kind: ToolId | 'rest', seenIds: string[]): string | null {
  const unseen = EPISODES.filter((e) => !seenIds.includes(e.id));
  if (!unseen.length) return null;
  const match = unseen.find((e) => (e.triggers as string[]).includes(kind));
  return (match ?? unseen[0]).id;
}

export const episodeById = (id: string | null | undefined) => EPISODES.find((e) => e.id === id) ?? null;
