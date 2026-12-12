const scene = document.querySelector('#experience');
const atlas = document.querySelector('.atlas');
const opening = document.querySelector('#opening');
const topBar = document.querySelector('#top');
new ResizeObserver(() => {
  if (!topBar.hidden) scene.style.setProperty('--header-height', `${topBar.offsetHeight}px`);
}).observe(topBar);
const main = document.querySelector('#main');
const enter = document.querySelector('#enter');
const invocation = document.querySelector('#invocation');
const callAuthor = document.querySelector('#call-author');
const dock = document.querySelector('#scene-dock');
const dockButton = document.querySelector('#scene-detail');
const visitAction = document.querySelector('#map-visit-action');
const authorPicker = document.querySelector('#author-picker');
const authorOptions = document.querySelector('#author-options');
const musicInfo = document.querySelector('#music-info');
const briefing = document.querySelector('#briefing');
const briefingTitle = document.querySelector('#briefing-title');
const meet = document.querySelector('#meet');
const replay = document.querySelector('#replay');
const reset = document.querySelector('#reset');
const episodeName = document.querySelector('#episode-name');
const episodePlace = document.querySelector('#episode-place');
const episodeStep = document.querySelector('#episode-step');
const candles = [...document.querySelectorAll('.candle')];
const roomControls = document.querySelector('#room-controls');
const knock = document.querySelector('#knock');
const notes = document.querySelector('#open-notes');
const moment = document.querySelector('#candle-moment');
const mapGuide = document.querySelector('#map-guide');
const promenade = document.querySelector('#promenade');
const grounds = document.querySelector('#grounds');
const corridor = document.querySelector('#corridor');
const shoreCard = document.querySelector('#shore-card');
const shoreMenu = document.querySelector('#shore-menu');
const guide = document.querySelector('#session-guide');
const mapStops = document.querySelector('#map-stops');
const mapVisit = document.querySelector('#map-visit');
const painting = document.querySelector('#painting-view');
const guestObjects = document.querySelector('#guest-objects');
const guestHotspots = document.querySelector('#guest-hotspots');
const guestHotspotPositions = {
  gogol: [[.29,.70], [.11,.75], [.47,.61], [.41,.48]],
  bulgakov: [[.69,.75], [.87,.31], [.83,.82], [.90,.69]],
  dostoevsky: [[.73,.86], null, [.87,.75], [.77,.49]],
  mayakovsky: [[.36,.25], [.76,.35], null, [.88,.69]],
  apartment: [[.19,.67], [.62,.73], [.79,.55], [.28,.34]],
};
const guestNote = document.querySelector('#guest-object-note');
const roomItems = () => visiting?.[4] === 'apartment' ? authorProfile().apartmentObjects : authorProfile().objects;
let visiting;
const authorProfile = () => authorCulture[scene.dataset.author || 'chekhov'];
const guestRoom = document.querySelector('#guest-room');
const roomDetail = document.querySelector('#room-detail');
const museum = 'https://yalta-museum.ru/ru/ekspozitsija-dom-muzeja-ap-chehova.html';
const omyur = 'https://yalta-museum.ru/ru/publish/muzeju-chehova-na-dache-omjur-12-let.html';
const promenadeHistory = 'https://les-vest.mf.bmstu.ru/les_vest/2018/3_2018/40-48.pdf#page=4';
const houseHistory = 'https://yalta-museum.ru/ru/istorija-doma-muzeja-ap-chehova.html';
const waterfrontHistory = 'https://yalta-naladoni.ru/notes/timemachine-yalta-embankment/';
const shoreStops = [
  {
    title: 'У моря',
    scene: 'Свет ещё держится над бухтой. Из-за волн почти не слышно города.',
    facts: [
      ['Каменный край', 'К концу XIX века набережная стала главной улицей Ялты. Вдоль моря появились места, где можно было гулять и сидеть лицом к воде.', promenadeHistory],
      ['Купальни на сваях', 'В Ялте у берега ставили общественные купальни на сваях. Курортная жизнь шла и на улице, и прямо над водой.', promenadeHistory],
      ['Скамьи у моря', 'Когда берег стал прогулочной улицей, здесь поставили скамьи с видом на море. Прогулка у воды стала частью жизни курорта.', promenadeHistory],
    ],
  },
  {
    title: 'У пристани',
    scene: 'У причала есть люди. Можно свернуть с набережной и подойти ближе.',
    facts: [
      ['Дорога к порту', 'До благоустройства набережная была дорогой вдоль берега от ялтинского порта к Ливадии. У неё было и рабочее, и прогулочное назначение.', waterfrontHistory],
      ['Работа на берегу', 'У набережной был участок, где разгружали песок, камень и уголь. Порт жил своей жизнью рядом с курортом.', waterfrontHistory],
      ['Спасательная станция', 'У Ливадийского моста находилась спасательная станция. Группу людей у причала художник добавил для этой прогулки.', waterfrontHistory],
    ],
  },
  {
    title: 'Поворот в город',
    scene: 'Дорога отходит от воды. За освещёнными витринами поднимаются улицы к домам и садам.',
    facts: [
      ['Французская кондитерская', 'На ялтинской набережной конца XIX века работала французская кондитерская. По соседству с прогулочными местами располагались лавки и гостиницы.', promenadeHistory],
      ['Две комнаты в «Омюре»', 'До переезда на Белую дачу Чехов снимал две комнаты в «Омюре». Там он впервые лично встретился с Максимом Горьким.', omyur],
      ['Дом с садом', 'Осенью 1898 года Чехов поселился в Ялте и купил участок в Аутке. Сад будущей Белой дачи он планировал сам.', houseHistory],
    ],
  },
];
let shoreIndex = 0;
let shoreView = '';
let dachaOrigin = 'map';
const roomObjects = {
  tea: ['Чай у окна', 'Ты берёшь чашку с блюдца. На Белой даче Чеховы пили чай и на балконе; здесь чай у окна — действие внутри сеанса.', '', 'https://yalta-museum.ru/ru/dom-muzej-ap-chehova-v-jalte.html', 'Дом-музей'],
  window: ['Цветное стекло', 'В большом окне кабинета были цветные стёкла. По воспоминаниям архитектора, они смягчали свет. Сейчас за шторой виден только сад.', '', museum, 'Справка музея'],
  desk: ['Письмо Максиму Горькому', 'Ялта, 7 июля 1900 года. Чехов просит другого писателя прислать пьесу и обещает карандашом подчеркнуть слова, неудобные для сцены.', 'Пишите, пишите и пишите, пишите обыкновенно, по-простецки', 'https://feb-web.ru/feb/chekhov/texts/sp0/pi9/pi9-092-.htm?cmd=p', 'Открыть письмо'],
  clock: ['Часы Белой дачи', 'Чехов купил в Москве часы Павла Буре. В Белой даче они стояли в гостиной. В игре часы висят в кабинете и переводятся, когда ты сохраняешь сцену.', '', museum, 'Экспозиция музея'],
};

