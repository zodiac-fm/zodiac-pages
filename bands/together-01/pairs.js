// Conversation experiments. These are not measured compatibility outcomes.
export const PAIRS = {
 'root-root': {
  title:'Make room for two quiet answers.',
  strength:'A shared preference for steadiness may give you room to arrive at your own answers without rushing each other.',
  friction:'When both people want quiet, a question can stay unspoken. Feeling settled together does not tell you whether you have reached the same answer.',
  practice:'Take two quiet minutes each. Then each finish: “What feels clear to me is…” Compare the answers before making a plan.',
  question:'Would a little quiet help us, and when shall we come back to this?'
 },
 'solar-solar': {
  title:'Try something small enough to learn from.',
  strength:'Engagement may feel familiar to you both. A small shared experience can give you something concrete to discuss, with room for each person to notice something different.',
  friction:'Moving at the same pace can look like agreement, even when you are moving toward different answers.',
  practice:'Agree on one small, reversible step. Afterwards, take turns saying what it clarified for you before choosing the next step.',
  question:'What could we try without committing to the whole thing?'
 },
 'throat-throat': {
  title:'Give both voices a full turn.',
  strength:'Words may be a familiar way in for both of you. You can make the question clearer by hearing how the other person describes it.',
  friction:'Two people thinking aloud can accidentally compete for the same space. Ask whether you are hearing a first thought or a decision the person has reached.',
  practice:'Give each person two uninterrupted minutes. The listener then says, “What I heard was…” Let the speaker correct that before swapping.',
  question:'Are you finding your words, or telling me what you have decided?'
 },
 'crown-crown': {
  title:'Bring the whole picture back to one moment.',
  strength:'You may both enjoy seeing how the pieces connect. That can make room for context neither of you had considered alone.',
  friction:'Two broad explanations can pass each other by if they refer to different situations. A shared theory is not yet a shared next step.',
  practice:'Each sketch the wider picture. Point to one real moment you both recognize, then choose one thing to do differently in that moment.',
  question:'Which part of this bigger picture matters for what we do today?'
 },
 'root-solar': {
  title:'A pause, then a small step.',
  strength:'Steadiness can give an experiment somewhere to begin, while action gives reflection something concrete to work with.',
  friction:'A pause might be read as reluctance, even when someone is settling into an answer. Ask what the pause is for. In turn, check whether a suggested action is an invitation to explore or a commitment someone is not ready to make.',
  practice:'Ask the person who wants to pause how much time would help. Agree when to return. Then choose a small step that both people can freely decline.',
  question:'Would it help to settle with this first, then try one small thing together?'
 },
 'root-throat': {
  title:'Quiet first, words with room around them.',
  strength:'A settled sense of the question can meet words that make the unspoken parts easier to name. Each offers a way in.',
  friction:'Quiet can be mistaken for withdrawal, and thinking aloud for a demand. Check what the moment means to the person living it.',
  practice:'Agree on a brief pause and a return time, then give each person a turn when you return. Writing privately is another option during the pause.',
  question:'I want to understand. Would you rather sit with this, write a little, or talk now?'
 },
 'crown-root': {
  title:'Start with the moment, then widen the view.',
  strength:'A grounded observation and a wider perspective can give you two useful views of the same question.',
  friction:'The wider explanation may arrive before a present feeling has been heard. Slow down there. Once the experience has had its own space, ask what context the other person needs to understand it.',
  practice:'First describe one specific moment without explaining it away, then ask what else belongs in the picture. Before deciding anything, return to that original moment together.',
  question:'Can we start with what happened, then look at what surrounds it?'
 },
 'solar-throat': {
  title:'Let doing and saying take turns.',
  strength:'An experience can supply the detail that words need. Afterwards, talking it through may reveal why a particular moment stayed with you.',
  friction:'“Let’s try” can sound like skipping the conversation, while “Let’s talk” can sound like postponing the experience. Ask what the person hopes their suggestion will help them understand.',
  practice:'Choose a low-stakes activity you both want to do, such as a short walk if it suits you. Set an endpoint. Afterwards, each name what became clearer and what you still want to discuss.',
  question:'What would you want to talk through before we try anything?'
 },
 'crown-solar': {
  title:'Give the experiment a place in the picture.',
  strength:'The wider view can help choose an experiment worth trying, and the experience may reveal a detail neither of you could see in advance.',
  friction:'One person may want context before acting while the other wants experience before explaining. Neither sequence has to win.',
  practice:'Name the larger question together. Choose one reversible step that could teach you about it, with a clear time to stop and review what you learned.',
  question:'What are we trying to understand, and what small step could help?'
 },
 'crown-throat': {
  title:'See where the detail belongs.',
  strength:'Words can make a pattern visible. In turn, seeing how the pieces connect may help someone describe an experience they had struggled to put into words.',
  friction:'An explanation of the pattern can arrive before the speaker feels heard. A detailed account can leave the wider question waiting.',
  practice:'Listen to one specific account and reflect back what you heard before offering a wider view. Ask first. If the person wants that perspective, check whether it fits their experience.',
  question:'Would it help to tell the whole story first, before we look for a pattern?'
 }
};

export const ROUTES = {
 root:'grounding and steadiness', solar:'drive and motion', throat:'articulation and expression', crown:'perspective and the bigger picture'
};
export const INVITATIONS = {
 root:'Would a quiet moment help you find your own answer?',
 solar:'Would trying one small thing, or moving while we think, help?',
 throat:'Would you like to talk it through, or write before we talk?',
 crown:'Would it help to see how this fits into the wider picture?'
};
export const SITUATIONS = {
 core:{friend:'A change of direction: what feels like you now?',partner:'A personal ambition: what matters to each of you?',family:'A different life choice: how can each person describe their own direction?',child:'An interest they want to explore: what do they like about it?'},
 love:{friend:'How often you want to see each other, and what closeness means to each of you.',partner:'A moment one of you wanted more closeness or more space.',family:'A boundary around visits, calls or time together.',child:'Whether they want company, space or help after a difficult moment.'},
 vitality:{friend:'A plan that leaves one of you refreshed and the other ready to go home.',partner:'What each of you wants from an evening after a demanding day.',family:'How you each experience a busy family gathering.',child:'Which parts of their day they enjoyed and which felt tiring.'},
 abundance:{friend:'An invitation you are considering accepting together.',partner:'An opportunity that would change how you spend your time.',family:'An offer of help: what is welcome, and when?',child:'A new activity they could try, with room to change their mind.'}
};
