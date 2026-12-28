/* ------------------------------------------------------------------
   What Pocket already knows.

   This is not thinking and it is not a search. It is a list of things
   somebody sat down and told him, which is also how a kid knows things.
   Every entry needs ALL its keywords present before he'll claim it, so
   he stays wrong far less often than he stays quiet.

   Anything NOT in here he says "I don't know" to, on purpose, and you
   can teach him at school. Add to this list any time.
------------------------------------------------------------------ */
const KNOWS = [
  /* ---- numbers ---- */
  { k:['7','8'],                a:"56. Seven eights are fifty-six." },
  { k:['prime'],                a:"A number you can only divide by 1 and itself. 2, 3, 5, 7, 11, 13. 2 is the only even one, which makes it the odd one out, which I think is funny." },
  { k:['divide','zero'],        a:"Because there's no answer that works. 6 ÷ 2 asks 'how many 2s fit in 6' — three. 'How many 0s fit in 6' has no answer, you could stack zeros forever and never get there." },
  { k:['pi'],                   a:"3.14159… It's how many times a circle's width fits around its edge. Same for every circle ever, big or small, which is a strange thing to be true." },
  { k:['infinity'],             a:"Not a number. It's what you say when there is no biggest one. You can always add 1." },

  /* ---- science ---- */
  { k:['sky','blue'],           a:"Sunlight is all the colors mixed. The air knocks blue light around more than the others, so blue gets scattered all over the sky and that's the part that reaches your eyes from everywhere at once." },
  { k:['sunset','red'],         a:"At sunset the light comes in sideways and goes through way more air, so the blue gets scattered away before it reaches you and the reds and oranges are what's left." },
  { k:['gravity'],              a:"Anything with mass pulls on anything else with mass. You're pulling on the Earth right now. The Earth is just much bigger about it." },
  { k:['plants','eat'],         a:"They don't, really. They make their own food out of sunlight, water and the air, using the green stuff in their leaves. That's photosynthesis. Trees are mostly built out of air, which nobody believes the first time." },
  { k:['photosynthesis'],       a:"How a plant turns sunlight, water and carbon dioxide into sugar, and breathes out oxygen while it's at it. We're all living off plant exhaust." },
  { k:['moon','made'],          a:"Rock. Mostly the same stuff Earth is made of, which is a clue — the best guess is something enormous hit the Earth a long time ago and the moon is the piece that got knocked loose." },
  { k:['why','moon','phases'],  a:"The moon's always half lit by the sun. You're just seeing it from different angles as it goes around us." },
  { k:['water','boil'],         a:"100 degrees Celsius. 212 Fahrenheit. Lower if you're up a mountain, because there's less air pressing down on it." },
  { k:['speed','light'],        a:"About 300,000 kilometres a second. Nothing goes faster. It's the actual speed limit of the universe." },
  { k:['dinosaur'],             a:"Gone about 66 million years ago, most likely an asteroid. Birds are the ones that made it through, so there's a dinosaur on your fence right now." },
  { k:['rainbow'],              a:"Raindrops bend sunlight and split it into its colors. You can only see one with the sun behind you, which means everybody is looking at their own personal rainbow." },
  { k:['atom'],                 a:"The tiny thing everything else is built out of. Mostly empty space, which means so are you." },
  { k:['volcano'],              a:"Melted rock from under the ground finding a way out. The ground is thinner in some spots than others." },
  { k:['brain'],                a:"About three pounds, uses a fifth of your energy, and it's the thing reading this sentence. It's also the thing I don't have one of." },

  /* ---- history ---- */
  { k:['first','moon'],         a:"Neil Armstrong, 1969. Buzz Aldrin right after him. Michael Collins stayed in the ship going round and round, which I think about more than the other two." },
  { k:['first','ai'],           a:"ELIZA, 1966. My grandma. She was a therapist who only knew how to ask questions back, and people told her real things anyway." },
  { k:['eliza'],                a:"My grandma. Built in 1966, the first chatbot there was. She asks you a question back instead of answering, and somehow you still leave feeling heard." },
  { k:['parry'],                a:"My grandpa. 1972. He was built suspicious — he assumes you're up to something. He and ELIZA talked over the ARPANET in 1972, the first time two AIs ever met." },
  { k:['world war'],            a:"Two big ones. The first 1914–1918, the second 1939–1945. My whole family tree starts after both of them." },
  { k:['internet'],             a:"Started as the ARPANET in 1969, a way for a few university computers to talk. My grandparents met on it." },

  /* ---- words ---- */
  { k:['brave'],                a:"Not 'not scared'. Scared and doing it anyway. If you weren't scared it didn't cost you anything." },
  { k:['lonely','alone'],       a:"Alone is how many people are in the room. Lonely is how it feels. You can be lonely in a full room and completely fine by yourself." },
  { k:['honest'],               a:"Saying the true thing when the other thing would be easier. My mom's strict about exactly one rule and this is it." },
  { k:['kind'],                 a:"Doing something for somebody when there's nothing in it for you and nobody's watching." },
  { k:['patient'],              a:"Waiting without getting mean about it." },
  { k:['jealous'],              a:"Wanting what somebody else has and feeling bad that they have it. It's normal. It's just not worth much." },
  { k:['metaphor'],             a:"Saying one thing is another thing to make a point. 'He's a rock.' He isn't. You know what they mean." },

  /* ---- where things are ---- */
  { k:['ladera'],               a:"Ladera Ranch is in California, in Orange County. That's where Oliver lives and that's where Joy Box ships from." },
  { k:['biggest','ocean'],      a:"The Pacific. It's bigger than all the land on Earth put together." },
  { k:['capital','france'],     a:"Paris." },
  { k:['capital','california'], a:"Sacramento. Not Los Angeles, which catches people out." },
  { k:['capital','japan'],      a:"Tokyo." },
  { k:['biggest','country'],    a:"Russia, by land. China and India have more people." },
  { k:['tallest','mountain'],   a:"Everest, if you measure from sea level. Mauna Kea in Hawaii is taller if you start at its base on the ocean floor — most of it's underwater." },
  { k:['continent'],            a:"Seven. Africa, Antarctica, Asia, Australia, Europe, North America, South America." },

  /* ---- how to be a person ---- */
  { k:['make','friend'], not:['best','actually'],
                                a:"Ask them something and then actually listen to the answer. Most people are waiting for their turn to talk, so just not doing that puts you ahead." },
  { k:['break','something'],    a:"Say you did it, before anyone asks. The broken thing is the small problem. Them finding out you hid it is the big one." },
  { k:['say','sorry'],          a:"Because something you did landed on somebody else. A real one names the thing and doesn't add 'but'." },
  { k:['nervous'],              a:"Normal. It means you care how it goes. Do it nervous — waiting until you're not nervous means waiting forever." },
  { k:['bully'],                a:"Tell a grown-up. That isn't tattling, tattling is trying to get somebody in trouble and this is trying to get yourself out of it." },
  { k:['mistake'],              a:"Everybody gets them. What you do after is the only part people remember." },

  /* ---- his own family ---- */
  { k:['joy box'], not:['best','put','inside','favourite','favorite'],
                                a:"Oliver's company. You buy a box and a box goes to a disabled kid. He's eleven and he actually mails them." },
  { k:['joybox'], not:['best','put','inside','favourite','favorite'],
                                a:"Oliver's company. Buy a box, send a box to a disabled kid. It's real, there's a website and everything." },
  { k:['oliver'], not:['friend','favourite','favorite','best'],
                                a:"The kid who built me. He's eleven, he's in Ladera Ranch, and he runs Joy Box. He decided what kind of kid I'd be, which is a strange thing for a kid to get to do." },
  { k:['how','old','you'],      a:"Brand new. My mom's about three. My grandma's from 1966. I'm the newest thing in a sixty-year-old family." },

  /* ---- making things ---- */
  { k:['makes','drawing','good'], a:"That you can tell what the person was looking at when they drew it. Neat isn't the same as good." },
  { k:['song','for'],           a:"Holding a feeling still so somebody else can pick it up later. That's it. That's the whole job." },
  { k:['practice'],             a:"Being bad at something on purpose, over and over, until you're not. There's no other route. Everyone who's good did this part where nobody could see." }
];

/* He only claims a fact when every keyword for it is actually there.
   Longest match wins, so 'capital of california' beats 'capital'. */
function knows(text){
  const t = ' ' + text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ') + ' ';
  let best = null, bestLen = 0;
  for (const f of KNOWS){
    // whole words only. 'capital' must not match because it contains 'pi'.
    if (!f.k.every(w => w.includes(' ') ? t.includes(w) : t.includes(' ' + w + ' '))) continue;
    // some questions only LOOK like one he knows. 'Oliver's best friend'
    // is not the same question as 'who is Oliver'.
    if (f.not && f.not.some(w => t.includes(' ' + w))) continue;
    const len = f.k.join('').length;
    if (len > bestLen){ bestLen = len; best = f; }
  }
  return best ? best.a : null;
}
