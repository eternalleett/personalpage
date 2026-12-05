const stops = [
  {
    id: 'gallery', gear: 'Sword of Insight', gearIcon: '⚔', item: 'sword', glow: '#ffadad', lead: 'Start at the Art Gallery. A clear screen begins with understanding the person using it.', name: 'Art Gallery', skill: 'UI/UX design', icon: '▧',
    accent: '#94454e', tint: '#f7e2df', label: [20, 25], door: [20, 42.3], path: [[30.5, 52], [28.8, 48.7], [22.5, 46.7], [20, 44.8]],
    intro: 'I translate user needs and business rules into interfaces people can understand and use.',
    tasks: [['⌖', 'User journeys', 'Map key tasks and identify where people get stuck.'], ['▧', 'Wireframes and prototypes', 'Explore navigation, form states, and feedback before development.'], ['✓', 'Accessibility and validation', 'Review accessibility, test with users, and document decisions.']],
    example: 'For a multi-step request form, I’d prototype clearer labels, inline validation, and a review screen so people can catch errors before submitting.',
  },
  {
    id: 'workshop', gear: 'Workflow Armor', gearIcon: '⬟', item: 'armor', glow: '#ddbdff', lead: 'The Workshop is next. Let’s map the steps, owners, and exceptions before we change the process.', name: 'Workshop', skill: 'Workflow design', icon: '⚙',
    accent: '#644882', tint: '#eae2f3', label: [63.3, 26], door: [63.3, 41.5], path: [[39, 51], [45.4, 51], [48.4, 50.7], [54.8, 47.8], [60.4, 45.2], [63.3, 43.5]],
    intro: 'I make processes visible so teams can discuss where work slows down and agree on a better way forward.',
    tasks: [['▦', 'Workflow mapping', 'Use swimlanes to show how roles and systems work today and how they could work.'], ['⌖', 'Bottlenecks and handoffs', 'Spot duplicated steps and places where ownership is unclear.'], ['◇', 'Decisions and exceptions', 'Show who owns each step and what to do when the usual path breaks.']],
    example: 'For an approval queue, I’d map what happens to incomplete, rejected, and overdue requests, then agree on an owner and next step for each case.',
  },
  {
    id: 'library', gear: 'Scribe’s Spellbook', gearIcon: '▣', item: 'book', glow: '#ffda88', lead: 'Follow me to the Library. Its shelves hold the rules and decisions that keep a team aligned.', name: 'Library', skill: 'Document preparation', icon: '▤',
    accent: '#81512e', tint: '#f5e7d5', label: [20.6, 54], door: [20.6, 74], path: [[37, 59], [41.1, 62.3], [41.6, 66.2], [38.8, 69], [34, 72.2], [31.8, 76.5], [24.6, 78], [20.7, 76]],
    intro: 'I write documents that help teams make decisions, implement changes, and test the result.',
    tasks: [['▤', 'Guides and specifications', 'Prepare process guides, business requirements, and functional specifications.'], ['✓', 'Testable acceptance criteria', 'Write user stories and define what a successful outcome looks like.'], ['≡', 'Decision records', 'Keep decisions, open questions, and changes in scope easy to find.']],
    example: 'For a new status field, I’d document allowed transitions and permissions, then turn them into acceptance criteria and UAT scenarios.',
  },
  {
    id: 'apothecary', gear: 'Alignment Potion', gearIcon: '✦', item: 'potion', glow: '#a9e5ff', lead: 'Meet me at the Apothecary. We’ll blend different stakeholder needs into one shared plan.', name: 'Apothecary', skill: 'Requirements integration', icon: '◇',
    accent: '#355e81', tint: '#dcebf3', label: [60.3, 57], door: [60.3, 76.5], path: [[37, 59], [41.1, 62.3], [41.6, 66.2], [38.8, 69], [34, 72.2], [31.8, 76.5], [36.2, 82.7], [43.4, 85.7], [51, 84.8], [56.8, 80.9], [60.3, 78.5]],
    intro: 'I bring different stakeholder needs into a shared set of requirements that a delivery team can work from.',
    tasks: [['⌕', 'Requirements discovery', 'Gather stakeholder needs through interviews, workshops, and document reviews.'], ['◇', 'Priorities and trade-offs', 'Combine overlaps, clarify conflicts, and agree on what matters most.'], ['↔', 'Traceability', 'Link agreed requirements to workflows, designs, and acceptance criteria.']],
    example: 'If operations needs faster intake and compliance needs a stronger audit trail, I’d compare options with both teams and record the agreed rules and evidence requirements.',
  },
];

