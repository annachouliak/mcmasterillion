const QUESTIONS_PER_GAME = 6;   
const questions = [
  {
    q: "Name a McMaster residence, past or present",
    answers: {
      "pg": 2, "pgcll": 2, "peter george": 2, "peter george centre": 2, "peter george centre for living and learning": 2, "les prince": 2, "brandon": 2,
      "mary keyes": 4, "mary e keyes": 4, "keyes": 4, "hedden": 4, "woodstock": 4, "lincoln alexander": 4,
      "edwards": 6, "matthews": 6, "mckay": 6, "whidden": 6,
      "bates": 8, "moulton": 8, "wallingford": 8, "10 bay": 8, "ten bay": 8,
      "wallingford annex": 10, "edwards annex": 10, "edwards hall annex": 10, "the shambles": 10, "shambles": 10, "west wallingford": 10, "original wallingford": 10
    }
  },
  {
    q: "Name a McMaster library, past or present",
    answers: {
      "mills": 2, "mills memorial": 2, "thode": 2, "hg thode": 2,
      "health sciences": 4, "health sci": 4, "hsl": 4,
      "innis": 6, "innis room": 6,
      "bertrand russell archives": 8, "russell archives": 8, "bertrand russell": 8,
      "science library": 10, "burke science library": 10, "university hall": 10, "university hall library": 10, "mcmaster hall": 10, "mcmaster hall library": 10
    }
  },
  {
    q: "Name a creator who went to Mac",
    answers: {
      "atticusphoenix": 2, "atticus phoenix": 2, "atticus": 2, "areeb jamal": 2, "areeb": 2, "areeb6jamal": 2,
      "pokimane": 4, "poki": 4, "imane anys": 4, "mandaround": 4, "amanda round": 4,
      "acadia waters": 4, "acadia": 4, "acadia_waters": 4, "kadielifts": 4, "kadie lifts": 4, "lovelila": 6, "love lila": 6, "winny": 6, "tahalikesyou": 6, "taha": 6,
      "allie c": 8, "eboyofcolour": 8, "eboy of colour": 8, "amritha kanna": 8, "amritharkanna": 8, "amritha": 8,
      "yuvirayz": 10, "furious pete": 10
    }
  },
  {
    q: "Name an artist who's played a McMaster concert",
    answers: {
      "lil yachty": 2, "swae lee": 2, "loud luxury": 2,
      "lil tecca": 4, "arkells": 4, "bbno$": 4, "bbno": 4,
      "cochise": 6, "sadboi": 6, "metric": 6, "walk off the earth": 6, "strumbellas": 6, "twinsick": 6,
      "alexisonfire": 8, "down with webster": 8, "tokyo police club": 8, "tyler shaw": 8, "hedley": 8, "stereos": 8,
      "bedouin soundclash": 10, "sean leon": 10, "migz": 10, "dom vallie": 10, "ryland james": 10, "san sebastian": 10, "kayla diamond": 10
    }
  },
  {
    q: "Name something you'd see at Mac HOCO",
    loose: true,
    answers: {
      "drunk people": 2, "drunk": 2, "beer": 2, "alcohol": 2, "football": 2, "football game": 2, "crowd": 2, "crowds": 2, "maroon": 2, "party": 2,
      "police": 4, "cops": 4, "cop": 4, "concert": 4, "foam party": 4, "foam": 4, "jerseys": 4, "jersey": 4, "red solo cup": 4, "solo cup": 4, "beer pong": 4, "vodka": 4,
      "someone crying": 6, "crying": 6, "throwing up": 6, "throw up": 6, "puke": 6, "broken glass": 6, "dalewood": 6, "westdale": 6, "pizza": 6, "darty": 6, "porta potty": 6, "overalls": 6, "face paint": 6, "cowboy hat": 6, "cowboy boots": 6,
      "alumni": 8, "western students": 8, "people on a roof": 8, "roof": 8, "horse": 8, "horses": 8, "ambulance": 8, "efrt": 8, "someone's ex": 8, "my ex": 8, "ex": 8, "lost phone": 8, "lost shoe": 8, "shoe": 8, "marauder": 8, "mascot": 8, "tiktoker": 8, "tiktok": 8,
      "my prof": 10, "prof": 10, "professor": 10, "the president": 10, "someone studying": 10, "studying": 10, "parents": 10, "my mom": 10, "dog": 10, "squirrel": 10, "goose": 10, "raccoon": 10, "couch": 10, "shopping cart": 10, "traffic cone": 10
    }
  },
  {
    q: "Name a movie or show filmed in Hamilton",
    answers: {
      "the handmaid's tale": 2, "handmaid's tale": 2, "the umbrella academy": 2, "heated rivalry": 2, "umbrella academy": 2, "it": 2,
      "the shape of water": 4, "shape of water": 4, "hairspray": 4, "x-men": 4, "chucky": 4,
      "the incredible hulk": 6, "incredible hulk": 6, "kick-ass": 6, "kick-ass 2": 6, "pixels": 6, "crimson peak": 6, "silent hill": 6, "robocop": 6,
      "mama": 8, "wrong turn": 8, "cinderella man": 8, "four brothers": 8, "max payne": 8, "gone in 60 seconds": 8, "awake": 8, "glitter": 8, "resident evil": 8,
      "go jump in the pool": 10, "strange brew": 10, "canadian bacon": 10, "detroit rock city": 10, "death to smoochy": 10, "the cutting edge": 10, "cutting edge": 10, "youngblood": 10, "firehouse dog": 10, "john q": 10
    }
  },
  {
    q: "Name a Hamilton spot where Heated Rivalry was filmed",
    answers: {
      "dundurn castle": 2, "dundurn": 2, "mcmaster": 2, "mcmaster university": 2, "mac": 2,
      "relay coffee": 4, "relay": 4, "relay coffee roasters": 4, "sheraton": 4, "sheraton hotel": 4, "sheraton hamilton": 4, "sheraton hamilton hotel": 4,
      "burridge gym": 6, "burridge": 6, "burridge gymnasium": 6, "liuna station": 6, "liuna": 6, "firstontario concert hall": 6, "first ontario concert hall": 6, "concert hall": 6, "mansion": 6,
      "pulse": 8, "pulse fitness centre": 8, "pulse gym": 8, "dbac": 8, "david braley athletic centre": 8, "david braley": 8, "ciao bella": 8, "ciao bella restaurant": 8, "winchester arms": 8, "king william street": 8, "king william": 8,
      "pink tunnel": 10, "shamrock park": 10, "pink tunnel at shamrock park": 10, "le tambour": 10, "le tambour tavern": 10, "tambour": 10, "trocadero": 10, "trocadero tavern": 10
    }
  },
  {
    q: "Name someone famous who went to McMaster",
    answers: {
      "eugene levy": 2, "martin short": 2,
      "max kerman": 4, "ivan reitman": 4,
      "dave thomas": 6, "roberta bondar": 6, "adam van koeverden": 6,
      "donna strickland": 8, "lincoln alexander": 8, "tommy douglas": 8, "syl apps": 8,
      "jonathan frid": 10, "mike deangelis": 10, "nick dika": 10, "stephen elop": 10, "roger neilson": 10, "vincent tropepe": 10, "emma serebrennik": 10, "ronald gillespie": 10,
    
    }
  },
  {
    q: "Name a place to eat on campus, past or present",
    answers: {
      "centro": 2, "la piazza": 2, "tim hortons": 2, "tims": 2,
      "twelveighty": 4, "1280": 4, "twelve eighty": 4, "starbucks": 4, "booster juice": 4, "bridges": 4,
      "the phoenix": 6, "phoenix": 6, "bistro": 6, "bistro to go": 6, "pizza pizza": 6, "chopped leaf": 6,
      "math cafe": 8, "the grind": 8, "grind": 8, "union market": 8, "smpl": 8,
      "iahs cafe": 10, "refuelling station": 10, "plantry": 10, "global comfort food": 10, "made in japan": 10
    }
  },
  {
    q: "Name a course that ruined your GPA",
    loose: true,
    courses: true,      // also accepts any McMaster course code, like CHEM 1A03
    answers: {
      "orgo": 2, "organic chemistry": 2, "organic chem": 2, "chem 2oa3": 2, "chem 2ob3": 2, "calculus": 2, "calc": 2, "math": 2, "chem": 2, "chemistry": 2, "physics": 2,
      "linear algebra": 4, "genetics": 4, "biology 2c03": 4, "stats": 4, "statistics": 4, "anatomy": 4, "kinesiol 1a03": 4, "econ": 4, "economics": 4, "biology": 4, "bio": 4, "chem 1a03": 4,
      "biochem": 6, "biochemistry": 6, "accounting": 6, "thermo": 6, "thermodynamics": 6, "data structures": 6, "sfwreng 2c03": 6, "biology 1m03": 6,
      "operating systems": 8, "sfwreng 3sh3": 8, "fluid mechanics": 8, "chemeng 2o04": 8, "discrete math": 8, "linear optimization": 8, "sfwreng 3o03": 8,
      "all of them": 10, "every course": 10, "my bird course": 10, "bird course": 10, "intro psych": 10, "psych 1x03": 10
    }
  },
  {
    q: "Name a place to cry on campus",
    loose: true,
    answers: {
      "washroom": 2, "bathroom": 2, "toilet": 2, "mills": 2, "thode": 2, "library": 2, "musc": 2, "student centre": 2, "my room": 2, "dorm": 2, "residence": 2,
      "stairwell": 4, "stairs": 4, "staircase": 4, "bsb": 4, "jhe": 4, "car": 4, "parking lot": 4, "lecture": 4, "exam": 4, "iwc": 4, "gym": 4, "shower": 4,
      "cootes": 6, "hsl": 6, "health sciences library": 6, "mdcl": 6, "pgcll": 6, "office hours": 6, "bus stop": 6, "bus": 6, "burke": 6, "centro": 6, "field": 6,
      "wellness centre": 8, "academic advising": 8, "advisor": 8, "dbac": 8, "pulse": 8, "elevator": 8, "lab": 8, "bridges": 8, "willow tree": 8, "bench": 8, "kth": 8, "tsh": 8,
      "nuclear reactor": 10, "reactor": 10, "tunnel": 10, "tunnels": 10, "greenhouse": 10, "art museum": 10, "museum": 10, "divinity college": 10, "rock garden": 10, "chapel": 10, "football field": 10, "stadium": 10
    }
  },
  {
    q: "Name the worst building to find a classroom in",
    loose: true,
    answers: {
      "bsb": 2, "burke": 2, "burke science": 2, "burke science building": 2, "jhe": 2, "john hodgins": 2, "hsc": 2, "health sciences centre": 2, "mumc": 2, "hospital": 2,
      "mdcl": 4, "kth": 4, "kenneth taylor": 4, "tsh": 4, "togo salmon": 4,
      "cnh": 6, "chester new": 6, "abb": 6, "bourns": 6, "gsb": 6, "general sciences": 6, "iwc": 6, "ivor wynne": 6,
      "uh": 8, "university hall": 8, "hh": 8, "hamilton hall": 8, "itb": 8, "etb": 8, "gh": 8, "gilmour": 8, "pgcll": 8, "peter george": 8, "dsb": 8, "degroote": 8, "psychology building": 8, "pc": 8, "lsb": 8, "life sciences": 8,
      "iahs": 10, "lrw": 10, "lr wilson": 10, "wilson hall": 10, "mccd": 10, "mclean centre": 10, "t13": 10, "t28": 10, "t29": 10, "divinity college": 10, "mdc": 10, "refectory": 10, "adl": 10
    }
  },
  {
    q: "Name a bird course",
    loose: true,
    answers: {
      "psych 1x03": 2, "psych": 2, "intro psych": 2, "psychology": 2, "1x03": 2, "astronomy": 2, "astro": 2, "astron 1f03": 2,
      "music": 4, "music 1a03": 4, "sustainability": 4, "sustain 1s03": 4, "anthropology": 4, "anthrop 1aa3": 4, "linguistics": 4, "linguist 1a03": 4,
      "geography": 6, "sociology": 6, "earth science": 6, "environmental science": 6, "film": 6, "theatre": 6, "greek and roman": 6, "classics": 6, "mythology": 6, "communications": 6,
      "art": 8, "philosophy": 8, "peace studies": 8, "gender studies": 8, "religion": 8, "religious studies": 8, "indigenous studies": 8, "kinesiology": 8, "spanish": 8, "french": 8, "italian": 8,
      "organic chemistry": 10, "orgo": 10, "calculus": 10, "calc": 10, "physics": 10, "anatomy": 10, "there are none": 10, "none": 10, "nothing": 10
    }
  },
  {
    q: "Name something going on on Thode second floor",
    loose: true,
    answers: {
      "studying": 2, "study": 2, "talking": 2, "yapping": 2, "gossip": 2, "gossiping": 2, "sleeping": 2, "sleep": 2, "nap": 2, "napping": 2,
      "video games": 4, "gaming": 4, "games": 4, "league": 4, "valorant": 4, "fortnite": 4, "minecraft": 4, "clash royale": 4, "clash": 4, "eating": 4, "food": 4, "youtube": 4, "netflix": 4, "tiktok": 4, "scrolling": 4,
      "poker": 6, "cards": 6, "card games": 6, "uno": 6, "chess": 6, "group project": 6, "crying": 6, "vaping": 6, "vape": 6, "flirting": 6, "date": 6, "dating": 6,
      "gambling": 8, "blackjack": 8, "sports betting": 8, "betting": 8, "movie": 8, "anime": 8, "facetime": 8, "phone call": 8, "arguing": 8, "fighting": 8, "breakup": 8, "online shopping": 8, "club meeting": 8,
      "actual work": 10, "homework": 10, "assignment": 10, "silence": 10, "reading": 10, "reading a book": 10, "book": 10, "dungeons and dragons": 10, "dnd": 10, "business": 10, "selling": 10, "karaoke": 10, "dancing": 10, "haircut": 10, "ghost": 10
    }
  },
  {
    q: "Name a Westdale restaurant or bar",
    answers: {
      "snooty fox": 2, "the snooty fox": 2, "saigon": 2, "saigon asian": 2, "pita pit": 2,
      "delirious burger": 4, "delirious burger company": 4, "delirious": 4, "monga": 4, "monga fried chicken": 4, "paisley": 4, "paisley coffeehouse": 4,
      "nannaa": 6, "nannaa persian eatery": 6, "bean bar": 6, "the bean bar": 6, "basilique": 6, "west end pub": 6, "the west end pub": 6, "the mule": 6, "mule": 6, "the mule restaurant": 6,
      "valentinos": 8, "lava pizza": 8, "second cup": 8, "hanami sushi": 8, "hanami": 8,
      "quarters": 10, "my dog joe": 10, "weils": 10, "weils bakery": 10
    }
  }
];


