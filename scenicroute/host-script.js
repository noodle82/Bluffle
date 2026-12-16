"use strict";
// Performance direction: a warm British female companion, smiling rather than shouting.
// One small joke at a transition; instructions and listening prompts stay clear.
const HOST_SCRIPT = {
 welcome:[
  "Welcome to Scenic Route. Seatbelts on, imaginations out. I’ll do the hosting; you lot provide the questionable answers.",
  "Hello, travelling companions. I’ve packed the games. Someone else was in charge of snacks, so I accept no responsibility for the raisins.",
  "Right, we’re off. A whole car full of brains, and only one of us has to remember the junction. Let’s play.",
  "Welcome aboard. Wherever we’re going, we’re taking the interesting way. Points for good answers; absolutely none for asking if we’re there yet."
 ],
 next:["A small diversion. Let’s play ","Next stop: ","Right, a change of scenery. Time for ","Coming round the bend: ","Let’s give a different bit of your brain a turn. Here’s "],
 bridge:["Right, fresh question. Fresh confidence.","Let’s see what’s round the next bend.","Another one. You’re allowed to look thoughtful.","New question. The snacks can wait.","Here comes your next little detour.","Ready? Excellent. I was going to ask anyway."],
 last:["Last one this round. Make it a good guess.","One more before we change lanes.","Final question of this round. There’s still time for a comeback."],
 repeat:["One more listen. Ears ready.","Here it comes again. The sound hasn’t changed; perhaps your theory has.","Let’s hear that once more."],
 success:["Nicely done. That deserves a small, seated celebration.","Excellent work. Keep that brain; it’s clearly useful.","A lovely answer. Very economical use of a car journey.","Well played. The imaginary crowd goes mildly wild.","That’s the sort of thinking we brought you for.","Good work. I’ll tell the satnav we’ve made progress."],
 noPoint:["No point that time. Clean slate, next question.","We’ll park that one and move on.","A point has escaped into the countryside. Never mind; plenty more ahead.","No score. The comeback starts whenever you like."],
 preview:["Hello, I’m your Scenic Route host. I’ll explain the games, keep the points, and gently encourage some spectacular guesses. You just bring your favourite people. And snacks. I cannot stress the snacks enough."],
 finish:["We’ve reached the finish line. I’ve checked the scores; please save all appeals for the next lay-by.","Time for the results. The trophy is imaginary. The look on the winner’s face, I’m afraid, will be quite real.","Right, final standings. A magnificent journey through facts, guesses, and things somebody was absolutely certain about."],
 goodbye:["Thanks for taking the scenic route. Same crew on the way back?","That’s our trip. Take your points, take your rubbish, and leave the questions with me.","We’ve arrived with more points than we left with. A very successful use of the long way round."],
 checkpoints:[
  "A quick passenger survey. Which animal would be the worst at giving directions? I’m ruling out the homing pigeon. Unfair advantage.",
  "A small pause to appreciate the view. If the view is the back of a lorry, imagine a particularly majestic lorry.",
  "Snack inspection. Please check that the person who said they weren’t hungry hasn’t eaten everyone’s crisps.",
  "Message from the satnav: continue having a lovely time. At the next opportunity, make a reasonable guess."
 ]
};
const HOST_RULES={
 noise:"Ears on. I’ll play a sound twice, then you tell the car what made it. First correct answer gets the point. At the beep, one person tells me the winner’s name. Musical instruments are allowed to sneak in. They’re very good at making a noise.",
 animal:"We’re taking a small detour through the animal kingdom. You’ll hear each animal twice. Name the animal, then tell me who got there first. Human impressions are welcome, but earn absolutely nothing.",
 defend:"Everyone gets one gloriously ridiculous idea to defend. I’ll call you up in a random order. Make your best case, then the car votes after the last speaker. One point for the most convincing argument. Confidence is useful. Evidence is entirely optional.",
 memory:"We’re building a very peculiar sightseeing list. Start with: Dad took us on a scenic route and we saw. Each person repeats the whole list in order, then adds one thing. The longest correct list wins. Try not to bring a second elephant; the boot’s already full.",
 shout:"First to Shout. I’ll give you a quick question. First sensible answer wins the point. At the beep, tell me who got it. Loudest and correct are, regrettably, different things.",
 trivia:"Time for Trivia. I’ll name one player and ask a question picked for their age. You get fifteen seconds. Then the car tells me yes or no: did you get it right? The rest of you may practise looking as though you knew it all along.",
 threes:"Threes. I’ll name a player, then ask for three things in ten seconds. After the little tune, the car tells me yes or no. All three earns a point. We’ll hear a few possible answers afterwards. Fingers are allowed; Googling is a bit much.",
 debate:"Would You Rather? Two choices, neither entirely sensible. Pick a side and tell the car why. No points here; this is important research into who you’re travelling with.",
 wrong:"Wrong Answers Only. I ask an ordinary question; you give me a wonderfully wrong answer. No points, no sensible explanations. If you accidentally learn something, keep it to yourself.",
 spotter:"Spotter Challenge. Keep an eye out for the target while we play. First to spot it gets five points and a fresh target. Say the spotter’s name when I check in, or a passenger can tap the target picture. The driver can concentrate on the road; we’ve got the sightseeing covered.",
 tennis:"Category Tennis. I’ll give you a category and name the starter. Go round the car in order: one new answer each, then straight to the next person. No repeats. At a surprise moment I’ll call game, set and match. Whoever’s turn it is gets caught, and everyone else scores. Keep the answers moving. Especially if the category is fruit.",
 match:"Great Minds. Great minds think alike, so let’s put that to the test. Think of an answer to my category and keep it secret. On three, everybody says it together. Everyone who matches at least one other person gets a point. Then tell me all the matching names.",
 clues:"The Last Clue. I’ll give you clues one at a time. Shout when you’ve cracked it. First correct guess gets the point. Early confidence is admirable. Occasionally it’s even justified.",
 closest:"Closest Wins. Everyone says a number before I reveal the answer. Nearest guess gets the point. Then tell me whose guess was closest. Nobody needs to be exact; this is estimation with excellent company.",
 story:"Pass the Story. I’ll begin; you go round the car adding one sentence each. Keep going until I supply the ending. No points, just a story we may need to explain to somebody later.",
 riddles:"Riddles. You’re all on the same team. I’ll read each riddle twice, then give you thirty seconds together. The little tune means your thinking time is nearly over. I’ll reveal the answer at the end. Please share the brainpower; some seats may need a little extra.",
 finale:"The Final Connection. Four clues, one link. I’ll give you a little thinking time between clues. Shout when you’ve found the connection, then tell me who got it first. One last chance to look mysteriously clever."
};
for(const game of GAMES)if(HOST_RULES[game.id])game.intro=HOST_RULES[game.id];
const animalDeck=GAMES.find(game=>game.id==='animal').cards;
for(const [sound,answer] of [['horse','A horse.'],['sheep','A sheep.'],['cow','A cow.']]){
 if(RECORDINGS[sound]&&!animalDeck.some(c=>c.sound===sound))animalDeck.push(card('Which animal is it?',answer,8,{sound}));
}
// Sound exclusions approved during content review, 16 December 2026.
const excludedSoundIds=new Set(["bell","knock","phone","tick","boot","laughter","ocarina","kalimba","agogo","cabasa","claves","guiro"]);
for(const game of GAMES)game.cards=game.cards.filter(c=>!(Array.isArray(c.sound)?c.sound:[c.sound]).some(id=>excludedSoundIds.has(id)));
const hostBags=new Map();
function hostLine(group){
 let bag=hostBags.get(group);
 if(!bag?.length){bag=shuffle(HOST_SCRIPT[group]||[]);hostBags.set(group,bag);}
 return bag.pop()||"";
}
const HOST_PAUSE_HELP="Need a breather? When I’m listening, say pause, or tap the little pause button at any time. Tap it again when you’re ready to carry on.";
const HOST_FIXED=[HOST_PAUSE_HELP,
 "First up,","Well done,","One point to","One point each to","One point each.","One point.","points.","point.","and","with","each.","In","place,","Tied for","Joint first,","And in first place,",
 "First","Second","Third","Fourth","Fifth","Sixth","Seventh","Eighth","Zero","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten",
 "You’re up first. Defend this.","You’re up next. Defend this.","You’re up first. Go!","Did","get all three?","get it right?",
 "Who got it first?","Who gets the point?","Who matched an answer?","Whose guess was closest?","Who remembered the longest list?","Whose turn was it when I called it?","Who made the most convincing argument?",
 "Say yes or no after the beep.","One person, say all the names that matched, or say nobody.","Say whose turn it was after the beep.","Say the winner’s name after the beep, or say nobody.",
 "I didn’t catch that. Say yes or no.","One person, say everyone who matched, or say nobody.","I didn’t catch that. Say a name or say skip.","Who spotted it? Say the player’s name.",
 "After three, all shout your answer.","Game, set and match!","Time’s up!","Here it is once more.","That recording isn’t available. Let’s move on.","You could have had","That’s","complete.","Here’s the overall scoreboard.","wins it with","tied on","got caught holding serve.","One point each to everyone except","Well spotted,","Five points to","New spotter challenge. Look out for","Quick spotter check. Has anyone spotted","Say their name, or say not yet.","Spotter challenge! First to spot","gets five points. Keep looking while we play.","Look out for","New target. Spot","Have a quick breather. We’ll be back with","in about","minute.","minutes.","seconds.","One crown, several heads. We’ll work on that.","Take a bow. A seated one will do.","Thanks for taking the scenic route."
];
function hostCatalogue(){
 const lines=[...Object.values(HOST_SCRIPT).flat(),...HOST_FIXED];
 for(const game of GAMES){lines.push(game.name,game.intro);for(const c of game.cards)lines.push(c.q,c.a,...(c.clues||[]));}
 for(const level of Object.values(triviaBank))for(const [q,a] of level)lines.push(q,a);
 for(let i=0;i<=120;i++)lines.push(String(i));
 return [...new Set(lines.filter(Boolean))];
}
