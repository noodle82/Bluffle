"use strict";
const card = (q,a="",sec=12,extra={}) => ({q,a,sec,...extra});
const riddle = (question, answer) => card(question,answer,30,{repeat:true});
const three = (q,a) => card("Name three "+q+".",a,10);
const triviaBank = {
 little: [
  ["How many legs does a dog have?", "Four."],
  ["What colour do you get when you mix red and white paint?", "Pink."],
  ["Which animal says moo?", "A cow."],
  ["What shape has three sides?", "A triangle."],
  ["What fruit is yellow and has a peel?", "A banana."],
  ["What is the name of the snowman in Frozen?", "Olaf."],
  ["How many fingers are on one hand, including the thumb?", "Five."],
  ["Which farm bird usually goes quack?", "A duck."],
  ["What do bees make that you can eat?", "Honey."],
  ["What is ten plus two?", "Twelve."],
  ["Who lost a glass slipper at a ball?", "Cinderella."],
  ["What falls from clouds as little drops of water?", "Rain."]
 ],
 junior: [
  ["How many colours are usually named in a rainbow?", "Seven."],
  ["How many sides does an octagon have?", "Eight."],
  ["What is the biggest planet in our solar system?", "Jupiter."],
  ["How many legs does a spider have?", "Eight."],
  ["What is six times seven?", "Forty-two."],
  ["What does a caterpillar turn into after its chrysalis stage?", "A butterfly."],
  ["In which sport do you do a tumble turn in the pool?", "Swimming."],
  ["In The Lion King, what is the name of the young lion?", "Simba."],
  ["How many players are in a football team on the pitch at kick-off?", "Eleven."],
  ["What is the largest animal in the world?", "The blue whale."],
  ["What is a baby kangaroo called?", "A joey."],
  ["What is the capital of France?", "Paris."]
 ],
 tween: [
  ["What is the largest ocean on Earth?", "The Pacific Ocean."],
  ["How many degrees are in a right angle?", "Ninety."],
  ["Which planet is famous for its bright rings?", "Saturn."],
  ["What is the name of the process plants use to make food from sunlight?", "Photosynthesis."],
  ["Which continent is Japan in?", "Asia."],
  ["What is the name of the school Harry Potter attends?", "Hogwarts."],
  ["What number does the Roman numeral L represent?", "Fifty."],
  ["Which organ pumps blood around your body?", "The heart."],
  ["What type of angle is larger than a right angle but smaller than a straight angle?", "An obtuse angle."],
  ["Which river runs through London?", "The Thames."],
  ["What is the freezing point of water in degrees Celsius?", "Zero."],
  ["Which gas do humans need to breathe to survive?", "Oxygen."]
 ],
 teen: [
  ["What is the capital of Canada?", "Ottawa."],
  ["What is the chemical symbol for iron?", "F E."],
  ["Who wrote Romeo and Juliet?", "William Shakespeare."],
  ["What is the square root of one hundred and forty-four?", "Twelve."],
  ["Which planet takes the shortest time to orbit the Sun?", "Mercury."],
  ["Which country is the city of Dubrovnik in?", "Croatia."],
  ["What is the only even prime number?", "Two."],
  ["In music, how many semitones are in an octave?", "Twelve."],
  ["What is the name for an animal that eats both plants and other animals?", "An omnivore."],
  ["What is the name of the hobbit who finds the One Ring in The Hobbit?", "Bilbo Baggins."],
  ["Which scale measures how acidic or alkaline a solution is?", "The pH scale."],
  ["What is the name of the sea between Britain and Norway?", "The North Sea."]
 ],
 adult: [
  ["What is the capital of Mongolia?", "Ulaanbaatar."],
  ["What is the chemical symbol for tungsten?", "W."],
  ["Who wrote Pride and Prejudice?", "Jane Austen."],
  ["Which instrument measures atmospheric pressure?", "A barometer."],
  ["What is the capital of New Zealand?", "Wellington."],
  ["Which Italian city is the setting for most of Romeo and Juliet?", "Verona."],
  ["In which year did the Berlin Wall fall?", "Nineteen eighty-nine."],
  ["Who painted The Persistence of Memory, famous for its melting clocks?", "Salvador Dalí."],
  ["What is the smallest bone in the human body?", "The stapes."],
  ["Which country gave the Statue of Liberty to the United States?", "France."],
  ["In the name of the band ABBA, what are the four letters taken from?", "The first names of the four members."],
  ["What is the only mammal capable of sustained powered flight?", "A bat."]
 ]
};
function triviaLevel(age) {
 if(age===undefined)return "tween";
 if(age<7)return "little";
 if(age<10)return "junior";
 if(age<13)return "tween";
 if(age<18)return "teen";
 return "adult";
}
function triviaCards(level) {
 return triviaBank[level].map(([question,answer])=>card(question,answer,15));
}
const GAMES = [
 {id:"noise",name:"Guess That Noise",emoji:"🎧",kind:"Listen",intro:"Ears on. You’ll hear each sound twice. It could be an everyday noise or a musical instrument. Shout what made it. Wild guesses are positively encouraged.",cards:[
 card("What made that noise?","A bicycle bell.",8,{sound:"bell"}),card("What made that noise?","A train horn.",8,{sound:"train"}),card("Name this sound.","A knock at the door.",8,{sound:"knock"}),card("What made that noise?","An old telephone ringing.",8,{sound:"phone"}),card("Name that noise.","A ticking clock.",8,{sound:"tick"}),
 card("Which instrument is this?","A trumpet.",8,{sound:"trumpet",instrument:true}),
 card("Name this instrument.","A flute.",8,{sound:"flute",instrument:true}),
 card("Which instrument can you hear?","Drums. That’s a drum kit.",8,{sound:"drums",instrument:true})]},
 {id:"animal",name:"Guess the Animal",emoji:"🦆",kind:"Listen",intro:"You’ll hear an animal twice. Shout its name when you know it. After the answer, tell me who got it first.",cards:[
 card("Which animal is it?","An owl.",8,{sound:"owl"}),card("Which animal is it?","A frog. Several, in fact.",8,{sound:"frog"}),card("Which animal is it?","A dog.",8,{sound:"dog"}),card("Which animal is it?","A cat.",8,{sound:"cat"})]},
 {id:"defend",name:"Defend the Ridiculous",emoji:"👑",kind:"Comedy",intro:"Everyone gets one turn in a random order. I’ll give you a ridiculous idea to defend. After the last argument, the car votes for the most convincing speaker. They get one point.",cards:[
 card("Penguins should run the country.","",28),
 card("Schools should serve pudding before lunch.","",28),
 card("Sleeping should be an Olympic sport.","",28),
 card("Every supermarket needs a waterslide.","",28),
 card("Dogs should be allowed to choose what’s for dinner.","",28),
 card("Every day should have a second breakfast.","",28),
 card("Dinosaurs would make excellent babysitters.","",28),
 card("The school bell should be a duck that quacks.","",28),
 card("Everyone should wear pyjamas to weddings.","",28),
 card("Every car should come with its own ice cream machine.","",28),
 card("Spaghetti should be eaten with a spoon.","",28),
 card("The person in the back seat should choose the route.","",28)]},
 {id:"memory",name:"Dad Took Us on a Scenic Route",emoji:"🚗",kind:"Memory",intro:"Go round the car. Start your turn with ‘Dad took us on a scenic route and we saw…’ Say everything we’ve seen so far, in order, then add one more thing. The longest list remembered correctly wins a point.",cards:[
 card("Dad took us on a scenic route and we saw a cow in wellies. Your turn.","Who remembered the longest list?",60),
 card("Dad took us on a scenic route and we saw a duck on a bicycle. Your turn.","Who remembered the longest list?",60),
 card("Dad took us on a scenic route and we saw an ice cream van. Your turn.","Who remembered the longest list?",60)]},
 {id:"shout",name:"First to Shout",emoji:"⚡",kind:"Quick fire",intro:"First correct answer wins. Think fast, shout clearly, and remember that penguin only starts with P once.",cards:[
 card("Name an animal beginning with P.","Penguin, panda or platypus.",7),card("Name an animal with no tail.","A gorilla or a jellyfish.",7),card("Name something you can eat with one hand.","A banana, a sandwich or an ice lolly.",7),card("Name an animal with eight legs.","A spider or an octopus.",7),card("Name a food that’s also a colour.","Orange or peach.",7),card("Name something beginning with S that you could take swimming.","Swim cap, snorkel or sandals.",7),card("Name something that melts.","Ice, chocolate or butter.",7),card("Name a country beginning with B.","Brazil, Belgium or Botswana.",7),card("Name something yellow you can eat.","Banana, sweetcorn or a lemon.",7),card("Name something that lights up without a plug.","A candle, glow stick or firefly.",7)]},
 {id:"trivia",name:"Trivia",emoji:"💡",kind:"Think",intro:"I’ll call on one player at a time. Each of you gets a question picked for your age and fifteen seconds to answer.",cards:[]},
 {id:"threes",name:"Threes",emoji:"⏱️",kind:"Quick fire",intro:"One player at a time. I’ll say your name, then give you ten seconds to name three things. The rest of the car decides if you got them.",cards:[
 three("films with animals in them","Finding Nemo, Babe and Paddington."),
 three("types of sausage","Cumberland, Lincolnshire and chorizo."),
 three("things you’d take to the beach","A towel, a bucket and sun cream."),
 three("animals with stripes","A tiger, a zebra and a clownfish."),
 three("pizza toppings","Mushrooms, pepperoni and pineapple."),
 three("things that bounce","A tennis ball, a basketball and a space hopper."),
 three("things you might find at a swimming pool","A lane rope, a lifeguard and a kickboard."),
 three("things with wheels","A bicycle, a bus and a wheelbarrow."),
 three("things that come in pairs","Socks, shoes and gloves."),
 three("vegetables you can eat raw","Carrots, peppers and celery."),
 three("jobs that use a uniform","Firefighter, pilot and paramedic."),
 three("things you might put on toast","Butter, jam and beans."),
 three("sports where you hold a racket or bat","Tennis, badminton and table tennis."),
 three("things that make a loud noise","A vacuum cleaner, thunder and a drum."),
 three("animals you might see on a farm","A cow, a sheep and a chicken."),
 three("types of biscuit","Digestive, custard cream and bourbon."),
 three("things that are red","A postbox, a strawberry and a stop sign."),
 three("things you can do in the rain","Splash in puddles, dance and walk the dog."),
 three("things you’d find in a pencil case","A pencil, a rubber and a ruler."),
 three("things that fly without wings","A kite, a balloon and a rocket."),
 three("things you might do on holiday","Go swimming, eat ice cream and take photos."),
 three("things that can melt","Ice, chocolate and butter."),
 three("animals with long ears","A rabbit, a donkey and a hare."),
 three("types of pasta","Penne, spaghetti and fusilli."),
 three("things you can open","A door, a bottle and a book."),
 three("flavours of ice cream","Vanilla, chocolate and mint choc chip."),
 three("things you can hear in the countryside","Birdsong, a tractor and a sheep."),
 three("things you can eat with a spoon","Yoghurt, soup and porridge."),
 three("things you might see at a funfair","A Ferris wheel, dodgems and candyfloss."),
 three("things you can fold","A towel, a map and a piece of paper.")]},
 {id:"debate",forFun:true,name:"Would You Rather?",emoji:"🤔",kind:"Comedy",intro:"Pick a side and tell us why. The rules of logic may be taking the scenic route today.",cards:[
 card("Would you rather have a pet elephant the size of a hamster, or a hamster the size of an elephant?","Well, that’s settled. Or at least it’s settled until the next petrol station.",30),card("Would you rather be able to talk to ducks or make biscuits appear whenever you clap?","Which power would you use first?",30),card("Would you rather go to school on a dragon or to the shops in a submarine?","If you chose the dragon, I hope you’ve got a good helmet.",30),card("Would you rather live in a treehouse with a lift, or a castle with a slide?","Either way, that’s the stairs sorted.",30),card("Would you rather eat a chocolate-flavoured onion or an onion-flavoured chocolate?","I’ll be sticking with a plain chocolate button, thanks.",30),card("Would you rather have a talking car or a dog that can drive?","If the dog can drive, it can definitely take the scenic route.",30)]},
 {id:"wrong",forFun:true,name:"Wrong Answers Only",emoji:"🤪",kind:"Comedy",intro:"I’ll ask a question. Give me the funniest wrong answer you can think of. Being right will get you absolutely nowhere.",cards:[
 card("Why do we have eyebrows?","So your eyes have somewhere to park.",22),card("Why do ducks have webbed feet?","So they can finish their homework on the internet.",22),card("Why do cars have headlights?","So they can read bedtime stories to bicycles.",22),card("Why does toast pop up?","Because it’s late for work.",22),card("Why is the sea salty?","Because nobody invited it to the pool party.",22),card("Why do dogs chase their tails?","They think it’s the queue for lunch.",22)]},
 {id:"spotter",name:"Spotter Challenge",emoji:"👀",kind:"Spot it",parallel:true,intro:"Keep looking for the target. The first person to spot it gets five points, then I’ll give you something new to look for.",cards:[card("Keep an eye out for the target.")]},
 {id:"tennis",name:"Category Tennis",emoji:"🎾",kind:"Quick fire",intro:"I’ll give you a category, like fruit, and name who starts. Go round the car in the same order. Say one new answer, like apple, then it’s straight onto the next person. No repeats. At a surprise moment I’ll call game, set and match. Whoever’s turn it is right then is out, and everyone else gets a point. So don’t get stuck holding the banana.",cards:[
 card("Ice cream flavours.","Time. Who stayed in longest?",30),card("Things you find at a swimming pool.","Game, set and match.",30),card("Animals you might see on a farm.","Game, set and match.",30),card("Foods you can eat cold.","Game, set and match.",30),card("Things that can fly.","Game, set and match.",30),card("Sports with a ball.","Game, set and match.",30)]},
 {id:"match",name:"Match the Car",emoji:"🤝",kind:"Shout together",intro:"I’ll give you a category. Think of one answer and keep it secret until I count to three. On three, all shout together. Everyone whose answer matches at least one other person gets a point. So if three of you say chips, all three score.",cards:[
 card("Think of something yellow.","Hands up if you matched!",5,{together:true}),card("Think of an ice cream flavour.","Who was thinking alike?",5,{together:true}),card("Think of a zoo animal.","Did anyone match?",5,{together:true}),card("Think of something you’d put in a packed lunch.","Did you match anybody?",5,{together:true}),card("Think of something you'd find in a swimming pool.","Who did you match?",5,{together:true}),card("Think of a topping for a jacket potato.","Who said the same thing?",5,{together:true})]},
 {id:"clues",name:"The Last Clue",emoji:"🔎",kind:"Mystery",intro:"I’ll give you up to three clues. Shout your guess when you think you know. Whoever gets it first wins a point.",cards:[
 card("What animal am I?","A platypus.",7,{clues:["I spend a lot of time in the water.","I have a bill like a duck’s.","I am a mammal that lays eggs."]}),card("What am I?","A piano.",7,{clues:["I’m usually bigger than a suitcase.","I have strings hidden inside me.","I have black and white keys."]}),card("What animal am I?","An octopus.",7,{clues:["I can squeeze through very small spaces.","I have three hearts.","I have eight arms."]}),card("What am I?","A rainbow.",7,{clues:["You can see me but you can’t touch me.","I need sunlight and water.","You can sometimes see seven colours in me."]}),card("What animal am I?","A fox.",7,{clues:["I often come out after dark.","I have a bushy tail.","My coat is usually reddish and I’m related to dogs."]}),card("What am I?","A zip.",7,{clues:["I can go up or down.","I have teeth but I can’t bite.","I’m often the last thing you close on a suitcase."]})]},
 {id:"closest",name:"Closest Wins",emoji:"🎯",kind:"Think",intro:"Everyone take a guess at the number and say it out loud before I reveal the answer. Whoever gets closest wins a point. A wildly confident guess is still a guess.",cards:[
 card("How many permanent teeth does an adult cat usually have?","Thirty teeth. Best to take the vet’s word for it.",15),
 card("How many metres tall is the London Eye?","One hundred and thirty-five metres.",15),
 card("The record-breaking tortoise Bertie raced just under five and a half metres. How many seconds did he take, to the nearest whole second?","Twenty seconds. A proper shell-ebration.",18),
 card("How many windows are there at Buckingham Palace?","Seven hundred and sixty. Imagine being on window-cleaning duty.",15),
 card("How many steps do you climb on the Big Ben tower tour?","Three hundred and thirty-four. That’s your steps for the day sorted.",15),
 card("To the nearest metre, how long is the Natural History Museum’s blue whale skeleton?","Twenty-five metres. Good luck fitting that in the boot.",17)]},
 {id:"story",forFun:true,name:"Pass the Story",emoji:"📚",kind:"Story",intro:"I’ll start the story. Go round the car, adding one sentence each. When you’ve all had a go, keep it going. I’ll jump in with the last line.",cards:[
 card("A llama has just boarded a train wearing sunglasses. What happens next?","By the time the train pulled in, even the llama had a story to tell. The end.",75),
 card("You open the boot and find a tiny submarine in a puddle. What happens next?","They closed the boot again and agreed that some adventures were best kept between them and the puddle. The end.",75),
 card("The school swimming pool turns purple just as the race starts. What happens next?","From then on, whenever the pool looked perfectly ordinary, everyone remembered the day it didn’t. The end.",75),
 card("A talking map has just given you the wrong directions. What happens next?","When they finally folded the map away, everyone agreed that getting lost had been the best part of the day. The end.",75)]},
 {id:"riddles",art:"adventure",forFun:true,name:"Riddles",emoji:"🧩",kind:"Think",intro:"You’re all on the same team. I’ll read each riddle twice, then you’ll have thirty seconds to work it out together. Call out your guesses. I’ll reveal the answer when time’s up. Brainpower is encouraged. Mind-reading would also be handy.",cards:[
 riddle("I have teeth but I can’t bite. Turn me and I can open a door. What am I?","A key. All those teeth and it still can’t eat a biscuit."),
 riddle("I follow you in sunshine, copy every move, and disappear in the dark. What am I?","Your shadow."),
 riddle("Shout in a tunnel and I’ll say exactly what you said. What am I?","An echo. An echo. Sorry, couldn’t resist."),
 riddle("I go up when the rain comes down. Fold me away when the sun comes out. What am I?","An umbrella."),
 riddle("I’m made of wax and have a wick. The longer I burn, the shorter I get. What am I?","A candle."),
 riddle("I have a face and hands but no arms or legs. What am I?","A clock. A watch counts too."),
 riddle("What gets wetter the more it dries?","A towel."),
 riddle("What has a neck and a cap but no head?","A bottle."),
 riddle("I come through the window and help you see, but I take up no space in the car. What am I?","Light."),
 riddle("I have keys, a space, and an enter key, but no doors. What am I?","A keyboard.") ]},
 {id:"finale",name:"The Final Connection",emoji:"🏁",kind:"Finale",intro:"I’ll give you four clues, about five seconds apart. What links all four? Shout your guess, then tell me who got it first.",cards:[
 card("What connects these four clues?","A swimming pool.",5,{clues:["Whistle","Goggles","Lanes","Chlorine"]}),
 card("What connects these four clues?","Camping.",5,{clues:["Torch","Tent","Marshmallows","Sleeping bag"]}),
 card("What connects these four clues?","A castle.",5,{clues:["Turret","Moat","Drawbridge","Battlements"]}),
 card("What connects these four clues?","Ice cream.",5,{clues:["Scoop","Cone","Vanilla","Flake"]}),
 card("What connects these four clues?","A day at the beach.",5,{clues:["Shell","Bucket","Sandcastle","Lifeguard"]})]}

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