const settings = createGameSettings();
const sound = settings.sound;
const times = ['20:30', '00:20', '03:10', '06:00'];
const phaseStatus = {
  ritual: ['Вход в сеанс', 'Стол сеанса', 'До сеанса'],
  invocation: ['Вызов писателя', 'Стол сеанса', 'Свеча зажжена'],
  briefing: ['Чехов откликнулся', 'Ялта · около 1900', 'Связь открыта'],
  'map-visit': ['', '', 'Прогулка'],
  guest: ['', '', 'В кабинете'],
  map: ['В гостях у Чехова', 'Ялта', 'Карта'],
  promenade: ['В гостях у Чехова', 'Набережная · Ялта', 'Прогулка'],
  approach: ['В гостях у Чехова', 'Ялта', 'Путь к Белой даче'],
  grounds: ['В гостях у Чехова', 'Сад · Белая дача', 'У порога'],
  corridor: ['В гостях у Чехова', 'Прихожая · Белая дача', 'Перед кабинетом'],
  room: ['В гостях у Чехова', 'Кабинет · Белая дача', 'Можно осмотреться'],
  greeting: ['В гостях у Чехова', 'Кабинет · Белая дача', 'Выбор рукописи'],
  workshop: ['Черновик', 'Кабинет · Белая дача'],
  dawn: ['Черновик', 'Кабинет · Белая дача', 'Рассвет'],
};
let pending = [];
let toastTimer;
let spent = 0;
let storyTitle = '';
let detailOpener;
// Convert landmarks in the illustration to coordinates in the current cover crop.
function alignMap() {
  const width = atlas.clientWidth;
  const height = atlas.clientHeight;
  if (!width || !height) return;
  const scale = Math.max(width / 1672, height / 941);
  const compact = width <= 636;
  const offsetX = (width - 1672 * scale) * (compact ? 1 : .64);
  const offsetY = (height - 941 * scale) * .5;
  const windowX = offsetX + 1394 * scale;
  const windowY = offsetY + 372 * scale;
  const cityX = offsetX + 1050 * scale;
  const cityY = offsetY + 610 * scale;
  const ritualScale = compact ? Math.max(width / 1672, height * .56 / 941) : scale;

  atlas.style.setProperty('--origin-x', `${windowX}px`);
  atlas.style.setProperty('--origin-y', `${windowY}px`);
  atlas.style.setProperty('--map-pan-x', `${width * .53 - windowX}px`);
  atlas.style.setProperty('--map-pan-y', `${height * .5 - windowY}px`);
  atlas.style.setProperty('--dacha-x', `${Math.max(135, Math.min(windowX - 10, width - 12))}px`);
  atlas.style.setProperty('--dacha-y', `${Math.max(12, windowY + 14)}px`);
  atlas.style.setProperty('--city-x', `${Math.max(12, Math.min(cityX, width - 80))}px`);
  atlas.style.setProperty('--city-y', compact ? '21%' : `${cityY}px`);
  scene.style.setProperty('--ritual-width', `${1672 * ritualScale}px`);
}