const LEVELS = [
  { points: 2,  name: "Campus Squirrel", color: "#c9d3da", art: "squirrel", emoji: "🐿️" },
  { points: 4,  name: "Angry Goose",     color: "#9ddc7c", art: "goose", emoji: "🪿" },
  { points: 6,  name: "Night Raccoon",   color: "#7cc8ff", art: "raccoon", emoji: "🦝" },
  { points: 8,  name: "Cootes Deer",     color: "#ffb35c", art: "deer", emoji: "🦌" },
  { points: 10, name: "Bald Eagle",      color: "#ff8fc0", art: "eagle", emoji: "🦅" }
];


const ZOOM = 1.6;     
const FOCUS_X = 0.6;  
const FOCUS_Y = 0.6;   


const SEASON = "auto";     
const NIGHT = 0.65;       
const PLACES = ["University Hall", "PGCLL", "Ron Joyce Stadium", "MUSC and Mills", "Burke Science", "Health Sciences Library", "Thode Library"];


const get = (id) => document.getElementById(id);
let round = [];       
let maxScore = 0;
let current = 0;
let score = 0;
let playing = false;
let caught = [];      
let results = [];     
let walkTimer;

function moveCamera() {
  const stage = get("stage"), world = get("world");
  // make one scene as wide as the screen
  const sceneWidth = world.offsetWidth / world.children.length;
  const fit = Math.min(1.5, Math.max(1, stage.offsetWidth / sceneWidth));
  let x, y, zoom;
  if (playing) {
    zoom = fit;
    const farthest = Math.max(0, world.offsetWidth * zoom - stage.offsetWidth);
    x = -farthest * score / maxScore;
    y = stage.offsetHeight * (1 - zoom);
  } else {
    // zoomed in on University Hall
    const hall = world.querySelector("img");
    zoom = ZOOM * fit;
    x = Math.min(0, stage.offsetWidth / 2 - hall.offsetWidth * FOCUS_X * zoom);
    y = Math.max(stage.offsetHeight * (1 - zoom), Math.min(0, stage.offsetHeight * (0.5 - FOCUS_Y * zoom)));
  }
  // light up the map and set the time of day
  const middle = (stage.offsetWidth * 0.17 - x) / zoom;   // where the student is standing
  const here = Math.max(0, [...world.children].findLastIndex(scene => scene.offsetLeft <= middle));
  get("map").innerHTML = `<div>${PLACES.map((_, i) => `<i class="${i < here ? "done" : i === here ? "here" : ""}"></i>`).join("")}</div><b>${PLACES[here] || ""}</b>`;
  const day = playing ? score / maxScore : 0;
  get("sunset").style.opacity = day < 0.6 ? day : Math.max(0, 1.5 - day * 1.5);
  get("night").style.opacity = Math.max(0, day - 0.35) / 0.65 * NIGHT;
  world.style.transform = `translate(${x}px, ${y}px) scale(${zoom})`;
}

