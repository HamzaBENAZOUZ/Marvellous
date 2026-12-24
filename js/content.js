// Contenu d'English Heroes : 8 jours, niveau A1-A2, pour un enfant francophone d'environ 11 ans.
// Univers original : Port Lumen, une ville au bord de la mer, protégée par la Comet Crew
// (8 héros, voir CREW, et la tortue Pebble) contre la bande du professeur Muddle.
// {F1}..{F9} = prénoms des amis, lus dans la base et insérés au démarrage.
export const DAYS = [
  {
    day: 1, special: "CHEER CHARGE!", boss: { name: "Mister Shush", art: "shush", emoji: "🤫", intro: "He turns every CH into SHHH. Make some noise!", introFr: "Il transforme tous les CH en « chut » !" },
    title: "Meet the heroes", titleFr: "Décrire quelqu'un",
    sound: {
      name: "CH or SH?", ipa: "/tʃ/ et /ʃ/",
      tip: "Le « ch » anglais se prononce « tch », comme dans « match ». Le « sh » se prononce comme le « ch » français de « chat ». Donc « chair » commence par « tch » et « share » par « ch ».",
      words: ["kitchen", "cheeks", "cheerful", "chimney", "shoulder", "shelf", "sharp", "shiny"],
      pairs: [["chair", "share"], ["chin", "shin"], ["catch", "cash"], ["chop", "shop"], ["chew", "shoe"], ["witch", "wish"]],
      twister: "The cheerful champion chose a shiny chair to share."
    },
    sentences: [
      "She has short curly hair.",
      "He is tall and very cheerful.",
      "What does your hero look like?",
      "The captain wears a yellow raincoat.",
      "My brother is clever but a little messy.",
      "I'm the new member of the team.",
      "Our captain is braver than a lion.",
      "Which hero do you want to be?"
    ],
    expressions: [["Nice to meet you!", "Ravi de te rencontrer !"], ["What's up?", "Quoi de neuf ?"], ["Count me in!", "Je suis partant !"], ["No way!", "C'est pas vrai !"], ["You're kidding!", "Tu plaisantes !"]],
    listening: {
      title: "Welcome to the Comet Crew",
      text: "Welcome to the lighthouse! I'm Captain Courage. I can make light with my old lamp. Let me introduce my team, the Comet Crew. The boy with orange hair and round glasses is IRoy. He can repair anything, but his room is always messy. The girl with the purple hood is Inky. She can turn into ink and slide under doors! The boy with the big headphones is Thoto. His voice can move a truck! The thin man with the flying bicycle is Hawk. He is a bit shy, but his eyes see everything. The big one is Rocko. He is made of stone, and he is very gentle. Mischief Man has spring shoes, and he jokes all day. Mystic Man tells stories, and his words become real. And this is Pebble, our tortoise. She is slow, but she is very smart.",
      questions: [
        { q: "Where does the Comet Crew live?", options: ["In a castle", "In a lighthouse", "In a submarine"], answer: 1 },
        { q: "What can IRoy do?", options: ["Repair anything", "Fly", "Make light"], answer: 0 },
        { q: "Who has got big headphones?", options: ["Inky", "Hawk", "Thoto"], answer: 2 },
        { q: "What is Hawk like?", options: ["Noisy", "A bit shy", "Lazy"], answer: 1 },
        { q: "What kind of animal is Pebble?", options: ["A tortoise", "A parrot", "A hamster"], answer: 0 }
      ]
    },
    reading: {
      title: "Hero card: Thoto",
      text: "Real name: Theo Marsh. Age: fourteen. Hair: short and turquoise. Eyes: dark brown. Power: his voice can push, pull and lift heavy things. Weak point: he can't use his power when he has got a sore throat. Personality: cheerful, noisy and generous, but he never waits for the plan! He sings in the shower and wakes up the whole lighthouse! Best friend: Rocko. Favourite snack: cherries. Dream: to sing in front of a thousand people. Motto: 'Say it loud!'",
      vocab: [["heavy", "lourd"], ["weak", "faible"], ["noisy", "bruyant"], ["generous", "généreux"], ["dream", "rêve"]],
      questions: [
        { q: "How old is Thoto?", options: ["Twelve", "Fourteen", "Forty"], answer: 1 },
        { q: "What colour is his hair?", options: ["Turquoise", "Dark brown", "Orange"], answer: 0 },
        { q: "When can't he use his power?", options: ["When it is dark", "When he has got a sore throat", "When he is hungry"], answer: 1 },
        { q: "What is his favourite snack?", options: ["Crisps", "Cherries", "Chocolate"], answer: 1 }
      ]
    },
    challenge: {
      en: "Create your own hero! Describe the face, the clothes, the personality, the power and the weak point.",
      fr: "Invente ton héros ! Décris son visage, ses vêtements, son caractère, son pouvoir et son point faible.",
      model: ["My hero is called ...", "She has got ... hair and ... eyes.", "He wears a ...", "My hero can ... but can't ...", "She is brave and ..."]
    }
  },
  {
    day: 2, special: "RINGING RAY!", boss: { name: "Madame Gong", art: "gong", emoji: "🔔", intro: "She steals the end of every -ING. Let it ring!", introFr: "Elle vole la fin des mots en -ING." },
    title: "What's happening?", titleFr: "Que se passe-t-il ? (présent en -ing)",
    sound: {
      name: "The NG sound", ipa: "/ŋ/",
      tip: "Pour « sing », la bouche reste ouverte et l'arrière de la langue monte : le son passe par le nez. On n'entend ni « gue » ni « gne » à la fin. Compare : « thin » se finit devant, « thing » se finit au fond.",
      words: ["morning", "building", "ringing", "helping", "waiting", "swinging", "strong", "running"],
      pairs: [["wing", "win"], ["thing", "thin"], ["fang", "fan"], ["bang", "ban"], ["sung", "sun"], ["rung", "run"]],
      twister: "The strong king is singing and swinging a ringing thing."
    },
    sentences: [
      "The alarm is ringing!",
      "Two men are carrying a huge box.",
      "What is she doing on the roof?",
      "A helicopter is flying above the harbour.",
      "They aren't sleeping, they are hiding.",
      "I'm looking for my gloves.",
      "The crowd is shouting and clapping.",
      "Is anybody listening to me?"
    ],
    expressions: [["Hang on a second!", "Attends une seconde !"], ["Look out!", "Attention !"], ["What's going on?", "Qu'est-ce qui se passe ?"], ["I'm on my way!", "J'arrive ! (je suis en route)"], ["Never mind.", "Ce n'est pas grave. / Laisse tomber."]],
    listening: {
      title: "Radio call from the harbour",
      text: "Lighthouse, this is Hawk! I'm flying above the harbour. A lot of things are happening down here. A blue van is parking near the fish market. Two women are wearing black masks and they are carrying a golden bell. An old man is shouting, 'That's my bell!' A small dog is barking at them. Oh no, now they are getting into a boat! Thoto is running along the bridge. He is singing one long note. The boat is turning around and around! The women are holding on, and they are feeling seasick. Great job, Thoto!",
      questions: [
        { q: "What is Hawk doing?", options: ["He's driving a van", "He's flying", "He's fishing"], answer: 1 },
        { q: "What are the women carrying?", options: ["A golden bell", "A television", "A big fish"], answer: 0 },
        { q: "Who is shouting?", options: ["An old man", "A nurse", "Hawk"], answer: 0 },
        { q: "Where is Thoto running?", options: ["On the beach", "Along the bridge", "In the market"], answer: 1 },
        { q: "How are the women feeling at the end?", options: ["Proud", "Bored", "Seasick"], answer: 2 }
      ]
    },
    reading: {
      title: "Live news from Port Lumen",
      text: "10:05. The streets are empty and strangely quiet. Nobody is working. Everybody is looking up at the clock tower. 10:12. A woman in a purple dress is standing on the tower. She is hitting a giant gong. Every time it sounds, people forget the end of their words! 10:20. The Comet Crew is arriving. Rocko is building stone steps next to the wall, and {F1} is climbing them with a rope. 10:31. The gong is falling! It is rolling down the hill and into the sea. The crowd is cheering. 10:40. The birds are singing again.",
      vocab: [["empty", "vide"], ["quiet", "calme"], ["forget", "oublier"], ["tower", "tour"], ["wall", "mur"]],
      questions: [
        { q: "Where is the woman standing?", options: ["On a bridge", "On the clock tower", "On a boat"], answer: 1 },
        { q: "What is she hitting?", options: ["A gong", "A drum", "A window"], answer: 0 },
        { q: "Who is climbing the steps?", options: ["Rocko", "The mayor", "{F1}"], answer: 2 },
        { q: "Where does the gong go?", options: ["Into the sea", "Into the forest", "Into a shop"], answer: 0 }
      ]
    },
    challenge: {
      en: "You are a reporter! Look out of the window (or at a photo) and say what is happening for one minute.",
      fr: "Tu es reporter ! Regarde par la fenêtre (ou une photo) et raconte en direct ce qui se passe pendant une minute.",
      model: ["I'm standing in front of ...", "A man is ...ing.", "Two people are ...ing.", "Nobody is ...ing.", "Back to you in the studio!"]
    }
  },
  {
    day: 3, special: "MOONBEAM BOOM!", boss: { name: "Baron Goo", art: "goo", emoji: "🫧", intro: "Pull or pool? Full or fool? He makes everything sticky.", introFr: "Pull ou pool ? Avec lui, tout colle et tout se mélange." },
    title: "The secret base", titleFr: "La maison et les pièces",
    sound: {
      name: "Short OO or long OO?", ipa: "/ʊ/ et /uː/",
      tip: "« book, foot, pull » : un « ou » très court et détendu, presque entre « ou » et « eu ». « moon, food, pool » : un « ou » long, lèvres bien en avant, comme pour siffler.",
      words: ["bookshelf", "cushion", "wooden", "sugar", "spoon", "roof", "bathroom", "moon"],
      pairs: [["full", "fool"], ["pull", "pool"], ["foot", "food"], ["book", "boot"], ["look", "loop"], ["soot", "suit"]],
      twister: "Look at the full moon in the cool blue pool."
    },
    sentences: [
      "There is a secret room behind the bookshelf.",
      "The kitchen is on the ground floor.",
      "My bedroom is upstairs, next to the bathroom.",
      "Put the spoons in the drawer.",
      "The cushions are under the table.",
      "There aren't any curtains in the living room.",
      "Whose boots are these?",
      "Could you open the window, please?"
    ],
    expressions: [["Make yourself at home!", "Fais comme chez toi !"], ["It's a piece of cake.", "C'est super facile."], ["Help yourself!", "Sers-toi !"], ["What a mess!", "Quel bazar !"], ["Good luck!", "Bonne chance !"]],
    listening: {
      title: "A tour of the lighthouse",
      text: "Come in, rookie! I'm IRoy and I'm going to show you our base. On the ground floor, there is a big kitchen with a round table. Don't open the blue fridge. That's where Rocko keeps his mushrooms! On the first floor, you can see the training room. There is a small pool in the middle. The bedrooms are on the second floor. Yours is the one with the wooden door. There is a lamp, a wardrobe and a very soft bed. At the top, under the roof, is my workshop. And behind the mirror there is a slide. It goes from the top to the garage in five seconds!",
      questions: [
        { q: "What shape is the kitchen table?", options: ["Square", "Round", "Long"], answer: 1 },
        { q: "What does Rocko keep in the blue fridge?", options: ["Mushrooms", "Ice cream", "Batteries"], answer: 0 },
        { q: "Where are the bedrooms?", options: ["On the ground floor", "On the first floor", "On the second floor"], answer: 2 },
        { q: "What is your bedroom door made of?", options: ["Wood", "Metal", "Glass"], answer: 0 },
        { q: "What is behind the mirror?", options: ["A slide", "A ladder", "A safe"], answer: 0 }
      ]
    },
    reading: {
      title: "The rules of the base",
      text: "Dear rookie, please read these rules before you go to bed. Rule 1: turn off the lights when you leave a room. Rule 2: wash your cup and put it back in the cupboard. Rule 3: never touch the red button in the workshop. Last time, the sofa flew through the window! Rule 4: feed Pebble twice a day. She loves lettuce, but she hates onions. Rule 5: knock before you enter a bedroom. Rule 6: if the floor is sticky, don't walk on it. It is probably Baron Goo. Rule 7: if you see a black puddle, say hello. It is probably Inky. Sleep well! Captain Courage",
      vocab: [["cupboard", "placard"], ["button", "bouton"], ["feed", "nourrir"], ["knock", "frapper à la porte"], ["sticky", "collant"]],
      questions: [
        { q: "What must you never touch?", options: ["The red button", "The sofa", "The cupboard"], answer: 0 },
        { q: "What happened to the sofa last time?", options: ["It turned green", "It flew through the window", "It fell into the pool"], answer: 1 },
        { q: "What does Pebble hate?", options: ["Lettuce", "Baths", "Onions"], answer: 2 },
        { q: "What must you do before you enter a bedroom?", options: ["Knock", "Sing", "Take off your shoes"], answer: 0 }
      ]
    },
    challenge: {
      en: "Design your secret base! Draw a quick plan, then give a tour. Say where at least 6 things are.",
      fr: "Imagine ta base secrète ! Dessine un plan rapide, puis fais la visite guidée. Dis où se trouvent au moins 6 objets.",
      model: ["Welcome to my secret base!", "On the ground floor, there is ...", "Behind the ..., there is a hidden ...", "There aren't any ...", "Never touch the ...!"]
    }
  },
  {
    day: 4, special: "END-SOUND SLAM!", boss: { name: "Snip the Tailor", art: "snip", emoji: "✂️", intro: "He cuts the end off every word. Hold the last sound!", introFr: "Il coupe la fin des mots. Fais bien sonner la dernière lettre !" },
    title: "Ouch! My arm!", titleFr: "Le corps et la santé",
    sound: {
      name: "The last sound", ipa: "bag ≠ back",
      tip: "En français, on avale souvent la fin des mots. En anglais, la dernière consonne change le sens ! « bag » : voix qui vibre et voyelle longue. « back » : son sec et voyelle courte. Pose ta main sur ta gorge pour sentir la vibration.",
      words: ["leg", "head", "nose", "knees", "bandage", "medicine", "cold", "stomach"],
      pairs: [["back", "bag"], ["rope", "robe"], ["bet", "bed"], ["pick", "pig"], ["safe", "save"], ["duck", "dug"]],
      twister: "Bad Bob dropped a big red bag on the back of his leg."
    },
    sentences: [
      "I have got a terrible headache.",
      "My left knee hurts.",
      "You should drink more water.",
      "Don't touch your eyes with dirty hands.",
      "She broke her arm last week.",
      "Take this medicine twice a day.",
      "He has got a cold and a cough.",
      "You should see a doctor."
    ],
    expressions: [["Get well soon!", "Remets-toi vite !"], ["What's wrong?", "Qu'est-ce qui ne va pas ?"], ["I'm worn out.", "Je suis épuisé."], ["Take care!", "Prends soin de toi !"], ["Better safe than sorry.", "Mieux vaut prévenir que guérir."]],
    listening: {
      title: "At the hero clinic",
      text: "Nurse: Good morning! What's the matter, Hawk? Hawk: I crashed into a chimney last night. My shoulder hurts and I can't lift my left arm. Nurse: Let me have a look. Does it hurt when I press here? Hawk: Ouch! Yes, it does! Nurse: Well, it isn't broken. But you shouldn't fly for three days. Put some ice on it and stay in bed. Hawk: Three days? But tomorrow is the rescue show! Nurse: Your health is more important than a show. Here is a bandage. And next time, you should wear a helmet! Hawk: OK. Thank you. Can I have a sticker? Nurse: Of course. Take two!",
      questions: [
        { q: "What did Hawk crash into?", options: ["A tree", "A chimney", "A bus"], answer: 1 },
        { q: "What can't he lift?", options: ["His left arm", "His right leg", "His head"], answer: 0 },
        { q: "How long must he stop flying?", options: ["Three days", "Three weeks", "One day"], answer: 0 },
        { q: "What should he put on his shoulder?", options: ["Cream", "Ice", "Hot water"], answer: 1 },
        { q: "What should he wear next time?", options: ["A scarf", "New boots", "A helmet"], answer: 2 }
      ]
    },
    reading: {
      title: "How to train like a hero",
      text: "Do you want to be strong and healthy? Follow this plan! Sleep: a young hero should sleep nine or ten hours a night. Stretch: every morning, touch your toes and turn your neck slowly. Eat: choose vegetables, nuts and eggs. Sweets give you energy, but only for a few minutes. Move: skip with a rope for five minutes. Your heart will beat faster, and that's good for you. Rest: if your muscles hurt, stop! Teeth: brush them for two minutes, morning and night. Even a hero can have a toothache.",
      vocab: [["healthy", "en bonne santé"], ["toes", "orteils"], ["neck", "cou"], ["nuts", "noix"], ["toothache", "mal de dents"]],
      questions: [
        { q: "How long should a young hero sleep?", options: ["Six hours", "Nine or ten hours", "Twelve hours"], answer: 1 },
        { q: "What should you touch every morning?", options: ["Your toes", "Your nose", "Your elbows"], answer: 0 },
        { q: "What should you do if your muscles hurt?", options: ["Run faster", "Eat sweets", "Stop"], answer: 2 },
        { q: "How long should you brush your teeth?", options: ["Two minutes", "Ten seconds", "Five minutes"], answer: 0 }
      ]
    },
    challenge: {
      en: "Doctor role play! Your parent is a hero with a strange problem. Ask questions and give advice with 'should'. Then swap.",
      fr: "Joue au docteur ! Le parent est un héros avec un problème bizarre. Pose des questions et donne des conseils avec « should ». Puis inversez.",
      model: ["What's the matter?", "Where does it hurt?", "Have you got a fever?", "You should ...", "You shouldn't ..."]
    }
  },
  {
    day: 5, special: "NO-DELAY DASH!", boss: { name: "Lady Delay", art: "delay", emoji: "⏰", intro: "She makes every train late, and every AY too short.", introFr: "Elle met tous les trains en retard et mélange late et let." },
    title: "Catch that train!", titleFr: "L'heure et les transports",
    sound: {
      name: "AY or E?", ipa: "/eɪ/ et /e/",
      tip: "« late, wait, train » : le son glisse de « é » vers « i », comme « éi ». « let, wet, ten » : un « è » court, sans glisser. Exagère le glissement : « traaaéin ».",
      words: ["train", "plane", "station", "delay", "eight", "twenty", "engine", "seven"],
      pairs: [["late", "let"], ["wait", "wet"], ["pain", "pen"], ["gate", "get"], ["sail", "sell"], ["paper", "pepper"]],
      twister: "Eight brave ladies wait ten days for the same late train."
    },
    sentences: [
      "What time does the train leave?",
      "It leaves at a quarter past eight.",
      "The next bus arrives in ten minutes.",
      "We must change at the central station.",
      "A single ticket to the airport, please.",
      "Which platform is it?",
      "The plane is two hours late.",
      "Mind the gap between the train and the platform."
    ],
    expressions: [["Hurry up!", "Dépêche-toi !"], ["Just in time!", "Juste à temps !"], ["Better late than never.", "Mieux vaut tard que jamais."], ["Take your time.", "Prends ton temps."], ["Have a safe trip!", "Bon voyage !"]],
    listening: {
      title: "Station announcement",
      text: "Good afternoon, ladies and gentlemen. This is an announcement for all passengers. The ten to three train to Silver Bay is delayed by forty minutes, because all the station clocks are going backwards. The express to Copper Hill will leave from platform nine, not platform five. Passengers for the airport should take the number twelve bus outside the main entrance. If you see a tall lady with a clock on her hat, please don't talk to her. Call the Comet Crew immediately. Free hot drinks are available in the waiting room. We are sorry for the delay.",
      questions: [
        { q: "How late is the train to Silver Bay?", options: ["Fourteen minutes", "Forty minutes", "Four hours"], answer: 1 },
        { q: "Why is the train late?", options: ["The clocks are going backwards", "It's snowing", "The driver is ill"], answer: 0 },
        { q: "Which platform is the express leaving from?", options: ["Platform five", "Platform twelve", "Platform nine"], answer: 2 },
        { q: "How can passengers go to the airport?", options: ["By bus", "By taxi", "By train"], answer: 0 },
        { q: "What does the tall lady have on her hat?", options: ["A feather", "A clock", "A key"], answer: 1 }
      ]
    },
    reading: {
      title: "{F2}'s travel plan",
      text: "Hi team! Here is my plan for Saturday. We meet at the lighthouse at a quarter to seven. Don't oversleep! First, we take the tram to the station. It costs two pounds and takes fifteen minutes. Our train leaves at half past seven, and we arrive in Maple Town at ten to nine. Then we walk to the lake and take the ferry to Clock Island. Lady Delay's castle is there. The last ferry back leaves at five, so we mustn't miss it! Pack a torch, a map and a raincoat. See you there! {F2}",
      vocab: [["ferry", "ferry, bac"], ["lake", "lac"], ["castle", "château"], ["miss", "rater"], ["torch", "lampe de poche"]],
      questions: [
        { q: "What time do they meet?", options: ["At 6:45", "At 7:15", "At 7:30"], answer: 0 },
        { q: "How do they go to the station?", options: ["By taxi", "By tram", "On bikes"], answer: 1 },
        { q: "Where is the castle?", options: ["In Maple Town", "Near the station", "On Clock Island"], answer: 2 },
        { q: "When does the last ferry leave?", options: ["At five", "At nine", "At midnight"], answer: 0 }
      ]
    },
    challenge: {
      en: "Ticket office! Your parent sells tickets. Buy a ticket, ask about the time, the price and the platform.",
      fr: "Au guichet ! Le parent vend les billets. Achète un billet, demande l'heure, le prix et le quai.",
      model: ["Hello! I'd like a return ticket to ...", "What time does it leave?", "How long does it take?", "How much is it?", "Which platform is it, please?"]
    }
  },
  {
    day: 6, special: "SUPER S STORM!", boss: { name: "Swipe the Magpie", art: "swipe", emoji: "🐦", intro: "She steals the S at the end of every verb!", introFr: "Elle vole le S à la fin des verbes : he work…" },
    title: "A hero's job", titleFr: "Métiers et habitudes (le -s de he / she)",
    sound: {
      name: "The final -S", ipa: "/s/, /z/, /ɪz/",
      tip: "Avec he, she, it, le verbe prend un S qui s'entend ! « helps » = « helps » (s), « cleans » = « clinz » (z). Après ch, sh, s, x, on ajoute une syllabe : « catches » = « catchiz », « fixes » = « fixiz ».",
      words: ["works", "drives", "teaches", "brushes", "builds", "saves", "finishes", "flies"],
      pairs: [["clean", "cleans"], ["help", "helps"], ["fix", "fixes"], ["catch", "catches"], ["read", "reads"], ["open", "opens"]],
      twister: "She fixes six boxes, he washes his dishes, and Swipe misses the buses."
    },
    sentences: [
      "She works in a fire station.",
      "He always gets up before sunrise.",
      "My uncle drives a rubbish truck.",
      "The baker opens his shop at dawn.",
      "She never forgets her keys.",
      "He usually finishes at midnight.",
      "A vet looks after sick animals.",
      "What do you want to do when you grow up?"
    ],
    expressions: [["Practice makes perfect.", "C'est en forgeant qu'on devient forgeron."], ["It's my turn!", "C'est mon tour !"], ["That's not fair!", "Ce n'est pas juste !"], ["Once in a while.", "De temps en temps."], ["Keep up the good work!", "Continue comme ça !"]],
    listening: {
      title: "A day with Rocko",
      text: "Most people think that heroes fight all day. Rocko doesn't! He wakes up at five and waters the flowers in the city park. Then he bakes bread for the crew. At nine, he teaches gardening to children at the community centre. He usually has lunch alone, because he likes silence. In the afternoon, he visits his neighbour, Mrs Baker. She is ninety-two and she always beats him at cards. He sometimes catches a thief on his way home. When he feels angry, he breathes slowly and counts to ten. In the evening, he plays the cello and Pebble listens. He goes to bed at nine o'clock and he never watches television.",
      questions: [
        { q: "What does Rocko do at five?", options: ["He waters the flowers", "He catches thieves", "He goes to bed"], answer: 0 },
        { q: "What does he teach?", options: ["Music", "Gardening", "Boxing"], answer: 1 },
        { q: "Why does he have lunch alone?", options: ["He is angry", "He is late", "He likes silence"], answer: 2 },
        { q: "How old is Mrs Baker?", options: ["Twenty-nine", "Ninety-two", "Seventy-two"], answer: 1 },
        { q: "What does he never do?", options: ["Watch television", "Bake bread", "Play cards"], answer: 0 }
      ]
    },
    reading: {
      title: "Job advert: night guard wanted",
      text: "The Port Lumen Jewel Museum needs a new night guard. Our guard starts at 9 pm and finishes at 5 am. He or she checks every door, answers the phone and feeds the museum owl. The perfect person stays calm, sees well in the dark and never falls asleep. You don't need a diploma, but you need good shoes, because the museum has 400 stairs. Warning: a very large magpie visits us once a week. She takes anything shiny. Pay: 110 pounds a night. Please write to Mr Pearl before Friday.",
      vocab: [["owl", "hibou"], ["guard", "gardien"], ["asleep", "endormi"], ["stairs", "escaliers"], ["jewel", "bijou"]],
      questions: [
        { q: "What time does the guard finish?", options: ["At 9 pm", "At 5 am", "At midnight"], answer: 1 },
        { q: "What does the guard feed?", options: ["An owl", "A crocodile", "A magpie"], answer: 0 },
        { q: "Why does the guard need good shoes?", options: ["It's cold", "The floor is wet", "There are 400 stairs"], answer: 2 },
        { q: "What does the magpie take?", options: ["Shiny things", "Sandwiches", "Books"], answer: 0 }
      ]
    },
    challenge: {
      en: "Guess my job! Describe what a person does every day without saying the job. Make the S sing! Then swap.",
      fr: "Devine mon métier ! Décris les journées d'une personne sans dire son métier. Fais bien entendre le S. Puis inversez.",
      model: ["This person gets up at ...", "She wears ...", "He works in a ...", "She often ...s, but she never ...s.", "What's the job?"]
    }
  },
  {
    day: 7, special: "GOLDEN GLOW!", boss: { name: "Lord Groan", art: "groan", emoji: "🗿", intro: "A coat or a cot? The old stone lord groans at every O.", introFr: "Coat ou cot ? Le seigneur de pierre confond tous les O." },
    title: "The golden coat", titleFr: "Les vêtements et les achats",
    sound: {
      name: "OH or O?", ipa: "/əʊ/ et /ɒ/",
      tip: "« coat, note, gold » : le son bouge, il part de « eu » et finit en « ou » : « keu-out ». « cot, not, shop » : un « o » court et ouvert, comme dans « botte ». Le « o » de « coat » n'est jamais un simple « o » français.",
      words: ["gold", "phone", "yellow", "clothes", "wallet", "pocket", "cost", "socks"],
      pairs: [["coat", "cot"], ["rode", "rod"], ["note", "not"], ["goat", "got"], ["cloak", "clock"], ["own", "on"]],
      twister: "Joe's old goat won't go home without his own gold coat."
    },
    sentences: [
      "How much does this jacket cost?",
      "These trousers are too tight.",
      "Have you got a smaller size?",
      "Can I try it on?",
      "The black gloves are cheaper than the brown ones.",
      "I'll pay in cash.",
      "This is the most beautiful cloak in the shop.",
      "I'd like my money back, please."
    ],
    expressions: [["I'm just looking, thanks.", "Je regarde seulement, merci."], ["It's a bargain!", "C'est une super affaire !"], ["Keep the change.", "Gardez la monnaie."], ["It suits you!", "Ça te va bien !"], ["It doesn't matter.", "Ça n'a pas d'importance."]],
    listening: {
      title: "The costume shop",
      text: "Shopkeeper: Hello! Can I help you? Inky: Yes, please. I'm looking for a costume for my friend. He's the new rookie. Shopkeeper: What size is he? Inky: Small, I think. Shopkeeper: How about this silver suit? It's the most popular one. Inky: It's nice, but it's too shiny. We work at night! How much is the dark blue one? Shopkeeper: It's sixty pounds. The boots are twenty pounds more. Inky: Hmm, that's expensive. Have you got anything cheaper? Shopkeeper: Well, today the blue suit is half price. Inky: Thirty pounds? It's a bargain! I'll take it, but without the boots.",
      questions: [
        { q: "Who is the costume for?", options: ["The new rookie", "Inky", "The shopkeeper"], answer: 0 },
        { q: "What's wrong with the silver suit?", options: ["It's too big", "It's too shiny", "It's too old"], answer: 1 },
        { q: "What colour is the suit she buys?", options: ["Silver", "Light green", "Dark blue"], answer: 2 },
        { q: "How much does she pay?", options: ["£30", "£60", "£80"], answer: 0 },
        { q: "What doesn't she buy?", options: ["The suit", "The boots", "Anything"], answer: 1 }
      ]
    },
    reading: {
      title: "Three online reviews",
      text: "Super Socks, 4 pounds: five stars! These are the warmest socks I own. My toes are never cold on the roof at night. {F3}. Rocket Trousers, 95 pounds: one star. Don't buy them! They are more expensive than the others and the zip broke on the first day. I landed in a pond. {F4}. Invisible Hat, 12 pounds: three stars. The hat works well, but it has one problem. I put it on a chair yesterday and now I can't find it! {F5}.",
      vocab: [["warm", "chaud (agréable)"], ["zip", "fermeture éclair"], ["pond", "étang, mare"], ["own", "posséder"], ["land", "atterrir"]],
      questions: [
        { q: "Which item gets five stars?", options: ["The socks", "The trousers", "The hat"], answer: 0 },
        { q: "What was the problem with the trousers?", options: ["The colour", "The size", "The zip"], answer: 2 },
        { q: "Where did {F4} land?", options: ["In a pond", "On a roof", "In a tree"], answer: 0 },
        { q: "Why can't {F5} find the hat?", options: ["Somebody stole it", "It is invisible", "It is too small"], answer: 1 }
      ]
    },
    challenge: {
      en: "Open a shop! Put prices on 5 things in the room. Your parent is a difficult customer. Then swap.",
      fr: "Ouvre une boutique ! Mets des prix sur 5 objets de la pièce. Le parent est un client difficile. Puis inversez.",
      model: ["Can I help you?", "How about this one?", "It's cheaper than ...", "It's too ...", "I'll take it!"]
    }
  },
  {
    day: 8, special: "ULTIMATE HERO SHOUT!", boss: { name: "Professor Muddle", art: "muddle", emoji: "🌀", intro: "The mastermind. He muddles every sound. You know them all!", introFr: "Le cerveau de la bande mélange tous les sons. Mais toi, tu les connais !" },
    title: "Save the day", titleFr: "Le futur et la mission finale",
    sound: {
      name: "Every sound of the week", ipa: "/tʃ/ /ŋ/ /uː/ -g /eɪ/ -s /əʊ/",
      tip: "On révise tout ! « tch » pour chair, le nez pour -ing, lèvres en avant pour moon, la dernière lettre bien sonore, « éi » pour late, le S des verbes, et le « eu-ou » de coat.",
      words: ["challenge", "tomorrow", "soon", "flag", "brave", "wins", "hopeful", "evening"],
      pairs: [["chair", "share"], ["wing", "win"], ["pull", "pool"], ["pick", "pig"], ["wait", "wet"], ["coat", "cot"]],
      twister: "Each brave rookie wins a shiny gold wing on a cool evening."
    },
    sentences: [
      "Tomorrow, we will face Professor Muddle.",
      "I'm not afraid of him any more.",
      "If we work as a team, we will win.",
      "What will you do after the mission?",
      "I will never give up.",
      "Everyone in the city will be safe.",
      "Maybe I'll become a real hero one day.",
      "This is the end of the story, but not of the adventure!"
    ],
    expressions: [["So far, so good.", "Jusqu'ici, tout va bien."], ["Cross your fingers!", "Croise les doigts !"], ["Never give up!", "N'abandonne jamais !"], ["We did it!", "On a réussi !"], ["See you soon!", "À bientôt !"]],
    listening: {
      title: "The captain's final plan",
      text: "Listen carefully, everyone. Tonight, Professor Muddle will switch on his giant machine. If it works, all the words in the world will change places. A spoon will be a moon, and a goat will be a coat! So here is the plan. At eight o'clock, Hawk will fly over the factory and take pictures. Rocko will block the back door with rocks. IRoy will cut the electricity. Inky will slide under the gate and open it. Thoto, Mischief Man and I will keep the robots busy. And you, {F6} and the rookie will go through the tunnel with Mystic Man. You will find the machine and say the seven magic sounds. It won't be easy. But I know you will do it!",
      questions: [
        { q: "What will Professor Muddle switch on?", options: ["A giant machine", "The street lights", "A radio"], answer: 0 },
        { q: "When will Hawk fly over the factory?", options: ["At six o'clock", "At eight o'clock", "At midnight"], answer: 1 },
        { q: "Who will cut the electricity?", options: ["Rocko", "Inky", "IRoy"], answer: 2 },
        { q: "Where will the rookie go?", options: ["Through the tunnel", "Onto the roof", "Through the back door"], answer: 0 },
        { q: "How many magic sounds are there?", options: ["Three", "Seven", "Eleven"], answer: 1 }
      ]
    },
    reading: {
      title: "A letter from the future",
      text: "Dear rookie, I'm writing to you from the year 2050. I'm you, but older! Don't worry, everything will be fine. You will travel to nine countries, and English will help you in all of them. You will lose your phone in a volcano, so buy a cheap one. {F7} will become a pilot and {F8} will open a restaurant on the moon. Pebble is a hundred and twelve years old now and she is still faster than you think. One last piece of advice: be curious, make mistakes and keep talking. That's the real superpower. Your friend, You",
      vocab: [["worry", "s'inquiéter"], ["countries", "pays"], ["volcano", "volcan"], ["advice", "conseil"], ["mistakes", "erreurs"]],
      questions: [
        { q: "Who wrote the letter?", options: ["Pebble", "The rookie, in the future", "Professor Muddle"], answer: 1 },
        { q: "How many countries will the rookie visit?", options: ["Nine", "Five", "Twenty"], answer: 0 },
        { q: "Where will the phone be lost?", options: ["On the moon", "In a taxi", "In a volcano"], answer: 2 },
        { q: "What will {F7} become?", options: ["A cook", "A pilot", "A singer"], answer: 1 }
      ]
    },
    challenge: {
      en: "The hero speech! Speak for one minute: say who you are, what you learned this week, and what you will do in the future. Compare with your Day 1 recording!",
      fr: "Le discours du héros ! Parle une minute : dis qui tu es, ce que tu as appris cette semaine et ce que tu feras plus tard. Compare avec ton enregistrement du jour 1 !",
      model: ["Good evening, Port Lumen!", "This week, I learned how to ...", "The hardest sound was ...", "In the future, I will ...", "Thank you, and see you soon!"]
    }
  }
];