function renderHeader() {
  const phase = scene.dataset.phase;
  const [name, place] = phaseStatus[phase];
  const profile = authorProfile();
  const guest = guestAuthors[scene.dataset.author];
  const inGuestRoom = guest && ['guest', 'greeting', 'workshop', 'dawn'].includes(phase);
  episodeName.textContent = (phase === 'workshop' || phase === 'dawn') && storyTitle ? storyTitle
    : phase === 'briefing' ? profile.response : ['map', 'map-visit'].includes(phase) ? profile.name : inGuestRoom ? guest.name : name;
  episodeName.removeAttribute('href');
  episodePlace.textContent = ['map','map-visit','briefing'].includes(phase) ? profile.mapTitle
    : inGuestRoom ? visiting?.[0] || profile.mapTitle : place;
  const scenePlaces = {
    'map-visit': visiting?.[0], guest: 'В кабинете', room: 'В кабинете · Белая дача',
    grounds: 'У порога · Белая дача', corridor: 'Прихожая · Белая дача',
  };
  episodeStep.textContent = scenePlaces[phase] || '';
  episodeStep.hidden = !scenePlaces[phase];
  const [hours, minutes] = times[spent].split(':').map(Number);
  scene.style.setProperty('--hour-turn', `${hours * 30 + minutes * .5}deg`);
  scene.style.setProperty('--minute-turn', `${minutes * 6}deg`);
  notes.hidden = ['ritual', 'invocation', 'briefing'].includes(phase);
  musicInfo.hidden = !scene.dataset.author || ['ritual', 'invocation'].includes(phase);

  candles.forEach((candle, index) => {
    const state = index < spent ? 'spent' : index === spent && phase !== 'ritual' ? 'lit' : 'waiting';
    const label = { spent: 'погасла', lit: 'горит', waiting: 'не горит' }[state];
    candle.dataset.state = state;
    candle.setAttribute('aria-label', `Свеча ${index + 1} ${label}`);
    if (state === 'lit') candle.setAttribute('aria-current', 'step');
    else candle.removeAttribute('aria-current');
  });
}

function setPhase(phase) {
  scene.dataset.phase = phase;
  const soundLocation = { promenade: 'coast', grounds: 'outside', 'map-visit': 'outside' };
  sound.locate(soundLocation[phase] || 'study');
  invocation.hidden = phase !== 'invocation';
  briefing.hidden = phase !== 'briefing';
  const task = guestAuthors[scene.dataset.author]?.sessionTask;
  const roomTask = document.querySelector('#room-task');
  roomTask.textContent = task || '';
  roomTask.hidden = phase !== 'guest' || !task;
  mapGuide.hidden = phase !== 'map';
  mapStops.hidden = phase !== 'map';
  atlas.inert = phase !== 'map';
  atlas.setAttribute('aria-hidden', String(phase !== 'map'));
  promenade.hidden = phase !== 'promenade';
  grounds.hidden = phase !== 'grounds';
  corridor.hidden = phase !== 'corridor';
  roomControls.hidden = phase !== 'room';
  guestHotspots.hidden = phase !== 'guest';
  if (phase !== 'guest') guestNote.hidden = true;
  if (phase !== 'room') closeRoomDetail(false);
  replay.hidden = phase !== 'room';
  mapVisit.hidden = true;
  guestRoom.hidden = true;
  dock.hidden = !['map-visit', 'guest', 'room'].includes(phase);
  dockButton.hidden = phase === 'room';
  dockButton.setAttribute('aria-expanded', 'false');
  if (phase === 'map-visit' || phase === 'guest') {
    dockButton.setAttribute('aria-controls', phase === 'guest' ? 'guest-room' : 'map-visit');
    document.querySelector('#scene-detail-label').textContent = phase === 'guest' ? 'Осмотреть комнату' : 'О месте';
  }
  knock.hidden = !['room', 'guest'].includes(phase);
  visitAction.hidden = phase !== 'map-visit' || !visiting?.[4];
  document.querySelector('#map-visit-back').hidden = phase !== 'map-visit';
  renderHeader();
}

function clearTimeline() {
  pending.forEach(window.clearTimeout);
  pending = [];
}

function clearMoment() {
  window.clearTimeout(toastTimer);
  moment.hidden = true;
  candles.forEach(candle => delete candle.dataset.extinguishing);
}

function showRoom(moveFocus) {
  clearTimeline();
  setPhase('room');
  if (moveFocus) knock.focus({ preventScroll: true });
  sound.play('wind');
}