function showQuestion() {
  const finished = current === round.length;
  get("question").textContent = finished ? `You finished with ${score} of ${maxScore} points!` : round[current].q;
  get("form").hidden = finished;
  get("start").hidden = !finished;
  get("share").hidden = !finished;
  if (finished) get("message").innerHTML = caught.map(level => `<span class="badge" style="background:${level.color}" title="${level.name}">${draw(ART[level.art])}</span>`).join("");
  else get("answer").focus();
}

get("start").onclick = () => {
  round = [...questions];
  for (let i = round.length - 1; i > 0; i--) {   // shuffle
    const j = Math.floor(Math.random() * (i + 1));
    [round[i], round[j]] = [round[j], round[i]];
  }
  round = round.slice(0, QUESTIONS_PER_GAME);
  maxScore = round.reduce((sum, item) => sum + Math.max(...Object.values(item.answers)), 0);
  current = 0;
  score = 0;
  caught = [];
  results = [];
  playing = true;
  document.body.classList.add("playing");
  get("closet").hidden = true;
  get("world").classList.add("moving");
  get("start").textContent = "Play again";
  get("message").textContent = "";
  showQuestion();
  moveCamera();
};

function celebrate(points) {
  const level = LEVELS.findLast(item => points >= item.points) || LEVELS[0];
  caught.push(level);
  results.push(level.emoji);
  if (level === LEVELS.at(-1)) confetti();
  const card = get("card");
  card.style.background = level.color;
  card.innerHTML = `${draw(ART[level.art])}<b>${level.name}</b><span>+${points} points</span>`;
  card.classList.remove("show");
  void card.offsetWidth;            // lets the pop replay every time
  card.classList.add("show");
  get("player").classList.add("walking");
  clearTimeout(walkTimer);
  walkTimer = setTimeout(() => get("player").classList.remove("walking"), 2000);
}

