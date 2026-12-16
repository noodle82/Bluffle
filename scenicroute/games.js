"use strict";
const card = (q,a="",sec=12,extra={}) => ({q,a,sec,...extra});
const riddle = (question, answer) => card(question,answer,30,{repeat:true});
const three = (q,a) => card("Name three "+q+".",a,10);
// Compiled from the user-curated question bank. Keep review IDs stable.
const triviaBank = {
 "little": [
  [
   "How many legs does a dog have?",
   "Four."
  ],
  [
   "What colour do you get when you mix red and white paint?",
   "Pink."
  ],
  [
   "Which animal says moo?",
   "A cow."
  ],
  [
   "What shape has three sides?",
   "A triangle."
  ],
  [
   "What fruit is yellow and has a peel?",
   "A banana."
  ],
  [
   "What is the name of the snowman in Frozen?",
   "Olaf."
  ],
  [
   "How many fingers and thumbs are there on one hand?",
   "Five."
  ],
  [
   "Which farm bird usually goes quack?",
   "A duck."
  ],
  [
   "What do bees make that you can eat?",
   "Honey."
  ],
  [
   "What do you call the white fluffy things that float across the sky?",
   "Clouds."
  ],
  [
   "Who lost a glass slipper at a ball?",
   "Cinderella."
  ],
  [
   "What falls from clouds as little drops of water?",
   "Rain."
  ],
  [
   "What do you call a baby cat?",
   "A kitten."
  ],
  [
   "What do you call a baby dog?",
   "A puppy."
  ],
  [
   "What do you call water when it has frozen solid?",
   "Ice."
  ],
  [
   "Which body parts do you use to hear?",
   "Your ears."
  ],
  [
   "Which meal do people usually eat first in the morning?",
   "Breakfast."
  ],
  [
   "How many wheels does an ordinary bicycle have?",
   "Two."
  ],
  [
   "What colour is a clear daytime sky usually?",
   "Blue."
  ],
  [
   "Which animal is famous for having a trunk?",
   "An elephant."
  ],
  [
   "What do you use to brush your teeth?",
   "A toothbrush."
  ],
  [
   "What do you wear on your feet to splash in puddles?",
   "Wellies or waterproof boots."
  ],
  [
   "What frozen treat is often served in a cone?",
   "Ice cream."
  ],
  [
   "What do hens lay?",
   "Eggs."
  ],
  [
   "What is the opposite of up?",
   "Down."
  ],
  [
   "What is the opposite of empty?",
   "Full."
  ],
  [
   "Which round shape has no corners?",
   "A circle."
  ],
  [
   "What do you call a baby chicken?",
   "A chick."
  ],
  [
   "What colour do you get when you mix blue and yellow paint?",
   "Green."
  ],
  [
   "How many days are there in one week?",
   "Seven."
  ],
  [
   "Which animal hops around with a baby in its pouch?",
   "A kangaroo. A wallaby also counts."
  ],
  [
   "How many sides does a square have?",
   "Four."
  ],
  [
   "What do you call a person whose job is to put out fires?",
   "A firefighter."
  ],
  [
   "Which emergency vehicle takes sick people to hospital?",
   "An ambulance."
  ],
  [
   "What do you call a baby pig?",
   "A piglet."
  ],
  [
   "What colour are ripe strawberries usually?",
   "Red."
  ],
  [
   "What do you call a baby horse?",
   "A foal."
  ],
  [
   "What can you fly on a string on a windy day?",
   "A kite."
  ],
  [
   "What do you make by blowing soapy water through a little ring?",
   "Bubbles."
  ],
  [
   "In stories, who collects lost teeth from under pillows?",
   "The tooth fairy."
  ],
  [
   "What do we call a group of birds flying together?",
   "A flock."
  ],
  [
   "What do we call a group of cows?",
   "A herd."
  ],
  [
   "What do we call a big group of bees flying together?",
   "A swarm."
  ],
  [
   "What do we call a group of puppies born to the same mum at the same time?",
   "A litter."
  ]
 ],
 "junior": [
  [
   "How many colours are usually named in a rainbow?",
   "Seven."
  ],
  [
   "How many sides does an octagon have?",
   "Eight."
  ],
  [
   "What is the biggest planet in our solar system?",
   "Jupiter."
  ],
  [
   "How many legs does a spider have?",
   "Eight."
  ],
  [
   "What colour is Shrek?",
   "Green."
  ],
  [
   "What does a caterpillar turn into after its chrysalis stage?",
   "A butterfly."
  ],
  [
   "In which sport do you do a tumble turn in the pool?",
   "Swimming."
  ],
  [
   "In The Lion King, what is the name of the young lion?",
   "Simba."
  ],
  [
   "How many players are in a football team on the pitch at kick-off?",
   "Eleven."
  ],
  [
   "What is the largest animal in the world?",
   "The blue whale."
  ],
  [
   "What is a baby kangaroo called?",
   "A joey."
  ],
  [
   "What is the capital of France?",
   "Paris."
  ],
  [
   "What is the name for a young sheep?",
   "A lamb."
  ],
  [
   "Which planet do we live on?",
   "Earth."
  ],
  [
   "Which star is closest to Earth?",
   "The Sun."
  ],
  [
   "What do you call an animal that eats only plants?",
   "A herbivore."
  ],
  [
   "What do you call a scientist who studies space?",
   "An astronomer."
  ],
  [
   "What is the capital of Wales?",
   "Cardiff."
  ],
  [
   "What sort of animal is Bluey?",
   "A dog. A blue heeler also counts."
  ],
  [
   "What is the name of the bear from Peru who loves marmalade?",
   "Paddington."
  ],
  [
   "Which fairy-tale character has very long hair that can be climbed?",
   "Rapunzel."
  ],
  [
   "What is the name for a book that lists words and their meanings?",
   "A dictionary."
  ],
  [
   "Which sea creature has eight arms and can squirt ink?",
   "An octopus."
  ],
  [
   "What tool tells you which way north is?",
   "A compass."
  ],
  [
   "Which material do you get from trees to make paper?",
   "Wood."
  ],
  [
   "What is the name of the change from a liquid to a gas?",
   "Evaporation."
  ],
  [
   "What is the name for a shape with five sides?",
   "A pentagon."
  ],
  [
   "How many minutes are there in half an hour?",
   "Thirty."
  ],
  [
   "Which bird is famous for copying human speech?",
   "A parrot. A mynah bird or another genuine example also counts."
  ],
  [
   "What does a thermometer measure?",
   "Temperature."
  ],
  [
   "What do you call a baby owl?",
   "An owlet."
  ],
  [
   "What is the name of Peppa Pig’s sheep friend?",
   "Suzy Sheep. Suzy also counts."
  ],
  [
   "What do you call a group of fish swimming together?",
   "A shoal. A school also counts."
  ],
  [
   "Which sea creature is famous for having five arms and a star shape?",
   "A starfish, or sea star."
  ],
  [
   "What do pirates call their hidden hoard of gold and jewels?",
   "Treasure."
  ],
  [
   "Which fairy-tale princess falls asleep after pricking her finger on a spinning wheel?",
   "Sleeping Beauty. Aurora also counts."
  ],
  [
   "Which sport uses a bat, wickets and a ball?",
   "Cricket."
  ],
  [
   "What is a whale’s breathing hole on top of its head called?",
   "A blowhole."
  ],
  [
   "What is the name of the fairy in Peter Pan?",
   "Tinker Bell."
  ],
  [
   "What instrument makes tiny things, such as cells, look much bigger?",
   "A microscope."
  ],
  [
   "What do we call a group of wolves?",
   "A pack."
  ],
  [
   "What do we call a group of ants living together?",
   "A colony."
  ],
  [
   "What do we call a group of geese on the ground?",
   "A gaggle."
  ],
  [
   "What do we call a group of monkeys?",
   "A troop."
  ]
 ],
 "tween": [
  [
   "What is the largest ocean on Earth?",
   "The Pacific Ocean."
  ],
  [
   "How many degrees are in a right angle?",
   "Ninety."
  ],
  [
   "Which planet is famous for its bright rings?",
   "Saturn."
  ],
  [
   "What is the name of the process plants use to make food from sunlight?",
   "Photosynthesis."
  ],
  [
   "Which continent is Japan in?",
   "Asia."
  ],
  [
   "What is the name of the school Harry Potter attends?",
   "Hogwarts."
  ],
  [
   "What number does the Roman numeral L represent?",
   "Fifty."
  ],
  [
   "Which organ pumps blood around your body?",
   "The heart."
  ],
  [
   "What type of angle is larger than a right angle but smaller than a straight angle?",
   "An obtuse angle."
  ],
  [
   "Which river runs through London?",
   "The Thames."
  ],
  [
   "What is the freezing point of water in degrees Celsius?",
   "Zero."
  ],
  [
   "Which gas do humans need to breathe to survive?",
   "Oxygen."
  ],
  [
   "What is the chemical symbol for oxygen?",
   "O."
  ],
  [
   "What is the name of the force that pulls objects towards Earth?",
   "Gravity."
  ],
  [
   "What is the name of a triangle with three equal sides?",
   "An equilateral triangle."
  ],
  [
   "Which ancient civilisation built the pyramids at Giza?",
   "The ancient Egyptians."
  ],
  [
   "What is the capital of Scotland?",
   "Edinburgh."
  ],
  [
   "Which ocean lies between Africa and the Americas?",
   "The Atlantic Ocean."
  ],
  [
   "What is the word for an animal that is active at night?",
   "Nocturnal."
  ],
  [
   "Who wrote Charlie and the Chocolate Factory?",
   "Roald Dahl."
  ],
  [
   "Which fictional detective lives at 221B Baker Street?",
   "Sherlock Holmes."
  ],
  [
   "Which instrument has a bow, four strings and is usually played under the chin?",
   "A violin."
  ],
  [
   "What is the name for molten rock after it reaches Earth’s surface?",
   "Lava."
  ],
  [
   "What is the name for a baby frog before it grows legs?",
   "A tadpole."
  ],
  [
   "What is the name of the line at zero degrees latitude?",
   "The Equator."
  ],
  [
   "How many centimetres are there in a metre?",
   "One hundred."
  ],
  [
   "What is the square root of eighty-one?",
   "Nine."
  ],
  [
   "Which metal is represented by the chemical symbol Fe?",
   "Iron."
  ],
  [
   "What punctuation mark often shows that letters have been left out of a word?",
   "An apostrophe."
  ],
  [
   "How many faces does a cube have?",
   "Six."
  ],
  [
   "In which sport do you hit a shuttlecock over a net?",
   "Badminton."
  ],
  [
   "Which chess piece moves in an L-shape and can jump over other pieces?",
   "The knight."
  ],
  [
   "Which fruit is mashed up to make guacamole?",
   "Avocado."
  ],
  [
   "A Komodo dragon is a giant type of which reptile?",
   "A lizard."
  ],
  [
   "What is our galaxy called? Its name is also on a chocolate bar.",
   "The Milky Way."
  ],
  [
   "What two things are pictured on the classic Jolly Roger pirate flag?",
   "A skull and crossbones."
  ],
  [
   "Which brass instrument changes its notes using a long slide?",
   "A trombone."
  ],
  [
   "Which Italian city is famous for its leaning tower?",
   "Pisa."
  ],
  [
   "Megalodon was an enormous prehistoric type of what animal?",
   "A shark."
  ],
  [
   "What do you call a group of lions?",
   "A pride."
  ],
  [
   "What do we call a group of dolphins?",
   "A pod."
  ],
  [
   "What do we call a group of owls?",
   "A parliament."
  ],
  [
   "What is a colourful name for a group of zebras?",
   "A dazzle."
  ],
  [
   "What do we call a group of sea otters floating together?",
   "A raft."
  ]
 ],
 "teen": [
  [
   "Which Italian dessert has a name meaning pick me up?",
   "Tiramisu."
  ],
  [
   "Which country is the city of Dubrovnik in?",
   "Croatia."
  ],
  [
   "What is the only even prime number?",
   "Two."
  ],
  [
   "What is the name of the hobbit who finds the One Ring in The Hobbit?",
   "Bilbo Baggins."
  ],
  [
   "What is the name of the sea between Britain and Norway?",
   "The North Sea."
  ],
  [
   "Which element has the chemical symbol Au?",
   "Gold."
  ],
  [
   "What is the currency of Japan?",
   "The yen."
  ],
  [
   "Who painted the Mona Lisa?",
   "Leonardo da Vinci."
  ],
  [
   "What does the dinosaur name Triceratops mean?",
   "Three-horned face."
  ],
  [
   "The LEGO company began in which country?",
   "Denmark."
  ],
  [
   "In chess, what is it called when the king is under attack and there is no legal way to save it?",
   "Checkmate."
  ],
  [
   "What is the largest internal organ in the human body?",
   "The liver."
  ],
  [
   "What is molten rock called while it is still beneath Earth’s surface?",
   "Magma."
  ],
  [
   "Which gas gives fizzy drinks their bubbles?",
   "Carbon dioxide."
  ],
  [
   "What does GPS stand for?",
   "Global Positioning System."
  ],
  [
   "What is the Japanese art of folding paper called?",
   "Origami."
  ],
  [
   "In Greek mythology, which king turned everything he touched into gold?",
   "King Midas."
  ],
  [
   "Which country is home to Machu Picchu?",
   "Peru."
  ],
  [
   "Who painted The Starry Night?",
   "Vincent van Gogh."
  ],
  [
   "Which Shakespeare play features the rival Montague and Capulet families?",
   "Romeo and Juliet."
  ],
  [
   "What is the longest bone in the human body?",
   "The femur, or thigh bone."
  ],
  [
   "Which scale measures how acidic or alkaline something is?",
   "The pH scale."
  ],
  [
   "Which band released Bohemian Rhapsody?",
   "Queen."
  ],
  [
   "Which ocean contains the Mariana Trench?",
   "The Pacific Ocean."
  ],
  [
   "Which country hosted the first modern Olympic Games in 1896?",
   "Greece."
  ],
  [
   "What do you call a word that reads the same forwards and backwards?",
   "A palindrome."
  ],
  [
   "Which nuts are traditionally used to make marzipan?",
   "Almonds."
  ],
  [
   "Which large string instrument commonly has forty-seven strings and seven pedals?",
   "A concert pedal harp. Harp also counts."
  ],
  [
   "What does USB stand for?",
   "Universal Serial Bus."
  ],
  [
   "Which living bird lays the largest eggs?",
   "The ostrich."
  ],
  [
   "What is the traditional collective name for a group of crows?",
   "A murder."
  ],
  [
   "Which board game features rooms called the conservatory, the ballroom and the study?",
   "Cluedo. Clue also counts."
  ],
  [
   "Which green sauce is traditionally made with basil, pine nuts, garlic, cheese and olive oil?",
   "Pesto. Pesto Genovese also counts."
  ],
  [
   "In which sport do competitors use an épée?",
   "Fencing."
  ],
  [
   "What is a line joining places with equal air pressure on a weather map called?",
   "An isobar."
  ],
  [
   "Which naturalist sailed on HMS Beagle?",
   "Charles Darwin."
  ],
  [
   "What do you call a scientist who studies earthquakes?",
   "A seismologist."
  ],
  [
   "In Norse mythology, what is Thor’s hammer called?",
   "Mjolnir."
  ],
  [
   "Which Marvel superhero is associated with the fictional country of Wakanda?",
   "Black Panther."
  ],
  [
   "In the original Jurassic Park film, which insect preserved in amber provides the dinosaur DNA?",
   "A mosquito."
  ],
  [
   "What is a traditional collective noun for a group of gorillas?",
   "A band."
  ],
  [
   "What is the traditional collective noun for a group of rhinoceroses?",
   "A crash."
  ],
  [
   "A smack is a collective noun for a group of which sea creatures?",
   "Jellyfish."
  ],
  [
   "What tall-sounding collective noun describes a group of giraffes?",
   "A tower."
  ]
 ],
 "adult": [
  [
   "Who painted The Persistence of Memory, famous for its melting clocks?",
   "Salvador Dalí."
  ],
  [
   "Which novel begins with the words Call me Ishmael?",
   "Moby-Dick."
  ],
  [
   "Which spice comes from the dried stigmas of a crocus flower?",
   "Saffron."
  ],
  [
   "Which author created Hercule Poirot?",
   "Agatha Christie."
  ],
  [
   "Which country is completely surrounded by South Africa?",
   "Lesotho."
  ],
  [
   "What is the world’s largest island that is not a continent?",
   "Greenland."
  ],
  [
   "Which two countries face each other across the Strait of Gibraltar?",
   "Spain and Morocco."
  ],
  [
   "Which city was formerly called Constantinople?",
   "Istanbul."
  ],
  [
   "Which country contains the ancient city of Petra?",
   "Jordan."
  ],
  [
   "Which chemical element takes its name from the Greek for violet-coloured?",
   "Iodine."
  ],
  [
   "What do you call a word made by rearranging all the letters of another word?",
   "An anagram."
  ],
  [
   "Who wrote the novel Rebecca?",
   "Daphne du Maurier."
  ],
  [
   "Who composed the ballet The Rite of Spring?",
   "Igor Stravinsky."
  ],
  [
   "What is the Japanese art of repairing pottery with gold-decorated joins called?",
   "Kintsugi."
  ],
  [
   "Which instrument measures wind speed?",
   "An anemometer."
  ],
  [
   "What is the name of the protein network that makes bread dough stretchy?",
   "Gluten."
  ],
  [
   "Which cheese traditionally goes into a Greek salad?",
   "Feta."
  ],
  [
   "Which cocktail combines gin, Campari and sweet red vermouth?",
   "A Negroni."
  ],
  [
   "Which country is the dish bibimbap associated with?",
   "South Korea. Korea also counts."
  ],
  [
   "What does pizzicato tell a string player to do?",
   "Pluck the strings."
  ],
  [
   "Which band released the album Rumours?",
   "Fleetwood Mac."
  ],
  [
   "Who played Mrs Doubtfire and voiced the Genie in Disney’s original animated Aladdin?",
   "Robin Williams."
  ],
  [
   "Which singer was born Farrokh Bulsara?",
   "Freddie Mercury."
  ],
  [
   "What is the surname of the brothers who directed Fargo and The Big Lebowski?",
   "Coen."
  ],
  [
   "Which country won the first men’s football World Cup, in 1930?",
   "Uruguay."
  ],
  [
   "In snooker, what is the maximum break without a free ball?",
   "One hundred and forty-seven."
  ],
  [
   "What is the lowest standard female classical singing voice called?",
   "Contralto."
  ],
  [
   "Who was the first woman to win a Nobel Prize?",
   "Marie Curie."
  ],
  [
   "What does the Beaufort scale describe?",
   "Wind force, or wind strength."
  ],
  [
   "What is the traditional collective noun for a group of flamingos?",
   "A flamboyance."
  ],
  [
   "Which metal helps give an octopus’s blood its blue colour?",
   "Copper."
  ],
  [
   "What is the study of flags called?",
   "Vexillology."
  ],
  [
   "Which language gave English the word schadenfreude?",
   "German."
  ],
  [
   "What is the deepest lake in the world called?",
   "Lake Baikal."
  ],
  [
   "Which chemical element has the symbol W?",
   "Tungsten."
  ],
  [
   "What is the indentation in the bottom of a wine bottle called?",
   "A punt."
  ],
  [
   "What is a painting made on wet plaster called?",
   "A fresco."
  ],
  [
   "What does karaoke literally mean in Japanese?",
   "Empty orchestra."
  ],
  [
   "Which physicist gave his name to the uncertainty principle?",
   "Werner Heisenberg."
  ],
  [
   "What is the name of Don Quixote’s horse?",
   "Rocinante."
  ],
  [
   "What is a group of crocodiles resting together on land called?",
   "A bask."
  ],
  [
   "What is a traditional collective noun for a group of ravens?",
   "An unkindness."
  ],
  [
   "What prickly-sounding collective noun describes a group of porcupines?",
   "A prickle."
  ],
  [
   "What uplifting collective noun traditionally describes a group of larks?",
   "An exaltation."
  ]
 ]
};
function triviaLevel(age) {
 if(age===undefined)return "tween";
 if(age<6)return "little";
 if(age<9)return "junior";
 if(age<12)return "tween";
 if(age<21)return "teen";
 return "adult";
}
function triviaCards(level) {
 return triviaBank[level].map(([question,answer])=>card(question,answer,15));
}
const GAMES = [
 {
  "id": "noise",
  "name": "Guess That Noise",
  "emoji": "🎧",
  "kind": "Listen",
  "intro": "Ears on. You’ll hear each sound twice. It could be an everyday noise or a musical instrument. Shout what made it. Wild guesses are positively encouraged.",
  "cards": [
   {
    "q": "What made that noise?",
    "a": "A train horn.",
    "sec": 8,
    "reviewId": "8d5d4de5f4707916",
    "sound": "train"
   },
   {
    "q": "Which instrument is this?",
    "a": "A trumpet.",
    "sec": 8,
    "reviewId": "c28ecfe8f84cf3d1",
    "sound": "trumpet",
    "instrument": true
   },
   {
    "q": "Name this instrument.",
    "a": "A flute.",
    "sec": 8,
    "reviewId": "d97bb1f686ac228e",
    "sound": "flute",
    "instrument": true
   },
   {
    "q": "Which instrument can you hear?",
    "a": "Drums. That’s a drum kit.",
    "sec": 8,
    "reviewId": "7c516139d33b90ce",
    "sound": "drums",
    "instrument": true
   },
   {
    "q": "Which instrument can you hear?",
    "a": "A clarinet.",
    "sec": 12,
    "reviewId": "beb005b8c0703046",
    "sound": "clarinet",
    "instrument": true
   },
   {
    "q": "Which instrument can you hear?",
    "a": "A bass guitar.",
    "sec": 12,
    "reviewId": "8d95e4679a655077",
    "sound": "bass-guitar",
    "instrument": true
   },
   {
    "q": "What could be making that sound?",
    "a": "Footsteps squelching through mud.",
    "sec": 10,
    "reviewId": "63575de0f8db861a",
    "sound": "mud"
   },
   {
    "q": "What could be making that sound?",
    "a": "Someone doing up a zip.",
    "sec": 10,
    "reviewId": "04df03014c760783",
    "sound": "zip"
   },
   {
    "q": "Which instrument can you hear?",
    "a": "A recorder.",
    "sec": 12,
    "reviewId": "d5758346725ec669",
    "sound": "recorder",
    "instrument": true
   },
   {
    "q": "Which instrument can you hear?",
    "a": "A xylophone.",
    "sec": 12,
    "reviewId": "61021b2944c1dfeb",
    "sound": "xylophone",
    "instrument": true
   },
   {
    "q": "Which instrument can you hear?",
    "a": "A cowbell.",
    "sec": 12,
    "reviewId": "08875fa958947c00",
    "sound": "cowbell",
    "instrument": true
   },
   {
    "q": "Which instrument can you hear?",
    "a": "Piano.",
    "sec": 12,
    "reviewId": "6dd5aedd57ffcf04",
    "sound": "piano",
    "instrument": true
   },
   {
    "q": "Which instrument can you hear?",
    "a": "Pipe organ.",
    "sec": 12,
    "reviewId": "515d24cc34ff5013",
    "sound": "organ",
    "instrument": true
   },
   {
    "q": "Which instrument can you hear?",
    "a": "Harmonica.",
    "sec": 12,
    "reviewId": "b3cf39b3b8ed30ec",
    "sound": "harmonica",
    "instrument": true
   },
   {
    "q": "Which instrument can you hear?",
    "a": "Didgeridoo.",
    "sec": 12,
    "reviewId": "04b8d75692aa272a",
    "sound": "didgeridoo",
    "instrument": true
   },
   {
    "q": "Which instrument can you hear?",
    "a": "Saxophone.",
    "sec": 12,
    "reviewId": "83c48345d545b89f",
    "sound": "saxophone",
    "instrument": true
   },
   {
    "q": "Which instrument can you hear?",
    "a": "Harp.",
    "sec": 12,
    "reviewId": "9381e45cfcbc0b44",
    "sound": "harp",
    "instrument": true
   },
   {
    "q": "Which instrument can you hear?",
    "a": "Harpsichord.",
    "sec": 12,
    "reviewId": "d7106ec81c789f3b",
    "sound": "harpsichord",
    "instrument": true
   },
   {
    "q": "Which instrument can you hear?",
    "a": "Glockenspiel.",
    "sec": 12,
    "reviewId": "55d3369cfe9f898f",
    "sound": "glockenspiel",
    "instrument": true
   },
   {
    "q": "Which instrument can you hear?",
    "a": "Gong.",
    "sec": 12,
    "reviewId": "641b75fffc2cb895",
    "sound": "gong",
    "instrument": true
   },
   {
    "q": "Which instrument can you hear?",
    "a": "Marimba.",
    "sec": 12,
    "reviewId": "7cb716241f0b8ff2",
    "sound": "marimba",
    "instrument": true
   },
   {
    "q": "Which instrument can you hear?",
    "a": "Football rattle / ratchet.",
    "sec": 12,
    "reviewId": "9e5544b0cc29998e",
    "sound": "ratchet",
    "instrument": true
   },
   {
    "q": "Which instrument can you hear?",
    "a": "Shaker.",
    "sec": 12,
    "reviewId": "b9f83334d1d9b326",
    "sound": "shaker",
    "instrument": true
   },
   {
    "q": "Which instrument can you hear?",
    "a": "Sleigh bells.",
    "sec": 12,
    "reviewId": "87176628e080fc25",
    "sound": "sleigh-bells",
    "instrument": true
   },
   {
    "q": "Which instrument can you hear?",
    "a": "Tambourine.",
    "sec": 12,
    "reviewId": "dadfa149d63f6ea3",
    "sound": "tambourine",
    "instrument": true
   },
   {
    "q": "Which instrument can you hear?",
    "a": "Triangle.",
    "sec": 12,
    "reviewId": "fff2766b819ac113",
    "sound": "triangle",
    "instrument": true
   },
   {
    "q": "Which instrument can you hear?",
    "a": "Tubular bells.",
    "sec": 12,
    "reviewId": "e8c0743b8be1a167",
    "sound": "tubular-bells",
    "instrument": true
   },
   {
    "q": "Which instrument can you hear?",
    "a": "Vibraphone.",
    "sec": 12,
    "reviewId": "e561eb76bd6fbb12",
    "sound": "vibraphone",
    "instrument": true
   },
   {
    "q": "Which instrument can you hear?",
    "a": "Bongos.",
    "sec": 12,
    "reviewId": "9c88e875efa37514",
    "sound": "bongos",
    "instrument": true
   },
   {
    "q": "Which instrument can you hear?",
    "a": "Conga drum.",
    "sec": 12,
    "reviewId": "b74b04f5ad6f419c",
    "sound": "conga",
    "instrument": true
   },
   {
    "q": "Which instrument can you hear?",
    "a": "Timpani.",
    "sec": 12,
    "reviewId": "cd0e9104bf993ffa",
    "sound": "timpani",
    "instrument": true
   },
   {
    "q": "What could be making that sound?",
    "a": "Whistling kettle.",
    "sec": 10,
    "reviewId": "fa6a2449e68d4e29",
    "sound": "kettle"
   },
   {
    "q": "What could be making that sound?",
    "a": "Toaster.",
    "sec": 10,
    "reviewId": "deef7629b57598d0",
    "sound": "toaster"
   },
   {
    "q": "What could be making that sound?",
    "a": "Ripping Velcro apart.",
    "sec": 10,
    "reviewId": "66cf974eeaa89834",
    "sound": "velcro"
   },
   {
    "q": "What could be making that sound?",
    "a": "Rustling paper.",
    "sec": 10,
    "reviewId": "92b195f4c9f45d7d",
    "sound": "paper"
   },
   {
    "q": "What could be making that sound?",
    "a": "Turning a page.",
    "sec": 10,
    "reviewId": "d9fa80982c72a5c8",
    "sound": "page-turn"
   },
   {
    "q": "What could be making that sound?",
    "a": "Popping bubbles.",
    "sec": 10,
    "reviewId": "9b13d7aad782c1b0",
    "sound": "bubble-wrap"
   },
   {
    "q": "What could be making that sound?",
    "a": "Scissors.",
    "sec": 10,
    "reviewId": "db2b8b1d999979a1",
    "sound": "scissors"
   },
   {
    "q": "What could be making that sound?",
    "a": "Brushing teeth.",
    "sec": 10,
    "reviewId": "323a84b67ade3c6b",
    "sound": "toothbrush"
   },
   {
    "q": "What could be making that sound?",
    "a": "Thunder.",
    "sec": 10,
    "reviewId": "8d3123dcf90e6821",
    "sound": "thunder"
   },
   {
    "q": "What could be making that sound?",
    "a": "Rain falling into a puddle.",
    "sec": 10,
    "reviewId": "16a422a16b6531ff",
    "sound": "rain"
   },
   {
    "q": "What could be making that sound?",
    "a": "A sneeze.",
    "sec": 10,
    "reviewId": "32fc625090683e45",
    "sound": "sneeze"
   },
   {
    "q": "What could be making that sound?",
    "a": "Snoring.",
    "sec": 10,
    "reviewId": "f2b74589d30cba47",
    "sound": "snoring"
   },
   {
    "q": "What could be making that sound?",
    "a": "Applause.",
    "sec": 10,
    "reviewId": "094a27010ed3e094",
    "sound": "applause"
   },
   {
    "q": "What could be making that sound?",
    "a": "Washing machine.",
    "sec": 10,
    "reviewId": "21780421be68d816",
    "sound": "washing-machine"
   },
   {
    "q": "What could be making that sound?",
    "a": "Vacuum cleaner.",
    "sec": 10,
    "reviewId": "54ac20024f4c0149",
    "sound": "vacuum"
   },
   {
    "q": "What could be making that sound?",
    "a": "Fizzy water.",
    "sec": 10,
    "reviewId": "e1bec49a21b8a5ac",
    "sound": "fizzy-water"
   },
   {
    "q": "What could be making that sound?",
    "a": "A small stream.",
    "sec": 10,
    "reviewId": "bffd57e671b20e4d",
    "sound": "stream"
   },
   {
    "q": "What could be making that sound?",
    "a": "Inflating a balloon.",
    "sec": 10,
    "reviewId": "f2b6f6e00043ba5c",
    "sound": "balloon"
   },
   {
    "q": "What could be making that sound?",
    "a": "Popcorn popping.",
    "sec": 10,
    "reviewId": "8d875a37ec6a3bed",
    "sound": "popcorn"
   },
   {
    "q": "What could be making that sound?",
    "a": "A creaking door.",
    "sec": 10,
    "reviewId": "8bc7ccd491d1d25c",
    "sound": "creaking-door"
   },
   {
    "q": "What could be making that sound?",
    "a": "Helicopter.",
    "sec": 10,
    "reviewId": "bebd31f708ce5f30",
    "sound": "helicopter"
   },
   {
    "q": "What could be making that sound?",
    "a": "Small propeller plane.",
    "sec": 10,
    "reviewId": "f9510cf20adb3ea3",
    "sound": "propeller-plane"
   },
   {
    "q": "What could be making that sound?",
    "a": "Jingling coins.",
    "sec": 10,
    "reviewId": "9295660f1c0b9f81",
    "sound": "coins"
   },
   {
    "q": "What could be making that sound?",
    "a": "Crackling fire.",
    "sec": 10,
    "reviewId": "9517c6761025fc04",
    "sound": "fireplace"
   },
   {
    "q": "What could be making that sound?",
    "a": "Computer keyboard.",
    "sec": 10,
    "reviewId": "0556a19d3500158f",
    "sound": "keyboard"
   },
   {
    "q": "What could be making that sound?",
    "a": "Mop and bucket.",
    "sec": 10,
    "reviewId": "34d1d8b453675d7e",
    "sound": "mop"
   },
   {
    "q": "What could be making that sound?",
    "a": "Flushing the toilet.",
    "sec": 10,
    "reviewId": "70da337c0cdfcfdc",
    "sound": "toilet-flush"
   }
  ]
 },
 {
  "id": "animal",
  "name": "Guess the Animal",
  "emoji": "🦆",
  "kind": "Listen",
  "intro": "You’ll hear an animal twice. Shout its name when you know it. After the answer, tell me who got it first.",
  "cards": [
   {
    "q": "Which animal is it?",
    "a": "An owl.",
    "sec": 8,
    "reviewId": "9d8c53c9d0764bc7",
    "sound": "owl"
   },
   {
    "q": "Which animal is it?",
    "a": "A frog. Several, in fact.",
    "sec": 8,
    "reviewId": "eb1ffe00f45f1760",
    "sound": "frog"
   },
   {
    "q": "Which animal is it?",
    "a": "A dog.",
    "sec": 8,
    "reviewId": "89ab5e7073c1e6e1",
    "sound": "dog"
   },
   {
    "q": "Which animal is it?",
    "a": "A cat.",
    "sec": 8,
    "reviewId": "4d1ec23988ea2850",
    "sound": "cat"
   },
   {
    "q": "Which animal is it?",
    "a": "A horse.",
    "sec": 8,
    "reviewId": "2ab0b284489c87a8",
    "sound": "horse"
   },
   {
    "q": "Which animal is it?",
    "a": "A sheep.",
    "sec": 8,
    "reviewId": "0a7cdf026fc8724f",
    "sound": "sheep"
   },
   {
    "q": "Which animal is it?",
    "a": "A cow.",
    "sec": 8,
    "reviewId": "e941b9c82f5e220a",
    "sound": "cow"
   },
   {
    "q": "Which animal can you hear?",
    "a": "A badger eating peanuts.",
    "sec": 10,
    "reviewId": "8df62200b74797a4",
    "sound": "badger"
   },
   {
    "q": "Which animal can you hear?",
    "a": "A hippo.",
    "sec": 10,
    "reviewId": "41a2637822ccef5a",
    "sound": "hippo"
   },
   {
    "q": "Which animal can you hear?",
    "a": "A baby crocodile.",
    "sec": 10,
    "reviewId": "045aec6aaac065a4",
    "sound": "crocodile"
   },
   {
    "q": "Which animal can you hear?",
    "a": "An elephant.",
    "sec": 10,
    "reviewId": "a93a17950b71c976",
    "sound": "elephant"
   },
   {
    "q": "Which animal can you hear?",
    "a": "A lion.",
    "sec": 10,
    "reviewId": "ded69e5829eda859",
    "sound": "lion"
   },
   {
    "q": "Which animal can you hear?",
    "a": "A chimpanzee.",
    "sec": 10,
    "reviewId": "e7ef0881a6fde36f",
    "sound": "chimpanzee"
   },
   {
    "q": "Which animal can you hear?",
    "a": "Duck.",
    "sec": 10,
    "reviewId": "d8bfcd321e39aa65",
    "sound": "duck"
   },
   {
    "q": "Which animal can you hear?",
    "a": "Goat.",
    "sec": 10,
    "reviewId": "c5c48b1e01534dda",
    "sound": "goat"
   },
   {
    "q": "Which animal can you hear?",
    "a": "Donkey.",
    "sec": 10,
    "reviewId": "1dcfcc6158432ceb",
    "sound": "donkey"
   },
   {
    "q": "Which animal can you hear?",
    "a": "Cockerel.",
    "sec": 10,
    "reviewId": "2526352d6c942cd7",
    "sound": "rooster"
   },
   {
    "q": "Which animal can you hear?",
    "a": "Bumblebee.",
    "sec": 10,
    "reviewId": "d05095ab850c5340",
    "sound": "bumblebee"
   },
   {
    "q": "Which animal can you hear?",
    "a": "Cricket.",
    "sec": 10,
    "reviewId": "54abb5bf86207b00",
    "sound": "cricket"
   },
   {
    "q": "Which animal can you hear?",
    "a": "Gulls.",
    "sec": 10,
    "reviewId": "04d6b77a260c0733",
    "sound": "gulls"
   },
   {
    "q": "Which animal can you hear?",
    "a": "Alligator.",
    "sec": 10,
    "reviewId": "167436aea3d7d51e",
    "sound": "alligator"
   },
   {
    "q": "Which animal can you hear?",
    "a": "Gorilla.",
    "sec": 10,
    "reviewId": "1e1be0d15635a9bd",
    "sound": "gorilla"
   },
   {
    "q": "Which animal can you hear?",
    "a": "Penguin.",
    "sec": 10,
    "reviewId": "5bda06013c857e07",
    "sound": "penguin"
   },
   {
    "q": "Which animal can you hear?",
    "a": "Pig.",
    "sec": 10,
    "reviewId": "929f4d4ba0ee978e",
    "sound": "pig"
   },
   {
    "q": "Which animal can you hear?",
    "a": "Deer.",
    "sec": 10,
    "reviewId": "5d15254ce465902d",
    "sound": "deer"
   },
   {
    "q": "Which animal can you hear?",
    "a": "Zebra.",
    "sec": 10,
    "reviewId": "2925fa25c3d9d1f0",
    "sound": "zebra"
   },
   {
    "q": "Which animal can you hear?",
    "a": "Sea lion.",
    "sec": 10,
    "reviewId": "374d582fc1895815",
    "sound": "sea-lion"
   },
   {
    "q": "Which animal can you hear?",
    "a": "Dolphins underwater.",
    "sec": 10,
    "reviewId": "d4e34cbc7a3e8262",
    "sound": "dolphin-underwater"
   },
   {
    "q": "Which animal can you hear?",
    "a": "Crow.",
    "sec": 10,
    "reviewId": "426e31da4f000405",
    "sound": "crow"
   },
   {
    "q": "Which animal can you hear?",
    "a": "Hen.",
    "sec": 10,
    "reviewId": "7cd041c7302537ae",
    "sound": "hen"
   }
  ]
 },
 {
  "id": "defend",
  "name": "Defend the Ridiculous",
  "emoji": "👑",
  "kind": "Comedy",
  "intro": "Everyone gets one turn in a random order. I’ll give you a ridiculous idea to defend. After the last argument, the car votes for the most convincing speaker. They get one point.",
  "cards": [
   {
    "q": "Penguins should run the country.",
    "a": "",
    "sec": 28,
    "reviewId": "1d8253db13578e4e"
   },
   {
    "q": "Schools should serve pudding before lunch.",
    "a": "",
    "sec": 28,
    "reviewId": "0b0377e2d8a3bd56"
   },
   {
    "q": "Sleeping should be an Olympic sport.",
    "a": "",
    "sec": 28,
    "reviewId": "b42cad372c1eece5"
   },
   {
    "q": "Every supermarket needs a waterslide.",
    "a": "",
    "sec": 28,
    "reviewId": "bfb57914f5575bb0"
   },
   {
    "q": "Dogs should be allowed to choose what’s for dinner.",
    "a": "",
    "sec": 28,
    "reviewId": "377b0123f943b4f0"
   },
   {
    "q": "Every day should have a second breakfast.",
    "a": "",
    "sec": 28,
    "reviewId": "cf7a227bcb625960"
   },
   {
    "q": "Dinosaurs would make excellent babysitters.",
    "a": "",
    "sec": 28,
    "reviewId": "f058160e286075a2"
   },
   {
    "q": "The school bell should be a duck that quacks.",
    "a": "",
    "sec": 28,
    "reviewId": "ccf35931d8d0f146"
   },
   {
    "q": "Everyone should wear pyjamas to weddings.",
    "a": "",
    "sec": 28,
    "reviewId": "6a796e474f4df38d"
   },
   {
    "q": "Every car should come with its own ice cream machine.",
    "a": "",
    "sec": 28,
    "reviewId": "f7035b3c556db363"
   },
   {
    "q": "Spaghetti should be eaten with a spoon.",
    "a": "",
    "sec": 28,
    "reviewId": "fc4c2d85106b4c35"
   },
   {
    "q": "The person in the back seat should choose the route.",
    "a": "",
    "sec": 28,
    "reviewId": "d95f72687618570e"
   },
   {
    "q": "Every town should have a mayor who is a duck.",
    "a": "",
    "sec": 28,
    "reviewId": "ce770ff0deee02ab"
   },
   {
    "q": "School chairs should come with ejector seats.",
    "a": "",
    "sec": 28,
    "reviewId": "ce222a022e8cefbc"
   },
   {
    "q": "Pockets should be large enough to hold a small picnic.",
    "a": "",
    "sec": 28,
    "reviewId": "5fe501c13914e142"
   },
   {
    "q": "The family pet should write everyone’s school reports.",
    "a": "",
    "sec": 28,
    "reviewId": "d757bcf70d821965"
   },
   {
    "q": "Rain should only fall when everyone is already in the bath.",
    "a": "",
    "sec": 28,
    "reviewId": "6cf4bd02edd70549"
   },
   {
    "q": "All birthday cakes should be at least as tall as the birthday person.",
    "a": "",
    "sec": 28,
    "reviewId": "4aae4f1aec170434"
   },
   {
    "q": "Every lift should have a tiny disco inside.",
    "a": "",
    "sec": 28,
    "reviewId": "ec5c0c6678fc5884"
   },
   {
    "q": "Libraries should lend out dragons as well as books.",
    "a": "",
    "sec": 28,
    "reviewId": "4d68c06cc636f96d"
   },
   {
    "q": "The winning team should do the losing team’s washing-up.",
    "a": "",
    "sec": 28,
    "reviewId": "426ae6bcb502a63d"
   },
   {
    "q": "Every motorway service station needs a penguin enclosure.",
    "a": "",
    "sec": 28,
    "reviewId": "29f250ec103d613d"
   },
   {
    "q": "Adults should have to ask children before buying boring furniture.",
    "a": "",
    "sec": 28,
    "reviewId": "fc3663f41e6126f6"
   },
   {
    "q": "All socks should be reversible into tiny puppets.",
    "a": "",
    "sec": 28,
    "reviewId": "31340ac7d9772aa0"
   },
   {
    "q": "Homework should be delivered by trained squirrels.",
    "a": "",
    "sec": 28,
    "reviewId": "2a10df97328f792f"
   },
   {
    "q": "You should be allowed to pay for things with excellent jokes.",
    "a": "",
    "sec": 28,
    "reviewId": "fbde0c1b2249094d"
   },
   {
    "q": "Every roundabout should have a different ice cream flavour.",
    "a": "",
    "sec": 28,
    "reviewId": "cb5b3a9105f3e33e"
   },
   {
    "q": "All vegetables should have superhero names.",
    "a": "",
    "sec": 28,
    "reviewId": "70626e0397984b8e"
   },
   {
    "q": "The first person awake should make breakfast for the whole street.",
    "a": "",
    "sec": 28,
    "reviewId": "9680590660c6b350"
   },
   {
    "q": "All shopping trolleys should have steering wheels and horns.",
    "a": "",
    "sec": 28,
    "reviewId": "4c71188f50e2ed36"
   },
   {
    "q": "School photographs should include everyone’s best silly face.",
    "a": "",
    "sec": 28,
    "reviewId": "0c1ca02cf888f285"
   },
   {
    "q": "People should be allowed one dramatic entrance per day.",
    "a": "",
    "sec": 28,
    "reviewId": "112edf9efbb6a72a"
   },
   {
    "q": "Every house should have a room just for building dens.",
    "a": "",
    "sec": 28,
    "reviewId": "8854d86e71b01301"
   },
   {
    "q": "Dogs should be in charge of the weather forecast.",
    "a": "",
    "sec": 28,
    "reviewId": "2b0092fb5518f44b"
   },
   {
    "q": "All museums should have one exhibit you can eat.",
    "a": "",
    "sec": 28,
    "reviewId": "df721bb439fa0e07"
   },
   {
    "q": "People should have to pass a test before being allowed to say just five more minutes.",
    "a": "",
    "sec": 28,
    "reviewId": "ab4003e3b5c30850"
   },
   {
    "q": "Every family should travel with an emergency inflatable sofa.",
    "a": "",
    "sec": 28,
    "reviewId": "b9b1ae4f1376ad3c"
   }
  ]
 },
 {
  "id": "memory",
  "name": "Dad Took Us on a Scenic Route",
  "emoji": "🚗",
  "kind": "Memory",
  "intro": "Go round the car. Start your turn with ‘Dad took us on a scenic route and we saw…’ Say everything we’ve seen so far, in order, then add one more thing. The longest list remembered correctly wins a point.",
  "cards": [
   {
    "q": "Dad took us on a scenic route and we saw a cow in wellies. Your turn.",
    "a": "Who remembered the longest list?",
    "sec": 60,
    "reviewId": "0d961b0ba5429986"
   },
   {
    "q": "Dad took us on a scenic route and we saw a duck on a bicycle. Your turn.",
    "a": "Who remembered the longest list?",
    "sec": 60,
    "reviewId": "d5afd929dc6713e6"
   },
   {
    "q": "Dad took us on a scenic route and we saw an ice cream van. Your turn.",
    "a": "Who remembered the longest list?",
    "sec": 60,
    "reviewId": "5dca81187669fb4c"
   },
   {
    "q": "Dad took us on a scenic route and we saw a badger in a dressing gown. Your turn.",
    "a": "Who remembered the longest list?",
    "sec": 60,
    "reviewId": "3c72294c9e89da74"
   },
   {
    "q": "Dad took us on a scenic route and we saw a bus full of birthday cakes. Your turn.",
    "a": "Who remembered the longest list?",
    "sec": 60,
    "reviewId": "48a0655b1a80d76c"
   },
   {
    "q": "Dad took us on a scenic route and we saw a snail with a caravan. Your turn.",
    "a": "Who remembered the longest list?",
    "sec": 60,
    "reviewId": "08ef755d06541f6f"
   },
   {
    "q": "Dad took us on a scenic route and we saw a giraffe stuck in a car wash. Your turn.",
    "a": "Who remembered the longest list?",
    "sec": 60,
    "reviewId": "fb959f622f2a9c93"
   },
   {
    "q": "Dad took us on a scenic route and we saw a postbox wearing a crown. Your turn.",
    "a": "Who remembered the longest list?",
    "sec": 60,
    "reviewId": "57da86cbc4d21bfd"
   },
   {
    "q": "Dad took us on a scenic route and we saw a sheep playing the recorder. Your turn.",
    "a": "Who remembered the longest list?",
    "sec": 60,
    "reviewId": "5569a244a1d8afdd"
   },
   {
    "q": "Dad took us on a scenic route and we saw a dinosaur buying toothpaste. Your turn.",
    "a": "Who remembered the longest list?",
    "sec": 60,
    "reviewId": "7fa3264b47aae895"
   },
   {
    "q": "Dad took us on a scenic route and we saw a traffic cone having a picnic. Your turn.",
    "a": "Who remembered the longest list?",
    "sec": 60,
    "reviewId": "3c8d9ed01a747192"
   },
   {
    "q": "Dad took us on a scenic route and we saw a very polite alien. Your turn.",
    "a": "Who remembered the longest list?",
    "sec": 60,
    "reviewId": "f50f50fc3b0bccd0"
   },
   {
    "q": "Dad took us on a scenic route and we saw a cloud shaped like a sausage. Your turn.",
    "a": "Who remembered the longest list?",
    "sec": 60,
    "reviewId": "cd0b698b619bdf62"
   },
   {
    "q": "Dad took us on a scenic route and we saw a tiny castle in a wheelbarrow. Your turn.",
    "a": "Who remembered the longest list?",
    "sec": 60,
    "reviewId": "0240219b11dad9f5"
   },
   {
    "q": "Dad took us on a scenic route and we saw a hippo in a hat shop. Your turn.",
    "a": "Who remembered the longest list?",
    "sec": 60,
    "reviewId": "076241b5ca2a0d9f"
   },
   {
    "q": "Dad took us on a scenic route and we saw a squirrel directing traffic. Your turn.",
    "a": "Who remembered the longest list?",
    "sec": 60,
    "reviewId": "d2ea83feba0c01ca"
   },
   {
    "q": "Dad took us on a scenic route and we saw a giant spoon on a roof. Your turn.",
    "a": "Who remembered the longest list?",
    "sec": 60,
    "reviewId": "85bbeb1728faeb9d"
   },
   {
    "q": "Dad took us on a scenic route and we saw a crocodile taking a driving lesson. Your turn.",
    "a": "Who remembered the longest list?",
    "sec": 60,
    "reviewId": "396b5c0a2f7841b0"
   },
   {
    "q": "Dad took us on a scenic route and we saw a trampoline full of jelly. Your turn.",
    "a": "Who remembered the longest list?",
    "sec": 60,
    "reviewId": "6f41959414e84208"
   },
   {
    "q": "Dad took us on a scenic route and we saw a tortoise with roller skates. Your turn.",
    "a": "Who remembered the longest list?",
    "sec": 60,
    "reviewId": "bbd27f9e09ea5acc"
   },
   {
    "q": "Dad took us on a scenic route and we saw a duck carrying a violin. Your turn.",
    "a": "Who remembered the longest list?",
    "sec": 60,
    "reviewId": "30325b0963b11006"
   },
   {
    "q": "Dad took us on a scenic route and we saw a pair of wellies on a bicycle. Your turn.",
    "a": "Who remembered the longest list?",
    "sec": 60,
    "reviewId": "601c3f1f462912e3"
   },
   {
    "q": "Dad took us on a scenic route and we saw a robot walking three invisible dogs. Your turn.",
    "a": "Who remembered the longest list?",
    "sec": 60,
    "reviewId": "9169cc28106fcc4e"
   }
  ]
 },
 {
  "id": "shout",
  "name": "First to Shout",
  "emoji": "⚡",
  "kind": "Quick fire",
  "intro": "First correct answer wins. Think fast, shout clearly, and remember that penguin only starts with P once.",
  "cards": [
   {
    "q": "Name an animal beginning with P.",
    "a": "Penguin, panda or platypus.",
    "sec": 7,
    "reviewId": "8b63e61d983c068d"
   },
   {
    "q": "Name an animal with no tail.",
    "a": "A gorilla or a jellyfish.",
    "sec": 7,
    "reviewId": "6ac237c0f86d13af"
   },
   {
    "q": "Name something you can eat with one hand.",
    "a": "A banana, a sandwich or an ice lolly.",
    "sec": 7,
    "reviewId": "53cb0d895a0f4b10"
   },
   {
    "q": "Name an animal with eight legs.",
    "a": "A spider or an octopus.",
    "sec": 7,
    "reviewId": "ad7d798920320210"
   },
   {
    "q": "Name a food that’s also a colour.",
    "a": "Orange or peach.",
    "sec": 7,
    "reviewId": "506e8f582fcf35dd"
   },
   {
    "q": "Name something beginning with S that you could take swimming.",
    "a": "Swim cap, snorkel or sandals.",
    "sec": 7,
    "reviewId": "42e633c2f1abe580"
   },
   {
    "q": "Name something that melts.",
    "a": "Ice, chocolate or butter.",
    "sec": 7,
    "reviewId": "08745eeed47f90c5"
   },
   {
    "q": "Name a country beginning with B.",
    "a": "Brazil, Belgium or Botswana.",
    "sec": 7,
    "reviewId": "8c01a888ba610551"
   },
   {
    "q": "Name something yellow you can eat.",
    "a": "Banana, sweetcorn or a lemon.",
    "sec": 7,
    "reviewId": "aa2418dca347ed76"
   },
   {
    "q": "Name something that lights up without a plug.",
    "a": "A candle, glow stick or firefly.",
    "sec": 7,
    "reviewId": "d97b4bdc598dfa7d"
   },
   {
    "q": "Name a food that makes a crunch.",
    "a": "An apple, a carrot or crisps.",
    "sec": 8,
    "reviewId": "355bc0de6c9d53fd"
   },
   {
    "q": "Name something that has a handle but is not a door.",
    "a": "A mug, a suitcase or a saucepan.",
    "sec": 8,
    "reviewId": "85907a478e53c592"
   },
   {
    "q": "Name an animal that has a shell.",
    "a": "A tortoise, a snail or a crab.",
    "sec": 8,
    "reviewId": "e61a1f106a8e82c8"
   },
   {
    "q": "Name something that can be tied.",
    "a": "A shoelace, a ribbon or a knot.",
    "sec": 8,
    "reviewId": "763b7aa31247cbb3"
   },
   {
    "q": "Name a fruit that has pips.",
    "a": "An apple, a pear or an orange.",
    "sec": 8,
    "reviewId": "49e5a98d01b82187"
   },
   {
    "q": "Name something you might find under a sofa.",
    "a": "A coin, a toy or a very old crisp.",
    "sec": 8,
    "reviewId": "f2373ea0a70f37a5"
   },
   {
    "q": "Name an animal that begins with the same letter as your name.",
    "a": "The car decides whether it fits.",
    "sec": 8,
    "reviewId": "687f7e0fe09aa106"
   },
   {
    "q": "Name something that has teeth but cannot eat.",
    "a": "A comb, a zip or a saw.",
    "sec": 8,
    "reviewId": "aea2bac2e8e61d73"
   },
   {
    "q": "Name a thing that can be folded.",
    "a": "Paper, a towel or a map.",
    "sec": 8,
    "reviewId": "48e03dc1978ce364"
   },
   {
    "q": "Name something you can open that is not a door.",
    "a": "A book, an umbrella or a packet.",
    "sec": 8,
    "reviewId": "60bbf8e56c296e88"
   },
   {
    "q": "Name something with a tail that is not an animal.",
    "a": "A kite, an aeroplane or a comet.",
    "sec": 8,
    "reviewId": "b7c252d179021c03"
   },
   {
    "q": "Name something that can float.",
    "a": "A boat, a cork or a rubber duck.",
    "sec": 8,
    "reviewId": "8bec767e90f25d97"
   },
   {
    "q": "Name an animal that is mostly black and white.",
    "a": "A panda, a zebra or a badger.",
    "sec": 8,
    "reviewId": "84615f49edb2ffb2"
   },
   {
    "q": "Name a food you can peel.",
    "a": "A banana, an orange or a potato.",
    "sec": 8,
    "reviewId": "bf225fe376811e91"
   },
   {
    "q": "Name something that might have a bell.",
    "a": "A bicycle, a school or a church.",
    "sec": 8,
    "reviewId": "597bdbd7b738bb32"
   },
   {
    "q": "Name a thing that can be both hot and cold.",
    "a": "Water, food or the weather.",
    "sec": 8,
    "reviewId": "8fde33b73e5c3161"
   },
   {
    "q": "Name something you would take camping but not usually to school.",
    "a": "A tent, a sleeping bag or a camping stove.",
    "sec": 8,
    "reviewId": "56e1d4c158268b99"
   },
   {
    "q": "Name an animal that can live in water and on land.",
    "a": "A frog, a seal or a crocodile.",
    "sec": 8,
    "reviewId": "9f75b84d434512bb"
   },
   {
    "q": "Name a word that rhymes with boat.",
    "a": "Coat, goat or float.",
    "sec": 8,
    "reviewId": "20dd2f96d96c344a"
   },
   {
    "q": "Name something with stripes that is not a zebra.",
    "a": "A tiger, a crossing or a striped jumper.",
    "sec": 8,
    "reviewId": "8de508008bf4d39d"
   },
   {
    "q": "Name a thing you could measure with a ruler.",
    "a": "A pencil, a book or your hand.",
    "sec": 8,
    "reviewId": "dd923f4edfab96e3"
   },
   {
    "q": "Name a food that comes in a shell.",
    "a": "An egg, a walnut or a pistachio.",
    "sec": 8,
    "reviewId": "36f676009e497394"
   },
   {
    "q": "Name something you can switch off.",
    "a": "A lamp, a television or a fan.",
    "sec": 8,
    "reviewId": "b627e08c51369d06"
   },
   {
    "q": "Name a vehicle with more than four wheels.",
    "a": "A lorry, a bus with extra axles or a train.",
    "sec": 8,
    "reviewId": "7b858f30868f1108"
   }
  ]
 },
 {
  "id": "trivia",
  "name": "Trivia",
  "emoji": "💡",
  "kind": "Think",
  "intro": "I’ll call on one player at a time. Each of you gets a question picked for your age and fifteen seconds to answer.",
  "cards": []
 },
 {
  "id": "threes",
  "name": "Threes",
  "emoji": "⏱️",
  "kind": "Quick fire",
  "intro": "One player at a time. I’ll say your name, then give you ten seconds to name three things. The rest of the car decides if you got them.",
  "cards": [
   {
    "q": "Name three films with animals in them.",
    "a": "Finding Nemo, Babe and Paddington.",
    "sec": 10,
    "reviewId": "0e072c9bde1b7a5e"
   },
   {
    "q": "Name three types of sausage.",
    "a": "Cumberland, Lincolnshire and chorizo.",
    "sec": 10,
    "reviewId": "fb0b3ace9843076f"
   },
   {
    "q": "Name three things you’d take to the beach.",
    "a": "A towel, a bucket and sun cream.",
    "sec": 10,
    "reviewId": "69b82597dd62f556"
   },
   {
    "q": "Name three animals with stripes.",
    "a": "A tiger, a zebra and a clownfish.",
    "sec": 10,
    "reviewId": "1e3b056b58e689a0"
   },
   {
    "q": "Name three pizza toppings.",
    "a": "Mushrooms, pepperoni and pineapple.",
    "sec": 10,
    "reviewId": "a5516f8ee4a75e56"
   },
   {
    "q": "Name three things that bounce.",
    "a": "A tennis ball, a basketball and a space hopper.",
    "sec": 10,
    "reviewId": "895ed5e508fefa82"
   },
   {
    "q": "Name three things you might find at a swimming pool.",
    "a": "A lane rope, a lifeguard and a kickboard.",
    "sec": 10,
    "reviewId": "9a356e2af6b25b65"
   },
   {
    "q": "Name three things with wheels.",
    "a": "A bicycle, a bus and a wheelbarrow.",
    "sec": 10,
    "reviewId": "b48aab3d7a5963b0"
   },
   {
    "q": "Name three things that come in pairs.",
    "a": "Socks, shoes and gloves.",
    "sec": 10,
    "reviewId": "95f4b6e0ba12a96f"
   },
   {
    "q": "Name three vegetables you can eat raw.",
    "a": "Carrots, peppers and celery.",
    "sec": 10,
    "reviewId": "8fe0760c96beb434"
   },
   {
    "q": "Name three jobs that use a uniform.",
    "a": "Firefighter, pilot and paramedic.",
    "sec": 10,
    "reviewId": "70b13f462470c71a"
   },
   {
    "q": "Name three things you might put on toast.",
    "a": "Butter, jam and beans.",
    "sec": 10,
    "reviewId": "9be5d38148117311"
   },
   {
    "q": "Name three sports where you hold a racket or bat.",
    "a": "Tennis, badminton and table tennis.",
    "sec": 10,
    "reviewId": "a49c999d914bc9e7"
   },
   {
    "q": "Name three things that make a loud noise.",
    "a": "A vacuum cleaner, thunder and a drum.",
    "sec": 10,
    "reviewId": "83c07824140f66a6"
   },
   {
    "q": "Name three animals you might see on a farm.",
    "a": "A cow, a sheep and a chicken.",
    "sec": 10,
    "reviewId": "ae2cb92389876f03"
   },
   {
    "q": "Name three types of biscuit.",
    "a": "Digestive, custard cream and bourbon.",
    "sec": 10,
    "reviewId": "7fdcef08bd5464f4"
   },
   {
    "q": "Name three things that are red.",
    "a": "A postbox, a strawberry and a stop sign.",
    "sec": 10,
    "reviewId": "181e18b4405bf789"
   },
   {
    "q": "Name three things you can do in the rain.",
    "a": "Splash in puddles, dance and walk the dog.",
    "sec": 10,
    "reviewId": "00ef6d2ae9b4d1a7"
   },
   {
    "q": "Name three things you’d find in a pencil case.",
    "a": "A pencil, a rubber and a ruler.",
    "sec": 10,
    "reviewId": "5c5bc973adbe75ae"
   },
   {
    "q": "Name three things that fly without wings.",
    "a": "A kite, a balloon and a rocket.",
    "sec": 10,
    "reviewId": "949ca3c1e06740a1"
   },
   {
    "q": "Name three things you might do on holiday.",
    "a": "Go swimming, eat ice cream and take photos.",
    "sec": 10,
    "reviewId": "379e2e10ee1f3a1c"
   },
   {
    "q": "Name three things that can melt.",
    "a": "Ice, chocolate and butter.",
    "sec": 10,
    "reviewId": "43c56a4c799bdf54"
   },
   {
    "q": "Name three animals with long ears.",
    "a": "A rabbit, a donkey and a hare.",
    "sec": 10,
    "reviewId": "58328aad0f97a9ed"
   },
   {
    "q": "Name three types of pasta.",
    "a": "Penne, spaghetti and fusilli.",
    "sec": 10,
    "reviewId": "bb8cedd320906b60"
   },
   {
    "q": "Name three things you can open.",
    "a": "A door, a bottle and a book.",
    "sec": 10,
    "reviewId": "2fe7adf1469c89f2"
   },
   {
    "q": "Name three flavours of ice cream.",
    "a": "Vanilla, chocolate and mint choc chip.",
    "sec": 10,
    "reviewId": "02025443839046b0"
   },
   {
    "q": "Name three things you can hear in the countryside.",
    "a": "Birdsong, a tractor and a sheep.",
    "sec": 10,
    "reviewId": "01ce4834358dae37"
   },
   {
    "q": "Name three things you can eat with a spoon.",
    "a": "Yoghurt, soup and porridge.",
    "sec": 10,
    "reviewId": "a5b00f8f2c4f45de"
   },
   {
    "q": "Name three things you might see at a funfair.",
    "a": "A Ferris wheel, dodgems and candyfloss.",
    "sec": 10,
    "reviewId": "dcc182770d988393"
   },
   {
    "q": "Name three things you can fold.",
    "a": "A towel, a map and a piece of paper.",
    "sec": 10,
    "reviewId": "a8273d2ee3637cca"
   },
   {
    "q": "Name three things that might be in a junk drawer.",
    "a": "Batteries, string and a mystery key.",
    "sec": 10,
    "reviewId": "10b003d36eddfadd"
   },
   {
    "q": "Name three animals with hooves.",
    "a": "A horse, a goat and a deer.",
    "sec": 10,
    "reviewId": "0571c98a4dc5a715"
   },
   {
    "q": "Name three things that can be inflated.",
    "a": "A balloon, a tyre and an air bed.",
    "sec": 10,
    "reviewId": "7c756cb6b991bafc"
   },
   {
    "q": "Name three foods you might find at a picnic.",
    "a": "Sandwiches, strawberries and sausage rolls.",
    "sec": 10,
    "reviewId": "4358ee8ad171e352"
   },
   {
    "q": "Name three things that have a lid.",
    "a": "A saucepan, a jar and a lunchbox.",
    "sec": 10,
    "reviewId": "3a748ce16241e240"
   },
   {
    "q": "Name three places where you should use a quiet voice.",
    "a": "A library, a cinema during a film and a sleeping baby’s room.",
    "sec": 10,
    "reviewId": "f38835d767d13880"
   },
   {
    "q": "Name three things you can see in the night sky.",
    "a": "The Moon, stars and planets.",
    "sec": 10,
    "reviewId": "1484b72b03044601"
   },
   {
    "q": "Name three things that are usually made of glass.",
    "a": "A window, a drinking glass and a jar.",
    "sec": 10,
    "reviewId": "aed891a3a967961d"
   },
   {
    "q": "Name three things you might find in a garden shed.",
    "a": "A spade, a watering can and plant pots.",
    "sec": 10,
    "reviewId": "05ba48203d88b73f"
   },
   {
    "q": "Name three ways to move without walking.",
    "a": "Crawl, swim and hop.",
    "sec": 10,
    "reviewId": "330c041ebcc10984"
   },
   {
    "q": "Name three things with wheels that are not cars.",
    "a": "A bicycle, a wheelbarrow and a skateboard.",
    "sec": 10,
    "reviewId": "0959420b1c3e7aa0"
   },
   {
    "q": "Name three things that grow underground.",
    "a": "Carrots, potatoes and radishes.",
    "sec": 10,
    "reviewId": "11d1f221650b1e41"
   },
   {
    "q": "Name three things that use batteries.",
    "a": "A torch, a remote control and a wireless mouse.",
    "sec": 10,
    "reviewId": "99271f1eb03f706c"
   },
   {
    "q": "Name three things you might borrow.",
    "a": "A book, a pencil and an umbrella.",
    "sec": 10,
    "reviewId": "e65b146905812e0d"
   },
   {
    "q": "Name three things that can be worn on your head.",
    "a": "A hat, a helmet and a crown.",
    "sec": 10,
    "reviewId": "518ae4a6ae0f4771"
   },
   {
    "q": "Name three things that might be in a school lost-property box.",
    "a": "A jumper, a water bottle and a PE bag.",
    "sec": 10,
    "reviewId": "bb74475efebdc371"
   },
   {
    "q": "Name three things that make a rattling sound.",
    "a": "Keys, a shaker and a loose window.",
    "sec": 10,
    "reviewId": "633324429874a8bf"
   },
   {
    "q": "Name three things you can do with a piece of string.",
    "a": "Tie a parcel, make a bracelet and play a string game.",
    "sec": 10,
    "reviewId": "8254fdd0fdb01dbd"
   },
   {
    "q": "Name three reasons somebody might wear gloves.",
    "a": "To keep warm, to garden and to wash up.",
    "sec": 10,
    "reviewId": "62d385a8f232d706"
   },
   {
    "q": "Name three animals that hatch from eggs.",
    "a": "A chicken, a crocodile and a penguin.",
    "sec": 10,
    "reviewId": "6d20a3fdca220469"
   },
   {
    "q": "Name three things that might blow away in the wind.",
    "a": "A hat, a leaf and a piece of paper.",
    "sec": 10,
    "reviewId": "135aa7eeb96dd159"
   },
   {
    "q": "Name three things that can make water splash.",
    "a": "A jumping child, a stone and an oar.",
    "sec": 10,
    "reviewId": "ce1dc965d4bd8f61"
   },
   {
    "q": "Name three animal characters from The Simpsons.",
    "a": "Santa’s Little Helper, Snowball II and Stampy.",
    "sec": 10,
    "reviewId": "027f90b770ad411f"
   },
   {
    "q": "Name three things you might find on a beach.",
    "a": "Shells, seaweed and pebbles.",
    "sec": 10,
    "reviewId": "9ccc18cf64f6a319"
   },
   {
    "q": "Name three things you can do while waiting for a bus.",
    "a": "Read, chat and look for the bus.",
    "sec": 10,
    "reviewId": "cb2953ddb38f708c"
   }
  ]
 },
 {
  "id": "debate",
  "forFun": true,
  "name": "Would You Rather?",
  "emoji": "🤔",
  "kind": "Comedy",
  "intro": "Pick a side and tell us why. The rules of logic may be taking the scenic route today.",
  "cards": [
   {
    "q": "Would you rather have a pet elephant the size of a hamster, or a hamster the size of an elephant?",
    "a": "Well, that’s settled. Or at least it’s settled until the next petrol station.",
    "sec": 30,
    "reviewId": "cf498ec1cfc64b89"
   },
   {
    "q": "Would you rather be able to talk to ducks or make biscuits appear whenever you clap?",
    "a": "Which power would you use first?",
    "sec": 30,
    "reviewId": "da818aa0f86cd3d4"
   },
   {
    "q": "Would you rather go to school on a dragon or to the shops in a submarine?",
    "a": "If you chose the dragon, I hope you’ve got a good helmet.",
    "sec": 30,
    "reviewId": "e1645c1cd0bd1b10"
   },
   {
    "q": "Would you rather live in a treehouse with a lift, or a castle with a slide?",
    "a": "Either way, that’s the stairs sorted.",
    "sec": 30,
    "reviewId": "c5db993e34a36cce"
   },
   {
    "q": "Would you rather eat a chocolate-flavoured onion or an onion-flavoured chocolate?",
    "a": "I’ll be sticking with a plain chocolate button, thanks.",
    "sec": 30,
    "reviewId": "8d8509bfefbf27cb"
   },
   {
    "q": "Would you rather have a talking car or a dog that can drive?",
    "a": "If the dog can drive, it can definitely take the scenic route.",
    "sec": 30,
    "reviewId": "f2d679092637961a"
   },
   {
    "q": "Would you rather have pockets that produce biscuits, or shoes that always find the shortest queue?",
    "a": "Tell the car why. There is no right answer.",
    "sec": 30,
    "reviewId": "4a8b09750006178d"
   },
   {
    "q": "Would you rather have a pet cloud that follows you, or a tiny dragon that warms your toast?",
    "a": "Tell the car why. There is no right answer.",
    "sec": 30,
    "reviewId": "603f4477d6926019"
   },
   {
    "q": "Would you rather be able to jump over your house, or squeeze through any letterbox?",
    "a": "Tell the car why. There is no right answer.",
    "sec": 30,
    "reviewId": "26a9533f0698cf51"
   },
   {
    "q": "Would you rather spend a day the size of an ant, or a day the size of a giraffe?",
    "a": "Tell the car why. There is no right answer.",
    "sec": 30,
    "reviewId": "2814fabd0afc3fd2"
   },
   {
    "q": "Would you rather have a bedroom that becomes a jungle at night, or a bathroom that becomes a beach?",
    "a": "Tell the car why. There is no right answer.",
    "sec": 30,
    "reviewId": "b0775012a1f9ea97"
   },
   {
    "q": "Would you rather every sneeze sound like a trumpet, or every hiccup make a bubble?",
    "a": "Tell the car why. There is no right answer.",
    "sec": 30,
    "reviewId": "19ec288270dc2d21"
   },
   {
    "q": "Would you rather travel everywhere by giant snail, or be carried by twelve very organised ducks?",
    "a": "Tell the car why. There is no right answer.",
    "sec": 30,
    "reviewId": "6f5177ffa14d8464"
   },
   {
    "q": "Would you rather your dinner could tell jokes, or your breakfast could sing?",
    "a": "Tell the car why. There is no right answer.",
    "sec": 30,
    "reviewId": "13f1fb1c9357ed9c"
   },
   {
    "q": "Would you rather meet a friendly alien who asks too many questions, or a wizard who keeps forgetting your name?",
    "a": "Tell the car why. There is no right answer.",
    "sec": 30,
    "reviewId": "744e695eef847ee0"
   },
   {
    "q": "Would you rather be the only person who can talk to pigeons, or the only person who can understand babies?",
    "a": "Tell the car why. There is no right answer.",
    "sec": 30,
    "reviewId": "1b9ea86a57f9a300"
   },
   {
    "q": "Would you rather have a picnic on the Moon, or a sleepover in an empty museum?",
    "a": "Tell the car why. There is no right answer.",
    "sec": 30,
    "reviewId": "c1a7a3453ca3d301"
   },
   {
    "q": "Would you rather have a car that can hop, or a bicycle that can glide?",
    "a": "Tell the car why. There is no right answer.",
    "sec": 30,
    "reviewId": "691767783bf7edac"
   },
   {
    "q": "Would you rather find a secret door in your wardrobe, or a mysterious map in a library book?",
    "a": "Tell the car why. There is no right answer.",
    "sec": 30,
    "reviewId": "44784a2f52435ce4"
   },
   {
    "q": "Would you rather wear flippers for a week, or enormous oven gloves for a day?",
    "a": "Tell the car why. There is no right answer.",
    "sec": 30,
    "reviewId": "641592aee85d4b87"
   },
   {
    "q": "Would you rather have a robot do your tidying badly, or a squirrel do it brilliantly but hide everything?",
    "a": "Tell the car why. There is no right answer.",
    "sec": 30,
    "reviewId": "5a58bfaa8f7c1de7"
   },
   {
    "q": "Would you rather be able to pause rain, or fast-forward a boring journey?",
    "a": "Tell the car why. There is no right answer.",
    "sec": 30,
    "reviewId": "ca4f8e2f5b9421cf"
   },
   {
    "q": "Would you rather live in a lighthouse with a slide, or a windmill with a trampoline?",
    "a": "Tell the car why. There is no right answer.",
    "sec": 30,
    "reviewId": "09dcd4bdfdeb6cac"
   },
   {
    "q": "Would you rather have a friendly ghost as a teacher, or a very strict unicorn?",
    "a": "Tell the car why. There is no right answer.",
    "sec": 30,
    "reviewId": "d7d02f66d951980e"
   },
   {
    "q": "Would you rather all your clothes change colour with your mood, or your hair glow when you have an idea?",
    "a": "Tell the car why. There is no right answer.",
    "sec": 30,
    "reviewId": "ecee175125a3c1e3"
   },
   {
    "q": "Would you rather have a suitcase that packs itself, or a lunchbox that always contains the perfect lunch?",
    "a": "Tell the car why. There is no right answer.",
    "sec": 30,
    "reviewId": "b24b29d06019fb29"
   },
   {
    "q": "Would you rather have an elephant’s memory, or a chameleon’s camouflage?",
    "a": "Tell the car why. There is no right answer.",
    "sec": 30,
    "reviewId": "b11ad7cfd807bb38"
   },
   {
    "q": "Would you rather be able to breathe underwater, or see clearly in complete darkness?",
    "a": "Tell the car why. There is no right answer.",
    "sec": 30,
    "reviewId": "967f68801c46d7ee"
   },
   {
    "q": "Would you rather ride to school on a giant rabbit, or sail there in a floating bath?",
    "a": "Tell the car why. There is no right answer.",
    "sec": 30,
    "reviewId": "04c397ff8b198389"
   },
   {
    "q": "Would you rather every room have a secret button, or every cupboard have a tiny surprise?",
    "a": "Tell the car why. There is no right answer.",
    "sec": 30,
    "reviewId": "e90a628976c14a20"
   },
   {
    "q": "Would you rather win a lifetime supply of your favourite snack, or invent a snack everyone loves?",
    "a": "Tell the car why. There is no right answer.",
    "sec": 30,
    "reviewId": "72b8642d7caa041b"
   }
  ]
 },
 {
  "id": "wrong",
  "forFun": true,
  "name": "Wrong Answers Only",
  "emoji": "🤪",
  "kind": "Comedy",
  "intro": "I’ll ask a question. Give me the funniest wrong answer you can think of. Being right will get you absolutely nowhere.",
  "cards": [
   {
    "q": "Why do we have eyebrows?",
    "a": "So your eyes have somewhere to park.",
    "sec": 22,
    "reviewId": "699c82205ae30a06"
   },
   {
    "q": "Why do ducks have webbed feet?",
    "a": "So they can finish their homework on the internet.",
    "sec": 22,
    "reviewId": "bed090ba7bd58d04"
   },
   {
    "q": "Why do cars have headlights?",
    "a": "So they can read bedtime stories to bicycles.",
    "sec": 22,
    "reviewId": "9d8da85ce32d751d"
   },
   {
    "q": "Why does toast pop up?",
    "a": "Because it’s late for work.",
    "sec": 22,
    "reviewId": "d80f06794e855aed"
   },
   {
    "q": "Why is the sea salty?",
    "a": "Because nobody invited it to the pool party.",
    "sec": 22,
    "reviewId": "19022e62aa396840"
   },
   {
    "q": "Why do dogs chase their tails?",
    "a": "They think it’s the queue for lunch.",
    "sec": 22,
    "reviewId": "80a4b75701608d25"
   },
   {
    "q": "Why do we have knees?",
    "a": "So our legs can fold up when we put them away.",
    "sec": 22,
    "reviewId": "c2c8dfcbb3ac1a67"
   },
   {
    "q": "Why do snails carry shells?",
    "a": "Because their pockets are too small.",
    "sec": 22,
    "reviewId": "e9b03d650f6220b6"
   },
   {
    "q": "Why do traffic lights change colour?",
    "a": "They are trying on different jumpers.",
    "sec": 22,
    "reviewId": "30fa966ba6e028b6"
   },
   {
    "q": "Why do shoes have laces?",
    "a": "To stop the shoes telling secrets.",
    "sec": 22,
    "reviewId": "5fcd492e7f36e3e3"
   },
   {
    "q": "Why do clocks have hands?",
    "a": "Because feet would look ridiculous.",
    "sec": 22,
    "reviewId": "cc7d31d0401b37fa"
   },
   {
    "q": "Why does a kettle whistle?",
    "a": "It has forgotten the words.",
    "sec": 22,
    "reviewId": "5a573c4af9d69181"
   },
   {
    "q": "Why do giraffes have long necks?",
    "a": "So they can see what is for pudding before anyone else.",
    "sec": 22,
    "reviewId": "fcb36ea876eb9d81"
   },
   {
    "q": "Why do books have pages?",
    "a": "A single enormous page would block the whole sitting room.",
    "sec": 22,
    "reviewId": "9720daa758f844cf"
   },
   {
    "q": "Why do we have shadows?",
    "a": "The Sun likes making spare people.",
    "sec": 22,
    "reviewId": "7e90664fa645b007"
   },
   {
    "q": "Why do ducks quack?",
    "a": "Their bicycle horns keep getting wet.",
    "sec": 22,
    "reviewId": "556b28569b957a59"
   },
   {
    "q": "Why do we have roundabouts?",
    "a": "To give lost cars a place to think.",
    "sec": 22,
    "reviewId": "423f5b58a6b8980c"
   },
   {
    "q": "Why do trees lose leaves?",
    "a": "They cannot find a big enough hairbrush.",
    "sec": 22,
    "reviewId": "f21618dec5bca635"
   },
   {
    "q": "Why do people snore?",
    "a": "They are practising the trombone in their sleep.",
    "sec": 22,
    "reviewId": "d082cfc81e1750fe"
   },
   {
    "q": "Why do bananas have skins?",
    "a": "A banana in a coat would be too warm.",
    "sec": 22,
    "reviewId": "2447220bd089a334"
   },
   {
    "q": "Why do penguins waddle?",
    "a": "They are carrying invisible shopping bags.",
    "sec": 22,
    "reviewId": "97a5dab22043e452"
   },
   {
    "q": "Why do doors have handles?",
    "a": "So you can shake hands before going in.",
    "sec": 22,
    "reviewId": "094471a87d40db30"
   },
   {
    "q": "Why do bees visit flowers?",
    "a": "The flowers give excellent directions.",
    "sec": 22,
    "reviewId": "9c24c20264286cf6"
   },
   {
    "q": "Why do stars twinkle?",
    "a": "Someone keeps sitting on the light switch.",
    "sec": 22,
    "reviewId": "9fa62771f0dc8818"
   },
   {
    "q": "Why are postboxes red?",
    "a": "They are embarrassed by all the birthday cards.",
    "sec": 22,
    "reviewId": "d62f51987977191f"
   },
   {
    "q": "Why do we need umbrellas?",
    "a": "To stop clouds seeing our hairstyles.",
    "sec": 22,
    "reviewId": "c7246ad4a7975c6a"
   },
   {
    "q": "Why do trains run on tracks?",
    "a": "They are terrible at choosing a lane.",
    "sec": 22,
    "reviewId": "ff5960c5ee79bac9"
   },
   {
    "q": "Why does popcorn pop?",
    "a": "The corn is applauding the film.",
    "sec": 22,
    "reviewId": "6521494163d10e32"
   },
   {
    "q": "Why do cows have tails?",
    "a": "Every cow needs a spare paintbrush.",
    "sec": 22,
    "reviewId": "2ce9a039fa880fbb"
   },
   {
    "q": "Why do aeroplanes have wings?",
    "a": "So they can carry their shopping.",
    "sec": 22,
    "reviewId": "07d138d5452e7f43"
   },
   {
    "q": "Why do we wear wellies?",
    "a": "To give puddles something fashionable to look at.",
    "sec": 22,
    "reviewId": "2cdaee9478ac16f9"
   }
  ]
 },
 {
  "id": "spotter",
  "name": "Spotter Challenge",
  "emoji": "👀",
  "kind": "Spot it",
  "parallel": true,
  "intro": "Keep looking for the target. The first person to spot it gets five points, then I’ll give you something new to look for.",
  "cards": [
   {
    "q": "Keep an eye out for the target.",
    "a": "",
    "sec": 12
   }
  ]
 },
 {
  "id": "tennis",
  "name": "Category Tennis",
  "emoji": "🎾",
  "kind": "Quick fire",
  "intro": "I’ll give you a category, like fruit, and name who starts. Go round the car in the same order. Say one new answer, like apple, then it’s straight onto the next person. No repeats. At a surprise moment I’ll call game, set and match. Whoever’s turn it is right then is out, and everyone else gets a point. So don’t get stuck holding the banana.",
  "cards": [
   {
    "q": "Ice cream flavours.",
    "a": "Time. Who stayed in longest?",
    "sec": 30,
    "reviewId": "e6ab065c19b18c83"
   },
   {
    "q": "Things you find at a swimming pool.",
    "a": "Game, set and match.",
    "sec": 30,
    "reviewId": "deb440107e576693"
   },
   {
    "q": "Animals you might see on a farm.",
    "a": "Game, set and match.",
    "sec": 30,
    "reviewId": "619ea04a094163d9"
   },
   {
    "q": "Foods you can eat cold.",
    "a": "Game, set and match.",
    "sec": 30,
    "reviewId": "d47e530ad1c647e4"
   },
   {
    "q": "Things that can fly.",
    "a": "Game, set and match.",
    "sec": 30,
    "reviewId": "99a5a9eb4ebe6563"
   },
   {
    "q": "Sports with a ball.",
    "a": "Game, set and match.",
    "sec": 30,
    "reviewId": "c853f916f4135795"
   },
   {
    "q": "Things you could find in a supermarket.",
    "a": "Game, set and match.",
    "sec": 30,
    "reviewId": "2faac98013442c5d"
   },
   {
    "q": "Animals that are smaller than a bicycle.",
    "a": "Game, set and match.",
    "sec": 30,
    "reviewId": "f38c354cb5987ee4"
   },
   {
    "q": "Things you might pack for a holiday.",
    "a": "Game, set and match.",
    "sec": 30,
    "reviewId": "47ca1bd870d05664"
   },
   {
    "q": "Jobs people do.",
    "a": "Game, set and match.",
    "sec": 30,
    "reviewId": "bc98632cd3609119"
   },
   {
    "q": "Things that can make a loud noise.",
    "a": "Game, set and match.",
    "sec": 30,
    "reviewId": "9d095b143c235e6f"
   },
   {
    "q": "Words that describe the weather.",
    "a": "Game, set and match.",
    "sec": 30,
    "reviewId": "4ba6ddd2a3a49052"
   },
   {
    "q": "Things you might see in a park.",
    "a": "Game, set and match.",
    "sec": 30,
    "reviewId": "3a2436144cbf0e3e"
   },
   {
    "q": "Foods that are crunchy.",
    "a": "Game, set and match.",
    "sec": 30,
    "reviewId": "00b5ff15eca07609"
   },
   {
    "q": "Places a bus might stop.",
    "a": "Game, set and match.",
    "sec": 30,
    "reviewId": "348afa8afd763ad0"
   },
   {
    "q": "Things with wheels.",
    "a": "Game, set and match.",
    "sec": 30,
    "reviewId": "d2e8c33fb314c31f"
   },
   {
    "q": "Things that can be made of wood.",
    "a": "Game, set and match.",
    "sec": 30,
    "reviewId": "b52c4bdd7d06f806"
   },
   {
    "q": "Ways of getting from one place to another.",
    "a": "Game, set and match.",
    "sec": 30,
    "reviewId": "8c7cf5e019c81aaf"
   },
   {
    "q": "Things you might find in a kitchen.",
    "a": "Game, set and match.",
    "sec": 30,
    "reviewId": "cf9aa64be646a8e9"
   },
   {
    "q": "Animals with more than two legs.",
    "a": "Game, set and match.",
    "sec": 30,
    "reviewId": "702a7a07ce234be4"
   },
   {
    "q": "Things people wear.",
    "a": "Game, set and match.",
    "sec": 30,
    "reviewId": "586d11b71cc2d28b"
   },
   {
    "q": "Things that can be found in the sea.",
    "a": "Game, set and match.",
    "sec": 30,
    "reviewId": "3ef503866355c4c7"
   },
   {
    "q": "Things that are longer than a pencil.",
    "a": "Game, set and match.",
    "sec": 30,
    "reviewId": "3e2d57534803f262"
   },
   {
    "q": "Words beginning with B.",
    "a": "Game, set and match.",
    "sec": 30,
    "reviewId": "62ab7ba9564035d5"
   },
   {
    "q": "Things people collect.",
    "a": "Game, set and match.",
    "sec": 30,
    "reviewId": "80df867e869a9a29"
   },
   {
    "q": "Things you might find at a birthday party.",
    "a": "Game, set and match.",
    "sec": 30,
    "reviewId": "98b26304a9c1a718"
   },
   {
    "q": "Things that can be round.",
    "a": "Game, set and match.",
    "sec": 30,
    "reviewId": "2b9d3e749d5b5861"
   },
   {
    "q": "Things you might see through the car window.",
    "a": "Game, set and match.",
    "sec": 30,
    "reviewId": "8637587919a4bda0"
   },
   {
    "q": "Foods that can be eaten with your fingers.",
    "a": "Game, set and match.",
    "sec": 30,
    "reviewId": "bb4defb6d2f8a351"
   },
   {
    "q": "Things you can put water in.",
    "a": "Game, set and match.",
    "sec": 30,
    "reviewId": "b03065249bc636d9"
   },
   {
    "q": "Things you might find at a campsite.",
    "a": "Game, set and match.",
    "sec": 30,
    "reviewId": "c5afd3fd23e2c366"
   }
  ]
 },
 {
  "id": "match",
  "name": "Great Minds",
  "emoji": "🤝",
  "kind": "Shout together",
  "intro": "I’ll give you a category. Think of one answer and keep it secret until I count to three. On three, all shout together. Everyone whose answer matches at least one other person gets a point. So if three of you say chips, all three score.",
  "cards": [
   {
    "q": "Think of something yellow.",
    "a": "Hands up if you matched!",
    "sec": 5,
    "reviewId": "f24496b0de3633b9",
    "together": true
   },
   {
    "q": "Think of an ice cream flavour.",
    "a": "Who was thinking alike?",
    "sec": 5,
    "reviewId": "0eeccd2ef132bfbc",
    "together": true
   },
   {
    "q": "Think of a zoo animal.",
    "a": "Did anyone match?",
    "sec": 5,
    "reviewId": "3773dfab529e4912",
    "together": true
   },
   {
    "q": "Think of something you’d put in a packed lunch.",
    "a": "Did you match anybody?",
    "sec": 5,
    "reviewId": "f8b4d47b6d9aa0e8",
    "together": true
   },
   {
    "q": "Think of something you'd find in a swimming pool.",
    "a": "Who did you match?",
    "sec": 5,
    "reviewId": "aa212c83f5487a67",
    "together": true
   },
   {
    "q": "Think of a topping for a jacket potato.",
    "a": "Who said the same thing?",
    "sec": 5,
    "reviewId": "f83def462942e09e",
    "together": true
   },
   {
    "q": "Think of something red you might eat.",
    "a": "Award points to everyone whose answer matched somebody else’s.",
    "sec": 5,
    "reviewId": "3f4345f6b4b9bed6",
    "together": true
   },
   {
    "q": "Think of something you would take to the beach.",
    "a": "Award points to everyone whose answer matched somebody else’s.",
    "sec": 5,
    "reviewId": "be1586f345eee582",
    "together": true
   },
   {
    "q": "Think of a noisy farm animal.",
    "a": "Award points to everyone whose answer matched somebody else’s.",
    "sec": 5,
    "reviewId": "5697b0ec87930948",
    "together": true
   },
   {
    "q": "Think of a shape.",
    "a": "Award points to everyone whose answer matched somebody else’s.",
    "sec": 5,
    "reviewId": "4e6595ad46a5ed35",
    "together": true
   },
   {
    "q": "Think of a pizza topping.",
    "a": "Award points to everyone whose answer matched somebody else’s.",
    "sec": 5,
    "reviewId": "ad0683da8224d437",
    "together": true
   },
   {
    "q": "Think of something you would find in a pencil case.",
    "a": "Award points to everyone whose answer matched somebody else’s.",
    "sec": 5,
    "reviewId": "867a460ad1268920",
    "together": true
   },
   {
    "q": "Think of a thing you wear when it is raining.",
    "a": "Award points to everyone whose answer matched somebody else’s.",
    "sec": 5,
    "reviewId": "2da8fda53ba3fd97",
    "together": true
   },
   {
    "q": "Think of something you could put on toast.",
    "a": "Award points to everyone whose answer matched somebody else’s.",
    "sec": 5,
    "reviewId": "1d539e15df43bdd3",
    "together": true
   },
   {
    "q": "Think of an animal with stripes.",
    "a": "Award points to everyone whose answer matched somebody else’s.",
    "sec": 5,
    "reviewId": "4353a4508f9fa621",
    "together": true
   },
   {
    "q": "Think of something you might see at a playground.",
    "a": "Award points to everyone whose answer matched somebody else’s.",
    "sec": 5,
    "reviewId": "c55978889dda66ef",
    "together": true
   },
   {
    "q": "Think of a food that comes in a packet.",
    "a": "Award points to everyone whose answer matched somebody else’s.",
    "sec": 5,
    "reviewId": "29ef35fc58d6daf1",
    "together": true
   },
   {
    "q": "Think of something you would find in a bathroom.",
    "a": "Award points to everyone whose answer matched somebody else’s.",
    "sec": 5,
    "reviewId": "cf632bd152dc13cf",
    "together": true
   },
   {
    "q": "Think of a musical instrument you blow into.",
    "a": "Award points to everyone whose answer matched somebody else’s.",
    "sec": 5,
    "reviewId": "24a701cd6a13fd68",
    "together": true
   },
   {
    "q": "Think of a vehicle that is not a car.",
    "a": "Award points to everyone whose answer matched somebody else’s.",
    "sec": 5,
    "reviewId": "c776fa626f9aa652",
    "together": true
   },
   {
    "q": "Think of something you might find in a pond.",
    "a": "Award points to everyone whose answer matched somebody else’s.",
    "sec": 5,
    "reviewId": "8a97f4c5ca9fc75c",
    "together": true
   },
   {
    "q": "Think of something you would put in a sandwich.",
    "a": "Award points to everyone whose answer matched somebody else’s.",
    "sec": 5,
    "reviewId": "c41703af48cab6d6",
    "together": true
   },
   {
    "q": "Think of a thing that can be green.",
    "a": "Award points to everyone whose answer matched somebody else’s.",
    "sec": 5,
    "reviewId": "1aa3dbf1f6b0fa1a",
    "together": true
   },
   {
    "q": "Think of an animal you might see at a zoo.",
    "a": "Award points to everyone whose answer matched somebody else’s.",
    "sec": 5,
    "reviewId": "cd1f69e1abfeabf9",
    "together": true
   },
   {
    "q": "Think of something cold.",
    "a": "Award points to everyone whose answer matched somebody else’s.",
    "sec": 5,
    "reviewId": "6b224085716f2aac",
    "together": true
   },
   {
    "q": "Think of something you would put on your head.",
    "a": "Award points to everyone whose answer matched somebody else’s.",
    "sec": 5,
    "reviewId": "7ee4b911c4fdc516",
    "together": true
   },
   {
    "q": "Think of a game you can play with a ball.",
    "a": "Award points to everyone whose answer matched somebody else’s.",
    "sec": 5,
    "reviewId": "0cd3686d1bbf0c65",
    "together": true
   },
   {
    "q": "Think of a thing you might find in a garden.",
    "a": "Award points to everyone whose answer matched somebody else’s.",
    "sec": 5,
    "reviewId": "a6bfafe5f3cf062d",
    "together": true
   },
   {
    "q": "Think of a food you might eat at a birthday party.",
    "a": "Award points to everyone whose answer matched somebody else’s.",
    "sec": 5,
    "reviewId": "0f574c4896819a9e",
    "together": true
   },
   {
    "q": "Think of something that has buttons.",
    "a": "Award points to everyone whose answer matched somebody else’s.",
    "sec": 5,
    "reviewId": "b2488f5d02d8a61a",
    "together": true
   },
   {
    "q": "Think of a flavour of crisps.",
    "a": "Award points to everyone whose answer matched somebody else’s.",
    "sec": 5,
    "reviewId": "5bb09fade26975f0",
    "together": true
   }
  ]
 },
 {
  "id": "clues",
  "name": "The Last Clue",
  "emoji": "🔎",
  "kind": "Mystery",
  "intro": "I’ll give you up to three clues. Shout your guess when you think you know. Whoever gets it first wins a point.",
  "cards": [
   {
    "q": "What animal am I?",
    "a": "A platypus.",
    "sec": 7,
    "reviewId": "15fa80c438ae936e",
    "clues": [
     "I spend a lot of time in the water.",
     "I have a bill like a duck’s.",
     "I am a mammal that lays eggs."
    ]
   },
   {
    "q": "What am I?",
    "a": "A piano.",
    "sec": 7,
    "reviewId": "41a64a56fd20f5cb",
    "clues": [
     "I’m usually bigger than a suitcase.",
     "I have strings hidden inside me.",
     "I have black and white keys."
    ]
   },
   {
    "q": "What animal am I?",
    "a": "An octopus.",
    "sec": 7,
    "reviewId": "4533afc5ea9f1414",
    "clues": [
     "I can squeeze through very small spaces.",
     "I have three hearts.",
     "I have eight arms."
    ]
   },
   {
    "q": "What am I?",
    "a": "A rainbow.",
    "sec": 7,
    "reviewId": "eef5db99bac3a0b5",
    "clues": [
     "You can see me but you can’t touch me.",
     "I need sunlight and water.",
     "You can sometimes see seven colours in me."
    ]
   },
   {
    "q": "What animal am I?",
    "a": "A fox.",
    "sec": 7,
    "reviewId": "6f595a589e759394",
    "clues": [
     "I often come out after dark.",
     "I have a bushy tail.",
     "My coat is usually reddish and I’m related to dogs."
    ]
   },
   {
    "q": "What am I?",
    "a": "A zip.",
    "sec": 7,
    "reviewId": "8807479870f36fde",
    "clues": [
     "I can go up or down.",
     "I have teeth but I can’t bite.",
     "I’m often the last thing you close on a suitcase."
    ]
   },
   {
    "q": "What am I?",
    "a": "A cactus.",
    "sec": 7,
    "reviewId": "dcc518c745753233",
    "clues": [
     "I am a living thing.",
     "I can store water.",
     "Many of my relatives are covered in spines."
    ]
   },
   {
    "q": "What am I?",
    "a": "An umbrella.",
    "sec": 7,
    "reviewId": "853b82d1d8901844",
    "clues": [
     "I can fold up.",
     "I often travel beside a coat.",
     "You open me above your head when it rains."
    ]
   },
   {
    "q": "What am I?",
    "a": "A lighthouse.",
    "sec": 7,
    "reviewId": "e42a296f8ace527a",
    "clues": [
     "I am a building.",
     "I help people find their way.",
     "My light warns boats near the coast."
    ]
   },
   {
    "q": "What am I?",
    "a": "A toothbrush.",
    "sec": 7,
    "reviewId": "0fc03c59fe1657cd",
    "clues": [
     "I have a handle.",
     "I have lots of bristles.",
     "I help you clean your teeth."
    ]
   },
   {
    "q": "What am I?",
    "a": "Traffic lights.",
    "sec": 7,
    "reviewId": "4c431004481df972",
    "clues": [
     "I am usually beside a road.",
     "People watch me before they move.",
     "I show red, amber and green."
    ]
   },
   {
    "q": "What am I?",
    "a": "A microwave.",
    "sec": 7,
    "reviewId": "ddcc6c80a40ce23c",
    "clues": [
     "I am found in many kitchens.",
     "I have a door and controls.",
     "I warm food very quickly."
    ]
   },
   {
    "q": "What am I?",
    "a": "A camera.",
    "sec": 7,
    "reviewId": "6fb3da76b540fb0a",
    "clues": [
     "I can remember a moment.",
     "People often point me at a view.",
     "I take photographs."
    ]
   },
   {
    "q": "What am I?",
    "a": "A snowman.",
    "sec": 7,
    "reviewId": "73ad50da9ee1773c",
    "clues": [
     "I am made outdoors.",
     "Warm weather is bad news for me.",
     "I might have a carrot for a nose."
    ]
   },
   {
    "q": "What am I?",
    "a": "A volcano.",
    "sec": 7,
    "reviewId": "48f9d2b270ec7b52",
    "clues": [
     "I can be quiet for a long time.",
     "I am an opening in the Earth’s crust.",
     "When I erupt, lava can come out."
    ]
   },
   {
    "q": "What am I?",
    "a": "A rabbit.",
    "sec": 7,
    "reviewId": "c7a4cb9490c12484",
    "clues": [
     "I am a mammal.",
     "I often move by hopping.",
     "I have long ears and a short fluffy tail."
    ]
   },
   {
    "q": "What am I?",
    "a": "The Moon.",
    "sec": 7,
    "reviewId": "0ba0768cb91445fb",
    "clues": [
     "You can sometimes see me during the day.",
     "I reflect sunlight.",
     "I travel around the Earth."
    ]
   },
   {
    "q": "What am I?",
    "a": "A bicycle.",
    "sec": 7,
    "reviewId": "18c895f031b45eb2",
    "clues": [
     "I can help you get somewhere.",
     "I usually have pedals.",
     "I have two wheels and handlebars."
    ]
   },
   {
    "q": "What am I?",
    "a": "A beaver.",
    "sec": 7,
    "reviewId": "0bf64134c83081d5",
    "clues": [
     "I am a mammal.",
     "I am a strong swimmer.",
     "I use branches to build dams."
    ]
   },
   {
    "q": "What am I?",
    "a": "A magnet.",
    "sec": 7,
    "reviewId": "24b3d68c8aec72f5",
    "clues": [
     "I can attract certain things without touching them.",
     "I have two poles.",
     "I can pull a steel paperclip towards me."
    ]
   },
   {
    "q": "What am I?",
    "a": "A clock.",
    "sec": 7,
    "reviewId": "910bc02da8986eea",
    "clues": [
     "I can be on a wall.",
     "Some of my relatives have hands.",
     "I tell you the time."
    ]
   },
   {
    "q": "What am I?",
    "a": "A mushroom.",
    "sec": 7,
    "reviewId": "0872d13e58724ece",
    "clues": [
     "I am not a plant.",
     "I belong to the fungi.",
     "I often have a stalk and a cap."
    ]
   },
   {
    "q": "What am I?",
    "a": "A kangaroo.",
    "sec": 7,
    "reviewId": "c42cc3b8f0265403",
    "clues": [
     "I am a mammal from Australia.",
     "I have strong back legs.",
     "A mother carries her young in a pouch."
    ]
   },
   {
    "q": "What am I?",
    "a": "A pineapple.",
    "sec": 7,
    "reviewId": "e7cc3aff0aa8ef82",
    "clues": [
     "I am something you can eat.",
     "My outside is rough and patterned.",
     "I am a tropical fruit with a spiky crown."
    ]
   },
   {
    "q": "What am I?",
    "a": "A postbox.",
    "sec": 7,
    "reviewId": "8c9193693dd93bb8",
    "clues": [
     "I help things travel.",
     "People put paper things inside me.",
     "A postal worker comes to collect the letters."
    ]
   },
   {
    "q": "What am I?",
    "a": "A parachute.",
    "sec": 7,
    "reviewId": "41e3c70f885cedb0",
    "clues": [
     "I can be packed into a bag.",
     "I spread out in the air.",
     "I slow somebody’s fall from an aircraft."
    ]
   },
   {
    "q": "What am I?",
    "a": "A chameleon.",
    "sec": 7,
    "reviewId": "97eb7424992bd308",
    "clues": [
     "My eyes don’t always agree on where to look.",
     "My tongue can reach dinner before my feet do.",
     "I’m a lizard famous for changing colour."
    ]
   },
   {
    "q": "What am I?",
    "a": "A returning boomerang. Boomerang also counts.",
    "sec": 7,
    "reviewId": "f7f199c0d18b82bf",
    "clues": [
     "People throw me away on purpose and hope I come back.",
     "My best trick is a round trip without any string.",
     "I’m a curved throwing stick designed to fly back to you."
    ]
   },
   {
    "q": "What am I?",
    "a": "An escalator.",
    "sec": 7,
    "reviewId": "9dcd238a8c1972a6",
    "clues": [
     "I give people a lift without shutting them in a box.",
     "My steps keep coming, even when your feet stay still.",
     "I’m the moving staircase you might find in a shopping centre."
    ]
   },
   {
    "q": "What am I?",
    "a": "Popcorn.",
    "sec": 7,
    "reviewId": "267d632957910ad9",
    "clues": [
     "I’m very quiet until things start heating up.",
     "I burst out of a hard little coat and become fluffy.",
     "You might eat a tub of me while watching a film."
    ]
   },
   {
    "q": "What am I?",
    "a": "A yo-yo.",
    "sec": 7,
    "reviewId": "bc245709102ce025",
    "clues": [
     "I can walk the dog without owning a pet.",
     "My favourite journey is down and back up.",
     "I’m a spinning toy that travels along a string."
    ]
   },
   {
    "q": "What am I?",
    "a": "A hedgehog.",
    "sec": 7,
    "reviewId": "295c74c93aa3b82c",
    "clues": [
     "My coat makes cuddling a rather prickly business.",
     "I shuffle around gardens while most people are asleep.",
     "When frightened, I can curl into a spiky ball."
    ]
   },
   {
    "q": "What am I?",
    "a": "A fridge. Refrigerator also counts.",
    "sec": 7,
    "reviewId": "bd623258c0da682f",
    "clues": [
     "People keep opening me, hoping the snacks have somehow improved.",
     "I have shelves and a light, but I’m not a tiny shop.",
     "I keep your milk cold behind a kitchen door."
    ]
   },
   {
    "q": "What am I?",
    "a": "A submarine. A suitable submersible also counts.",
    "sec": 7,
    "reviewId": "6f5feb02d51d2c8c",
    "clues": [
     "My passengers can travel without ever seeing the sky.",
     "A periscope can help my crew peek above the water.",
     "I’m a vessel built to travel beneath the sea."
    ]
   }
  ]
 },
 {
  "id": "closest",
  "name": "Closest Wins",
  "emoji": "🎯",
  "kind": "Think",
  "intro": "Everyone take a guess at the number and say it out loud before I reveal the answer. Whoever gets closest wins a point. A wildly confident guess is still a guess.",
  "cards": [
   {
    "q": "How many permanent teeth does an adult cat usually have?",
    "a": "Thirty teeth. Best to take the vet’s word for it.",
    "sec": 15,
    "reviewId": "fe7d85879f3da683"
   },
   {
    "q": "How many metres tall is the London Eye?",
    "a": "One hundred and thirty-five metres.",
    "sec": 15,
    "reviewId": "4f65ef36992c80d7"
   },
   {
    "q": "The record-breaking tortoise Bertie raced just under five and a half metres. How many seconds did he take, to the nearest whole second?",
    "a": "Twenty seconds. A proper shell-ebration.",
    "sec": 18,
    "reviewId": "9f83793be353b222"
   },
   {
    "q": "How many windows are there at Buckingham Palace?",
    "a": "Seven hundred and sixty. Imagine being on window-cleaning duty.",
    "sec": 15,
    "reviewId": "562d1a6afaa85cb6"
   },
   {
    "q": "How many steps do you climb on the Big Ben tower tour?",
    "a": "Three hundred and thirty-four. That’s your steps for the day sorted.",
    "sec": 15,
    "reviewId": "61a1cc68fa3012cf"
   },
   {
    "q": "How many small squares are there on an ordinary chessboard?",
    "a": "Sixty-four.",
    "sec": 18,
    "reviewId": "4d949e44b7e8c777"
   },
   {
    "q": "How many visible coloured squares are there on a standard three-by-three Rubik’s Cube?",
    "a": "Fifty-four.",
    "sec": 18,
    "reviewId": "8db67906190636b2"
   },
   {
    "q": "How many black keys are there on a full-size piano?",
    "a": "Thirty-six black keys.",
    "sec": 18,
    "reviewId": "377bb53ac7f51dad"
   },
   {
    "q": "Including its aerial, how many metres tall is the Eiffel Tower?",
    "a": "Three hundred and thirty metres.",
    "sec": 18,
    "reviewId": "a2addea9b5619d2f"
   },
   {
    "q": "What is the floor number of the Empire State Building’s Top Deck observatory?",
    "a": "One hundred and two.",
    "sec": 18,
    "reviewId": "e3ffb58afb59060d"
   },
   {
    "q": "About how many seconds does sunlight take to travel from the Sun to Earth?",
    "a": "About five hundred seconds. That is eight minutes and twenty seconds.",
    "sec": 18,
    "reviewId": "d85911a033a7d0de"
   },
   {
    "q": "About how many tonnes did an adult T. rex weigh?",
    "a": "About six tonnes. A very large dinner guest.",
    "sec": 20,
    "reviewId": "d321d5d426c705d2"
   },
   {
    "q": "How tall can a fully grown male giraffe be, in metres?",
    "a": "About five and a half metres. Upstairs windows are no trouble.",
    "sec": 20,
    "reviewId": "65fde8d0341f2967"
   },
   {
    "q": "About how many centimetres long is a giant anteater’s tongue?",
    "a": "About sixty centimetres. Quite the lick.",
    "sec": 20,
    "reviewId": "aaa279f336970c40"
   },
   {
    "q": "A museum in Canada has a real blue whale’s heart. About how many kilograms did it weigh?",
    "a": "About one hundred and eighty kilograms. Now that is a big-hearted animal.",
    "sec": 20,
    "reviewId": "86f42856cf5acd8e"
   },
   {
    "q": "About how many kilograms does a fully grown male polar bear weigh?",
    "a": "About five hundred kilograms. Best let him have the last biscuit.",
    "sec": 20,
    "reviewId": "83bc480e88102b30"
   },
   {
    "q": "About how many centimetres long is a grown-up giant panda’s tail?",
    "a": "About thirteen centimetres. A surprisingly tiny tail.",
    "sec": 20,
    "reviewId": "7e36b3ad2c91449a"
   },
   {
    "q": "About how many teeth does a great white shark have, counting all its rows?",
    "a": "About three hundred teeth. That is a lot of toothpaste.",
    "sec": 20,
    "reviewId": "f0edd7e687cfd8fa"
   },
   {
    "q": "About how many seeds are on the outside of one strawberry?",
    "a": "About two hundred seeds. A tiny fruit with a very busy coat.",
    "sec": 20,
    "reviewId": "a06d269ed06ae3db"
   },
   {
    "q": "About how many litres of milk does a dairy cow produce in one day?",
    "a": "About twenty-eight litres. Plenty for the cornflakes.",
    "sec": 20,
    "reviewId": "28473331ea32ce66"
   },
   {
    "q": "How many centimetres long is the Statue of Liberty’s nose?",
    "a": "One hundred and thirty-seven centimetres. Imagine the hankie.",
    "sec": 20,
    "reviewId": "778d157db698a215"
   },
   {
    "q": "About how many metres tall is one of London’s red double-decker buses?",
    "a": "About four point four metres. A rather tall taxi.",
    "sec": 20,
    "reviewId": "3b765f0dec489d39"
   },
   {
    "q": "How many grams does one standard UK Cadbury Creme Egg weigh?",
    "a": "Forty grams. Before somebody eats it.",
    "sec": 20,
    "reviewId": "5aed8baebae9d3da"
   },
   {
    "q": "About how many sesame seeds are on a Big Mac bun?",
    "a": "About four hundred seeds. Somebody had a very patient afternoon.",
    "sec": 20,
    "reviewId": "78d8f023a0ae5e99"
   },
   {
    "q": "In Pinkfong’s original Baby Shark Dance video, how many times do they sing the word baby?",
    "a": "Four times. It probably feels like rather more.",
    "sec": 20,
    "reviewId": "bfdef5be8656c413"
   },
   {
    "q": "In 2012, how many people squeezed into a classic Mini on the TV show This Morning?",
    "a": "Twenty-three people. No room left for the picnic.",
    "sec": 20,
    "reviewId": "021c31bb2b4d2aa9"
   },
   {
    "q": "The oldest person ever verified was Jeanne Calment. How many full years did she live?",
    "a": "One hundred and twenty-two years. That is a lot of birthday candles.",
    "sec": 20,
    "reviewId": "c0da9ccd51a179a4"
   },
   {
    "q": "About how many spines does a grown-up hedgehog have?",
    "a": "About six thousand spines.",
    "sec": 20,
    "reviewId": "054eb2b1c1391759"
   },
   {
    "q": "An elephant mum carries her baby for about how many months before it’s born?",
    "a": "About twenty-two months.",
    "sec": 20,
    "reviewId": "6292c20b9a3b020e"
   },
   {
    "q": "One ostrich egg weighs about as much as how many chicken eggs?",
    "a": "About twenty-four eggs.",
    "sec": 20,
    "reviewId": "813cb5e0ce8b43a2"
   },
   {
    "q": "How many scoops of ice cream did Dimitri Panciera balance on one cone for his 2018 record?",
    "a": "One hundred and twenty-five scoops.",
    "sec": 20,
    "reviewId": "d96e530b2d6a2f4f"
   },
   {
    "q": "Finley the golden retriever earned a record by holding how many tennis balls in his mouth at once?",
    "a": "Six balls.",
    "sec": 20,
    "reviewId": "b16238786d5bddbb"
   },
   {
    "q": "About how many tennis balls are used during one Wimbledon tournament?",
    "a": "About fifty-five thousand balls.",
    "sec": 20,
    "reviewId": "bf8ac8c316dc5c39"
   },
   {
    "q": "A record-breaking limousine is called The American Dream. About how many metres long is it?",
    "a": "About thirty point five metres.",
    "sec": 20,
    "reviewId": "1ca0e72cd08a6bb4"
   }
  ]
 },
 {
  "id": "story",
  "forFun": true,
  "name": "Pass the Story",
  "emoji": "📚",
  "kind": "Story",
  "intro": "I’ll start the story. Go round the car, adding one sentence each. When you’ve all had a go, keep it going. I’ll jump in with the last line.",
  "cards": [
   {
    "q": "A llama has just boarded a train wearing sunglasses. What happens next?",
    "a": "By the time the train pulled in, even the llama had a story to tell. The end.",
    "sec": 75,
    "reviewId": "b88426abda9304a9"
   },
   {
    "q": "You open the boot and find a tiny submarine in a puddle. What happens next?",
    "a": "They closed the boot again and agreed that some adventures were best kept between them and the puddle. The end.",
    "sec": 75,
    "reviewId": "20043d047b99ddf0"
   },
   {
    "q": "The school swimming pool turns purple just as the race starts. What happens next?",
    "a": "From then on, whenever the pool looked perfectly ordinary, everyone remembered the day it didn’t. The end.",
    "sec": 75,
    "reviewId": "5cb19d34be1600b0"
   },
   {
    "q": "A talking map has just given you the wrong directions. What happens next?",
    "a": "When they finally folded the map away, everyone agreed that getting lost had been the best part of the day. The end.",
    "sec": 75,
    "reviewId": "58e7c31f4d4d9ce8"
   },
   {
    "q": "You arrive at a hotel where every room is run by a different animal. What happens next?",
    "a": "The receptionist handed over a banana-shaped key, and nobody asked why. The end.",
    "sec": 75,
    "reviewId": "ff2444107bd1dcdf"
   },
   {
    "q": "A tiny door appears at the back of the fridge. What happens next?",
    "a": "They closed the fridge gently. The little kingdom behind the yoghurt needed its sleep. The end.",
    "sec": 75,
    "reviewId": "179b45a59578949d"
   },
   {
    "q": "The family’s satnav suddenly starts giving directions in rhyme. What happens next?",
    "a": "They reached the right address, though the satnav insisted it was a tremendous success. The end.",
    "sec": 75,
    "reviewId": "16de8c40f22b15f2"
   },
   {
    "q": "A postbox asks you to help deliver one very unusual parcel. What happens next?",
    "a": "The parcel arrived safely, and the postbox gave a small, satisfied clunk. The end.",
    "sec": 75,
    "reviewId": "201e76525b2fb455"
   },
   {
    "q": "Your suitcase begins following somebody else around the airport. What happens next?",
    "a": "They agreed to let the suitcase choose the next holiday, but not the snacks. The end.",
    "sec": 75,
    "reviewId": "ea3501f2ee45161b"
   },
   {
    "q": "You discover that the local ducks have opened a restaurant. What happens next?",
    "a": "The bill was paid in breadcrumbs, and the service was described as pleasantly quackers. The end.",
    "sec": 75,
    "reviewId": "88402f2cb47d735d"
   },
   {
    "q": "Your shadow goes on strike just before a family photograph. What happens next?",
    "a": "Everyone agreed to give their shadows a day off every now and then. The end.",
    "sec": 75,
    "reviewId": "449b960dd55270c1"
   },
   {
    "q": "The village fete’s prize marrow turns out to be a spaceship. What happens next?",
    "a": "The judges awarded it first prize for vegetables and a special mention for interplanetary travel. The end.",
    "sec": 75,
    "reviewId": "48b25e6e4a8f093f"
   },
   {
    "q": "A polite dragon knocks on the door and asks to borrow a teaspoon. What happens next?",
    "a": "The dragon returned the teaspoon, slightly warm but otherwise in excellent condition. The end.",
    "sec": 75,
    "reviewId": "4bd86eb8a27f2c37"
   },
   {
    "q": "Every time somebody says picnic, a sandwich appears. What happens next?",
    "a": "Nobody said picnic again until the garage had been cleared of sandwiches. The end.",
    "sec": 75,
    "reviewId": "35eb0d0fb91783ce"
   },
   {
    "q": "A school bus arrives with a pirate at the wheel and a parrot checking tickets. What happens next?",
    "a": "The class arrived on time, and the parrot received a sticker for excellent attendance. The end.",
    "sec": 75,
    "reviewId": "0c746211075b9ecb"
   },
   {
    "q": "You find a library book that changes its story whenever you sneeze. What happens next?",
    "a": "They returned the book carefully, with a tissue tucked inside as a bookmark. The end.",
    "sec": 75,
    "reviewId": "22d71063907afd87"
   },
   {
    "q": "A sheep has accidentally won the village talent contest. What happens next?",
    "a": "The sheep bowed, ate its certificate and announced a nationwide tour. The end.",
    "sec": 75,
    "reviewId": "74993771b35f93d6"
   },
   {
    "q": "You wake up and discover that the family car has grown enormous fluffy ears. What happens next?",
    "a": "They bought a very large hat and agreed that parking had become much more interesting. The end.",
    "sec": 75,
    "reviewId": "1f01702c25f82e0b"
   },
   {
    "q": "A mysterious lift has a button labelled somewhere surprising. What happens next?",
    "a": "They took the stairs home. They had had quite enough surprising for one afternoon. The end.",
    "sec": 75,
    "reviewId": "1d755c21da0aabf2"
   },
   {
    "q": "The beach’s sandcastles have started requesting planning permission. What happens next?",
    "a": "The tide rejected the application, but everyone agreed the drawings were lovely. The end.",
    "sec": 75,
    "reviewId": "22c32e81db221b3a"
   },
   {
    "q": "A talking welly insists it used to be famous. What happens next?",
    "a": "The welly signed one last autograph and retired to a quiet life beside the back door. The end.",
    "sec": 75,
    "reviewId": "a1702d33d736e548"
   },
   {
    "q": "A very small orchestra is rehearsing inside your lunchbox. What happens next?",
    "a": "The final note rang out just before lunchtime. The sandwiches gave a standing ovation. The end.",
    "sec": 75,
    "reviewId": "736a3b6b0b4c5bc3"
   },
   {
    "q": "The family wins a day in charge of a lighthouse. What happens next?",
    "a": "As the sun went down, the light came on and everyone felt a little taller. The end.",
    "sec": 75,
    "reviewId": "b6deeb7da35207cb"
   },
   {
    "q": "A squirrel offers you a map in exchange for a particularly good biscuit. What happens next?",
    "a": "The treasure was mostly acorns, but the adventure had been worth a biscuit. The end.",
    "sec": 75,
    "reviewId": "8de933b0b35b5f33"
   }
  ]
 },
 {
  "id": "riddles",
  "art": "adventure",
  "forFun": true,
  "name": "Riddles",
  "emoji": "🧩",
  "kind": "Think",
  "intro": "You’re all on the same team. I’ll read each riddle twice, then you’ll have thirty seconds to work it out together. Call out your guesses. I’ll reveal the answer when time’s up. Brainpower is encouraged. Mind-reading would also be handy.",
  "cards": [
   {
    "q": "I have teeth but I can’t bite. Turn me and I can open a door. What am I?",
    "a": "A key. All those teeth and it still can’t eat a biscuit.",
    "sec": 30,
    "reviewId": "ffbff8c50ce09ffb",
    "repeat": true
   },
   {
    "q": "I follow you in sunshine, copy every move, and disappear in the dark. What am I?",
    "a": "Your shadow.",
    "sec": 30,
    "reviewId": "8116c86c65868614",
    "repeat": true
   },
   {
    "q": "Put me up outside and I’ll protect you. Put me up inside and you might not be so lucky! What am I?",
    "a": "An umbrella.",
    "sec": 30,
    "reviewId": "5f15654a8df6d9ee",
    "repeat": true
   },
   {
    "q": "I help you see, but I will get shorter. I’ll grant you a wish, but my head will disappear. What am I?",
    "a": "A candle. Its flame is the head that disappears when you blow it out after making a birthday wish.",
    "sec": 30,
    "reviewId": "511a470fb168ad9d",
    "repeat": true
   },
   {
    "q": "I have a face and hands but no arms or legs. What am I?",
    "a": "A clock. A watch counts too.",
    "sec": 30,
    "reviewId": "988de3b154f0fa3e",
    "repeat": true
   },
   {
    "q": "What has a neck and a cap but no head?",
    "a": "A bottle.",
    "sec": 30,
    "reviewId": "b4909774588d2066",
    "repeat": true
   },
   {
    "q": "I come through the window and help you see, but I take up no space in the car. What am I?",
    "a": "Light.",
    "sec": 30,
    "reviewId": "852e97b088154d00",
    "repeat": true
   },
   {
    "q": "I have a space with some keys and you can enter, but I have no doors. What am I?",
    "a": "A computer keyboard.",
    "sec": 30,
    "reviewId": "2e435a93afda7395",
    "repeat": true
   },
   {
    "q": "I have hands but cannot clap, and I tell you when to leave. What am I?",
    "a": "A clock.",
    "sec": 30,
    "reviewId": "a1fffd87f86f502b",
    "repeat": true
   },
   {
    "q": "I go up and down but stay in the same place in a house. What am I?",
    "a": "A staircase.",
    "sec": 30,
    "reviewId": "ce6639c4b3153bc2",
    "repeat": true
   },
   {
    "q": "I am full of holes but can still hold water. What am I?",
    "a": "A sponge.",
    "sec": 30,
    "reviewId": "077c2374bfa2f0a6",
    "repeat": true
   },
   {
    "q": "I travel all around the world while simply sitting in the corner. What am I?",
    "a": "A postage stamp.",
    "sec": 30,
    "reviewId": "efddf2ce6a385aff",
    "repeat": true
   },
   {
    "q": "I am not a ball. You cannot throw me, but you can catch me, although it won’t feel good. What am I?",
    "a": "A cold.",
    "sec": 30,
    "reviewId": "94f8ff04f5485b1d",
    "repeat": true
   },
   {
    "q": "I am always in front of you, but you cannot see me yet. What am I?",
    "a": "The future.",
    "sec": 30,
    "reviewId": "fc3d222f63fe28a9",
    "repeat": true
   },
   {
    "q": "I become shorter as I help you write. What am I?",
    "a": "A pencil.",
    "sec": 30,
    "reviewId": "d8c9d6407fd02104",
    "repeat": true
   },
   {
    "q": "I have a head and a tail, but no body. I’m not worthless. What am I?",
    "a": "A coin.",
    "sec": 30,
    "reviewId": "866576018e09a244",
    "repeat": true
   },
   {
    "q": "The more you take away from me, the bigger I become. What am I?",
    "a": "A hole.",
    "sec": 30,
    "reviewId": "0e17e37b2857c0b1",
    "repeat": true
   },
   {
    "q": "I belong to you, but other people usually say me more than you do. What am I?",
    "a": "Your name.",
    "sec": 30,
    "reviewId": "2d150d5e5a2f38e5",
    "repeat": true
   },
   {
    "q": "I repeat what you say but never start a conversation. What am I?",
    "a": "An echo.",
    "sec": 30,
    "reviewId": "8d2fc549eb5c769f",
    "repeat": true
   },
   {
    "q": "You can break me just by speaking. What am I?",
    "a": "Silence.",
    "sec": 30,
    "reviewId": "f445dbc51ae8d526",
    "repeat": true
   },
   {
    "q": "I can be cracked, told or played, and I might make you laugh. What am I?",
    "a": "A joke.",
    "sec": 30,
    "reviewId": "7d16813d495d1fee",
    "repeat": true
   },
   {
    "q": "What has thirteen hearts, but no lungs or stomach?",
    "a": "A standard pack of playing cards. It has thirteen cards in the hearts suit.",
    "sec": 30,
    "reviewId": "7e39a7a820f5e631",
    "repeat": true
   },
   {
    "q": "On rainy journeys I wave at everyone, but nobody waves back. I keep cleaning the same window, and somehow the job is never finished. What am I?",
    "a": "A windscreen wiper.",
    "sec": 30,
    "reviewId": "47b2600f7d3d79f3",
    "repeat": true
   },
   {
    "q": "I start small, hard and quiet. Warm me up and I make a fuss, turn myself inside out, and take up far more room. What am I?",
    "a": "Popcorn.",
    "sec": 30,
    "reviewId": "464b9dfe0c06d701",
    "repeat": true
   },
   {
    "q": "I might carry a patch of sky or half a tiger’s nose. I only belong in one place, and my neighbours have to fit around me. What am I?",
    "a": "A jigsaw piece.",
    "sec": 30,
    "reviewId": "4d436adeb6f5247f",
    "repeat": true
   },
   {
    "q": "I have two rows of neighbours facing each other. Pull my little train between them and they all hold hands. Send it back and they let go. What am I?",
    "a": "A zip.",
    "sec": 30,
    "reviewId": "86b48d2e5862529c",
    "repeat": true
   },
   {
    "q": "I wait in a roll until it’s time to wrap presents. You pull me away from myself, then trust me to keep everything else together. What am I?",
    "a": "Sticky tape.",
    "sec": 30,
    "reviewId": "6ed006f6dee23807",
    "repeat": true
   },
   {
    "q": "I borrow my nose from your dinner and my scarf from your wardrobe. Everyone wants to meet me when it’s freezing, but nobody invites me inside. What am I?",
    "a": "A snowman.",
    "sec": 30,
    "reviewId": "613d584661d2e2fd",
    "repeat": true
   }
  ]
 },
 {
  "id": "finale",
  "name": "The Final Connection",
  "emoji": "🏁",
  "kind": "Finale",
  "intro": "I’ll give you four clues, about five seconds apart. What links all four? Shout your guess, then tell me who got it first.",
  "cards": [
   {
    "q": "What connects these four clues?",
    "a": "A swimming pool.",
    "sec": 5,
    "reviewId": "8b9b798fb2687050",
    "clues": [
     "Whistle",
     "Goggles",
     "Lanes",
     "Chlorine"
    ]
   },
   {
    "q": "What connects these four clues?",
    "a": "Camping.",
    "sec": 5,
    "reviewId": "72e94669a250951d",
    "clues": [
     "Torch",
     "Tent",
     "Marshmallows",
     "Sleeping bag"
    ]
   },
   {
    "q": "What connects these four clues?",
    "a": "A castle.",
    "sec": 5,
    "reviewId": "6cd4069df4718655",
    "clues": [
     "Turret",
     "Moat",
     "Drawbridge",
     "Battlements"
    ]
   },
   {
    "q": "What connects these four clues?",
    "a": "Ice cream.",
    "sec": 5,
    "reviewId": "80b1cad94b857061",
    "clues": [
     "Scoop",
     "Cone",
     "Vanilla",
     "Flake"
    ]
   },
   {
    "q": "What connects these four clues?",
    "a": "A day at the beach.",
    "sec": 5,
    "reviewId": "5fe27b4f630816ea",
    "clues": [
     "Shell",
     "Bucket",
     "Sandcastle",
     "Lifeguard"
    ]
   },
   {
    "q": "What connects these four clues?",
    "a": "Pizza.",
    "sec": 5,
    "reviewId": "85e70983bfc46fbb",
    "clues": [
     "Dough",
     "Mozzarella",
     "Slices",
     "Crust"
    ]
   },
   {
    "q": "What connects these four clues?",
    "a": "A school bag.",
    "sec": 5,
    "reviewId": "8f891f0c155a6309",
    "clues": [
     "Zips",
     "Straps",
     "Pencil case",
     "Homework"
    ]
   },
   {
    "q": "What connects these four clues?",
    "a": "A birthday party.",
    "sec": 5,
    "reviewId": "739d2f1214adbf0e",
    "clues": [
     "Invitations",
     "Candles",
     "Presents",
     "Cake"
    ]
   },
   {
    "q": "What connects these four clues?",
    "a": "A railway station.",
    "sec": 5,
    "reviewId": "0d50ad3325cc4229",
    "clues": [
     "Timetable",
     "Platform",
     "Tickets",
     "Trains"
    ]
   },
   {
    "q": "What connects these four clues?",
    "a": "A library.",
    "sec": 5,
    "reviewId": "95004af168c8ff7d",
    "clues": [
     "A date you must remember",
     "Quiet voices",
     "Someone else had it last week",
     "Take a story home, then bring it back"
    ]
   },
   {
    "q": "What connects these four clues?",
    "a": "A dentist.",
    "sec": 5,
    "reviewId": "90f78ff640e47f25",
    "clues": [
     "Chair",
     "Mirror",
     "Check-up",
     "Teeth"
    ]
   },
   {
    "q": "What connects these four clues?",
    "a": "A picnic.",
    "sec": 5,
    "reviewId": "d110bb000dfcc3b1",
    "clues": [
     "Blanket",
     "Basket",
     "Outdoors",
     "Sandwiches"
    ]
   },
   {
    "q": "What connects these four clues?",
    "a": "A swimming lesson.",
    "sec": 5,
    "reviewId": "cb090c2d88d68362",
    "clues": [
     "Changing rooms",
     "Float",
     "Instructor",
     "Swimming pool"
    ]
   },
   {
    "q": "What connects these four clues?",
    "a": "A football match.",
    "sec": 5,
    "reviewId": "b72486d63237f3cd",
    "clues": [
     "Studded boots",
     "A half-time team talk",
     "Dribbling with your feet",
     "A goalkeeper facing a penalty"
    ]
   },
   {
    "q": "What connects these four clues?",
    "a": "A garden.",
    "sec": 5,
    "reviewId": "15f052abfa4942f2",
    "clues": [
     "Soil",
     "Watering can",
     "Plants",
     "Flower beds"
    ]
   },
   {
    "q": "What connects these four clues?",
    "a": "A kitchen.",
    "sec": 5,
    "reviewId": "329ec7159a00c417",
    "clues": [
     "Sink",
     "Oven",
     "Fridge",
     "Cooking"
    ]
   },
   {
    "q": "What connects these four clues?",
    "a": "A post office.",
    "sec": 5,
    "reviewId": "e041196bf32d746e",
    "clues": [
     "Parcels",
     "Scales",
     "Stamps",
     "Letters"
    ]
   },
   {
    "q": "What connects these four clues?",
    "a": "A fire engine.",
    "sec": 5,
    "reviewId": "4a1aeabf574d6d44",
    "clues": [
     "Hose",
     "Ladder",
     "Blue lights",
     "Firefighters"
    ]
   },
   {
    "q": "What connects these four clues?",
    "a": "A bicycle.",
    "sec": 5,
    "reviewId": "85a83a30c4e1ba0c",
    "clues": [
     "Spokes",
     "Saddle",
     "Pedals",
     "Handlebars"
    ]
   },
   {
    "q": "What connects these four clues?",
    "a": "A music concert.",
    "sec": 5,
    "reviewId": "c148c254c9c5724c",
    "clues": [
     "Stage",
     "Audience",
     "Applause",
     "Musicians"
    ]
   },
   {
    "q": "What connects these four clues?",
    "a": "A toy shop.",
    "sec": 5,
    "reviewId": "be546a5414c8ba2e",
    "clues": [
     "Shelves",
     "Puzzles",
     "Teddy bears",
     "Toys"
    ]
   },
   {
    "q": "What connects these four clues?",
    "a": "A farm.",
    "sec": 5,
    "reviewId": "3fd80b976b54b7c5",
    "clues": [
     "An early start",
     "Muddy wellies",
     "Collecting eggs for breakfast",
     "A tractor crossing a field"
    ]
   },
   {
    "q": "What connects these four clues?",
    "a": "A journey by aeroplane.",
    "sec": 5,
    "reviewId": "a9bee4746098d62c",
    "clues": [
     "Passport",
     "Boarding pass",
     "Runway",
     "Take-off"
    ]
   },
   {
    "q": "What connects these four clues?",
    "a": "A treasure hunt.",
    "sec": 5,
    "reviewId": "84f0b3a89e5cd416",
    "clues": [
     "Map",
     "Clues",
     "Searching",
     "Hidden prize"
    ]
   },
   {
    "q": "What connects these four clues?",
    "a": "Making a snowman.",
    "sec": 5,
    "reviewId": "32f074ff48b262e8",
    "clues": [
     "An old scarf",
     "A nose from the vegetable drawer",
     "Growing in the garden without any seeds",
     "Melting away when the weather warms up"
    ]
   },
   {
    "q": "What connects these four clues?",
    "a": "The tooth fairy.",
    "sec": 5,
    "reviewId": "98778bc9fd5edaf4",
    "clues": [
     "A tiny gap",
     "A secret night-time visitor",
     "A pillow hiding a surprise",
     "A lost tooth traded for a coin"
    ]
   },
   {
    "q": "What connects these four clues?",
    "a": "Pirates.",
    "sec": 5,
    "reviewId": "f70ba5d6c91351b4",
    "clues": [
     "A wooden leg",
     "A noisy parrot",
     "A skull on a flag",
     "A captain hunting treasure at sea"
    ]
   },
   {
    "q": "What connects these four clues?",
    "a": "A washing machine.",
    "sec": 5,
    "reviewId": "67bd6059d1955abd",
    "clues": [
     "Missing socks",
     "A round window",
     "A very dizzy T-shirt",
     "Your muddy kit coming out clean"
    ]
   },
   {
    "q": "What connects these four clues?",
    "a": "A rollercoaster.",
    "sec": 5,
    "reviewId": "b87891567ba33997",
    "clues": [
     "A very long queue",
     "Hands in the air",
     "Screams that end in laughter",
     "Your carriage racing down a steep track"
    ]
   },
   {
    "q": "What connects these four clues?",
    "a": "A magic show.",
    "sec": 5,
    "reviewId": "d794f99df1ecbc70",
    "clues": [
     "A suspiciously roomy hat",
     "Someone checking up your sleeve",
     "A rabbit making an entrance",
     "An audience still wondering how you did it"
    ]
   },
   {
    "q": "What connects these four clues?",
    "a": "Making pancakes.",
    "sec": 5,
    "reviewId": "de8a9b2ee8ed1d8d",
    "clues": [
     "A ceiling that might need cleaning",
     "A squeeze of lemon",
     "A brave flick of the frying pan",
     "Breakfast doing a somersault"
    ]
   },
   {
    "q": "What connects these four clues?",
    "a": "A spacewalk.",
    "sec": 5,
    "reviewId": "7c1990b421fffcfe",
    "clues": [
     "A very expensive outfit",
     "A safety line",
     "Earth far below your boots",
     "Floating outside a spacecraft"
    ]
   },
   {
    "q": "What connects these four clues?",
    "a": "Walking a dog.",
    "sec": 5,
    "reviewId": "810399ed49da8fa5",
    "clues": [
     "An exciting lamp-post",
     "A pocket full of bags",
     "A lead suddenly going tight",
     "Four paws deciding where you go"
    ]
   },
   {
    "q": "What connects these four clues?",
    "a": "A dragon.",
    "sec": 5,
    "reviewId": "7126ef9bdd6ec112",
    "clues": [
     "A very nervous knight",
     "Scales that aren’t for weighing",
     "A cave full of gold",
     "A sneeze that could toast your sandwiches"
    ]
   },
   {
    "q": "What connects these four clues?",
    "a": "A pillow fight.",
    "sec": 5,
    "reviewId": "eed82127251b4124",
    "clues": [
     "A broken bedtime truce",
     "A very soft weapon",
     "Feathers in the air",
     "A duvet used as a shield"
    ]
   }
  ]
 }
];
const DECK = new Map(GAMES.map(game => [game.id,game]));
function shuffle(items, random = Math.random) {
 const result = [...items];
 for (let i=result.length-1;i>0;i--) {
  const swap = Math.floor(random()*(i+1));
  [result[i],result[swap]]=[result[swap],result[i]];
 }
 return result;
}
function plannedRoundCount(minutes) {
 return Math.max(2, Math.min(36, Math.round(minutes/3.75)));
}
function prepareShow(mode,selected,minutes) {
 if (mode === "single") return selected.slice(0,1).map(id=>DECK.get(id)).filter(Boolean);
 if (mode === "playlist") return selected.map(id=>DECK.get(id)).filter(Boolean);
 const roundCount = plannedRoundCount(minutes);
 const featured = shuffle(["noise","animal"]).slice(0,1);
 const pool = GAMES.map(g=>g.id).filter(id=>id!=="finale" && id!=="spotter" && !featured.includes(id));
 const ids = [...featured,...shuffle(pool)];
 while (ids.length < roundCount-1) ids.push(...shuffle(pool));
 return ["spotter",...ids.slice(0,roundCount-1),"finale"].map(id=>DECK.get(id));
}
if (typeof module !== "undefined") module.exports = {GAMES,DECK,shuffle,prepareShow};