const workshop = createWorkshop({
  settings,
  sound,
  onSelect(work, resume = false) {
    if (!resume) {
      spent = 0;
      clearMoment();
    }
    storyTitle = work.title;
    setPhase('workshop');
    window.scrollTo(0, 0);
  },
  onSave(part, isLast) {
    clearMoment();
    spent = part;
    renderHeader();
    candles[part - 1].dataset.extinguishing = '';
    moment.textContent = isLast
      ? 'Последняя свеча погасла. Начинает светать.'
      : 'Сцена сохранена. Горит следующая свеча.';
    moment.hidden = false;
    toastTimer = window.setTimeout(clearMoment, 3700);
  },
  onFinish() {
    setPhase('dawn');
    window.scrollTo(0, 0);
  },
});

function resetProgress() {
  clearTimeline();
  clearMoment();
  spent = 0;
  storyTitle = '';
  workshop.reset();
  closeRoomDetail(false);
  delete scene.dataset.interior;
  delete scene.dataset.shoreStop;
}

function start() {
  void sound.start();
  opening.hidden = true;
  topBar.hidden = false;
  main.hidden = false;
  window.scrollTo(0, 0);
  resetProgress();
  delete scene.dataset.author;
  sound.setAuthor(null);
  callAuthor.disabled = false;
  document.querySelector('#call-status').textContent = '';
  setPhase('invocation');
  document.querySelector('#invocation-title').focus({ preventScroll: true });
}

function answerCall() {
  const order = ['chekhov', 'gogol', 'bulgakov', 'dostoevsky', 'mayakovsky'];
  const weights = { easy: [4, 3, 2, 1, 2], medium: [2, 3, 3, 2, 3], deep: [1, 2, 3, 4, 3] }[settings.level()];
  let roll = Math.random() * weights.reduce((sum, weight) => sum + weight, 0);
  selectAuthor(order[weights.findIndex(weight => (roll -= weight) < 0)]);
}

function selectAuthor(key, nextPhase = 'briefing') {
  scene.dataset.author = key;
  sound.setAuthor(key);
  briefingTitle.textContent = authorProfile().response;
  document.querySelector('.briefing-location').textContent = `${authorProfile().mapTitle} · ${authorProfile().mapDate}`;
  document.querySelector('#briefing-invitation').textContent = guestAuthors[scene.dataset.author]?.welcome
    || '— Заходите. Я ещё не сплю: сижу над черновиком.';
  document.querySelector('#briefing-signature').textContent = authorProfile().name;
  const briefingTask = document.querySelector('#briefing-task');
  briefingTask.textContent = guestAuthors[key]?.sessionTask || '';
  briefingTask.hidden = !briefingTask.textContent;
  if (nextPhase === 'map') {
    visit();
  } else {
    setPhase('briefing');
    briefingTitle.focus({ preventScroll: true });
  }
  alignMap();
}

function visit() {
  clearTimeline();
  const profile = authorProfile();
  document.querySelector('#map-title').textContent = profile.mapTitle;
  document.querySelector('#map-summary').textContent = `${profile.mapDate} · Выбери место на карте.`;
  const isChekhov = scene.dataset.author === 'chekhov';
  document.querySelector('#map-city').hidden = !isChekhov;
  document.querySelector('#map-dacha').hidden = !isChekhov;
  mapStops.replaceChildren(...profile.stops.flatMap(([label, , , , action], index) => {
    if (isChekhov && (action === 'walk' || action === 'home')) return [];
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'map-place cultural-stop';
    button.dataset.stop = index;
    button.textContent = label;
    return [button];
  }));
  setPhase('map');
  document.querySelector('#map-title').focus({ preventScroll: true });
}

function goToDacha() {
  clearTimeline();
  dachaOrigin = scene.dataset.phase;
  setPhase('approach');
  sound.play('steps');
  pending = [window.setTimeout(() => {
    setPhase('grounds');
    document.querySelector('#grounds-title').focus({ preventScroll: true });
  }, settings.reduceMotion() ? 200 : 1180)];
}

function enterHouse() {
  clearTimeline();
  setPhase('corridor');
  sound.play('door');
  sound.play('floor');
  document.querySelector('#corridor-title').focus({ preventScroll: true });
}

function setShoreMenu(open) {
  shoreCard.hidden = !open;
  shoreMenu.setAttribute('aria-expanded', String(open));
}

function walk(keepStop = false) {
  clearTimeline();
  if (!keepStop) {
    renderShore(0);
    setShoreMenu(false);
  }
  setPhase('promenade');
  sound.play('steps');
  shoreMenu.focus({ preventScroll: true });
}

function renderShore(index) {
  shoreIndex = index;
  shoreView = '';
  delete scene.dataset.shoreView;
  scene.dataset.shoreStop = index;
  const stop = shoreStops[index];
  document.querySelector('#shore-progress').textContent = 'Ялта · Около 1900 года';
  document.querySelector('#shore-dots').textContent = shoreStops.map((_, stop) => stop === index ? '●' : '○').join(' ');
  document.querySelector('#promenade-title').textContent = stop.title;
  document.querySelector('#shore-line').textContent = stop.scene;
  document.querySelector('#shore-back').disabled = index === 0;
  document.querySelector('#shore-forward').disabled = index === shoreStops.length - 1;
  document.querySelector('#shore-turn').setAttribute('aria-label', 'Обернуться');
  document.querySelector('#shore-turn').title = 'Обернуться';
  document.querySelector('#shore-pier').textContent = 'Подойти к людям на пристани';
  document.querySelector('#shore-pier').hidden = index !== 1;
  document.querySelector('#shore-details').replaceChildren(...stop.facts.map(([label], detail) => {
    const button = document.createElement('button');
    button.className = 'choice';
    button.type = 'button';
    button.textContent = label;
    button.dataset.shoreDetail = detail;
    return button;
  }));
}