// ===== CHECKING ANSWERS =====
const tidy = (text) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f'’.]/g, "").replace(/&/g, " and ").replace(/[^a-z0-9]+/g, " ").trim();

// how many letters you'd have to change to turn a into b
function typos(a, b) {
  let row = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
}

// gives back the points, or 0 if the answer isn't on the list
function check(answers, text, loose) {
  const guess = tidy(text);
  const short = guess.replace(/\b(the|hall|residence|library)\b/g, " ").replace(/\s+/g, " ").trim();   // "Edwards Hall" → "edwards"
  const list = Object.entries(answers).map(([name, points]) => [tidy(name), points]);
  for (const g of [guess, short]) {
    const exact = list.find(([name]) => name === g);
    if (g && exact) return exact[1];
  }
  if (loose) {   // look for the longest answer hiding inside what they typed
    const inside = list.filter(([name]) => ` ${guess} `.includes(` ${name} `)).sort((a, b) => b[0].length - a[0].length)[0];
    if (inside) return inside[1];
  }
  let best = 3, points = 0;
  for (const g of [guess, short]) for (const [name, value] of list) {
    const length = Math.min(g.length, name.length);
    const allowed = length >= 9 ? 2 : length >= 5 ? 1 : 0;   // longer words can have more typos
    const count = typos(g, name);
    if (count <= allowed && count < best) { best = count; points = value; }
  }
  return points;
}

