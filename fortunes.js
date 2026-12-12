const fortuneArt = {
  chekhov: '#e8c99f', gogol: '#e4bd8e', bulgakov: '#e8af7b',
  dostoevsky: '#d8bd9b', mayakovsky: '#e99f83',
};

const randomFortuneBooks = {
  master: {
    edition: 'Журнал «Москва», 1966, № 11',
    source: 'https://imwerden.de/pdf/bulgakov_master_i_margarita_moskva_1966_11__ocr.pdf',
    excerpts: [
      ['Я — часть той силы, что вечно хочет зла и вечно совершает благо.', 'Эпиграф · Гёте, «Фауст»'],
      ['Этого не может быть!', 'Глава 10'],
      ['Как назло, линия испортилась.', 'Глава 10'],
      ['А кто она такая?', 'Глава 13'],
    ],
  },
  heart: {
    edition: 'Журнал «Грани», Франкфурт, 1968, № 69',
    source: 'https://vtoraya-literatura.com/pdf/grani_069_1968__ocr.pdf',
    excerpts: [
      ['Вьюга в подворотне ревет мне отходную, и я вою с ней.', 'Глава 1'],
      ['Живуч собачий дух.', 'Глава 1'],
      ['Доктор Борменталь, статистика — ужасная вещь.', 'Глава 3'],
      ['Разруха, Филипп Филиппович.', 'Глава 3'],
    ],
  },
  eggs: {
    edition: 'PDF-издание «100 лучших книг всех времён»',
    source: 'https://www.100bestbooks.ru/files/Bulgakov_Rokovye_yaitsa.pdf',
    excerpts: [
      ['Профессор зажег верхний матовый шар и огляделся.', 'Глава I'],
      ['Бескормица!', 'Глава I'],
      ['Что вам нужно?', 'Глава XI'],
      ['Остервеневшая Москва заперла все окна, все двери.', 'Глава XII'],
      ['Беда кончилась.', 'Глава XII'],
    ],
  },
};

const sentenceSegmenter = typeof Intl.Segmenter === 'function'
  ? new Intl.Segmenter('ru', { granularity: 'sentence' })
  : null;