function lookAround(view) {
  if (shoreView === view) {
    renderShore(shoreIndex);
    return;
  }
  shoreView = view;
  scene.dataset.shoreView = view;
  const landing = view === 'landing';
  document.querySelector('#promenade-title').textContent = landing ? 'На причале' : 'Взгляд назад';
  document.querySelector('#shore-line').textContent = landing
    ? 'У края пристани ждут несколько человек. Слышно, как вода плещется совсем близко.'
    : 'Вода теперь по другую руку. Ты смотришь туда, откуда пришёл.';
  const turn = document.querySelector('#shore-turn');
  turn.setAttribute('aria-label', landing ? 'Обернуться' : 'Снова смотреть вперёд');
  turn.title = turn.getAttribute('aria-label');
  document.querySelector('#shore-pier').textContent = landing ? 'Вернуться на набережную' : 'Подойти к людям на пристани';
  sound.play(landing ? 'steps' : 'wind');
}

function moveOnShore(offset) {
  const next = shoreIndex + offset;
  if (!shoreStops[next]) return;
  renderShore(next);
  sound.play('steps');
  if (!shoreCard.hidden) document.querySelector('#promenade-title').focus({ preventScroll: true });
}

function lightOpening() {
  if (enter.disabled) return;
  enter.disabled = true;
  opening.dataset.lit = '';
  void sound.start().then(() => sound.play('match'));
  pending = [window.setTimeout(start, settings.reduceMotion() ? 800 : 1900)];
}

function inspectObject(kind, opener) {
  const [title, body, quote, source, sourceLabel] = roomObjects[kind];
  scene.dataset.object = kind;
  sound.play(kind === 'tea' ? 'sisters' : kind === 'clock' ? 'tick' : kind === 'window' ? 'wind' : 'paper');
  document.querySelector('#room-detail-title').textContent = title;
  document.querySelector('#room-detail-copy').textContent = body;
  const excerpt = document.querySelector('#room-detail-quote');
  excerpt.textContent = quote;
  excerpt.hidden = !quote;
  const link = document.querySelector('#room-detail-source');
  link.href = source;
  link.querySelector('span').textContent = sourceLabel;
  document.querySelector('#room-sources').open = false;
  roomDetail.hidden = false;
  detailOpener = opener;
  document.querySelector('#close-object').focus({ preventScroll: true });
}

function greet() {
  sound.play('knock');
  setPhase('greeting');
  workshop.showShelf();
}

function showMapVisit(stop) {
  visiting = stop;
  const [title, address, copy, source, action] = stop;
  document.querySelector('#map-visit-title').textContent = title;
  document.querySelector('#map-visit-address').textContent = address;
  document.querySelector('#map-visit-copy').textContent = copy;
  guestNote.hidden = true;
  document.querySelector('#map-visit-source').href = source;
  visitAction.querySelector('span').textContent = action === 'painting' ? 'Открыть Гольбейна'
    : action === 'apartment' ? 'Войти в квартиру'
    : scene.dataset.author === 'mayakovsky' ? 'Войти в кабинет'
    : scene.dataset.author === 'bulgakov' ? 'Пройти через арку' : 'Войти в дом';
  scene.dataset.culturalView = action === 'home' ? 'home' : 'museum';
  scene.dataset.culturalStop = authorProfile().stops.indexOf(stop);
  setPhase('map-visit');
  dockButton.focus({ preventScroll: true });
}

function showGuestRoom() {
  const guest = guestAuthors[scene.dataset.author];
  document.querySelector('#guest-room-title').textContent = guest.name;
  scene.dataset.interior = visiting[4];
  document.querySelector('#guest-room-place').textContent = visiting[1];
  document.querySelector('#guest-room-copy').textContent = 'Осмотрись. Когда будешь готов, постучи.';
  guestNote.hidden = true;
  guestObjects.replaceChildren(...roomItems().map(([label], index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'choice';
    button.dataset.guestObject = index;
    button.textContent = label;
    return button;
  }));
  const positions = guestHotspotPositions[visiting[4] === 'apartment' ? 'apartment' : scene.dataset.author];
  guestHotspots.replaceChildren(...positions.flatMap((position, index) => {
    if (!position) return [];
    const button = document.createElement('button');
    const [label] = roomItems()[index];
    button.type = 'button';
    button.className = 'object-hotspot';
    button.dataset.guestObject = index;
    button.dataset.x = position[0];
    button.dataset.y = position[1];
    button.dataset.label = label;
    button.setAttribute('aria-label', label);
    return [button];
  }));
  setPhase('guest');
  alignGuestHotspots();
  dockButton.focus({ preventScroll: true });
}