// Séance d'environ 2 heures (135 min avec la pause), dont plus de la moitié à voix haute.
export const PLAN = [
  { id: "warmup", min: 5, icon: "🔁", en: "Warm-up", fr: "Échauffement : révision du jour précédent" },
  { id: "sound", min: 10, icon: "👂", en: "Sound Lab", fr: "Le son du jour : écouter, distinguer les paires, répéter" },
  { id: "speak", min: 15, icon: "🗣️", en: "Speak Up", fr: "Phrases et expressions du jour : l'app écoute et encourage" },
  { id: "comic", min: 15, icon: "📜", en: "Comic Story", fr: "L'histoire du jour, lue à voix haute dès l'ouverture + questions + lecture à voix haute" },
  { id: "gaps", min: 10, icon: "🧩", en: "Fill the Gaps", fr: "Textes à trous : retrouver les mots manquants de l'histoire et des phrases du jour" },
  { id: "aloud", min: 10, icon: "📣", en: "Read Aloud", fr: "Le journal de la recrue : l'enfant lit tout le texte à voix haute, phrase après phrase" },
  { id: "break", min: 10, icon: "🧃", en: "Break time", fr: "Pause (bouger, boire, pas d'écran)" },
  { id: "video", min: 10, icon: "🎬", en: "Cartoon", fr: "Épisode animé avec les voix et les sous-titres anglais + questions (marche sans internet)" },
  { id: "theatre", min: 10, icon: "🎭", en: "Acting Time", fr: "Doublage : l'enfant joue les personnages du cartoon à voix haute" },
  { id: "listen", min: 10, icon: "🎧", en: "Radio Call", fr: "Compréhension orale : message audio + questions" },
  { id: "read", min: 10, icon: "📖", en: "Secret Files", fr: "Compréhension écrite : document + vocabulaire + questions + orthographe" },
  { id: "order", min: 5, icon: "🔀", en: "Word Puzzle", fr: "Remettre les mots dans l'ordre + dictée" },
  { id: "challenge", min: 10, icon: "🎤", en: "Hero Mission", fr: "Défi oral avec un parent + virelangue + enregistrement" },
  { id: "wrapup", min: 5, icon: "⭐", en: "Results", fr: "Bilan : étoiles du jour et 3 mots retenus" }
];