function completeSentences(paragraph) {
  const segments = sentenceSegmenter
    ? [...sentenceSegmenter.segment(paragraph)]
    : [...paragraph.matchAll(/[^.!?…]+[.!?…]+[»”"’)]*/gu)].map(match => ({ segment: match[0], index: match.index }));
  return segments.filter(({ segment }) => /[.!?…][»”"’)]*$/u.test(segment.trim()));
}

function paginateBook(text, verse) {
  const content = verse ? text : text.split(/\r?\n/).slice(2).join('\n').split(/\nИсточник текста:/)[0];
  const paragraphs = (verse ? content.split(/\r?\n\s*\r?\n/) : content.split(/\r?\n/)).filter(line => line.trim());
  const lines = paragraphs.flatMap(raw => {
    const originalLines = raw.trim().split(/\r?\n/).map(line => line.trim().replace(/\s+/gu, ' '));
    const paragraph = originalLines.join(' ');
    const rows = [];
    let offset = 0;
    for (const original of originalLines) {
      if (verse) {
        rows.push({ paragraph, offset });
      } else {
        let start = 0;
        for (const word of original.matchAll(/\S+/gu)) {
          if (word.index > start && word.index + word[0].length - start > 57) {
            rows.push({ paragraph, offset: offset + start });
            start = word.index;
          }
        }
        rows.push({ paragraph, offset: offset + start });
      }
      offset += original.length + 1;
    }
    return rows;
  });
  const pages = [];
  const capacity = verse ? 24 : 30;
  for (let index = 0; index < lines.length; index += capacity) pages.push(lines.slice(index, index + capacity));
  return pages;
}

function readFortuneSentence(pages, page, line) {
  const rows = pages.flat();
  const start = (page - 1) * pages[0].length + line - 1;
  let previousParagraph;
  for (let index = start; index < rows.length; index += 1) {
    const { paragraph, offset } = rows[index];
    if (paragraph === previousParagraph) continue;
    const match = completeSentences(paragraph).find(({ segment, index: from }) => from + segment.length > offset);
    if (match) return match.segment.trim();
    previousParagraph = paragraph;
  }
  for (let index = start - 1; index >= 0; index -= 1) {
    const { paragraph } = rows[index];
    if (paragraph === previousParagraph) continue;
    const match = completeSentences(paragraph).at(-1);
    if (match) return match.segment.trim();
    previousParagraph = paragraph;
  }
  return '';
}

function drawRandomExcerpt(book, deck) {
  if (!deck.remaining.length) {
    deck.remaining = book.excerpts.map((_, index) => index);
  }
  const eligible = deck.remaining.filter(index => index !== deck.last);
  const index = eligible[Math.floor(Math.random() * eligible.length)];
  deck.remaining = deck.remaining.filter(candidate => candidate !== index);
  deck.last = index;
  return book.excerpts[index];
}

function loadFortuneDeck(key, size) {
  try {
    const saved = JSON.parse(localStorage.getItem('svecha-lots-' + key + '-1'));
    if (Number.isInteger(saved?.last) && saved.last >= 0 && saved.last < size && Array.isArray(saved.remaining)) {
      const remaining = [...new Set(saved.remaining.filter(index => Number.isInteger(index)
        && index >= 0 && index < size && index !== saved.last))];
      return { remaining, last: saved.last };
    }
  } catch {
    // The deck stays in memory if storage is unavailable.
  }
  return { remaining: [], last: null };
}

function createFortune() {
  const panel = document.querySelector('#fortune');
  const get = id => document.querySelector('#fortune-' + id);
  const card = get('card');
  const canvas = get('canvas');
  const dates = new Intl.DateTimeFormat('ru-RU', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const times = new Intl.DateTimeFormat('ru-RU', { hour: '2-digit', minute: '2-digit' });
  const authorAddress = {
    chekhov: 'Чеховым', gogol: 'Гоголем', bulgakov: 'Булгаковым',
    dostoevsky: 'Достоевским', mayakovsky: 'Маяковским',
  };
  const apply = { page: get('page'), direction: get('direction'), line: get('line') };
  const decks = new Map();
  const submit = get('submit');
  let session;
  let reading;
  let renderId = 0;

  function clearExport(keepImage = false) {
    if (!keepImage) {
      get('image').hidden = true;
      get('image').removeAttribute('src');
    }
    get('export-status').hidden = true;
    const link = get('save');
    link.removeAttribute('href');
    link.setAttribute('aria-disabled', 'true');
  }

  function options(select, values) {
    select.replaceChildren(...values.map(value => new Option(value, value)));
  }

  function numbers(length) {
    return Array.from({ length }, (_, index) => index + 1);
  }

  function updateLines() {
    const page = Number(apply.page.value);
    const lines = numbers(session.pages[page - 1].length);
    options(apply.line, lines);
    describeLine();
  }

  function selectedPosition() {
    const page = Number(apply.page.value);
    const line = Number(apply.line.value);
    const length = apply.line.options.length;
    const lower = apply.direction.value === 'bottom';
    return { page, line, length, lower, physical: lower ? length - line + 1 : line };
  }

  function describeLine() {
    const { length } = selectedPosition();
    get('position').textContent = 'Строк на странице: ' + length + ' · Страниц в цифровой вёрстке: ' + session.pages.length;
    card.hidden = true;
    renderId += 1;
    clearExport();
  }

  function imageAsset(name) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = 'assets/' + name;
    });
  }

  function wrapLines(context, copy, width) {
    const lines = [];
    let line = '';
    for (const word of copy.split(/\s+/)) {
      if (line && context.measureText(line + ' ' + word).width > width) {
        lines.push(line);
        line = '';
      }
      line += line ? ' ' + word : word;
    }
    lines.push(line);
    return lines;
  }

  function wrap(context, copy, x, y, width, step) {
    wrapLines(context, copy, width).forEach((line, index) => context.fillText(line, x, y + index * step, width));
  }

  function drawPassage(context, author, text, left) {
    const style = author === 'mayakovsky' ? 'bold' : 'italic';
    let size = 56;
    let lines;
    do {
      context.font = style + ' ' + size + 'px Georgia, serif';
      lines = wrapLines(context, text, 480);
      if (lines.length * size * 1.18 <= 580) break;
      size -= 2;
    } while (size >= 12);
    const step = Math.min(size * 1.18, 580 / lines.length);
    lines.forEach((line, index) => context.fillText(line, left, 420 + index * step, 480));
  }

  async function renderCard() {
    const id = ++renderId;
    clearExport(true);
    const author = session.author;
    const data = reading;
    const [background, logo] = await Promise.all([imageAsset('fortune-' + author + '.jpg'), imageAsset('wordmark.svg')]);
    if (id !== renderId || !panel.open) return;
    const { width, height } = canvas;
    const context = canvas.getContext('2d');
    context.drawImage(background, 0, 0, width, height);
    const shade = context.createLinearGradient(0, 0, 710, 0);
    shade.addColorStop(0, '#120f0ed9');
    shade.addColorStop(.72, '#120f0e73');
    shade.addColorStop(1, '#120f0e00');
    context.fillStyle = shade;
    context.fillRect(0, 0, width, height);

    const left = 75;
    const accent = fortuneArt[author];
    context.fillStyle = '#fff0d9';
    const logoWidth = 188;
    context.drawImage(logo, left, 69, logoWidth, logoWidth * logo.naturalHeight / logo.naturalWidth);
    const recipient = get('recipient').value.trim().replace(/\s+/g, ' ');
    if (recipient) {
      context.fillStyle = accent;
      context.font = '29px Georgia, serif';
      context.fillText('Кому: ' + recipient, left, 265, 485);
    }
    context.fillStyle = '#fff0d9';
    drawPassage(context, author, data.text, left);

    context.fillStyle = accent;
    context.fillRect(left, 1018, 92, 2);
    context.font = 'italic 32px Georgia, serif';
    wrap(context, data.seance, left, 1070, 470, 39);
    context.font = '25px Georgia, serif';
    wrap(context, data.date, left, 1160, 460, 33);
    context.fillStyle = '#eee1ce';
    context.font = '21px system-ui, sans-serif';
    wrap(context, data.credit, left, 1218, 485, 25);
    const jpeg = canvas.toDataURL('image/jpeg', .88);
    if (!jpeg.startsWith('data:image/jpeg;base64,')) throw new Error('JPEG encoding failed');
    const image = get('image');
    image.src = jpeg;
    image.hidden = false;
    const link = get('save');
    link.href = jpeg;
    link.download = data.file;
    link.setAttribute('aria-disabled', 'false');
  }

  function draw() {
    const result = renderCard();
    const id = renderId;
    void result.catch(() => {
      if (id !== renderId) return;
      clearExport();
      const status = get('export-status');
      status.textContent = 'JPEG не сформировался. Нажми «Открыть карточку», чтобы повторить.';
      status.hidden = false;
    });
  }

  apply.page.addEventListener('change', updateLines);
  [apply.direction, apply.line].forEach(control => {
    control.addEventListener('change', describeLine);
  });
  get('recipient').addEventListener('input', () => {
    if (!card.hidden) draw();
  });
  get('save').addEventListener('click', async event => {
    const link = event.currentTarget;
    const jpeg = link.getAttribute('href');
    if (!jpeg) return;
    const status = get('export-status');
    if (typeof window.showSaveFilePicker === 'function') {
      event.preventDefault();
      try {
        const handle = await window.showSaveFilePicker({
          suggestedName: link.download,
          types: [{ description: 'JPEG', accept: { 'image/jpeg': ['.jpg', '.jpeg'] } }],
        });
        const bytes = Uint8Array.from(atob(jpeg.split(',')[1]), character => character.charCodeAt(0));
        const writable = await handle.createWritable();
        await writable.write(new Blob([bytes], { type: 'image/jpeg' }));
        await writable.close();
        status.textContent = 'Карточка сохранена.';
        status.hidden = false;
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
    }
    status.textContent = 'Если браузер не начал скачивание, нажми правой кнопкой на изображение или удерживай его на телефоне, чтобы сохранить.';
    status.hidden = false;
  });
  panel.addEventListener('close', () => {
    renderId += 1;
    clearExport();
    session?.opener.focus();
  });
  get('form').addEventListener('submit', event => {
    event.preventDefault();
    if (!session.random && !session.pages) return;
    let text;
    let location;
    let fileSuffix;
    if (session.random) {
      const deck = decks.get(session.key);
      [text, location] = drawRandomExcerpt(session.random, deck);
      fileSuffix = 'zhrebiy-' + (deck.last + 1);
      submit.textContent = 'Вытянуть ещё фразу';
      try {
        localStorage.setItem('svecha-lots-' + session.key + '-1', JSON.stringify(deck));
      } catch {
        // The current deck still works for the rest of the visit.
      }
    } else {
      const { page, line, lower, physical } = selectedPosition();
      text = readFortuneSentence(session.pages, page, physical);
      location = 'выбор: стр. ' + page + ' · строка ' + line + (lower ? ' снизу' : ' сверху');
      fileSuffix = page + '-' + line;
    }
    if (!text) return;
    const work = workshopWorks[session.key];
    const now = new Date();
    const date = dates.format(now) + ' · ' + times.format(now);
    const seance = 'Спиритический сеанс с ' + authorAddress[session.author];
    reading = { text, date, seance, file: `svecha-${session.key}-${fileSuffix}.jpg`, credit: '«' + work.title + '» · ' + session.edition + ' · ' + location };
    get('author').textContent = reading.seance;
    get('date').textContent = reading.date;
    get('text').textContent = text;
    get('source').textContent = reading.credit + '.';
    const sourceLink = get('edition');
    sourceLink.href = session.source;
    sourceLink.hidden = !session.source;
    get('link').href = work.source;
    card.hidden = false;
    draw();
    if (event.submitter !== get('redraw')) {
      get('author').focus({ preventScroll: true });
      card.scrollIntoView({ block: 'nearest' });
    }
  });

  return async (author, key, opener) => {
    const random = randomFortuneBooks[key];
    const current = { author, key, opener, random, pages: null };
    session = current;
    reading = null;
    get('recipient').value = '';
    card.hidden = true;
    nameWork(get('book'), key, '«' + workshopWorks[key].title + '»');
    apply.direction.value = 'top';
    get('coordinates').hidden = Boolean(random);
    get('random').hidden = !random;
    get('redraw').hidden = !random;
    apply.page.disabled = true;
    apply.line.disabled = true;
    submit.textContent = random ? 'Вытянуть фразу' : 'Открыть карточку';
    submit.disabled = true;
    get('position').textContent = '';
    get('guide').hidden = Boolean(random);
    get('guide').textContent = 'Открываем книгу…';
    panel.showModal();
    if (random) {
      current.edition = random.edition;
      current.source = random.source;
      if (!decks.has(key)) decks.set(key, loadFortuneDeck(key, random.excerpts.length));
    } else {
      try {
        const response = await fetch('assets/books/' + key + '.txt');
        if (!response.ok) throw new Error('Book text unavailable');
        const text = await response.text();
        current.pages = paginateBook(text, author === 'mayakovsky');
        const footer = text.match(/^Источник текста: (.+)$/m)?.[1];
        current.source = footer?.match(/https?:[^\s)]+/)?.[0] || workshopWorks[key].source;
        const volume = footer?.match(/Т\. (\d+)/)?.[1];
        const origin = author === 'mayakovsky' ? 'тексту из библиотеки проекта'
          : footer?.includes('feb-web') ? 'тексту ФЭБ'
            : volume ? 'изд. «Наука», ПСС, т. ' + volume : 'тексту из библиотеки проекта';
        current.edition = 'Цифровая вёрстка «Свечи» по ' + origin;
      } catch {
        // Keep the address controls disabled until the actual text is available.
      }
    }
    if (session !== current || !panel.open) return;
    if (random) {
      submit.disabled = false;
      return;
    }
    if (!current.pages?.length) {
      get('guide').textContent = 'Текст книги не загрузился. Закрой окно и попробуй открыть его снова.';
      return;
    }
    options(apply.page, numbers(current.pages.length));
    get('guide').textContent = 'Выбери страницу и строку в цифровой вёрстке «Свечи». На карточке появится законченная фраза из этого места.';
    apply.page.disabled = false;
    apply.line.disabled = false;
    submit.disabled = false;
    updateLines();
  };
}