function alignGuestHotspots() {
  const width = guestHotspots.clientWidth;
  const height = guestHotspots.clientHeight;
  if (!width || !height) return;
  const artWidth = Math.min(width, height * 16 / 9);
  const artHeight = artWidth * 9 / 16;
  for (const button of guestHotspots.children) {
    const x = (width - artWidth) / 2 + button.dataset.x * artWidth;
    const y = (height - artHeight) / 2 + button.dataset.y * artHeight;
    button.hidden = x < 23 || x > width - 23 || y < 23 || y > height - 23;
    button.style.left = `${x}px`;
    button.style.top = `${y}px`;
  }
}

function closeRoomDetail(restoreFocus = true) {
  roomDetail.hidden = true;
  delete scene.dataset.object;
  if (restoreFocus) detailOpener?.focus({ preventScroll: true });
}

function closeGuestObject(restoreFocus = true) {
  guestNote.hidden = true;
  if (restoreFocus) detailOpener?.focus({ preventScroll: true });
}

function resetSession() {
  sound.stop();
  sound.setAuthor(null);
  delete scene.dataset.author;
  resetProgress();
  setPhase('ritual');
  topBar.hidden = true;
  main.hidden = true;
  opening.hidden = false;
  enter.disabled = false;
  delete opening.dataset.lit;
  window.scrollTo(0, 0);
  enter.focus({ preventScroll: true });
}