// Prénoms par défaut si la base n'est pas joignable.
const DEFAULT_FRIENDS = ["Tom", "Max", "Leo", "Noah", "Jack", "Adam", "Oscar", "Ethan", "Ryan"];
const ORIGINAL = JSON.stringify(DAYS);
// L'équipe : un héros à l'honneur chaque jour (hero1 = jour 1…). Noms et images modifiables dans l'app (page Heroes).
export const CREW = [
  { id: "courage", name: "Captain Courage", power: "His old lamp makes a light that gives people courage.", powerFr: "Sa vieille lampe donne du courage à ceux qu'elle éclaire." },
  { id: "hawk", name: "Hawk", power: "His eyes see everything, even in the fog, from his flying bicycle.", powerFr: "Ses yeux voient tout, même dans le brouillard, depuis son vélo volant." },
  { id: "iroy", name: "IRoy", power: "He can build anything with old things from the rubbish.", powerFr: "Il fabrique n'importe quoi avec de vieux objets récupérés." },
  { id: "rocko", name: "Rocko", power: "A stone guardian. When he breathes slowly, he becomes very strong.", powerFr: "Gardien de pierre et de cristal. Plus il respire calmement, plus il est fort." },
  { id: "mischief", name: "Mischief Man", power: "He bounces on spring shoes and copies every sound.", powerFr: "L'espiègle : il rebondit sur ses chaussures à ressorts et imite tous les sons." },
  { id: "inky", name: "Inky", power: "She turns into ink and slides under doors.", powerFr: "Elle se transforme en encre et se glisse sous les portes." },
  { id: "thoto", name: "Thoto", power: "His voice can move a truck. He never waits for the plan!", powerFr: "Sa voix peut déplacer un camion. Il n'attend jamais le plan !" },
  { id: "mystic", name: "Mystic Man", power: "He is a storyteller. The words he writes in the air become real.", powerFr: "Le conteur mystérieux : les mots qu'il écrit dans l'air deviennent réels." }
];
// Remplace les noms d'origine par ceux choisis dans l'app.
let crewNames = {};
export function setCrewNames(m) { crewNames = m || {}; }
export const crewName = id => crewNames[id] || CREW.find(h => h.id === id)?.name || "";
export function crewText(t) {
  for (const h of CREW) if (crewNames[h.id]) t = t.replace(new RegExp(`\\b${h.name}\\b`, "g"), () => crewNames[h.id]);
  return t;
}
// Noms non notés à l'oral : la reconnaissance vocale les écrit souvent autrement.
export const spokenNames = () => [...NAMES, "Pebble", "Lumen", ...CREW.map(h => crewName(h.id)).flatMap(n => n.split(/\s+/))].filter(n => !/^(captain|courage|man)$/i.test(n));
export let NAMES = [];
// Remplace {F1}..{F9} par les prénoms des amis (à rappeler si la liste change).
export function personalize(friends) {
  const f = DEFAULT_FRIENDS.map((d, i) => (friends && friends[i]) || d);
  NAMES = f;
  const clean = s => s.replace(/["\\{}]/g, "");
  crewNames = Object.fromEntries(Object.entries(crewNames).map(([k, v]) => [k, clean(v)]));
  const fresh = JSON.parse(crewText(ORIGINAL).replace(/\{F(\d)\}/g, (m, n) => clean(f[+n - 1])));
  DAYS.splice(0, DAYS.length, ...fresh);
}
personalize([]);