const castle = {
  id: 'castle', name: 'Analyst Castle', label: [46.4, 11], door: [46.4, 24.7], path: [[39, 51], [45.4, 51], [47.2, 45.1], [43.8, 40.8], [38.1, 36.7], [39.7, 33], [45.4, 30.1], [47.4, 27.7]],
  lead: 'You have all four items. The Ambiguity Dragon is waiting in Analyst Castle. Let’s put those skills to work.',
};
const opening = 'Welcome, traveler! I’m Chima. Visit four places to collect your gear, then take on the challenge at the castle.';
const encounter = [
  {
    action: 'Sword strike · Clarify the problem',
    effect: 'sword', duration: 820,
    text: 'An intake process is slowing down. People disagree on the cause, and urgent requests are slipping through.',
    result: 'You interview staff and trace a sample of real requests. The delay comes from incomplete submissions and unclear ownership.',
  },
  {
    action: 'Chima’s wind · Design the workflow',
    effect: 'gust', duration: 1150,
    text: 'You’ve found the bottleneck. Operations needs faster triage, and compliance needs a visible decision trail.',
    result: 'You prototype a clearer form and map a workflow with named owners, a missing-information route, and a decision log.',
  },
  {
    action: 'Fireball · Validate the solution',
    effect: 'meteor', duration: 1200,
    text: 'The team agrees on a draft. How will you know it works for routine, urgent, and incomplete requests?',
    result: 'You document the agreed rules and test all three scenarios with stakeholders. The team has a shared plan and measurable acceptance criteria.',
  },
];

const chronicle = [
  { title: 'Meet Jeffrey', color: '#d8a84e', text: 'I’m a business analyst. I turn complex business needs into clear decisions, usable designs, and work that teams can test.' },
  { title: 'Design & Workflows', color: '#cc8592', text: 'I map user journeys, prototype screens, and design workflows that make roles, handoffs, and exceptions easier to understand.' },
  { title: 'Requirements & Docs', color: '#82baaa', text: 'I bring stakeholder needs together and turn them into shared requirements, specifications, and acceptance criteria.' },
  { title: 'AI-Assisted Analysis', color: '#a998d0', text: 'I use AI to organize notes, draft requirements, and surface gaps. I check the output against source material and stakeholder feedback.' },
];

const byId = (id) => document.getElementById(id);
const game = byId('game');
const room = byId('room');
const ending = byId('ending');
const castleScene = byId('castle');
const battleAction = byId('battle-action');
const player = byId('player');
const bird = byId('bird');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const spawn = [35.2, 55.3];
const collected = new Set();
const visited = new Set();
const controls = new Map();
let position = spawn;
let target;
let destination;
let moving = false;
let restoreFocus;
let epoch = 0;
let step = 0;
let complete = false;

function paintPosition([x, y]) {
  player.style.left = x + '%';
  player.style.top = y + '%';
}

function mode(name) {
  game.dataset.mode = name;
  byId('loading').hidden = name !== 'loading';
  byId('welcome').hidden = name !== 'welcome';
  byId('guide').hidden = name !== 'village';
  byId('dialogue').hidden = name !== 'village';
  byId('inventory').hidden = name !== 'village' && name !== 'castle';
  byId('hud-actions').hidden = name !== 'village' && name !== 'castle';
  byId('castle').hidden = name !== 'castle';
  byId('world').hidden = name === 'castle';
}

function renderGear() {
  for (const stop of stops) {
    const found = collected.has(stop.id);
    const { card, item } = controls.get(stop.id);
    item.dataset.found = String(found);
    item.title = found ? stop.gear : 'Locked · ' + stop.gear;
    item.setAttribute('aria-label', item.title);
    card.querySelector('.marker').textContent = found ? '✓' : '→';
  }
  const armored = collected.has('workshop');
  for (const character of [player, byId('castle-player'), document.querySelector('.player-portrait'), document.querySelector('.room-character')]) {
    character.classList.toggle('armored', armored);
  }
  const ready = collected.size === stops.length;
  byId('count').textContent = collected.size + ' / ' + stops.length;
  byId('castle-label').textContent = ready ? 'Enter the castle' : 'Collect 4 items to unlock';
  byId('castle-stop').disabled = !ready;
  controls.get(castle.id).pin.disabled = !ready;
}

function renderLevel() {
  const level = 1 + visited.size + Number(complete);
  const bar = byId('level-bar');
  byId('level').textContent = complete ? 'LEVEL MAX' : 'LEVEL ' + level;
  bar.setAttribute('aria-valuenow', level);
  bar.setAttribute('aria-valuetext', complete ? 'Maximum level' : 'Level ' + level);
  bar.firstElementChild.style.width = (level / 6 * 100) + '%';
}

function guideTo(next, intro = false) {
  target = next;
  byId('npc-line').textContent = intro ? opening : next.lead;
  byId('follow').textContent = intro ? 'Follow Chima →' : next === castle ? 'Enter castle →' : 'Go to ' + next.name + ' →';
  for (const [id, { pin, card }] of controls) {
    pin.dataset.target = String(!intro && id === next.id);
    card.dataset.target = pin.dataset.target;
  }
  if (!intro) flyTo(next);
}