new ResizeObserver(alignMap).observe(atlas);
new ResizeObserver(alignGuestHotspots).observe(guestHotspots);
alignMap();
enter.addEventListener('click', lightOpening);
callAuthor.addEventListener('click', () => {
  callAuthor.disabled = true;
  document.querySelector('#call-status').textContent = 'Прислушайся…';
  sound.play('summon');
  sound.play('paper', 1.1);
  pending = [window.setTimeout(answerCall, 2600)];
});
dockButton.addEventListener('click', () => {
  const panel = scene.dataset.phase === 'guest' ? guestRoom : mapVisit;
  panel.hidden = !panel.hidden;
  dockButton.setAttribute('aria-expanded', String(!panel.hidden));
});
scene.addEventListener('click', event => {
  if (event.target.closest('button, a, #scene-dock, #map-visit, #guest-room, #shore-card, #room-detail, #guest-object-note')) return;
  if (!roomDetail.hidden) closeRoomDetail();
  else if (!guestNote.hidden) closeGuestObject();
  else if (!mapVisit.hidden || !guestRoom.hidden) dockButton.click();
  else if (!shoreCard.hidden && scene.dataset.phase === 'promenade') setShoreMenu(false);
});
const humanDialog = document.querySelector('#human-story');
let downOnBackdrop = false;
function onBackdrop(event) {
  const box = humanDialog.getBoundingClientRect();
  return event.target === humanDialog && (event.clientX < box.left || event.clientX > box.right
    || event.clientY < box.top || event.clientY > box.bottom);
}
humanDialog.addEventListener('pointerdown', event => { downOnBackdrop = onBackdrop(event); });
humanDialog.addEventListener('click', event => { if (downOnBackdrop && onBackdrop(event)) humanDialog.close(); });
document.querySelectorAll('[data-human]').forEach(button => button.addEventListener('click', () => {
  const profile = authorProfile();
  const phase = scene.dataset.phase;
  const index = phase === 'map-visit' ? profile.stops.indexOf(visiting) : phase === "promenade" ? 0
    : ["grounds", "corridor"].includes(phase) ? 2 : null;
  const [copy, source] = placeSurprises[scene.dataset.author]?.[index] || humanStories[scene.dataset.author];
  document.querySelector('#human-author').textContent = profile.name;
  document.querySelector('#human-copy').textContent = copy;
  document.querySelector('#human-source').href = source;
  document.querySelector('#human-story').showModal();
}));
musicInfo.addEventListener('click', () => {
  const [title, copy] = sessionScores[scene.dataset.author];
  document.querySelector('#score-title').textContent = title;
  document.querySelector('#score-copy').textContent = copy;
  document.querySelector('#music-dialog').showModal();
});
document.querySelectorAll('[data-author-picker]').forEach(button => button.addEventListener('click', () => {
  authorOptions.replaceChildren(...Object.entries(authorCulture).map(([key, profile]) => {
    const isCurrent = key === scene.dataset.author;
    const choice = document.createElement('button');
    choice.type = 'button';
    choice.className = 'choice';
    choice.dataset.authorChoice = key;
    choice.textContent = profile.name;
    if (isCurrent) {
      choice.disabled = true;
      choice.setAttribute('aria-current', 'true');
    }
    const place = document.createElement('span');
    place.textContent = isCurrent ? 'Сейчас в сеансе' : profile.mapTitle;
    choice.append(place);
    return choice;
  }));
  authorPicker.showModal();
}));
authorOptions.addEventListener('click', event => {
  const button = event.target.closest('[data-author-choice]');
  if (!button || button.disabled) return;
  const phase = scene.dataset.phase;
  authorPicker.close();
  resetProgress();
  selectAuthor(button.dataset.authorChoice, phase);
});
meet.addEventListener('click', visit);
replay.addEventListener('click', start);
knock.addEventListener('click', greet);
mapStops.addEventListener('click', event => {
  const button = event.target.closest('[data-stop]');
  if (button) showMapVisit(authorProfile().stops[Number(button.dataset.stop)]);
});
document.querySelector('#map-visit-back').addEventListener('click', visit);
document.querySelector('#map-visit-action').addEventListener('click', () => {
  if (visiting[4] === 'painting') painting.showModal();
  else {
    sound.play('floor');
    showGuestRoom();
  }
});
function inspectGuestObject(event) {
  const button = event.target.closest('[data-guest-object]');
  if (!button) return;
  const [label, copy, source, special] = roomItems()[Number(button.dataset.guestObject)];
  detailOpener = button;
  document.querySelector('#guest-object-title').textContent = label;
  document.querySelector('#guest-object-copy').textContent = copy;
  const link = document.querySelector('#guest-object-source');
  link.hidden = !source;
  if (source) link.href = source;
  document.querySelector('#guest-object-painting').hidden = special !== 'painting';
  const effect = ['Выпить чай', 'Самовар'].includes(label) ? 'sisters' : label.startsWith('Окно') ? 'wind' : 'paper';
  sound.play(effect);
  guestNote.hidden = false;
  document.querySelector('#close-guest-object').focus({ preventScroll: true });
}
guestObjects.addEventListener('click', inspectGuestObject);
guestHotspots.addEventListener('click', inspectGuestObject);
document.querySelector('#close-guest-object').addEventListener('click', () => closeGuestObject());
document.querySelector('#guest-object-painting').addEventListener('click', () => painting.showModal());
document.querySelector('.brand').addEventListener('click', event => {
  event.preventDefault();
  resetSession();
});
reset.addEventListener('click', resetSession);
document.querySelector('#map-city').addEventListener('click', () => walk());
document.querySelector('#map-dacha').addEventListener('click', goToDacha);
document.querySelector('#shore-dacha').addEventListener('click', goToDacha);
document.querySelector('#back-map').addEventListener('click', visit);
document.querySelector('#enter-house').addEventListener('click', enterHouse);
document.querySelector('#enter-study').addEventListener('click', () => {
  sound.play('floor');
  showRoom(true);
});
document.querySelector('#return-yalta').addEventListener('click', () => walk(dachaOrigin === 'promenade'));
shoreMenu.addEventListener('click', () => {
  setShoreMenu(shoreCard.hidden);
  if (!shoreCard.hidden) document.querySelector('#promenade-title').focus({ preventScroll: true });
});
const returnFromDacha = () => {
  clearTimeline();
  if (dachaOrigin === 'promenade') walk(true);
  else visit();
};
document.querySelector('#scene-back').addEventListener('click', () => {
  const phase = scene.dataset.phase;
  switch (phase) {
    case 'invocation': resetSession(); break;
    case 'briefing': start(); break;
    case 'map-visit': if (!mapVisit.hidden) dockButton.click(); else visit(); break;
    case 'guest':
      if (!guestNote.hidden) closeGuestObject();
      else if (!guestRoom.hidden) dockButton.click();
      else showMapVisit(visiting);
      break;
    case 'map': setPhase('briefing'); briefingTitle.focus(); break;
    case 'promenade':
      if (!shoreCard.hidden) { setShoreMenu(false); shoreMenu.focus(); }
      else if (shoreView) renderShore(shoreIndex);
      else if (shoreIndex > 0) moveOnShore(-1);
      else visit();
      break;
    case 'approach':
    case 'grounds': returnFromDacha(); break;
    case 'corridor': setPhase('grounds'); break;
    case 'room':
      if (!roomDetail.hidden) closeRoomDetail();
      else setPhase('corridor');
      break;
    case 'greeting':
      workshop.hideShelf();
      if (guestAuthors[scene.dataset.author]) showGuestRoom();
      else showRoom(true);
      break;
    case 'workshop':
    case 'dawn': workshop.back(() => setPhase('greeting')); break;
  }
});
document.querySelectorAll('[data-session-guide]').forEach(button => {
  button.addEventListener('click', () => guide.showModal());
});
document.querySelector('#shore-back').addEventListener('click', () => moveOnShore(-1));
document.querySelector('#shore-forward').addEventListener('click', () => moveOnShore(1));
document.querySelector('#shore-turn').addEventListener('click', () => lookAround('reverse'));
document.querySelector('#shore-pier').addEventListener('click', () => lookAround('landing'));
document.querySelector('#shore-details').addEventListener('click', event => {
  const button = event.target.closest('[data-shore-detail]');
  if (!button) return;
  const [label, fact, source] = shoreStops[shoreIndex].facts[Number(button.dataset.shoreDetail)];
  workshop.openNotes(button, [label, fact, '', source]);
});
notes.addEventListener('click', () => {
  const phase = scene.dataset.phase;
  if (phase === 'map-visit') {
    const [label, address, copy, source] = visiting;
    workshop.openNotes(notes, [label, address, '', source, '', [copy]]);
  } else if (phase === 'promenade') {
    const stop = shoreStops[shoreIndex];
    workshop.openNotes(notes, [stop.title, 'Зарисовка Ялты рубежа XIX и XX веков.', '', promenadeHistory,
      '', stop.facts.map(([, fact]) => fact)]);
  } else if (['approach', 'grounds', 'corridor', 'room'].includes(phase)) {
    const object = roomObjects[scene.dataset.object];
    workshop.openNotes(notes, object?.slice(0, 4) || ['Белая дача', '', '', houseHistory, museum, [
      'Чехов поселился в Ялте в 1898 году. Белая дача стала домом для него, матери и сестры.',
      'В кабинете стоял светлый письменный стол, привезённый из Мелихова.',
      'Разговоры с гостем и решения в рукописях придуманы для игры.',
    ]]);
  } else {
    workshop.openNotes(notes);
  }
});
const biographyDialog = document.querySelector('#biography');
const biographyTimeline = document.querySelector('#biography-timeline');
const chekhovTimeline = [...biographyTimeline.children].map(node => node.cloneNode(true));
document.querySelectorAll('[data-biography]').forEach(button => {
  button.addEventListener('click', () => {
    const profile = authorProfile();
    document.querySelector('#biography-title').textContent = profile.name;
    document.querySelector('#biography-source').href = profile.source;
    const entries = profile.timeline?.map(([date, copy]) => {
      const row = document.createElement('li');
      const heading = document.createElement('h3');
      const text = document.createElement('p');
      heading.textContent = date;
      text.textContent = copy;
      row.append(heading, text);
      return row;
    });
    biographyTimeline.replaceChildren(...(entries || chekhovTimeline));
    biographyDialog.showModal();
  });
});
roomControls.addEventListener('click', event => {
  const button = event.target.closest('[data-object]');
  if (button) inspectObject(button.dataset.object, button);
});
document.querySelector('#close-object').addEventListener('click', () => closeRoomDetail());
scene.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (!roomDetail.hidden) closeRoomDetail();
  else if (!guestNote.hidden) closeGuestObject();
});