const SUBJECTS = "anthrop art arthist artssci astron autotech biochem biology biophys biotech cayuga chem chembio chemeng chinese civeng civtech classics cmst commerce compeng compsci datasci earthsc econ eleceng engineer english engphys engsocty engtech enrtech envirsc envsocty expert french gentech german gkromst greek hebrew history hlthage hthsci humbehv iarts ibehs ibh indigst innovate inspire isci italian japanese kinesiol labrst latin lifesci linguist mantech math matls mecheng mechtron medradsc midwif mmedia molbiol music musiccog neurosci nursing ojibwe peacjust peacest pharmac philos physics pnb polsci proctech psych relig russian sanskrit scar scicomm sep sfwreng sfwrtech smrttech sociol socpsy socsci socwork spanish stats sustain thtrflm".split(" ");
const SHORT = { bio: "biology", cs: "compsci", kin: "kinesiol", kinesiology: "kinesiol", psychology: "psych", chemistry: "chem", economics: "econ", sociology: "sociol", soc: "sociol", philosophy: "philos", polisci: "polsci", healthsci: "hthsci", softeng: "sfwreng", linguistics: "linguist", anthropology: "anthrop", anthro: "anthrop", astro: "astron", comm: "commerce", nurs: "nursing", eng: "engineer", stat: "stats", hist: "history" };
const YEAR_POINTS = { 1: 4, 2: 6, 3: 8, 4: 10 };  