function flyTo(stop) {
  const headingLeft = stop.label[0] < (parseFloat(bird.style.left) || castle.label[0]);
  bird.dataset.face = headingLeft ? 'left' : 'right';
  bird.style.left = stop.label[0] + '%';
  bird.style.top = Math.max(7, stop.label[1] - 7) + '%';
}

function walkTo(point, token) {
  return new Promise((resolve) => {
    const start = position;
    const dx = point[0] - start[0];
    const dy = point[1] - start[1];
    if (dx) player.dataset.face = dx < 0 ? 'left' : 'right';
    const duration = reducedMotion.matches ? 0 : Math.min(480, Math.hypot(dx, dy) * 12);
    if (duration < 5) {
      position = point;
      paintPosition(position);
      resolve(true);
      return;
    }
    const began = performance.now();
    function walk(now) {
      if (token !== epoch) {
        resolve(false);
        return;
      }
      const fraction = Math.min(1, (now - began) / duration);
      position = [start[0] + dx * fraction, start[1] + dy * fraction];
      paintPosition(position);
      if (fraction === 1) {
        position = point;
        resolve(true);
      } else requestAnimationFrame(walk);
    }
    requestAnimationFrame(walk);
  });
}

async function visit(stop, trigger) {
  if (moving || game.dataset.mode !== 'village' || (stop === castle && collected.size !== stops.length)) return;
  moving = true;
  restoreFocus = trigger;
  byId('follow').disabled = true;
  guideTo(stop);
  player.classList.add('walking');
  const token = epoch;
  const departure = destination ? [...destination.path].reverse() : [];
  const route = destination === stop ? [] : [...departure, spawn, ...stop.path, stop.door];
  for (const point of route) {
    if (!await walkTo(point, token) || token !== epoch) return;
  }
  moving = false;
  byId('follow').disabled = false;
  player.classList.remove('walking');
  destination = stop;
  if (stop === castle) enterCastle();
  else {
    visited.add(stop.id);
    renderLevel();
    showRoom(stop);
  }
}

function showRoom(stop) {
  room.style.setProperty('--accent', stop.accent);
  room.style.setProperty('--tint', stop.tint);
  room.style.setProperty('--gem', stop.glow);
  byId('room-label').textContent = stop.name;
  byId('room-title').textContent = stop.skill;
  byId('room-description').textContent = stop.intro;
  byId('example').textContent = stop.example;
  byId('scene').dataset.room = stop.id;
  room.querySelector('.scene-prop').textContent = stop.id === 'library' ? '' : stop.icon;
  room.querySelector('.reward-art').textContent = stop.gearIcon;
  byId('skills').replaceChildren(...stop.tasks.map(([icon, keyword, detail]) => {
    const li = document.createElement('li');
    const symbol = document.createElement('span');
    const heading = document.createElement('strong');
    const description = document.createElement('p');
    symbol.className = 'skill-gem';
    symbol.setAttribute('aria-hidden', 'true');
    symbol.textContent = icon;
    heading.textContent = keyword;
    description.textContent = detail;
    li.append(symbol, heading, description);
    return li;
  }));
  byId('equip').textContent = collected.has(stop.id) ? 'Return to village' : 'Equip ' + stop.gear;
  player.style.opacity = '0';
  room.showModal();
  room.scrollTop = 0;
  byId('room-title').focus({ preventScroll: true });
}

function enterCastle() {
  mode('castle');
  byId('battle').hidden = complete;
  if (complete) {
    byId('castle-player').classList.add('throne');
    openChronicle();
  }
  renderBattle();
  if (!complete) byId('battle-action').focus();
}

function renderBattle(result = '') {
  const meter = byId('meter');
  meter.setAttribute('aria-valuenow', step);
  meter.firstElementChild.style.width = (step / encounter.length * 100) + '%';
  byId('battle-copy').textContent = [result, encounter[step]?.text].filter(Boolean).join(' ');
  byId('battle-action').textContent = encounter[step]?.action ?? 'Approach the throne';
}

function restart() {
  epoch++;
  moving = false;
  complete = false;
  step = 0;
  destination = undefined;
  collected.clear();
  visited.clear();
  renderLevel();
  ending.hidden = true;
  castleScene.classList.remove('first-person');
  position = spawn;
  paintPosition(position);
  player.classList.remove('walking');
  player.style.opacity = '';
  player.querySelector('.player-gear').textContent = '';
  byId('castle-player').className = 'castle-player';
  byId('dragon').className = 'dragon';
  delete castleScene.dataset.effect;
  battleAction.disabled = false;
  byId('follow').disabled = false;
  bird.dataset.face = 'right';
  bird.style.left = castle.label[0] + '%';
  bird.style.top = '10%';
  renderGear();
  mode('welcome');
  byId('play').focus();
}

