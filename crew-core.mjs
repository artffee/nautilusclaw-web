export const DEFAULT_CREW_ID = 'learning';
export const DEFAULT_AGE_BAND = '6-8';

export const AGE_BANDS = Object.freeze({
  '3-5': 'Ages 3–5',
  '6-8': 'Ages 6–8',
  '9-12': 'Ages 9–12',
});

export const CREW = Object.freeze([
  {
    id: 'learning',
    mark: '✦',
    name: 'Learning Navigator',
    remit: 'Questions, schoolwork & confidence',
    keywords: ['learn', 'learning', 'school', 'math', 'maths', 'reading', 'write', 'homework', 'focus', 'question', 'curious', 'confidence'],
    reachOut: 'If learning is causing ongoing distress or getting in the way of everyday life, share what you have noticed with their teacher or another qualified professional.',
    ages: {
      '3-5': {
        question: 'Why does my child ask the same question again and again?',
        happening: 'Repeating a question can be a way to practise language, check that an answer is still true, or enjoy a familiar connection with you.',
        tryToday: 'Answer once, then turn it into a tiny experiment: “Let’s find one thing that shows us.” Keep it concrete and playful.',
        ask: '“What do you think might happen?”',
        notice: 'Whether they are seeking the fact, the routine of asking, or time together.',
      },
      '6-8': {
        question: 'They say, “I’m bad at maths.” What should I try?',
        happening: 'A hard moment can quickly become a story about ability. At this age, naming the strategy—not the score—helps confidence stay flexible.',
        tryToday: 'Choose one small problem. Think aloud, draw it, and celebrate the strategy that moved the answer forward.',
        ask: '“Which part makes sense already, and where does it get fuzzy?”',
        notice: 'The exact step where confidence drops; that is the useful place for a hint.',
      },
      '9-12': {
        question: 'How can I support independence without taking over?',
        happening: 'Older children often need both autonomy and a reliable back-up. Too much help can feel like doubt; too little can feel like being left alone.',
        tryToday: 'Agree on a ten-minute independent start, then offer a choice: a hint, a check, or quiet company.',
        ask: '“What kind of help would keep this feeling like your work?”',
        notice: 'Which support helps them restart without handing the task back to you.',
      },
    },
  },
  {
    id: 'routine',
    mark: '≋',
    name: 'Routine Navigator',
    remit: 'Transitions, sleep & daily rhythm',
    keywords: ['routine', 'sleep', 'bedtime', 'morning', 'transition', 'leave', 'leaving', 'homework time', 'schedule', 'screen time', 'teeth', 'dinner'],
    reachOut: 'If sleep, eating, or daily routines stay very difficult or are affecting health and family life, bring your observations to a qualified professional.',
    ages: {
      '3-5': {
        question: 'How can we make leaving the house calmer?',
        happening: 'Transitions ask a young child to stop one world before they can picture the next. A visible sequence can do more than repeated reminders.',
        tryToday: 'Use three picture-sized steps: shoes, coat, door. Let your child move a small object after each step.',
        ask: '“Which step should we do first together?”',
        notice: 'Whether the difficulty is stopping, choosing, dressing, or separating from a favourite activity.',
      },
      '6-8': {
        question: 'How can homework time feel less like a battle?',
        happening: 'After-school resistance can be a mix of tiredness, hunger, lost control, and uncertainty about where to begin.',
        tryToday: 'Offer a short reset, then let them choose the first task and a visible finish point. Keep the first work block small.',
        ask: '“Do you need a snack, a plan, or company to get started?”',
        notice: 'Which part of the routine reduces friction instead of merely delaying it.',
      },
      '9-12': {
        question: 'How do we build a realistic after-school routine?',
        happening: 'A routine works better when it reflects real energy and commitments, not an ideal timetable made only by adults.',
        tryToday: 'Map the afternoon together using three anchors: recovery, responsibilities, and free choice. Leave breathing room between them.',
        ask: '“When is your brain most ready for the hardest thing?”',
        notice: 'Whether the plan survives an ordinary day without constant adult prompting.',
      },
    },
  },
  {
    id: 'emotion',
    mark: '◌',
    name: 'Emotion Compass',
    remit: 'Conversation prompts—never diagnoses',
    keywords: ['feel', 'feeling', 'angry', 'anger', 'sad', 'worry', 'worried', 'anxious', 'upset', 'frustrated', 'friend', 'friendship', 'calm', 'emotion'],
    reachOut: 'This guide does not diagnose. If feelings are intense, persistent, affecting daily life, or making you worry about anyone’s safety, contact a qualified professional; use local emergency services for immediate danger.',
    ages: {
      '3-5': {
        question: 'What can I say when big feelings arrive?',
        happening: 'Young children often need help borrowing calm before they can explain what happened. Reasoning usually comes after connection.',
        tryToday: 'Lower your voice, name what you can see without guessing why, and offer two simple ways to feel safer.',
        ask: '“Do you want a cuddle, some space, or help with the words?”',
        notice: 'What helps their body settle enough to reconnect.',
      },
      '6-8': {
        question: 'How do I help after a hard friendship moment?',
        happening: 'Children may want comfort, fairness, and a plan all at once. Moving too quickly to solutions can make them feel unheard.',
        tryToday: 'Listen for the story first. Reflect the feeling, then ask permission before offering ideas or rehearsing what to say next.',
        ask: '“Would you like me to listen, help you plan, or both?”',
        notice: 'Whether they need repair, distance, adult support, or simply time.',
      },
      '9-12': {
        question: 'How can I open a conversation without interrogating?',
        happening: 'Older children may protect privacy while still hoping an adult notices. Side-by-side moments can feel safer than a formal talk.',
        tryToday: 'Start with one observation and one open door: “You seem quieter than usual. I’m here if you want company or help.”',
        ask: '“Would now, later, or a walk together feel easiest?”',
        notice: 'Small bids for connection, changes over time, and whether your timing helps them stay in the conversation.',
      },
    },
  },
  {
    id: 'safety',
    mark: '◇',
    name: 'Safety Officer',
    remit: 'Boundaries, online choices & next steps',
    keywords: ['safe', 'safety', 'online', 'internet', 'privacy', 'private', 'stranger', 'boundary', 'boundaries', 'device', 'password', 'secret', 'danger', 'emergency'],
    reachOut: 'If someone may be in immediate danger, contact local emergency services or a trusted local authority now. For a concerning but non-urgent situation, document what you observed and seek qualified local support.',
    ages: {
      '3-5': {
        question: 'How do I teach a simple screen-time boundary?',
        happening: 'A boundary is easier to learn when it is predictable, short, and practised before the exciting activity ends.',
        tryToday: 'State the plan before starting, use one visible timer, and repeat the same calm finish phrase each time.',
        ask: '“What will we do when the timer sings?”',
        notice: 'Whether advance warning and a clear next activity make the ending safer and calmer.',
      },
      '6-8': {
        question: 'How do we talk about safe choices online?',
        happening: 'Rules make more sense when children know the reason and have a simple way to get help without fearing punishment.',
        tryToday: 'Practise three moves together: pause, close or step away, and tell a grown-up. Make “you can always tell me” the main rule.',
        ask: '“What could you do if a message, game, or person made you uncomfortable?”',
        notice: 'Whether they can name a trusted adult and show the steps without prompting.',
      },
      '9-12': {
        question: 'How do we agree on privacy and device boundaries?',
        happening: 'Tweens need growing independence and clear safety limits. Secret monitoring can damage trust; vague rules are hard to follow.',
        tryToday: 'Write a short family agreement together: what stays private, what requires adult help, and when rules will be reviewed.',
        ask: '“Which rule feels fair, and which one needs a better reason?”',
        notice: 'Whether the agreement is specific, mutual, and realistic enough to use on an ordinary day.',
      },
    },
  },
  {
    id: 'adventure',
    mark: '↗',
    name: 'Adventure Maker',
    remit: 'Offline play & creative missions',
    keywords: ['play', 'game', 'activity', 'bored', 'creative', 'create', 'project', 'weekend', 'idea', 'offline', 'story', 'draw', 'adventure', 'make'],
    reachOut: 'Follow the child’s comfort and stop any activity that feels unsafe or distressing. Choose materials, spaces, and supervision that fit your family.',
    ages: {
      '3-5': {
        question: 'What can we do with ten quiet minutes?',
        happening: 'Short, repeatable play can build language and connection without needing a complicated setup.',
        tryToday: 'Choose three household objects and invent where they are sailing. Add one sound and one problem for your child to solve.',
        ask: '“Where should our tiny boat go next?”',
        notice: 'Which object, word, or movement they return to and expand.',
      },
      '6-8': {
        question: 'Can you turn today’s lesson into a game?',
        happening: 'A little movement, choice, and pretend purpose can make practice feel meaningful instead of repetitive.',
        tryToday: 'Make a five-minute treasure hunt: each clue uses one fact, word, or number from today’s learning.',
        ask: '“What clue would be tricky but still fair?”',
        notice: 'Whether they can explain the idea while designing a clue for someone else.',
      },
      '9-12': {
        question: 'How can we turn a big question into a weekend project?',
        happening: 'A good project gives curiosity a shape without adults deciding every step or aiming for a perfect result.',
        tryToday: 'Turn the question into a mission with one thing to research, one thing to make, and one person to share it with.',
        ask: '“What would count as a satisfying answer by Sunday?”',
        notice: 'Which part they choose to own and how their question changes as they investigate.',
      },
    },
  },
]);

export function getCrewMember(id) {
  return CREW.find(member => member.id === id) || CREW[0];
}

export function getCrewAdvice(id = DEFAULT_CREW_ID, ageBand = DEFAULT_AGE_BAND) {
  const member = getCrewMember(id);
  const age = AGE_BANDS[ageBand] ? ageBand : DEFAULT_AGE_BAND;
  return Object.freeze({
    id: member.id,
    mark: member.mark,
    name: member.name,
    remit: member.remit,
    ageBand: age,
    ageLabel: AGE_BANDS[age],
    ...member.ages[age],
    reachOut: member.reachOut,
  });
}

export function routeQuestion(value) {
  const text = String(value || '').trim().toLowerCase();
  if (!text) return null;

  let winner = CREW[0];
  let winnerScore = 0;
  for (const member of CREW) {
    const score = member.keywords.reduce((total, keyword) => total + (text.includes(keyword) ? 1 : 0), 0);
    if (score > winnerScore || (score === winnerScore && score > 0 && member.id === 'safety')) {
      winner = member;
      winnerScore = score;
    }
  }
  return Object.freeze({id: winner.id, name: winner.name, matched: winnerScore > 0});
}
