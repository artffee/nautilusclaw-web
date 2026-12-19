// Only counts and letters from authored puzzles. No names, identifiers or exact times.
export const empty=()=>({missions:0,puzzles:0,stories:0,letters:[]})
export function validLog(a){
 return Array.isArray(a)&&a.every(r=>r&&Number.isSafeInteger(r.day)&&['missions','puzzles','stories'].every(k=>Number.isSafeInteger(r[k])&&r[k]>=0)&&Array.isArray(r.letters)&&r.letters.every(x=>/^[A-Z]$/.test(x)))
}
export function add(log,day,kind,letter,session){
 let r=log[0]
 if(!r||r!==session||r.day!==day){r={day,...empty()};log.unshift(r)}
 r[kind]++
 if(letter&&!r.letters.includes(letter))r.letters.push(letter)
 return r
}
export function total(log,day){
 const sum=empty()
 for(const r of log)if(r.day<=day&&r.day>day-7){
  for(const k of ['missions','puzzles','stories'])sum[k]+=r[k]
  sum.letters.push(...r.letters)
 }
 sum.letters=[...new Set(sum.letters)].sort()
 return sum
}
export const routes=[
 ['Moon Harbor','The lighthouse with no bulb','Sketch a repeating sky with moons and stars. Cover one symbol and ask someone to guess it.',
 'The lighthouse blinked. A little rover rolled out of the dark. It followed your pattern all the way home.',
 'Inside the tower you found a mirror instead of a lamp. Every time it tilted, it caught a sliver of sunlight. The rover had been waiting for the flashes to repeat before it crossed the crater. You drew the sequence on its map so it could find the way back alone.'],
 ['Coral Reef','The borrowed shells','Draw two groups of shells. Count them together, then move one across. Did the total change?',
 'The last shell began to walk! A tiny hermit crab waved a claw. You left its home just where it was.',
 'Back on deck, the sample counter was one shell short. Then a pair of eyes peeked over the rail. One of the shells was already a home. You sketched the visitor, lowered it gently into the pool and added a new rule to the field guide. A drawing counts as a sample too.'],
 ['Fern Forest','The post office in the leaves','Draw a leaf and hide the letters of LEAF along its veins. Find something nearby starting with L.',
 'A leaf slipped through the slot. Inside was a tiny letter from a dormouse. “Thank you for finding my tree!”',
 'The letters spelled LEAF, but there were thousands of leaves. Then you noticed the envelope had a row of tiny holes. Held against the light, they matched the veins of a single leaf. Under it sat the smallest post office in the forest. The dormouse stamped your hand with berry juice.'],
 ['Dinosaur Valley','The backwards trail','Draw three different footprints. Make a trail, then ask someone to work out who walked where.',
 'The smallest tracks turned around. A baby dinosaur had gone back for a nap beside its family.',
 'The prints looked like two groups walking towards each other. Then you spotted one bent toe in both trails. A single dinosaur had walked to the river and doubled back. You traced the route on two sheets of paper and held them up to the sun. The crooked toes lined up perfectly.']
]
export const hands=[
 'Draw a robot helper. Give it a tool for each arm and explain how they work together.',
 'Draw a trail of bubbles. Hide a message in every other bubble for someone to find.',
 'Make a paper fossil by tracing a leaf. Sort your drawings by shape.',
 'Draw a robot that can carry a cup of water. Where would you put the handle?',
 'Mix two imaginary colours. Give the result a name and draw something that colour.',
 'Draw an ice cube now and as a puddle. What would bring the cube back?',
 'Design a cup for a museum. Draw a pattern around its rim and tell its story.',
 'Make a rhythm with two claps and a tap. Ask someone to continue it.'
]
export function trail(world,age,step){
 const levels=[
 [
 ['Repair the beacon. Which shape fits the hole?','○',['○','△','□'],'Look for a round edge.'],
 ['Collect the stars. How many are there?','⭐ ⭐ 🌙',['2','1','3'],'Leave the moon behind.'],
 ['Finish the light signal.','🌙 ⭐ 🌙 ⭐ ?',['🌙','⭐','☀️'],'Repeat the first pair.']],
 [
 ['Repair the porthole. Which shape fits?','□',['□','○','△'],'Find four equal sides.'],
 ['Count only the shells.','🐚 🐟 🐚 🐚',['3','2','4'],'Skip the fish.'],
 ['Guide the crab. What comes next?','🐚 🦀 🐚 🦀 ?',['🐚','🦀','🐟'],'Start with the shell again.']],
 [
 ['Fix the forest sign. Find the first letter.','🌿 LEAF',['L','F','A'],'Look on the left.'],
 ['Which two leaves match?','🍁 🍃 🍁',['🍁 🍁','🍁 🍃','🍃 🍃'],'Only one kind appears twice.'],
 ['Which stamp is missing?','L F L F ?',['L','F','E'],'Repeat the first two letters.']],
 [
 ['Fit a track to the scanner.','🐾',['🐾','🍁','🌙'],'Find the matching print.'],
 ['Sort the herd. Which one has a long neck?','🦕 🦖',['🦕','🦖','🐟'],'Look for the tall one.'],
 ['Which track comes next?','🐾 🍂 🐾 🍂 ?',['🐾','🍂','🦕'],'Repeat the first pair.']]
 ]
 const tasks=[
 [
 ['Fix the beacon. Each flash lasts two seconds. How long do four flashes last without gaps?','✦ ✦ ✦ ✦',['8','6','10'],'Count by twos.'],
 ['Log the next orbit number.','3 · 6 · 9 · ?',['12','11','15'],'Add three each time.'],
 ['Finish the repeating signal.','● ● ★ ● ● ★ ● ?',['●','★','▲'],'Group the lights in threes.']],
 [
 ['Patch the hull. How many more tiles do you need?','12 spaces · 7 tiles',['5','6','4'],'Count up from seven to twelve.'],
 ['Count the shells in three equal trays.','🐚🐚🐚🐚 × 3',['12','7','16'],'Add four three times.'],
 ['Read the dive marks. What comes next?','20 · 16 · 12 · ?',['8','10','6'],'Go down by four.']],
 [
 ['Mend the sign for a tree with needles.','P _ N E',['I','A','O'],'It rhymes with fine.'],
 ['Label the part that grows underground.','R O _ T',['O','U','A'],'Double the vowel.'],
 ['Decode the forest address.','L E _ F',['A','I','O'],'It grows on a branch.']],
 [
 ['Calibrate the scanner. Choose the middle length.','9 cm · 4 cm · 7 cm',['7','9','4'],'Order them from shortest to longest.'],
 ['Sort by diet. Which sample belongs in the plant tray?','🦕',['Fern','Fish','Egg'],'Look for leaves.'],
 ['Pairs of tracks appear in the mud. Finish the count.','2 · 4 · 6 · ?',['8','7','10'],'Each pair adds two.']]
 ]
 const older=[
 [
 ['Repair the mirror motor. How many quarter turns equal three full turns?','¼ × ? = 3',['12','9','16'],'Each turn has four quarters.'],
 ['Two beacons flash together now. When do they next match?','Every 4 s · Every 6 s',['12 s','10 s','24 s'],'Find the first shared multiple.'],
 ['The rover doubles each hop, then adds one. Predict its next hop.','2 · 5 · 11 · 23 · ?',['47','46','45'],'Double 23 before adding one.']],
 [
 ['The sub has 48 air cells. A quarter need repairs. How many work?','48 × ¾',['36','12','32'],'Subtract one quarter from the total.'],
 ['Four trays hold six shells each. A third are occupied. How many are empty?','4 × 6',['16','8','18'],'Remove a third of 24.'],
 ['The sonar gaps grow by two each time. Find the next reading.','2 · 6 · 12 · 20 · ?',['30','28','32'],'The gaps are four, six, eight…']],
 [
 ['Replace the missing letter in the green pigment.','CHLOROPH _ LL',['Y','I','E'],'The word ends in phyll.'],
 ['Label the seed as it begins to grow.','GERMIN _ TION',['A','E','I'],'Think of the verb germinate.'],
 ['Each letter advances one place. Decode the missing letter.','K D Z E → L E _ F',['A','B','Y'],'After Z return to A.']],
 [
 ['Order four tracks. Which length is second shortest?','0.3 m · 9 cm · 18 cm · 0.4 m',['18 cm','9 cm','30 cm'],'Convert metres to centimetres.'],
 ['Which print is the odd one out by toe count?','A 3+1 · B 2+2 · C 1+2',['C','B','A'],'Two sums equal four.'],
 ['The trail widens by consecutive odd numbers. Find its next width.','4 · 9 · 16 · 25 · ?',['36','34','35'],'The last gap was nine. Add eleven.']]
 ]
 const [title,art,items,hint]=[levels,tasks,older][age][world][step],shift=(world+step+age)%3
 return {title,art,answer:items[0],choices:items.slice(shift).concat(items.slice(0,shift)),hint,letter:world===2&&items[0].length===1?items[0]:undefined}
}