for (const place of [...stops, castle]) {
  const pin = document.createElement('button');
  pin.type = 'button';
  pin.className = 'pin';
  pin.textContent = place.name;
  pin.style.left = place.label[0] + '%';
  pin.style.top = place.label[1] + '%';
  byId('landmarks').append(pin);

  let card = byId('castle-stop');
  let item;
  if (place !== castle) {
    pin.setAttribute('aria-label', place.name + ' — ' + place.skill);
    card = document.createElement('button');
    card.type = 'button';
    card.className = 'stop';
    card.style.setProperty('--item-color', place.glow);
    card.innerHTML = '<span aria-hidden="true">' + place.icon + '</span><span><strong>' + place.name +
      '</strong><small>' + place.skill + '</small></span><span class="marker" aria-hidden="true">→</span>';
    byId('stops').append(card);
    item = document.createElement('span');
    item.className = 'item';
    item.style.setProperty('--item-color', place.glow);
    item.setAttribute('role', 'img');
    const art = document.createElement('img');
    art.src = 'assets/item-' + place.item + '.png';
    art.alt = '';
    item.append(art);
    byId('items').append(item);
  }
  controls.set(place.id, { card, pin, item });
  for (const control of [card, pin]) control.addEventListener('click', () => visit(place, control));
}

byId('play').addEventListener('click', () => {
  mode('village');
  guideTo(stops[0], true);
  byId('follow').focus();
});
byId('follow').addEventListener('click', (event) => visit(target, event.currentTarget));
byId('restart').addEventListener('click', restart);
byId('close').addEventListener('click', () => room.close());
byId('equip').addEventListener('click', () => {
  collected.add(destination.id);
  player.querySelector('.player-gear').textContent = destination.gearIcon;
  renderGear();
  guideTo(stops.find((stop) => !collected.has(stop.id)) ?? castle);
  restoreFocus = byId('follow');
  room.close();
});
room.addEventListener('close', () => {
  player.style.opacity = '';
  restoreFocus?.focus();
});
function waitForEffect(duration) {
  return new Promise((resolve) => setTimeout(resolve, reducedMotion.matches ? 0 : duration));
}

async function animateBattle(effect, duration, token) {
  castleScene.dataset.effect = effect;
  await waitForEffect(duration);
  if (token !== epoch) return false;
  delete castleScene.dataset.effect;
  return true;
}

battleAction.addEventListener('click', async () => {
  const token = epoch;
  battleAction.disabled = true;
  if (step === encounter.length) {
    complete = true;
    renderLevel();
    byId('castle-player').classList.add('throne');
    byId('battle').hidden = true;
    await waitForEffect(800);
    if (token === epoch) openChronicle();
    return;
  }
  const attack = encounter[step];
  if (!await animateBattle(attack.effect, attack.duration, token)) return;
  if (attack.effect === 'sword') {
    byId('battle-copy').textContent = 'The dragon counters with a new constraint: urgent requests can’t wait in the normal queue. You shield the work in progress while designing a route for exceptions.';
    if (!await animateBattle('counter', 1250, token)) return;
  }
  step++;
  if (step === encounter.length) byId('dragon').classList.add('defeated');
  renderBattle(attack.result);
  battleAction.disabled = false;
  battleAction.focus();
});

for (const [index, book] of chronicle.entries()) {
  const article = document.createElement('article');
  article.className = 'open-book';
  article.style.setProperty('--cover', book.color);
  article.style.setProperty('--delay', index * -0.35 + 's');
  const title = document.createElement('h3');
  title.textContent = book.title;
  const text = document.createElement('p');
  text.textContent = book.text;
  const spread = document.createElement('div');
  spread.className = 'book-spread';
  spread.append(title, text);
  article.append(spread);
  byId('book-shelf').append(article);
}

function openChronicle() {
  castleScene.classList.add('first-person');
  ending.hidden = false;
  byId('ending-title').focus();
}

byId('return').addEventListener('click', () => {
  ending.hidden = true;
  castleScene.classList.remove('first-person');
  mode('village');
  guideTo(castle);
  byId('npc-line').textContent = 'Quest complete! Revisit any stop or return to the castle to read Jeffrey’s Chronicle again.';
  byId('follow').focus();
});

paintPosition(position);
renderGear();
renderLevel();
const loadingTime = new Promise((resolve) => setTimeout(resolve, reducedMotion.matches ? 0 : 750));
const artwork = byId('map-art').decode().catch(() => {});
await Promise.all([loadingTime, artwork]);
mode('welcome');
