// Educational applications of Zodiac's band model, not relationship predictions.
// Placement facts arrive from the separately tested facts.mjs engine.
const order = ['root', 'solar', 'throat', 'crown'];
const names = {root:'Root',solar:'Solar Plexus',throat:'Throat',crown:'Crown'};
const ways = {root:'stillness and steadiness',solar:'movement and engagement',throat:'words and expression',crown:'the bigger picture'};
const domainNames = {love:'Love',core:'Core',vitality:'Vitality',abundance:'Abundance'};
const meanings = {
  love:{
    root:'A little stillness may help you feel who you want close and what kind of connection feels right.',
    solar:'Connection may become clearer through doing something, moving, or spending time with the person.',
    throat:'Talking or writing may help you discover how you feel about someone and how close you want to be.',
    crown:'Stepping back may help you see what a relationship means in the wider picture of your life.'
  },
  core:{
    root:'Who you are and what feels yours may become clearer when you have a steady, quiet moment to take it in.',
    solar:'Taking a step and seeing how it feels may help you recognize what fits your values and direction.',
    throat:'Putting something into words may help you recognize what you believe and what feels true to you.',
    crown:'Seeing how the pieces fit may help you recognize your direction and what matters to you.'
  },
  vitality:{
    root:'Being still and grounded may help you notice what is feeding your energy and what is draining it.',
    solar:'Movement may help you recognize what leaves you more alive and what is wearing you out.',
    throat:'Talking or writing may help you identify what supports your energy and what takes too much.',
    crown:'Looking across your days may help you see patterns in what supports or drains your energy.'
  },
  abundance:{
    root:'A steady pause may help you recognize an opportunity and whether the timing feels right.',
    solar:'Exploring an opportunity through a small step may help you find your sense of its timing.',
    throat:'Talking or writing through an opportunity may help you decide what to do and when.',
    crown:'Seeing where an opportunity fits in the larger picture may help you decide whether and when to move.'
  }
};