function checkCourse(answers, text) {
  const match = tidy(text).replace(/ /g, "").match(/^([a-z]+)([1-4])([a-z0])([a-z0-9])([0-9])$/);
  if (!match) return check(answers, text, true);         
  const subject = SHORT[match[1]] || match[1];
  if (!SUBJECTS.includes(subject)) return 0;
  const letter = match[3] === "0" ? "o" : match[3];       
  const code = `${subject} ${match[2]}${letter}${match[4]}${match[5]}`;
  return answers[code] || YEAR_POINTS[match[2]];
}

function nextQuestion() {
  get("answer").value = "";
  current++;
  showQuestion();
  moveCamera();
}

get("form").onsubmit = (event) => {
  event.preventDefault();
  const text = get("answer").value;
  if (!text.trim()) return;
  const { answers, loose, courses } = round[current];
  const points = courses ? checkCourse(answers, text) : check(answers, text, loose);
  if (!points) {
    get("message").textContent = "Not on the list. Try again!";
    return;
  }
  score += points;
  get("message").textContent = `+${points} points`;
  celebrate(points);
  nextQuestion();
};

get("form").insertAdjacentHTML("beforeend", ` <button type="button" id="skip">Skip</button>`);
get("skip").onclick = () => {
  results.push("⬜");
  get("message").textContent = "Skipped";
  nextQuestion();
};

// ===== SHARE BUTTON =====
get("start").insertAdjacentHTML("afterend", `<button type="button" id="share" hidden>Share score</button>`);
get("share").onclick = async () => {
  const link = location.protocol.startsWith("http") ? "\n" + location.href : "";   // the link appears once you're online
  const text = `McMasterillion: ${score}/${maxScore}\n${results.join("")}${link}`;
  const button = get("share");
  try {
    if (navigator.share && matchMedia("(pointer: coarse)").matches) {
      await navigator.share({ text });      // phones: opens the share menu
      return;
    }
    await navigator.clipboard.writeText(text);   // laptops: copies it
    button.textContent = "Copied!";
  } catch (error) {
    if (error.name === "AbortError") return;     // they closed the share menu
    button.textContent = "Couldn't copy";
  }
  setTimeout(() => button.textContent = "Share score", 2000);
};

// ===== PIXEL ART: each letter is one coloured square =====
const COLORS = { k: "#2b1a24", w: "#ffffff", g: "#7d7f88", b: "#8a5a3a", t: "#d9c3a0", d: "#4a3026", y: "#ffc02e", a: "#6b4a2c", n: "#c4662f",
                 h: "#5a3422", s: "#d99a6c", m: "#a3224a", r: "#7a1638", j: "#2f4a7a" };
