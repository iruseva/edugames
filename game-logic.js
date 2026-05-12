(function (root) {
  const VOWELS = ["а", "ъ", "о", "у", "е", "и", "я", "ю"];

  const words = [
    "молив", "книга", "училище", "ябълка", "слънце", "куче", "котка", "песен",
    "река", "гора", "море", "влак", "майка", "герой", "звезда", "хляб",
    "цвете", "птица", "дете", "топка", "жаба", "риба", "маса", "сняг",
    "часовник", "прозорец", "градина", "приятел", "чадър", "път"
  ];

  const speechWords = [
    { word: "ученик", answer: "дума за предмет", explain: "Назовава човек." },
    { word: "молив", answer: "дума за предмет", explain: "Назовава предмет." },
    { word: "котка", answer: "дума за предмет", explain: "Назовава животно." },
    { word: "зелена", answer: "дума за признак", explain: "Казва каква е." },
    { word: "весело", answer: "дума за признак", explain: "Описва признак." },
    { word: "висок", answer: "дума за признак", explain: "Казва какъв е." },
    { word: "чете", answer: "дума за действие", explain: "Показва какво прави." },
    { word: "играе", answer: "дума за действие", explain: "Показва действие." },
    { word: "пее", answer: "дума за действие", explain: "Показва действие." },
    { word: "пише", answer: "дума за действие", explain: "Показва действие." },
    { word: "бърз", answer: "дума за признак", explain: "Казва какъв е." },
    { word: "учител", answer: "дума за предмет", explain: "Назовава човек." }
  ];

  const capitalTasks = [
    {
      prompt: "Кое изречение е написано правилно?",
      answer: "Мария чете книга.",
      options: ["мария чете книга.", "Мария чете книга.", "Мария чете Книга.", "мария Чете книга."]
    },
    {
      prompt: "Кое изречение е написано правилно?",
      answer: "Иван живее в София.",
      options: ["Иван живее в София.", "иван живее в София.", "Иван живее в софия.", "иван живее в софия."]
    },
    {
      prompt: "Кое изречение е написано правилно?",
      answer: "Река Дунав е голяма.",
      options: ["река Дунав е голяма.", "Река дунав е голяма.", "Река Дунав е голяма.", "река дунав е голяма."]
    },
    {
      prompt: "Кое изречение е написано правилно?",
      answer: "Аз имам куче Рекс.",
      options: ["Аз имам куче Рекс.", "аз имам куче Рекс.", "Аз имам куче рекс.", "аз имам куче рекс."]
    },
    {
      prompt: "Кое изречение е написано правилно?",
      answer: "Петър отиде във Варна.",
      options: ["петър отиде във Варна.", "Петър отиде във варна.", "Петър отиде във Варна.", "петър отиде във варна."]
    },
    {
      prompt: "Кое изречение е написано правилно?",
      answer: "Мила рисува цвете.",
      options: ["Мила рисува цвете.", "мила рисува цвете.", "Мила Рисува цвете.", "мила Рисува Цвете."]
    }
  ];

  const heroes = {
    Shelly: { avatar: "🐚", title: "Shelly е готова!", ability: "Гласен заряд", intro: "Получаваш +2 точки при задачи за гласна и съгласна." },
    Colt: { avatar: "🎯", title: "Colt влиза в арената!", ability: "Точна серия", intro: "При серия от 3 верни получаваш +5 точки." },
    Nita: { avatar: "🧸", title: "Nita и мечето помагат!", ability: "Сричков мечок", intro: "Получаваш +2 точки при сричкови задачи." },
    Poco: { avatar: "🎸", title: "Poco пее за кураж!", ability: "Мелодия", intro: "Веднъж в играта грешката няма да прекъсне серията." },
    Jessie: { avatar: "🔧", title: "Jessie има план!", ability: "Гаечен ключ", intro: "Супер умението скрива един грешен отговор." },
    Bull: { avatar: "🐂", title: "Bull зарежда силно!", ability: "Силен тласък", intro: "На всеки 4 верни отговора получаваш +10 точки." }
  };

  function rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
  function pick(arr) { return arr[rand(0, arr.length - 1)]; }
  function shuffle(arr) { return arr.slice().sort(() => Math.random() - .5); }

  function escapeHtml(text) {
    return String(text)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function countSyllables(word) {
    return [...word.toLowerCase()].filter(letter => VOWELS.includes(letter)).length || 1;
  }

  function highlightedWord(word, index) {
    return [...word].map((letter, i) => {
      const safe = escapeHtml(letter);
      return i === index ? `<span class="focus-letter">${safe}</span>` : safe;
    }).join("");
  }

  function makeLetterTask() {
    const word = pick(words);
    const letters = [...word];
    const index = rand(0, letters.length - 1);
    const letter = letters[index].toLowerCase();
    const answer = VOWELS.includes(letter) ? "гласна" : "съгласна";
    return {
      kind: "letters",
      type: "🔎 Буквен детектив",
      questionHtml: `В думата <span class="word">${highlightedWord(word, index)}</span> буквата <span class="focus-letter">${escapeHtml(letters[index])}</span> е...`,
      instruction: "Определи дали оцветената буква е гласна или съгласна.",
      answer,
      explanation: answer === "гласна" ? "Гласните са: а, ъ, о, у, е, и, я, ю." : "Съгласните се произнасят с преграда или шум.",
      options: shuffle(["гласна", "съгласна", "сричка", "изречение"])
    };
  }

  function makeSyllableTask() {
    const word = pick(words);
    const answer = countSyllables(word);
    const maxChoice = Math.max(4, answer + 2);
    const choices = new Set([String(answer)]);
    while (choices.size < 4) choices.add(String(rand(1, maxChoice)));
    return {
      kind: "syllables",
      type: "🥁 Сричков ритъм",
      questionHtml: `Колко срички има думата <span class="word">${escapeHtml(word)}</span>?`,
      instruction: "Произнеси думата бавно и пляскай на всяка сричка.",
      answer: String(answer),
      explanation: `В думата „${word}“ има ${answer} ${answer === 1 ? "сричка" : "срички"}.`,
      options: shuffle([...choices])
    };
  }

  function makeSpeechTask() {
    const item = pick(speechWords);
    return {
      kind: "speech",
      type: "📝 Дума в действие",
      questionHtml: `Каква дума е <span class="word">${escapeHtml(item.word)}</span>?`,
      instruction: "Помисли дали думата назовава предмет, признак или действие.",
      answer: item.answer,
      explanation: item.explain,
      options: shuffle(["дума за предмет", "дума за признак", "дума за действие", "изречение"])
    };
  }

  function makeCapitalTask() {
    const task = pick(capitalTasks);
    return {
      kind: "capital",
      type: "🔠 Главна буква",
      questionHtml: escapeHtml(task.prompt),
      instruction: "Началото на изречение и собствените имена се пишат с главна буква.",
      answer: task.answer,
      explanation: "Изречението започва с главна буква. Собствените имена също се пишат с главна буква.",
      options: shuffle(task.options)
    };
  }

  function makeTask(mode) {
    if (mode === "letters") return makeLetterTask();
    if (mode === "syllables") return makeSyllableTask();
    if (mode === "speech") return makeSpeechTask();
    if (mode === "capital") return makeCapitalTask();
    return pick([makeLetterTask, makeSyllableTask, makeSpeechTask, makeCapitalTask])();
  }

  function calculateBasePoints(streak) {
    return 10 + Math.min(streak * 2, 12);
  }

  function calculateHeroBonus(hero, currentTaskKind, streak, correct) {
    let bonus = 0;
    let note = "";

    if (hero === "Shelly" && currentTaskKind === "letters") {
      bonus += 2; note = " Бонус от Shelly: +2!";
    }
    if (hero === "Nita" && currentTaskKind === "syllables") {
      bonus += 2; note = " Бонус от Nita: +2!";
    }
    if (hero === "Colt" && streak > 0 && streak % 3 === 0) {
      bonus += 5; note = " Colt уцели серия: +5!";
    }
    if (hero === "Bull" && correct > 0 && correct % 4 === 0) {
      bonus += 10; note = " Bull направи силен тласък: +10!";
    }

    return { bonus, note };
  }

  const GameLogic = {
    VOWELS,
    words,
    speechWords,
    capitalTasks,
    heroes,
    rand,
    pick,
    shuffle,
    escapeHtml,
    countSyllables,
    highlightedWord,
    makeLetterTask,
    makeSyllableTask,
    makeSpeechTask,
    makeCapitalTask,
    makeTask,
    calculateBasePoints,
    calculateHeroBonus
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = GameLogic;
  }
  root.GameLogic = GameLogic;
})(typeof globalThis !== "undefined" ? globalThis : window);