// Each unordered pairing has equal standing. Sorting chooses copy, never a rank.
const pairs = {
  'root-root': {
    title:'You may both appreciate room to take it in.',
    strength:'Stillness can be something you give each other. Neither person has to fill every pause.',
    friction:'A shared preference for quiet does not tell either person what the other has decided. Silence can leave too much to guess.',
    actions:{
      love:'Spend a few easy minutes together without trying to settle anything. Then each share one thing you would enjoy doing together.',
      core:'Each take a quiet moment with the choice in front of you. Come back with one thing that feels yours, even if your answers differ.',
      vitality:'After a busy day, give yourselves a little quiet. Then each name one thing that would make the rest of the evening easier.',
      abundance:'Take a pause before committing to the plan. Set a time to return so neither of you has to guess whether the other is ready.'
    }
  },
  'root-solar': {
    title:'A pause and a first step can both have a place.',
    strength:'One approach gives you room to settle. The other lets you learn through doing. You can make space for both.',
    friction:'If one person asks for a pause while the other suggests doing something, it can be easy to hear reluctance on one side and pressure on the other.',
    actions:{
      love:'Ask whether a quiet few minutes or an easy walk would feel good first. Leave room for the other option afterward, without treating either as a test of affection.',
      core:'Give the person who wants stillness time to consider what fits. Let the person who wants movement explore a small, reversible step. Compare what each noticed.',
      vitality:'After a full day, one of you might sit quietly while the other takes a short walk. Reconnect afterward and ask what each actually needs.',
      abundance:'Give the plan a pause and a small trial. Agree on what can be explored without committing both of you before you are ready.'
    }
  },
  'root-throat': {
    title:'Make room for the pause and the words.',
    strength:'One person may find clarity in stillness, the other by giving a thought words. Each approach can make room for something the other has not noticed yet.',
    friction:'If words arrive while one person is still finding an answer, the speaker can feel unheard and the listener can feel rushed. That is a possibility to recognize, not a verdict about either of you.',
    actions:{
      love:'If one person wants to talk and the other wants a pause, agree when to come back. The person who wants words can write first, so neither has to force the other into their pace.',
      core:'Let one person find a quiet answer and the other put theirs into words. Share what matters to each of you before trying to agree.',
      vitality:'Try a little quiet and a few written lines after a busy day. Each choose what helps, then tell the other one thing that would support you tonight.',
      abundance:'Put the opportunity into a short note, then leave time to sit with it. Return at an agreed time to share what feels right and what is still unclear.'
    }
  },
  'root-crown': {
    title:'The quiet sense and the wider view.',
    strength:'A grounded moment and a broader perspective can bring different things into focus. You can hear both before deciding together.',
    friction:'A big-picture explanation may not answer what feels right in a quiet moment. A quiet answer may not explain the larger reasoning. Neither has to cancel the other.',
    actions:{
      love:'Each share one thing that feels good about being together now. Then, if you want, talk about what you would like more room for in the relationship.',
      core:'Start with what feels important to each of you. Then look at how those things fit into your wider lives. A big plan does not have to erase a personal preference.',
      vitality:'Each notice how you feel after today. Then look for one repeating part of the week you might make easier. Start with the day before redesigning the month.',
      abundance:'Look at the opportunity in the larger plan, then leave a quiet moment to consider it separately. Each say what feels ready and what needs more time.'
    }
  },
  'solar-solar': {
    title:'You can learn a lot by doing something together.',
    strength:'Movement or engagement may be a natural starting point for both of you. A shared experience can give you something real to respond to.',
    friction:'Starting together does not mean you want the same outcome. It can be worth checking that you are both choosing the same plan.',
    actions:{
      love:'Choose something small you both genuinely want to do. On the way home, each mention a moment you enjoyed. Let the outing be an outing, not a relationship exam.',
      core:'Try a small version of the idea before either person commits. Each say what felt like you and what did not.',
      vitality:'Try an easy activity you both want to do. Afterward, check whether it restored or depleted each of you. The same activity can land differently.',
      abundance:'Test one small part of the opportunity together. Agree on the time or money you are willing to use before either of you takes it further.'
    }
  },
  'solar-throat': {
    title:'Doing something. Talking it through. Room for both.',
    strength:'Shared activity and expression can work alongside each other. One gives you an experience, the other a way to put it into words.',
    friction:'An invitation to do something may not answer a wish to talk. Talking may not give the other person the experience they need to find their answer.',
    actions:{
      love:'Try a walk with room to talk, if that appeals to both of you. Let the shared time and the words matter, without making either person carry the whole connection.',
      core:'Try one small step, then put what you noticed into words. Each person gets to decide whether it fits their own direction.',
      vitality:'Take an easy walk or move around while talking about the day. Each name what gave you energy and what took more than you expected.',
      abundance:'Talk through a small trial of the plan, then try it if you both want to. Come back to what you learned before making a bigger commitment.'
    }
  },
  'solar-crown': {
    title:'A step forward and a sense of where it leads.',
    strength:'Trying something can reveal details. Looking at the whole can reveal connections. Together, you can give both a place in a shared choice.',
    friction:'A request for the bigger picture can sound like holding back. A first step can sound like jumping ahead. Check what each person is trying to understand.',
    actions:{
      love:'Choose a simple way to spend time together. Before making it a regular plan, ask what each of you would like that time to make room for.',
      core:'Name the wider direction, then choose one small step. After trying it, each consider whether the direction still feels like yours.',
      vitality:'Look at what the week asks of you, then try one small change to an actual day. Notice what helps each person rather than expecting one routine to suit both.',
      abundance:'Sketch where the opportunity fits, then agree on one reversible step. You can explore the idea without deciding the whole future at once.'
    }
  },
  'throat-throat': {
    title:'Words may be a natural meeting place.',
    strength:'Talking or writing can help both of you find what you mean. You can give each other room to arrive at a thought rather than demand a polished answer.',
    friction:'Two people finding their words can still talk past each other. A shared way of exploring does not mean a shared answer.',
    actions:{
      love:'Each finish this sentence in your own way: “I feel close to you when…” Listen for one thing you had not realized, rather than rushing to give the same answer.',
      core:'Each say or write one thing that feels important to your direction right now. Ask about the difference before trying to resolve it.',
      vitality:'Each name one thing that fed your energy today and one thing that drained it. Ask whether the other person wants listening or help.',
      abundance:'Each put your hopes for the opportunity into a few sentences. Notice where your reasons match and where you want different things.'
    }
  },
  'throat-crown': {
    title:'The words and the wider picture can meet.',
    strength:'Putting a thought into words and seeing its larger context can complement each other. You can explore the details without losing what they belong to.',
    friction:'One person may still be finding the words while the other is looking for the larger meaning. An early explanation can miss a detail that matters.',
    actions:{
      love:'Each share a recent moment when you felt connected. Stay with those moments before asking what they tell you about the relationship as a whole.',
      core:'Put one important choice into words, then step back to see where it belongs in your lives. Let each person explain the part that matters to them.',
      vitality:'Talk through one demanding day, then look at the pattern around it. Choose one change worth trying, without assuming the same change will help both of you.',
      abundance:'Explain the opportunity in ordinary words, then sketch where it fits in the bigger plan. Each say what becomes clearer and what still needs an answer.'
    }
  },
  'crown-crown': {
    title:'You may both enjoy seeing how the pieces fit.',
    strength:'Perspective can be a shared starting point. Looking at the whole may help you make sense of what you are each exploring.',
    friction:'You can both see a bigger picture and still be imagining different futures. A shared perspective-seeking approach is not a shared conclusion.',
    actions:{
      love:'Each describe something you would love more of in your time together. Bring the bigger picture down to one plan you both want this week.',
      core:'Each sketch what matters in the next chapter of your life. Look for a place your directions can support each other without having to become identical.',
      vitality:'Look at the shape of your usual week. Each choose one thing you would like to make more room for, then find a practical place for it.',
      abundance:'Compare where you each see the opportunity leading. Choose one next step only after you understand whether you want the same destination.'
    }
  }
};