const ART = {
  squirrel: ["..ggg.........", ".ggggg....g.g.", ".gg.gg...gggg.", ".gg..g...gkgg.", ".ggg.....ggggk", "..ggg...gggg..", "..gggg.ggwwg..", "...gggggwwwgnn", "....ggggwwwgnn", "....gggggwg...", "....ggggggg...", ".....gg.ggg..."],
  goose: ["..........kkk...", ".........kkwkk..", ".........kwwkkkk", ".........kkk....", ".........kk.....", ".........kk.....", "..bb....kkk.....", ".bbbbbbbbttt....", "bbbbbbbbbttt....", ".dbbbbbbttt.....", "..wwttttt.......", ".....k..k.......", "....kk.kk......."],
  raccoon: ["gg........gg", "gkg......gkg", "gggggggggggg", "gggwwggwwggg", "gwwwwggwwwwg", "gkkkkggkkkkg", "kkwkkwwkkwkk", "wkkkwwwwkkkw", ".wwwwkkwwww.", "..wwwkkwww..", "...wwwwww..."],
  deer: ["a..a......a..a", "aa.a......a.aa", ".aaa......aaa.", "...aa....aa...", "bb..bbbbbb..bb", ".bbbbbbbbbbbb.", "..bbkbbbbkbb..", "...bbbbbbbb...", "....bbbbbb....", "....bwwwwb....", "....wwkkww....", ".....wwww....."],
  eagle: ["dd............dd", "dddd..wwww..dddd", ".ddddwwwkwwdddd.", ".dddddwwwyydddd.", "..ddddddyydddd..", "...dddddddddd...", "....dddddddd....", ".....dddddd.....", "......dddd......", "......wwww......", ".....wwwwww....."],
  body: ["......cccc......", ".....cccccc.....", "....cccccccc....", "....vvvvvvvv....", "...hhhhhssss....", "...hhhhskkss....", "...hhhhsskss....", "...hhhhsssss....", "...hhhhssss.....", "...hhhhss.......", "...hhhhmmmm.....", "..khhhhmmmmm....", "..kphhmmrmmm....", "..kpphmmrmmm....", "..kpfmmmrmms....", "..kffmmmrrss....", "...kkmmmmmm.....", ".....mmmmmm....."],  legsTogether: [".....jjjjjj.....", "......jjjj......", "......jjjj......", "......jjjj......", "......jjjj......", "......wwwww....."],
  legsApart: [".....jjjjjj.....", ".....jjjjjjj....", "....jjj..jjj....", "...jjj....jjj...", "...ww......www..", "...www.........."]
};
const squares = (rows, top = 0) => rows.map((row, y) => [...row].map((c, x) => COLORS[c] ? `<rect x="${x}" y="${y + top}" width="1.03" height="1.03" fill="${COLORS[c]}"/>` : "").join("")).join("");
const draw = (rows) => `<svg class="animal" viewBox="0 0 ${rows[0].length} ${rows.length}">${squares(rows)}</svg>`;


const CLOSET = {
  Hoodie:   { letters: "mr", colors: [["#a3224a", "#7a1638"], ["#f2f2f2", "#c4c6cf"], ["#2f6fd0", "#1f4c94"], ["#2f8a55", "#1f5e3a"], ["#7a4fc4", "#553590"], ["#3a3a44", "#22222a"]] },
  Hat:      { letters: "cv", colors: [["#ffc02e", "#c4662f"], ["#e4572e", "#a63a1b"], ["#4fb0c6", "#2f7f94"], ["#f4a3c4", "#cc6f98"], "none"] },
  Hair:     { letters: "h",  colors: [["#5a3422"], ["#1f1a1c"], ["#d9a441"], ["#b5482a"], ["#e58fc0"]] },
  Backpack: { letters: "pf", colors: [["#ffc02e", "#c4662f"], ["#e4572e", "#a63a1b"], ["#3f7fd6", "#28549a"], ["#55b36a", "#357a47"], ["#f4a3c4", "#cc6f98"]] },
  Skin:     { letters: "s",  colors: [["#d99a6c"], ["#f3cda8"], ["#a86a42"], ["#6f4329"]] }
};
let outfit = {};
try { outfit = JSON.parse(localStorage.getItem("outfit")) || {}; } catch {}