const futureTrack = document.querySelector('#future-track');
const futurePosition = document.querySelector('#future-position');
const futurePrevious = document.querySelector('[data-carousel="prev"]');
const futureNext = document.querySelector('[data-carousel="next"]');

function getCarouselStep() {
  return futureTrack.children[1].offsetLeft - futureTrack.children[0].offsetLeft;
}

function updateCarousel() {
  const maxScroll = futureTrack.scrollWidth - futureTrack.clientWidth;
  const step = getCarouselStep();
  if (!step || !futureTrack.clientWidth) return;
  const first = Math.round(futureTrack.scrollLeft / step) + 1;
  const visible = Math.round(futureTrack.clientWidth / step);
  futurePrevious.disabled = futureTrack.scrollLeft <= 1;
  futureNext.disabled = futureTrack.scrollLeft >= maxScroll - 1;
  futurePosition.textContent = first + '–' + Math.min(futureTrack.children.length, first + visible - 1) + ' из ' + futureTrack.children.length;
}

function prefersStillScenes() {
  return document.documentElement.dataset.motion === 'reduced' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

for (const [control, direction] of [[futurePrevious, -1], [futureNext, 1]]) {
  control.addEventListener('click', () => {
    futureTrack.scrollBy({ left: getCarouselStep() * direction, behavior: prefersStillScenes() ? 'instant' : 'smooth' });
  });
}
futureTrack.addEventListener('scroll', updateCarousel, { passive: true });
new ResizeObserver(updateCarousel).observe(futureTrack);

let subscriptionFeedback;
document.querySelector('#future-subscribe').addEventListener('click', event => {
  const status = document.querySelector('#future-status');
  status.textContent = 'Подписка пока недоступна.';
  window.clearTimeout(subscriptionFeedback);
  subscriptionFeedback = window.setTimeout(() => { status.textContent = ''; }, 4500);
  if (prefersStillScenes()) return;
  const button = event.currentTarget;
  for (const target of [button, button.closest('.future-authors')]) {
    target.getAnimations().forEach(animation => animation.cancel());
    target.animate([
      { transform: 'translateX(0)' }, { transform: 'translateX(-2px)' },
      { transform: 'translateX(2px)' }, { transform: 'translateX(-1px)' }, { transform: 'translateX(0)' },
    ], { duration: 230 });
  }
  navigator.vibrate?.(35);
});
