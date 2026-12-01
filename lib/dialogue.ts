import { Humor } from './types';

// Local, rule-based dialogue. No network, no AI calls. Greg complains about HIS inconvenience only.
export const LINES = {
  phone_start: [
    'BRO. ARE YOU ACTUALLY SERIOUS RIGHT NOW?!',
    "YOU CAN'T DO THIS. I LIVE HERE.",
    "Just one more video. My lawyer said it's legal.",
    "Blocking TikTok? That's my entire résumé.",
    "Cool. Cool cool cool. I'll just stare at the wall like a medieval peasant.",
    'This is a hostile takeover of my thumbs.',
    'I had a very important video queued. Probably.',
    "Fine, block it. I'll go outside. Mentally.",
  ],
  phone_mid: [
    'I can hear my own thoughts. Disgusting.',
    'Is this what people did before the algorithm? Stared at things?',
    'My thumb keeps twitching. Send help. Or a feed.',
    'I just read the back of a shampoo bottle. Riveting.',
    'Silence is so loud. Who knew.',
    'I made eye contact with the plant. We do not speak.',
    'The wall has a crack shaped like Ohio. Fascinating.',
    "I'm not bored. I'm in a quiet era.",
  ],
  phone_done: [
    "Fine. Maybe that was good for me. Don't get used to it.",
    'I looked at a tree. Through a window. Elite behavior.',
    'Zero videos. I feel like a monk with legal issues.',
    "My thumbs are free. I don't know what to do with them.",
    'Okay, that was weirdly peaceful. Tell no one.',
    'We survived. Putting that on my CV.',
    "Don't look at me like that. I'm not proud. I'm slightly proud.",
    'I touched grass. Metaphorically. The grass was a rug.',
  ],
  phone_cancel: [
    "Oh, we're quitting? I respect it. I also love it.",
    'Back to the feed. It missed us. Take care of yourself either way.',
    "Session over. No judgment. I'd have quit at minute two.",
    "That's okay. The shield will be here whenever. Like me. On the couch.",
  ],
  focus_start: [
    'Work? Like, on purpose?',
    'I need to stretch first. For eleven minutes.',
    'Opening a blank document. That counts as a book.',
    'I work best under pressure. Please apply some.',
    "Can we call it 'deep thinking' if I'm just staring?",
    'Fine. But I am wearing sunglasses indoors for this.',
    'Okay okay okay. Starting. Soon. Right now. Soon.',
    "I'm a visionary. Visionaries need snacks.",
  ],
  focus_mid: [
    'I have typed a title. Do not rush genius.',
    "I'm in the zone. The zone smells like old pizza.",
    "Don't talk to me. I'm synergizing.",
    'I have 14 tabs open. All for research.',
    'Is it break time yet? Asking for a friend. The friend is me.',
    'I just reorganized one pen. Progress.',
    "Look at me, I'm a productivity guy.",
    'The blank page blinked first. I won.',
  ],
  focus_done: [
    '25 minutes of work. Put CEO on my LinkedIn.',
    "I've achieved something. Should I call my mom?",
    'Productivity is just thinking, but louder.',
    "I'd like to schedule a meeting about the meeting I just had with myself.",
    'Task complete. Now, a celebratory nap.',
    "I'm basically a founder, but with fewer rockets.",
    'My desk is less of a crime scene now. Progress!',
    "Don't tell my lawyer I enjoyed that.",
  ],
  breathe_start: [
    'Breathing? I already do that. Constantly.',
    "Is this a cult? Because I'd join, but only if there are snacks.",
    'Inhale what? Exhale where?',
    "I'm a professional at breathing. Don't test me.",
    'Fine. But I get to complain with each exhale.',
    'Sit still and do nothing? Finally, my specialty.',
    'The plant is watching. Make it quick.',
    'My therapist is going to hear about this. I do not have one.',
  ],
  breathe_mid: [
    'Wait. My shoulders came down. When did they go up?',
    'I think I just felt a feeling. A good one.',
    'This is suspiciously calm. Where is the catch?',
    'In. Out. In. I am an ocean. A lazy ocean.',
    "I'm not sleeping. I'm resting my eyes. Professionally.",
    'My brain just stopped buffering.',
  ],
  breathe_done: [
    'Wait. Is this what having no problems feels like?',
    "I'm a meditation expert now. I breathed calmly once.",
    'I feel light. Like a pizza box with nothing in it.',
    'Namaste. Or whatever. Do not tell anyone I said that.',
    'I should start a retreat. In this apartment. $900 a night.',
    'The plant looked a bit happier. I did that. Mostly you.',
    'Calm. Weird. Would not rule out doing again.',
    'My thoughts went quiet. Rude of them to leave so fast.',
  ],
  piggy_save: [
    "We saved five dollars. I've started looking at properties in Dubai.",
    "Compound interest? Never heard of it. Tell me everything. No, don't.",
    'I am a financial genius. I did one thing with money.',
    "Add 'investor' to my business cards.",
    'Piggy is fatter. We are basically the Fed.',
    'Every coin is a tiny employee. We are hiring.',
    'Warren Buffett who? Greg Buffett.',
    'Savings! I read about this on a poster once.',
  ],
  piggy_avoid: [
    'We did NOT buy the thing. Who are we?',
    'A purchase unbought is a purchase earned. I said that. Write it down.',
    'My cart is crying. I am proud.',
    'No spend today? I will post about it. Nobody will care.',
    'That ring light can wait. I have four already.',
    'Look at us. Adults. Allegedly.',
    'The 24-hour rule is brilliant. Who came up with it? Me. Probably.',
    'Skipping a purchase counts. I decided that just now.',
  ],
  piggy_goal: [
    "GOAL REACHED. I'm calling a press conference.",
    'We did it. The piggy is a unicorn now.',
    'Financial freedom. Or a very nice sandwich. Both are good.',
    "I'm putting 'goal achiever' on a mug.",
  ],
  session_cancel: [
    'We stopped? Honestly relatable. No judgment, ever.',
    'Cancelled. Not failed. Greg-approved distinction.',
    'Okay. Everyone needs a break. I am a professional at them.',
    'Totally fine. Come back when you want. I will be here, horizontal.',
  ],
  wait_end: [
    "Whatever you decided, you decided on purpose. That's the whole trick.",
    'The 24 hours are up. Wisdom has entered the chat.',
    'You waited. I would have clicked buy in four seconds.',
  ],
  bed_start: [
    'Sleeping before midnight? In THIS economy?',
    "I'm not tired. I'm just horizontal in spirit.",
    'One more episode. Just one. I mean nine.',
    'Bedtime is a social construct invented by Big Pillow.',
    "I'll go to bed when the night is over.",
    'Lights off? But my eyes just got used to being open.',
    'Okay but can I negotiate 40 more minutes?',
    'Fine. But I get the good pillow.',
  ],
  bed_done: [
    'Zzz. Fine. This pillow is... acceptable.',
    "Goodnight. Don't tell my 4 AM self I did this.",
    "I'm going to dream about being a CEO. Again.",
    "Sleep expert here. Closing my eyes is my whole method.",
    'The room is dark. I am calm. Who am I?',
    'Mmm. Weighted blanket energy. Mmmmm.',
    "I'll sleep now. We can plan my empire tomorrow.",
    'Eyes closed. Brain at 3%. Efficient.',
  ],
  notebook_done: [
    'We wrote one sentence. Basically published authors.',
    "A notebook entry. I'm a philosopher now.",
    "Writing things down is cheating. It's also nice.",
    'Dear diary: I did something. Love, Greg.',
    "Don't worry. What's in the notebook stays in the notebook.",
    "My memoir is coming along. Title: 'Couch'.",
    'Look at us, being reflective like a calendar on a cabin wall.',
    "I'm not reading it. I respect privacy. Mostly because I can't read cursive.",
  ],
  rest: [
    'Official cockroach holiday. No meetings. No guilt.',
    'Finally. Government-approved cockroach holiday.',
    "Rest day? I've been training for this my entire life.",
    "You, resting? Now we're finally roommates.",
    "I'll supervise the napping. Strictly professional.",
    'No tasks. No goals. Just vibes and crumbs.',
    "A rest day is a fix too. I read that somewhere. Probably.",
    'Respect. Absolute respect. Pass the blanket.',
  ],
  rest_end: [
    'Back already? The couch and I were having a moment.',
    'Alright, holiday over. I will complain at normal volume.',
    'Rested and ready to protest. Let us begin.',
  ],
  poke: [
    'Hey. Personal space. I have like three feet of it.',
    "Do you mind? I'm doing nothing, and it's delicate work.",
    "Poke me again and I'm billing you.",
    'I felt that. Spiritually.',
    "Yes? I'm busy. Being. Here.",
    "Is this about the dishes? It's always about the dishes.",
    "I'm not touching anything. Mostly.",
    "You tapped me like a vending machine. I accept snacks.",
  ],
  greet_morning: [
    'Morning. Why is it so morning-y.',
    'Five more minutes. Or hours. Negotiable.',
    'Do I look like someone who greets sunrises?',
    'Coffee first. Then complaining. Then more coffee.',
  ],
  greet_afternoon: [
    "Prime scrolling hours. Don't mess it up.",
    "I'm working. Remotely. From the couch. From myself.",
    'It is 2 PM. Statistically, nap time.',
    'I was just about to be productive. Check back tomorrow.',
  ],
  greet_evening: [
    'Evening. The golden hour of doing nothing.',
    "I've been relaxing all day. Now I relax harder.",
    'Dinner is a cold slice and my dreams.',
    "Whatever you're planning, I'm in a meeting. With the couch.",
  ],
  greet_night: [
    'Sleeping before midnight? In THIS economy?',
    "It's night. My brain just booted up. Sorry, not sorry.",
    'One more episode. Just one. I mean eight.',
    "I'm not tired. I'm just horizontal.",
  ],
  alarm_ok: [
    'Seven times eight is fifty-six. Look at us being awake and smart.',
    'Correct. Disgusting. Why is math so early.',
    'Oh no. We are doing math AND being up. A double crime.',
  ],
  alarm_bad: [
    'That is wrong, but so is waking up. We can try again.',
    "Close! I mean, not close. But I respect the energy.",
    'Math is hard. Mornings are harder. Try again.',
  ],
  idle_scroller: [
    'One more video. Then I will stop. That is what I said at 11 PM.',
    'My thumb has a gym membership now.',
    'I just saw a raccoon do taxes. Educational.',
    "The feed knows me better than my mom. That's healthy, right?",
  ],
  idle_procrastinator: [
    "I'll start Monday. Which Monday? The good one.",
    'I made a to-do list. That was the to-do.',
    "Tomorrow's me is going to be so impressed with me.",
    'I have a plan. The plan is another plan.',
  ],
  idle_overthinker: [
    'What if the couch thinks about me too?',
    'I have been analyzing this sock for an hour.',
    'Is a sandwich a salad that gave up? Asking for the group chat.',
    'I wrote a pros and cons list about writing a list.',
  ],
  idle_impulse: [
    'I just added a ring light to my cart. Again. It is for the brand.',
    "This blender is basically free if I use it 400 times.",
    'My cart has 38 items. It is called planning.',
    'Limited edition! Is that a sign? That is a sign.',
  ],
  idle_nightowl: [
    'I do my best work at 4 AM. Right after the work of not doing any.',
    "Sleep is for people with no plans. I have many plans. Tonight.",
    'The sun is rude. Please keep it off.',
    'It is only midnight. The night is still a baby.',
  ],
  idle_slob: [
    'I know exactly where everything is. It is on the floor.',
    'That is not a mess. It is an archive.',
    'My system: if it is under the couch, it is safe.',
    'A little dust is just the room wearing a cardigan.',
  ],
};

