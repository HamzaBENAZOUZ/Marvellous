// Round « Cartoon » : un épisode animé original par jour, joué par l'app (dessins de art.js, voix de synthèse, sous-titres).
// shots : bg = décor, cast = [personnage, position l|c|r], who = celui qui parle (absent = narrateur), t = réplique.
// "me" = le héros du joueur, "boss" = le vilain du jour.
export const EPISODES = {
  1: { title: "The Rookie Arrives", bg: "harbour",
    about: "Your first day at the lighthouse. Somebody is stealing the noise of the city!",
    aboutFr: "Ton premier jour au phare. Quelqu'un vole le bruit de la ville !",
    words: ["a lighthouse = un phare", "to steal = voler (dérober)", "a rookie = un débutant, une recrue", "loud = fort (bruit)", "a tortoise = une tortue (terrestre)", "to follow = suivre"],
    shots: [
      { bg: "harbour", cast: [], t: "Port Lumen. A small city by the sea." },
      { bg: "harbour", cast: [["me", "l"], ["pebble", "r"]], t: "A new rookie arrives at the lighthouse with a very big suitcase." },
      { bg: "lighthouse", cast: [["courage", "l"], ["me", "r"]], who: "courage", t: "Hello, rookie! I'm Captain Courage. Nice to meet you!" },
      { bg: "lighthouse", cast: [["courage", "l"], ["me", "r"]], who: "me", t: "Nice to meet you too! Where is the rest of the team?" },
      { bg: "lighthouse", cast: [["iroy", "l"], ["inky", "c"], ["thoto", "r"]], who: "thoto", t: "WE ARE HERE! Sorry. I'm always too loud." },
      { bg: "lighthouse", cast: [["hawk", "l"], ["rocko", "r"]], who: "hawk", t: "Quiet, please. I can see something strange in the street." },
      { bg: "street", cast: [["shush", "c"]], who: "shush", t: "Shhh! I'm putting all the noise in this little bag." },
      { bg: "street", cast: [["thoto", "l"], ["shush", "r"]], t: "Thoto runs first. He never waits for the plan! Mister Shush opens the bag, and Thoto's voice disappears." },
      { bg: "street", cast: [["me", "l"], ["shush", "r"]], who: "me", t: "Hey, Mister Shush! Do you want some cheese and chocolate chips?" },
      { bg: "street", cast: [["me", "l"], ["shush", "r"]], who: "shush", t: "Did you say CHEESE? Oh no! That sound hurts my ears!" },
      { bg: "street", cast: [["thoto", "l"], ["me", "c"], ["courage", "r"]], who: "courage", t: "The bag is open and the noise is back. Great job, rookie!" },
      { bg: "lighthouse", cast: [["pebble", "c"]], t: "And Pebble the tortoise? She slept all day. The end!" }
    ],
    questions: [
      { q: "What does the rookie bring?", options: ["A big suitcase", "A guitar", "A pizza"], answer: 0 },
      { q: "Who is always too loud?", options: ["Hawk", "Thoto", "Rocko"], answer: 1 },
      { q: "Where does Mister Shush put the noise?", options: ["In a bottle", "In a little bag", "Under his hat"], answer: 1 },
      { q: "What did Pebble do all day?", options: ["She slept", "She ran", "She cooked"], answer: 0 }
    ], tell: "Imagine your first day in the crew. Who do you want to talk to first? Why?" },
  2: { title: "The Flying Bicycle", bg: "street",
    about: "Hawk is following Madame Gong through the city. But his bicycle is making a terrible noise!",
    aboutFr: "Hawk suit Madame Gong à travers la ville. Mais son vélo volant fait un bruit terrible !",
    words: ["to follow = suivre", "a wheel = une roue", "to fall = tomber", "a bridge = un pont", "oil = huile", "to laugh = rire"],
    shots: [
      { bg: "street", cast: [["hawk", "c"]], who: "hawk", t: "This is Hawk. I'm flying over the main street and I'm looking for Madame Gong." },
      { bg: "lighthouse", cast: [["iroy", "l"], ["me", "r"]], who: "iroy", t: "Be careful! Your left wheel is making a strange noise." },
      { bg: "street", cast: [["gong", "c"]], who: "gong", t: "Ha ha! I'm ringing my gong and nobody is stopping me!" },
      { bg: "street", cast: [["hawk", "l"], ["gong", "r"]], t: "Hawk is getting closer. Squeak, squeak, squeak! His wheel is singing." },
      { bg: "street", cast: [["hawk", "l"], ["gong", "r"]], who: "gong", t: "What is that awful noise? It's hurting my ears!" },
      { bg: "tower", cast: [["gong", "l"], ["me", "r"]], t: "Madame Gong is running to the clock tower. The rookie is waiting for her." },
      { bg: "tower", cast: [["gong", "l"], ["me", "r"]], who: "me", t: "Good evening! Are you looking for something quiet?" },
      { bg: "tower", cast: [["gong", "l"], ["me", "r"]], who: "gong", t: "Yes! Please stop that bicycle. I'm feeling ill!" },
      { bg: "tower", cast: [["me", "l"], ["hawk", "r"]], who: "me", t: "Give me the gong first. Then Hawk will put some oil on his wheel." },
      { bg: "harbour", cast: [["hawk", "l"], ["iroy", "c"], ["me", "r"]], who: "iroy", t: "So the broken wheel saved the city? I'm never repairing it!" }
    ],
    questions: [
      { q: "Who is Hawk looking for?", options: ["Madame Gong", "IRoy", "Pebble"], answer: 0 },
      { q: "What is making a strange noise?", options: ["The radio", "The gong", "The wheel"], answer: 2 },
      { q: "Where is the rookie waiting?", options: ["At the clock tower", "In the harbour", "At the lighthouse"], answer: 0 },
      { q: "What does Madame Gong give?", options: ["Her shoes", "The gong", "Some money"], answer: 1 }
    ], tell: "What are the people in your house doing right now? Say three sentences with -ing." },
  3: { title: "Who Ate the Sugar?", bg: "lighthouse",
    about: "Somebody eats the sugar every night. IRoy builds a trap in the kitchen.",
    aboutFr: "Quelqu'un mange le sucre toutes les nuits. IRoy construit un piège dans la cuisine.",
    words: ["a trap = un piège", "a cupboard = un placard", "empty = vide", "a footprint = une trace de pas", "sticky = collant", "to hide = se cacher"],
    shots: [
      { bg: "lighthouse", cast: [["rocko", "c"]], who: "rocko", t: "The sugar pot is empty again! Who ate the sugar?" },
      { bg: "lighthouse", cast: [["rocko", "l"], ["thoto", "r"]], who: "thoto", t: "It wasn't me! I only eat cherries." },
      { bg: "lighthouse", cast: [["inky", "l"], ["me", "r"]], who: "inky", t: "Look at the floor. There are green footprints under the table." },
      { bg: "workshop", cast: [["iroy", "c"]], who: "iroy", t: "Tonight we will hide a big spoon, a rope and some glue in the kitchen." },
      { bg: "lighthouse", cast: [["me", "l"], ["iroy", "r"]], t: "Midnight. The rookie and IRoy are hiding behind the curtain." },
      { bg: "lighthouse", cast: [["goo", "c"]], who: "goo", t: "Mmm! Sugar for breakfast, sugar for lunch, sugar for me!" },
      { bg: "lighthouse", cast: [["goo", "l"], ["iroy", "r"]], t: "SPLASH! The trap closes, but it catches IRoy. The glue is on his boots!" },
      { bg: "lighthouse", cast: [["goo", "l"], ["me", "r"]], who: "me", t: "Baron Goo, why do you steal our food?" },
      { bg: "lighthouse", cast: [["goo", "l"], ["me", "r"]], who: "goo", t: "My house is a cold pool. I haven't got a kitchen, or a spoon, or a friend." },
      { bg: "lighthouse", cast: [["goo", "l"], ["rocko", "c"], ["me", "r"]], who: "rocko", t: "Then sit down and help yourself. But next time, knock on the door!" }
    ],
    questions: [
      { q: "What is empty?", options: ["The sugar pot", "The fridge", "The bath"], answer: 0 },
      { q: "What colour are the footprints?", options: ["Black", "Green", "White"], answer: 1 },
      { q: "Who does the trap catch?", options: ["Baron Goo", "Thoto", "IRoy"], answer: 2 },
      { q: "What must Baron Goo do next time?", options: ["Knock on the door", "Bring some sugar", "Clean the floor"], answer: 0 }
    ], tell: "Describe your kitchen. Where are the spoons? Where is the sugar?" },
  4: { title: "Rocko Has a Headache", bg: "clinic",
    about: "A stone guardian with a headache? The nurse has never seen that before.",
    aboutFr: "Un gardien de pierre qui a mal à la tête ? L'infirmière n'a jamais vu ça.",
    words: ["a headache = un mal de tête", "a nurse = un infirmier, une infirmière", "to breathe = respirer", "calm = calme", "to hurt = faire mal", "a volcano = un volcan"],
    shots: [
      { bg: "lighthouse", cast: [["rocko", "l"], ["me", "r"]], who: "rocko", t: "Ouch! My head hurts, my back hurts and my big toe hurts." },
      { bg: "lighthouse", cast: [["rocko", "l"], ["me", "r"]], who: "me", t: "You should see a doctor. Come on, let's go to the clinic!" },
      { bg: "clinic", cast: [["rocko", "l"], ["nurse", "r"]], who: "nurse", t: "Good morning! Open your mouth, please. Oh! You haven't got any teeth. You've got crystals!" },
      { bg: "clinic", cast: [["rocko", "l"], ["nurse", "r"]], who: "rocko", t: "I was born in a volcano. Everything is normal except the headache." },
      { bg: "clinic", cast: [["snip", "c"]], who: "snip", t: "Snip, snip! I've got your medicine, and I'm keeping it!" },
      { bg: "clinic", cast: [["thoto", "l"], ["snip", "r"]], who: "thoto", t: "Are you angry, Rocko? Hit him!" },
      { bg: "clinic", cast: [["rocko", "l"], ["snip", "r"]], who: "rocko", t: "No. When I'm angry, I am weak. When I breathe slowly, I am strong. One, two, three." },
      { bg: "clinic", cast: [["rocko", "l"], ["snip", "r"]], t: "Rocko closes his eyes. His crystals shine. He picks up the scissors with one finger, and he ties them in a knot." },
      { bg: "clinic", cast: [["snip", "c"]], who: "snip", t: "My beautiful scissors! That's not fair! Take your medicine." },
      { bg: "clinic", cast: [["nurse", "l"], ["rocko", "c"], ["me", "r"]], who: "nurse", t: "Take two spoons before bed. And you should drink some hot lava. I mean, hot tea!" }
    ],
    questions: [
      { q: "What has Rocko got in his mouth?", options: ["Teeth", "Crystals", "Flowers"], answer: 1 },
      { q: "Where was Rocko born?", options: ["In a volcano", "In a hospital", "In a cave under the sea"], answer: 0 },
      { q: "When is Rocko strong?", options: ["When he is angry", "When he eats", "When he breathes slowly"], answer: 2 },
      { q: "When should he take his medicine?", options: ["Before bed", "At lunchtime", "Never"], answer: 0 }
    ], tell: "What do you do to stay calm when you are angry? Say it with 'I should…'." },
  5: { title: "Five Minutes Late", bg: "station",
    about: "The crew must catch the last train. But every clock in the station shows a different time!",
    aboutFr: "L'équipe doit attraper le dernier train. Mais chaque horloge de la gare affiche une heure différente !",
    words: ["a platform = un quai", "to miss = rater", "early / late = en avance / en retard", "a watch = une montre", "a wrong time = une heure fausse", "to wait = attendre"],
    shots: [
      { bg: "station", cast: [["courage", "l"], ["me", "r"]], who: "courage", t: "Hurry up, crew! The last train leaves at a quarter to eight." },
      { bg: "station", cast: [["iroy", "l"], ["me", "r"]], who: "iroy", t: "But what time is it now? This clock says six, and that clock says ten!" },
      { bg: "station", cast: [["delay", "c"]], who: "delay", t: "Tick, tock! I changed all the clocks. You will miss your train!" },
      { bg: "station", cast: [["hawk", "l"], ["me", "r"]], who: "hawk", t: "I can see the sun. It's going down behind the hill. It's about twenty to eight." },
      { bg: "station", cast: [["hawk", "l"], ["me", "r"]], who: "me", t: "So we have five minutes. Which platform is it?" },
      { bg: "station", cast: [["delay", "l"], ["me", "r"]], who: "delay", t: "Platform eight! No, seven! No, wait, wet, wait!" },
      { bg: "station", cast: [["inky", "c"]], t: "Inky turns into ink. She slides under the ticket office door and reads the timetable." },
      { bg: "station", cast: [["inky", "l"], ["me", "r"]], who: "inky", t: "It's platform three. Run!" },
      { bg: "station", cast: [["mischief", "l"], ["delay", "r"]], t: "Mischief Man bounces over the bags. He copies the voice of the station: 'Lady Delay to the ticket office, please!' And she goes!" },
      { bg: "station", cast: [["pebble", "l"], ["me", "r"]], t: "Pebble arrives first. Yes, Pebble! She sits down in front of the train, and the driver waits." },
      { bg: "station", cast: [["courage", "l"], ["pebble", "c"], ["me", "r"]], who: "courage", t: "Just in time! Better late than never. Thank you, Pebble!" }
    ],
    questions: [
      { q: "When does the last train leave?", options: ["At 7:45", "At 8:15", "At 6:00"], answer: 0 },
      { q: "How does Hawk know the time?", options: ["He has got a watch", "He looks at the sun", "He asks the driver"], answer: 1 },
      { q: "Which platform is it?", options: ["Platform seven", "Platform eight", "Platform three"], answer: 2 },
      { q: "Who stops the train?", options: ["Pebble", "Thoto", "Lady Delay"], answer: 0 }
    ], tell: "What time do you get up, have lunch and go to bed? Say the three times in English." },
  6: { title: "Inky's Night Shift", bg: "museum",
    about: "Inky works at the museum at night. She loves the silence. Tonight, there are two thieves!",
    aboutFr: "Inky travaille au musée la nuit. Elle adore le silence. Mais ce soir, il y a deux voleurs !",
    words: ["a night shift = un service de nuit", "a drawing = un dessin", "a thief / two thieves = un voleur / deux voleurs", "shiny = brillant", "a feather = une plume", "to share = partager"],
    shots: [
      { bg: "museum", cast: [["inky", "c"]], t: "Inky draws all day, and she guards the museum on Friday nights." },
      { bg: "museum", cast: [["inky", "l"], ["me", "r"]], who: "inky", t: "Every night, I check the doors, I count the paintings and I drink a cup of tea." },
      { bg: "museum", cast: [["inky", "l"], ["me", "r"]], who: "me", t: "Does anything exciting happen here?" },
      { bg: "museum", cast: [["swipe", "c"]], who: "swipe", t: "She want gold! She like silver! She take everything!" },
      { bg: "museum", cast: [["swipe", "l"], ["me", "r"]], who: "me", t: "She wants. She likes. She takes! Give back the S, Swipe!" },
      { bg: "museum", cast: [["inky", "l"], ["swipe", "r"]], t: "Inky draws a golden ring on the wall. It looks real! Swipe flies straight into the drawing. BONK!" },
      { bg: "museum", cast: [["swipe", "c"]], who: "swipe", t: "Ow! My beak! That ring is not real!" },
      { bg: "museum", cast: [["inky", "l"], ["swipe", "r"]], who: "inky", t: "Why do you steal shiny things? You never wear them." },
      { bg: "museum", cast: [["inky", "l"], ["swipe", "r"]], who: "swipe", t: "My nest is very dark. The shiny things help me sleep." },
      { bg: "museum", cast: [["inky", "l"], ["swipe", "c"], ["me", "r"]], who: "inky", t: "Then take this lamp. It costs nothing, and it shines all night." }
    ],
    questions: [
      { q: "What does Inky drink every night?", options: ["A cup of tea", "Some lemonade", "Black ink"], answer: 0 },
      { q: "What does Inky draw on the wall?", options: ["A door", "A golden ring", "A cat"], answer: 1 },
      { q: "Why does Swipe steal shiny things?", options: ["To sell them", "To wear them", "To sleep better"], answer: 2 },
      { q: "What does Inky give to Swipe?", options: ["A lamp", "A blanket", "A diamond"], answer: 0 }
    ], tell: "Choose someone in your family. What does he or she do every day? Don't forget the S!" },
  7: { title: "The Worst Shopkeeper", bg: "market",
    about: "Lord Groan opens a clothes shop. His prices are strange and his coats are made of stone.",
    aboutFr: "Lord Groan ouvre une boutique de vêtements. Ses prix sont bizarres et ses manteaux sont en pierre.",
    words: ["a shopkeeper = un commerçant", "to try on = essayer", "too heavy = trop lourd", "a customer = un client", "cheap = pas cher", "wool = laine"],
    shots: [
      { bg: "market", cast: [["thoto", "l"], ["me", "r"]], who: "thoto", t: "Look, a new shop! I need a new coat. Mine has got a hole." },
      { bg: "market", cast: [["groan", "c"]], who: "groan", t: "Ohhh. Welcome to my shop. Everything is cold, old and heavy." },
      { bg: "market", cast: [["thoto", "l"], ["groan", "r"]], who: "thoto", t: "How much is this grey coat? Can I try it on?" },
      { bg: "market", cast: [["me", "c"]], who: "me", t: "Wait, Thoto! Read the note first!" },
      { bg: "market", cast: [["thoto", "c"]], t: "Too late. Thoto puts on the coat. It is made of stone, and he can't move!" },
      { bg: "market", cast: [["groan", "l"], ["me", "r"]], who: "groan", t: "Nobody ever comes back to my shop. I don't know why." },
      { bg: "market", cast: [["groan", "l"], ["me", "r"]], who: "me", t: "Your coats are heavier than a truck! Customers want something softer and lighter." },
      { bg: "market", cast: [["rocko", "l"], ["groan", "r"]], who: "rocko", t: "I'm made of stone too, but I wear wool. It's the warmest thing in the world." },
      { bg: "market", cast: [["groan", "c"]], who: "groan", t: "Wool? From a goat? Oh! Oh! That is the best idea I have ever heard!" },
      { bg: "market", cast: [["thoto", "l"], ["groan", "c"], ["me", "r"]], who: "thoto", t: "GREAT! NOW GET ME OUT OF THIS COAT!" }
    ],
    questions: [
      { q: "Why does Thoto need a new coat?", options: ["His coat has got a hole", "He is going skiing", "His coat is too small"], answer: 0 },
      { q: "What is the grey coat made of?", options: ["Wool", "Paper", "Stone"], answer: 2 },
      { q: "What does Rocko wear?", options: ["Wool", "Gold", "Nothing"], answer: 0 },
      { q: "Where can Lord Groan get wool?", options: ["From a duck", "From a goat", "From a tree"], answer: 1 }
    ], tell: "Compare two pieces of your clothes: which is warmer, older, more beautiful?" },
  8: { title: "The Biggest Party", bg: "harbour",
    about: "The mission is over. Port Lumen will have a big party, and everybody is invited. Even the villains!",
    aboutFr: "La mission est finie. Port Lumen prépare une grande fête, et tout le monde est invité. Même les vilains !",
    words: ["a party = une fête", "a speech = un discours", "fireworks = un feu d'artifice", "an invitation = une invitation", "together = ensemble", "proud = fier"],
    shots: [
      { bg: "harbour", cast: [["courage", "l"], ["me", "r"]], who: "courage", t: "Tonight we will have a party. Rookie, will you make a speech?" },
      { bg: "harbour", cast: [["me", "c"]], who: "me", t: "Me? In front of the whole city? I will forget all my words!" },
      { bg: "lighthouse", cast: [["mystic", "l"], ["me", "r"]], who: "mystic", t: "Take your time. I am a storyteller, and I know a secret. If you breathe slowly, you won't forget anything." },
      { bg: "harbour", cast: [["shush", "l"], ["gong", "c"], ["snip", "r"]], who: "gong", t: "We got an invitation too. We brought some music and a cake." },
      { bg: "harbour", cast: [["delay", "l"], ["swipe", "c"], ["goo", "r"]], who: "delay", t: "And for the first time in my life, I'm early!" },
      { bg: "harbour", cast: [["muddle", "l"], ["me", "r"]], who: "muddle", t: "I'm sorry about my machine. Next year, I will build something useful." },
      { bg: "harbour", cast: [["iroy", "l"], ["muddle", "r"]], who: "iroy", t: "Come to my workshop on Monday. We will invent a flying sofa together!" },
      { bg: "harbour", cast: [["mystic", "l"], ["mischief", "r"]], t: "Mystic Man writes the word FIREWORKS in the sky. BOOM! Mischief Man bounces with every bang." },
      { bg: "harbour", cast: [["me", "c"]], who: "me", t: "Good evening, everyone! A week ago, I was shy. Now I can speak, and I will never stop!" },
      { bg: "harbour", cast: [["hawk", "l"], ["rocko", "c"], ["thoto", "r"]], who: "thoto", t: "THREE CHEERS FOR THE ROOKIE! HIP HIP HOORAY!" },
      { bg: "harbour", cast: [["courage", "l"], ["me", "c"], ["pebble", "r"]], who: "courage", t: "You aren't a rookie any more. Tomorrow, a new adventure will begin." }
    ],
    questions: [
      { q: "What will the rookie do at the party?", options: ["Cook", "Make a speech", "Play the drums"], answer: 1 },
      { q: "What did the villains bring?", options: ["Music and a cake", "Flowers", "A machine"], answer: 0 },
      { q: "What will IRoy and the professor invent?", options: ["A robot dog", "A new clock", "A flying sofa"], answer: 2 },
      { q: "How was the rookie a week ago?", options: ["Shy", "Angry", "Ill"], answer: 0 }
    ], tell: "Imagine the next adventure. What will happen? Use 'will' three times." }
};