function dress() {
  for (const [name, item] of Object.entries(CLOSET)) {
    let look = item.colors[(outfit[name] || 0) % item.colors.length];
    if (look === "none") look = [COLORS.h, COLORS.h];     // no hat: show hair instead
    [...item.letters].forEach((letter, i) => COLORS[letter] = look[i]);
    if (name === "Hair" && CLOSET.Hat.colors[(outfit.Hat || 0) % CLOSET.Hat.colors.length] === "none") COLORS.c = COLORS.v = COLORS.h;
  }
  get("player").innerHTML = `<svg viewBox="0 0 16 24">${squares(ART.body)}<g class="stand">${squares(ART.legsTogether, 18)}</g><g class="step">${squares(ART.legsTogether, 18)}</g><g class="step two">${squares(ART.legsApart, 18)}</g></svg>`;
}
get("closet").innerHTML = Object.keys(CLOSET).map(name => `<button type="button">${name}</button>`).join("");
get("closet").onclick = (event) => {
  const name = event.target.closest("button")?.textContent;
  if (!name) return;
  outfit[name] = ((outfit[name] || 0) + 1) % CLOSET[name].colors.length;
  try { localStorage.setItem("outfit", JSON.stringify(outfit)); } catch {}
  dress();
};
dress();

// ===== CONFETTI, CLOUDS, BIRDS AND WEATHER =====
const random = (min, max) => min + Math.random() * (max - min);

function confetti() {
  const colors = ["#ffd700", "#a3224a", "#ffffff", "#7cc8ff", "#9ddc7c", "#ff8fc0"];
  const party = document.createElement("div");
  party.className = "sky";
  party.innerHTML = Array.from({ length: 80 }, (_, i) => `<i class="confetti" style="left:${random(0, 100)}%;background:${colors[i % colors.length]};--drift:${random(-90, 90)}px;animation-duration:${random(1.6, 3.2)}s;animation-delay:${random(0, 0.5)}s"></i>`).join("");
  get("stage").append(party);
  setTimeout(() => party.remove(), 4000);
}

const CLOUD = ["......wwww..........", "....wwwwwwww..ww....", "..wwwwwwwwwwwwwwww..", "wwwwwwwwwwwwwwwwwwww", "uuuuuuuuuuuuuuuuuuuu"];
const BIRD = [["k.....k", ".k...k.", "..kkk..", "...k..."], ["...k...", ".kkkkk.", "k.....k", "......."]];
COLORS.u = "#b9d8f2";
get("sky").innerHTML =
  [[4, 130, 70, 0], [11, 90, 95, -40], [1, 170, 120, -80]].map(([top, width, seconds, delay]) => `<div class="drift" style="top:${top}%;width:${width}px;animation-duration:${seconds}s;animation-delay:${delay}s">${draw(CLOUD)}</div>`).join("") +
  [[14, 0], [18, 1.2], [11, 2]].map(([top, delay]) => `<div class="drift bird" style="top:${top}%;animation-delay:${delay}s">${BIRD.map(draw).join("")}</div>`).join("");

const month = new Date().getMonth();
const season = SEASON !== "auto" ? SEASON : month < 2 || month === 11 ? "winter" : month < 5 ? "spring" : month < 8 ? "summer" : "fall";
const FALLING = { winter: ["#ffffff"], spring: ["#ffc4dc", "#ff9dc4"], summer: [], fall: ["#d9632b", "#e8a531", "#a83c22"] }[season];
get("weather").innerHTML = FALLING.length ? Array.from({ length: 45 }, (_, i) => `<i class="flake" style="left:${random(-5, 100)}%;width:${i % 3 ? 6 : 9}px;height:${i % 3 ? 6 : 9}px;background:${FALLING[i % FALLING.length]};--drift:${random(-40, 90)}px;animation-duration:${random(6, 13)}s;animation-delay:-${random(0, 13)}s"></i>`).join("") : "";

// re-fit whenever the scene area changes size
window.onload = moveCamera;
new ResizeObserver(moveCamera).observe(get("stage"));