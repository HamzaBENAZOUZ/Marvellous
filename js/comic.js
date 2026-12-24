// Round « Comic Story » : une histoire par jour dans le monde original de Port Lumen.
// {P} = nom du héros du joueur, {B} = nom du vilain du jour, {F1}.. = prénoms des amis.
// gaps = mots à retrouver dans le texte (exercice à trous) : chacun apparaît tel quel (même casse) dans le texte.
export const COMIC = {
  1: {
    title: "The Silent Parade",
    text: "It is the day of the big parade in Port Lumen. The streets are full of children with flags and trumpets. You are {P}, the new rookie of the Comet Crew. You are nervous, but you are ready. Suddenly, everything goes quiet. The trumpets make no sound. A tall man in a long grey scarf is standing on a chair. It's {B}! 'SHHH! No more noise! No more cheese, only SHEESE!' he whispers. The children can't cheer. Thoto opens his mouth, but nothing comes out. Then you remember the trick. You touch the roof of your mouth with your tongue and you shout: 'CHEER! CHAMPION! CHOCOLATE!' The grey scarf flies away. The trumpets play again, and everyone claps. Captain Courage gives you a shiny badge. 'Welcome to the crew, rookie,' he says.",
    vocab: [["flags", "drapeaux"], ["nervous", "nerveux"], ["whispers", "chuchote"], ["trick", "astuce"], ["badge", "badge, insigne"], ["scarf", "écharpe"]],
    questions: [
      { q: "What is happening in Port Lumen?", options: ["A parade", "A storm", "A wedding"], answer: 0 },
      { q: "What does the villain wear?", options: ["A red cape", "A long grey scarf", "A gold crown"], answer: 1 },
      { q: "Who can't make a sound?", options: ["Thoto", "Hawk", "Pebble"], answer: 0 },
      { q: "What does the captain give you?", options: ["A trumpet", "A cake", "A badge"], answer: 2 }
    ],
    gaps: ["parade", "nervous", "chair", "tongue", "trumpets", "badge"]
  },
  2: {
    title: "The Woman on the Clock Tower",
    text: "It is Tuesday evening. You are drinking lemonade on the roof with {F1}. The sun is going down. Suddenly, a deep sound shakes the city. GONG! In the street, a policeman is talking, but his words are strange. 'I'm comin! I'm runnin!' he says. {B} is standing on the clock tower. She is laughing and hitting her giant gong. She is stealing the end of every word! Hawk is flying around her on his bicycle, but the sound is pushing him away. You are climbing the stairs, two by two. Your legs are shaking. At the top, you hold the gong with both hands and you sing one long note: 'RINGING! SINGING! WINNING!' The gong cracks in the middle. Now the city is talking normally, and the bells are ringing all night long.",
    vocab: [["roof", "toit"], ["shakes", "secoue"], ["hitting", "en train de frapper"], ["laughing", "en train de rire"], ["both", "les deux"], ["cracks", "se fend"]],
    questions: [
      { q: "What are you drinking on the roof?", options: ["Lemonade", "Hot chocolate", "Coconut milk"], answer: 0 },
      { q: "Where is the villain standing?", options: ["In the harbour", "On the clock tower", "On a bus"], answer: 1 },
      { q: "What is pushing Hawk away?", options: ["The wind", "A robot", "The sound"], answer: 2 },
      { q: "What happens to the gong?", options: ["It cracks", "It melts", "It flies away"], answer: 0 }
    ],
    gaps: ["evening", "talking", "standing", "stealing", "climbing", "bells"]
  },
  3: {
    title: "The Sticky Night",
    text: "It is midnight, and you are sleeping in your new bedroom. PLOP! Something falls on your nose. It is green and sticky. You turn on the lamp. There is goo on the wardrobe, goo on the carpet and goo on the ceiling! You run to the kitchen. {B} is sitting in the sink and he is eating all the sugar. 'Come and swim in my full!' he says. 'I mean, my pool!' He always mixes up his words. Rocko is stuck to the sofa, but he breathes slowly and stays calm. 'Look in the cupboard under the stairs,' he says. You find a big wooden spoon and a bucket of soap. You push, you pull and you shout: 'FULL MOON! COOL POOL!' The goo turns into pink bubbles. {B} slides down the bathroom drain. In the morning, the base is cleaner than ever.",
    vocab: [["carpet", "tapis"], ["ceiling", "plafond"], ["wardrobe", "armoire"], ["stuck", "coincé"], ["bucket", "seau"], ["soap", "savon"]],
    questions: [
      { q: "What falls on your nose?", options: ["A spider", "Green goo", "A book"], answer: 1 },
      { q: "Where is the villain sitting?", options: ["In the sink", "On the roof", "In the wardrobe"], answer: 0 },
      { q: "Who is stuck to the sofa?", options: ["Inky", "The captain", "Rocko"], answer: 2 },
      { q: "What does the goo turn into?", options: ["Snow", "Pink bubbles", "Soup"], answer: 1 }
    ],
    gaps: ["bedroom", "lamp", "sugar", "cupboard", "spoon", "bubbles"]
  },
  4: {
    title: "The Tailor with the Giant Scissors",
    text: "The Comet Crew is ill. Inky has got a sore throat, and Hawk has got a bad cough. The captain has got spots all over his face! You go to the hospital to get some medicine. But in the corridor, everybody is speaking strangely. 'My hea hurts! My le is broken!' cries a man. Snip, snip! {B} is behind the door. He is cutting the end off every word with his giant scissors. He jumps in front of you. 'Hello, ki! You should go ba to be!' he laughs. You put your hand on your throat. You feel the sound, and you hold it. 'HEAD! LEG! BED! BIG BAD BUG!' The words are too strong for the scissors, and they break in two. The doctors catch the tailor with a long bandage. You bring the medicine home, and the next day, everyone feels better.",
    vocab: [["hospital", "hôpital"], ["sore throat", "mal de gorge"], ["spots", "boutons"], ["corridor", "couloir"], ["scissors", "ciseaux"], ["bandage", "bandage"]],
    questions: [
      { q: "What is wrong with Hawk?", options: ["He has got a cough", "He has got a broken leg", "He has got a toothache"], answer: 0 },
      { q: "Why do you go to the hospital?", options: ["To visit a friend", "To get medicine", "To see a baby"], answer: 1 },
      { q: "What does the villain cut?", options: ["The curtains", "Your hair", "The end of the words"], answer: 2 },
      { q: "Who catches the tailor?", options: ["The doctors", "The police", "Pebble"], answer: 0 }
    ],
    gaps: ["cough", "face", "medicine", "door", "scissors", "doctors"]
  },
  5: {
    title: "The Train That Went Backwards",
    text: "You are at the station with {F2}. Your train leaves at ten past nine. You check your ticket: platform four, seat eighteen. The engine starts, but the train is going backwards! You look out of the window. The clocks are turning the wrong way. It is nine o'clock, then eight o'clock, then seven. The passengers are getting younger! The old man next to you is now a baby. On the roof of the train, {B} is dancing in her clock dress. 'Let! Let! You will always be let!' she sings. 'She means late,' says {F2}. Mischief Man bounces past the window on his spring shoes. 'Follow me!' he laughs. You climb onto the roof. It is raining, and you must be careful. You take a deep breath and you say: 'WAIT! STATION! EIGHT BRAVE TRAINS!' All the clocks stop. Then they start again, the right way. The train arrives at half past ten, just in time for lunch.",
    vocab: [["engine", "moteur, locomotive"], ["backwards", "à l'envers"], ["passengers", "passagers"], ["younger", "plus jeunes"], ["deep breath", "grande inspiration"], ["the right way", "dans le bon sens"]],
    questions: [
      { q: "What time does your train leave?", options: ["At 9:10", "At 8:50", "At 10:30"], answer: 0 },
      { q: "What is strange about the train?", options: ["It is flying", "It is going backwards", "It is empty"], answer: 1 },
      { q: "What happens to the old man?", options: ["He falls asleep", "He gets off", "He becomes a baby"], answer: 2 },
      { q: "Where is the villain dancing?", options: ["On the platform", "On the roof of the train", "In the restaurant"], answer: 1 }
    ],
    gaps: ["ticket", "clocks", "passengers", "baby", "careful", "lunch"]
  },
  6: {
    title: "The Thief in the Museum",
    text: "Inky works at the Jewel Museum on Friday nights. She wears a purple hood and she never makes a noise. Tonight, you are helping her. At two o'clock, a window opens. 'A thief!' you whisper. A big black bird flies in. It's {B}! She wants the Star Diamond, but she takes something else first. She steals every S! 'She walk, he talk, it shine!' she laughs. The museum owl tries to answer, but his voice breaks. Inky turns into ink and slides across the floor. The bird sees her and flies up to the ceiling with the diamond. You think fast. You stand in the light and you shout: 'SHE WALKS! HE CATCHES! IT SHINES!' Every S comes back like a boomerang. The bird drops the diamond, and it lands in your hat. 'Nice work, rookie,' says Inky. 'You learn very quickly.'",
    vocab: [["thief", "voleur"], ["hood", "capuche"], ["ink", "encre"], ["drops", "laisse tomber"], ["lands", "atterrit"], ["quickly", "vite"]],
    questions: [
      { q: "When does Inky work at the museum?", options: ["On Friday nights", "On Sunday mornings", "Every day"], answer: 0 },
      { q: "What does the bird want?", options: ["A painting", "The Star Diamond", "The owl"], answer: 1 },
      { q: "What does Inky turn into?", options: ["Smoke", "A cat", "Ink"], answer: 2 },
      { q: "Where does the diamond land?", options: ["In your hat", "In the fountain", "On the owl"], answer: 0 }
    ],
    gaps: ["window", "bird", "owl", "floor", "ceiling", "diamond"]
  },
  7: {
    title: "The Coat of Stone",
    text: "The market is very busy today. You need a warmer coat, because it is colder than last week. The first coat is too long. The second one is too expensive. Then you see the most beautiful coat in the world. It is made of gold thread, and it costs only one pound! You try it on. Oh no! It is getting heavier and heavier. Your arms can't move. {B} comes out from behind the curtain. 'Ha! Nobody can close my coat. I mean, my cot. I mean… OHHH!' he groans. You are turning into a statue! {F3} runs to you. 'Say the magic O!' You move your lips slowly: 'GOLD! COAT! I WON'T GO!' The stone cracks and falls on the road. {B} looks at his own feet. He is only wearing old socks. You feel sorry for him, so you buy him some slippers.",
    vocab: [["busy", "animé, plein de monde"], ["thread", "fil"], ["heavier", "plus lourd"], ["curtain", "rideau"], ["lips", "lèvres"], ["slippers", "pantoufles"]],
    questions: [
      { q: "Why do you need a new coat?", options: ["It is colder", "It is your birthday", "You lost the old one"], answer: 0 },
      { q: "How much does the golden coat cost?", options: ["One pound", "Ten pounds", "A hundred pounds"], answer: 0 },
      { q: "What are you turning into?", options: ["A goat", "A statue", "A tree"], answer: 1 },
      { q: "What do you buy at the end?", options: ["Some gloves", "A new coat", "Some slippers"], answer: 2 }
    ],
    gaps: ["market", "beautiful", "gold", "curtain", "statue", "socks"]
  },
  8: {
    title: "The Muddle Machine",
    text: "Tonight is the night. The factory is dark and cold. Mystic Man writes the word LIGHT in the air, and a lamp appears. You are in the tunnel with {F4}. In the middle of the room, there is a giant machine with a thousand buttons. {B} is waiting for you. 'Tomorrow, nobody will understand anybody!' he says. 'Chairs will be shares, and trains will be trens!' He pulls the lever. Words fly around the room like angry bees. You are scared, but you remember your week. You say 'cheer' with a strong CH. You say 'singing' through your nose. You say 'moon' with round lips, 'big' with a long G, 'wait' with a smile, 'wins' with an S and 'gold' with a moving O. The seven sounds shine like seven stars. The machine coughs, and it stops. The professor sits down and cries. 'Nobody ever listened to me,' he says. You give him your hand. 'We will listen,' you answer. 'But speak clearly!'",
    vocab: [["factory", "usine"], ["lever", "levier"], ["bees", "abeilles"], ["scared", "effrayé"], ["shine", "brillent"], ["clearly", "clairement"]],
    questions: [
      { q: "What is in the middle of the room?", options: ["A giant machine", "A swimming pool", "A rocket"], answer: 0 },
      { q: "What do the words fly like?", options: ["Paper planes", "Angry bees", "Falling leaves"], answer: 1 },
      { q: "How many sounds shine?", options: ["Five", "Six", "Seven"], answer: 2 },
      { q: "Why does the professor cry?", options: ["Nobody ever listened to him", "He is hurt", "He lost his glasses"], answer: 0 }
    ],
    gaps: ["factory", "tunnel", "lever", "scared", "stars", "hand"]
  }
};