export type DialogueEvent = keyof typeof LINES;

const KEEP = new Set(['CEO', 'AM', 'PM', 'OK', 'THIS', 'I']);
const CHAOS = ['BRO. ', 'WAIT. WHAT. ', "I'M SHAKING. ", 'EXCUSE ME?! ', 'MAYDAY. '];

export function applyHumor(text: string, humor: Humor, rnd: () => number): string {
  if (humor === 'gentle') {
    return text
      .replace(/\b[A-Z]{2,}\b/g, (w) => (KEEP.has(w) ? w : w[0] + w.slice(1).toLowerCase()))
      .replace(/\?!/g, '?')
      .replace(/!/g, '.');
  }
  if (humor === 'chaotic' && rnd() < 0.5 && text.length < 70) {
    return CHAOS[Math.floor(rnd() * CHAOS.length)] + text;
  }
  return text;
}

export function pickLine(event: string, recent: number[], humor: Humor, rnd: () => number = Math.random) {
  const pool = (LINES as Record<string, string[]>)[event] ?? LINES.poke;
  let idx = Math.floor(rnd() * pool.length);
  let tries = 0;
  while (recent.includes(idx) && tries < 12) {
    idx = Math.floor(rnd() * pool.length);
    tries++;
  }
  const next = [idx, ...recent].slice(0, Math.max(1, Math.min(3, pool.length - 1)));
  return { line: applyHumor(pool[idx], humor, rnd), recent: next };
}