function secondarySentence(p) {
  if(p.secondary.status==='known') return `At ${p.hz} Hz, ${names[p.secondary.id]} also comes alongside ${p.home.name}. ${ways[p.secondary.id][0].toUpperCase()+ways[p.secondary.id].slice(1)} may offer another way in.`;
  if(p.secondary.status==='unknown') return 'Your band gives the main approach. An exact frequency can reveal whether the next band also comes alongside it.';
  return '';
}

export function getDomainInsight(row, options={}) {
  if(!row?.a?.home || !row?.b?.home || !meanings[row.domain]) throw new Error('A valid comparison row is required.');
  const aName=options.aName||'You', bName=options.bName||'Your person';
  const key=[row.a.home.id,row.b.home.id].sort((a,b)=>order.indexOf(a)-order.indexOf(b)).join('-');
  const pair=pairs[key];
  const shared=row.sharedRoutes.filter(x=>x.aRole==='secondary'||x.bRole==='secondary');
  let bridge='';
  if(shared.length) {
    const s=shared[0];
    const person=s.aRole==='secondary'?aName:bName;
    const other=s.aRole==='secondary'?bName:aName;
    bridge=`There is an extra point of connection here: ${s.route.name} comes alongside ${person}’s main band, and is ${s.bRole==='primary'||s.aRole==='primary'?'home for':'also present for'} ${other}. ${ways[s.route.id][0].toUpperCase()+ways[s.route.id].slice(1)} may be something you can both draw on.`;
  } else {
    const additions=[secondarySentence(row.a),secondarySentence(row.b)].filter(Boolean);
    if(additions.length && (row.a.secondary.status==='known'||row.b.secondary.status==='known')) {
      bridge=[row.a.secondary.status==='known'?`${aName}: ${secondarySentence(row.a)}`:'',row.b.secondary.status==='known'?`${bName}: ${secondarySentence(row.b)}`:''].filter(Boolean).join(' ');
    }
  }
  let tryThis=pair.actions[row.domain];
  if(options.relationship==='child') {
    tryThis = {
      love:'Offer an easy choice of time together, such as a walk, sitting nearby, or talking while you do something they enjoy. Let the child show you what fits today. Their band is a starting point for curiosity, not a rule for them.',
      core:'When a choice concerns the child, offer a small, age-appropriate way to explore it. Ask what they liked or did not like. Leave room for their answer to surprise you.',
      vitality:'After a busy day, offer a little quiet, gentle movement, or a chance to talk. Notice what the child chooses and ask how it feels, without expecting their band to decide for them.',
      abundance:'For an age-appropriate plan, give the child a real choice about a small part of it. Let them explore, ask questions or take a pause. Keep adult financial and relationship decisions with the adults.'
    }[row.domain];
  }
  return {
    title:pair.title,
    a:{name:aName,band:row.a.home.name,meaning:meanings[row.domain][row.a.home.id],secondary:secondarySentence(row.a)},
    b:{name:bName,band:row.b.home.name,meaning:meanings[row.domain][row.b.home.id],secondary:secondarySentence(row.b)},
    strength:pair.strength,
    friction:pair.friction,
    tryThis,bridge,
    evidence:`Based on ${aName}’s ${domainNames[row.domain]} in ${row.a.home.name}${row.a.hz!==null?` (${row.a.hz} Hz)`:''} and ${bName}’s ${domainNames[row.domain]} in ${row.b.home.name}${row.b.hz!==null?` (${row.b.hz} Hz)`:''}. These are ways to explore together, not a prediction of how your relationship will turn out.`
  };
}

export function getOverview(comparison,options={}) {
  const list=items=>items.length<3?items.join(' and '):`${items.slice(0,-1).join(', ')} and ${items.at(-1)}`;
  const same=comparison.matrix.filter(r=>r.sameHome).map(r=>domainNames[r.domain]);
  const bridge=comparison.matrix.filter(r=>!r.sameHome&&r.sharedRoutes.length).map(r=>domainNames[r.domain]);
  let summary;
  if(same.length===4) summary='Your main bands match in all four parts of life. You may recognize some familiar ways of finding clarity in each other. What you discover through them can still be different.';
  else if(same.length) summary=`You share a main band in ${list(same)}. In other parts of life, you start from different approaches. Explore where that feels familiar, and where making room for a difference could help.`;
  else if(bridge.length) summary=`Your main bands differ in all four parts of life, but there is more to the picture. Your readings show overlapping approaches in ${list(bridge)}. Start with connection and see what you recognize.`;
  else summary='Your main bands start from different approaches in all four parts of life. That gives you something to explore, not a verdict about your connection. Start with how each of you finds clarity in Love.';
  return {title:'A little more understanding. A little less guessing.',summary};
}
