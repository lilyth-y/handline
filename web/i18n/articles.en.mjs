// English in-depth palm reading guides (12 articles, /en/guide/<slug>/). Rendered by articlePage in tools/gen_i18n.mjs.
// Rules: keep what the app actually measures (length, curvature, breaks, branches, clarity, thickness and start point
// of the four major lines) separate from traditional palmistry. No medical, lifespan or marriage-count claims. No 3D content.
const ul = (items) => `<ul class="trait-list">${items.map((x) => `<li>${x}</li>`).join('')}</ul>`;
const ol = (items) => `<ol class="step-list">${items.map((x) => `<li>${x}</li>`).join('')}</ol>`;
const NOTE_TRAD = `The Hoa the Fox Sage app focuses on the four major lines (life, head, heart and fate). This article is a reference guide to traditional palmistry, and some of the features it covers are not measured by the app.`;
const NOTE_LINES = `The Hoa the Fox Sage app measures the length, curvature, breaks, branches, clarity, thickness and start point of the four major lines. This article is a traditional palmistry guide that helps you read those measurements in more depth, and it also covers markings such as islands and chains that the app does not score separately.`;

export default {
 labels: {
  toc: 'In this article',
  published: 'Published',
  updated: 'Updated',
  related: 'Keep reading',
  cta_h: 'What do your lines look like?',
  cta_p: 'One photo is all it takes: Hoa measures your four major lines and matches you with one of twelve foxes. Your photo is analyzed on your phone and never stored on a server.',
  cta_btn: 'Read my palm',
  note_h: 'Before you read',
 },
 index: {
  title: 'Palm Guide: From the Major Lines to the Simian Line, the M and the Mounts · Hoa the Fox Sage',
  desc: 'A palm reading library by topic: the life, head, heart and fate lines and their detailed patterns, special lines like the simian line and the M, mounts and hand shapes, palm photo tips and Eastern vs. Western palmistry.',
  intro: `Hoa the Fox Sage finds the life, head, heart and fate lines in a single palm photo and sets them against traditional palmistry. Your photo is analyzed on your phone and never sent to a server. This page gathers nineteen palm reading guides by topic, from the basics of the four major lines and their detailed patterns to special lines like the simian line and the M, the mounts and hand shapes, photo tips and reading palms together. Each guide keeps what the app actually measures (the four major lines) separate from traditional palmistry lore.`,
  h_cats: 'Browse by topic',
  cats: [
   ['lines', '📏 The major lines in depth', 'Life, head, heart and fate lines, from the basics to detailed patterns.', ['life', 'head', 'heart', 'fate', 'life-line-patterns', 'head-line-career', 'heart-line-love', 'fate-line-changes']],
   ['special', '✨ Special lines', 'The simian line, the M on the palm, the sun and marriage lines, and the myths around them.', ['simian-line', 'm-line', 'minor']],
   ['shape', '🖐️ Hand shapes and mounts', 'Beyond the lines: the mounts of the palm, the four hand shapes and how palms change.', ['mounts', 'hand-shapes', 'palm-changes']],
   ['use', '🧭 Practice and method', 'Taking a good photo, reading palms together, East vs. West, and how Hoa works.', ['hands', 'photo-checklist', 'compatibility', 'east-vs-west', 'how']],
  ],
 },
 articles: {
  // ------------------------------------------------------------------
  'simian-line': {
   emo: '➖', card: 'The simian line, fully explained', small: 'Shape · personality · strengths · myths',
   crumb: 'Simian line',
   title: 'Simian Line Meaning: Shape, Personality and Common Myths · Hoa the Fox Sage',
   desc: 'What does it mean when your head and heart lines merge into one straight line across the palm? How to recognize a true simian line, what traditional palmistry says about it, strengths, watch-outs and myths.',
   h1: '➖ The simian line, fully explained',
   bubble: 'Ho ho, one great road straight across the palm! A rare hand draws many rumors. Let me untangle them one by one.',
   lead: `On most palms the head line and the heart line run separately. A simian line is what you get when the two merge into a single crease that runs straight across the palm. It is also called a single palmar crease, and in Korea it has a nickname that means "the clenched hand". Because it looks so striking, it attracts dramatic claims like "people with a simian line are stubborn" or "they either succeed hugely or fail hugely". Traditional readings are actually far more nuanced. This guide walks through how to recognize the shape, what it is said to mean for personality, its strengths and watch-outs, and the myths that deserve to be retired.`,
   note: NOTE_TRAD + ` The app tries to find the head and heart lines separately, so a simian line may be picked up as only one of the two, or with an unusual length.`,
   sections: [
    ['what', 'What does a simian line look like?', [
     `A typical palm has a heart line across the upper palm and a head line below it. On a simian palm these two do not split. Instead, <b>one continuous line runs from the index-finger edge of the palm to the little-finger edge</b>. It looks as if the deep crease you get from making a tight fist stayed on the open palm.`,
     `It is uncommon. Estimates vary between studies, but roughly 1 to 3 percent of people have one on at least one hand, and fewer have it on both. Some studies report it slightly more often in men than in women.`,
     `The life line and fate line are still there as usual, so the palm shows three main lines instead of four. That is why beginners sometimes think the heart line or the head line is simply "missing".`,
    ]],
    ['types', 'True simian lines and look-alikes', [
     `Not every long horizontal line is a simian line. Separating these four shapes makes the reading much more accurate.`,
     ul([
      `<b>Full simian line</b>: there is no separate line in either the heart-line or the head-line position, just one line from edge to edge. This is what traditional readings mean by the term.`,
      `<b>Partial simian line</b>: one strong horizontal line crosses the palm, but a short trace of a heart or head line branches off above or below it. The personality reading is softened accordingly.`,
      `<b>A high head line</b>: the head line rises and runs very close to the heart line, but you can still see a gap between them. That is not a simian line; it is read as a hand where thinking and feeling sit close together.`,
      `<b>Sydney line</b>: the head line stretches all the way to the opposite edge of the palm while the heart line stays separate above it. It has its own name in Western medical literature and is different from a simian line.`,
     ]),
     `The key question is <b>whether there is a second independent horizontal line above or below the long one</b>. If there clearly is, it is not a simian line. If there is none, it probably is. In person, gently cup your hand and open it again: watch whether the skin folds along one crease or two.`,
    ]],
    ['traits', 'Personality in traditional readings', [
     `In palmistry the head line stands for thinking and judgment, and the heart line for feelings and relationships. When the two merge, it is read as a sign that <b>the head and the heart do not pull in different directions</b>. The two keywords for a simian line are focus and consistency.`,
     ul([
      `<b>Once decided, all in</b>: thought and feeling point the same way, so emotion turns into action quickly and the direction rarely changes.`,
      `<b>Clear likes and dislikes</b>: gray areas feel uncomfortable. Interests get deep commitment; everything else gets little energy.`,
      `<b>Strong concentration</b>: rather than juggling many shallow projects, this hand digs deep into one. Specialist work, research and craft are often mentioned.`,
      `<b>Straightforward expression</b>: feelings are said plainly rather than hinted at. Close friends find this reassuring; new acquaintances may find it intense at first.`,
     ]),
     `When only one hand has the line, tradition splits the reading. On the non-dominant hand it suggests "focused by nature, but has learned flexibility". On the dominant hand it suggests "has built a focused life on purpose". Either way, it describes a style of using energy, not a ranking.`,
    ]],
    ['pros', 'Strengths and watch-outs', [
     `The same trait can be a strength or a weakness depending on the situation. If you want to use the simian-line story as a mirror, split it like this.`,
     ul([
      `<b>Strength: follow-through</b>. Decisions come fast and are pushed through. This hand is said to shine under deadlines and in a crisis.`,
      `<b>Strength: depth</b>. A favorite subject gets explored long after others give up, often to expert level.`,
      `<b>Strength: trust</b>. Words and actions match, so relationships built on trust tend to last.`,
      `<b>Watch-out: knowing when to stop</b>. Deep focus makes it easy to miss the moment to rest. A clear boundary between work and rest helps.`,
      `<b>Watch-out: other people's pace</b>. People who think slowly, or whose heads and hearts move separately, can feel frustrating. Respecting their pace smooths things over.`,
      `<b>Watch-out: emotional waves</b>. Because feelings flow straight into judgment, postponing big decisions by a day when angry is a useful habit.`,
     ]),
    ]],
    ['love', 'In love and at work', [
     `<b>In love</b>, this hand is read as one that commits deeply once it decides. It prefers showing sincerity directly over playing games, so when a partner does not respond at the same temperature, the disappointment can be large. Talking openly about how each of you shows affection prevents misunderstandings.`,
     `<b>At work</b>, it is said to do best where it can set its own goals and immerse itself. Research and development, engineering, art, sport and founding a business come up often, as does any work where depth in one field is valued. Repetitive work without meaning, on the other hand, can wear it out quickly.`,
     `These are tendencies from traditional readings, nothing more. Two simian palms can tell very different stories depending on how wide the life line curves or how clear the fate line is. A palm is read as a set of relationships between lines, never one line alone.`,
    ]],
    ['myths', 'Myths worth correcting', [
     ul([
      `<b>"A simian line means an extreme life: huge success or total failure."</b> An exaggeration. It is an old dramatization of a focused temperament. No line decides how life turns out.`,
      `<b>"People with a simian line are hopelessly stubborn."</b> This is the negative spin on consistency. Many readings describe a person with clear convictions instead.`,
      `<b>"A simian line means a health problem."</b> The crease itself does not reveal anyone's health. Medical literature notes that it is seen relatively more often in people with certain genetic conditions, but it is also common in perfectly healthy people, and no condition can be identified from palm lines. If you have a health concern, talk to a doctor, not a palm reader.`,
      `<b>"A simian line can appear or disappear later in life."</b> The major palm creases form before birth and change little over a lifetime. Fine lines around them can change with age and habits.`,
     ]),
    ]],
    ['check', 'Checklist: is it a simian line?', [
     ol([
      `Open your hand flat and look at it under bright, even light.`,
      `Find the horizontal line that starts at the index-finger edge of the palm and follow it toward the little-finger edge.`,
      `Check for a separate horizontal line above it, toward the fingers. If there is one, that is an ordinary heart line.`,
      `Check for a separate horizontal line below it that starts near the beginning of the life line. If there is one, that is an ordinary head line.`,
      `No separate line above or below means a simian line; only short traces mean a partial simian line.`,
      `Repeat on the other hand and compare.`,
     ]),
     `When the app analyzes a photo, a simian line may be detected as either the head line or the heart line, with the other marked as not found. That is not really an error; it reflects the shape of the hand. Enjoy the result lightly and read it alongside this guide.`,
    ]],
   ],
   related: ['m-line', 'head-line-career', 'heart-line-love', 'minor'],
  },
  // ------------------------------------------------------------------
  'm-line': {
   emo: 'Ⓜ️', card: 'The M on your palm: how to check it', small: 'How four lines form it · spotting illusions',
   crumb: 'M on the palm',
   title: 'The Letter M on Your Palm: How to Check It and What It Really Means · Hoa the Fox Sage',
   desc: 'Which lines form the letter M on a palm? How the life, head, heart and fate lines create an M, how to tell a real M from an optical illusion, the traditional meaning and the exaggerated claims.',
   h1: 'Ⓜ️ The M on your palm: how to check it and what it means',
   bubble: 'Ho ho, no need to gasp at a letter written on your hand. First, let us see which roads meet to draw it.',
   lead: `"People with an M on their palm become rich." "An M means unusual intuition." You have probably seen claims like these on social media. The M is not a special line of its own. It is what you see when the four major lines happen to connect in a way that looks like the letter M. Once you know how it is built, you can tell for yourself whether your palm has a real M or just something that resembles one. This guide covers the structure, a step-by-step check, the traditional meaning and the claims that go too far.`,
   note: `The Hoa the Fox Sage app measures each of the four major lines, but it does not score the "M shape" itself. This article is a traditional palmistry reference that helps you understand your palm's structure using the app's measurements, such as line length, start point and breaks.`,
   sections: [
    ['structure', 'Which lines form the M?', [
     `The M is made by four major lines joining up. It is easiest to understand if you imagine drawing the letter stroke by stroke from left to right.`,
     ul([
      `<b>Left leg = the life line</b>: it starts between the thumb and index finger and curves around the base of the thumb toward the wrist.`,
      `<b>Roof and right leg = the heart line and the outer palm</b>: the heart line, starting at the little-finger side, forms the top of the M as it crosses the palm, and the right leg appears as the flow down the outer edge of the palm.`,
      `<b>The middle V = the head line and the fate line</b>: the head line crosses the center of the palm, and the fate line rising from the wrist toward the middle finger links the head and heart lines, creating the bent stroke in the middle.`,
     ]),
     `So the essential condition is <b>a clear fate line that rises to meet the head and heart lines, framed by the life line and heart line</b>. Missing any one piece turns the shape into something closer to an N or an H. The fate line varies more between people than any other major line, and many people have a faint one or none at all, so a true M is less common than social media suggests.`,
    ]],
    ['check', 'Step by step: is it a real M?', [
     ol([
      `Hold your palm up with the fingers lightly together, in good light.`,
      `Find the life line first. The curve around the base of the thumb is the left leg of the M.`,
      `Find the heart line: the highest major line crossing from below the little finger toward the index or middle finger.`,
      `Find the head line: it starts near the beginning of the life line and crosses the middle of the palm.`,
      `Look for a fate line rising from the middle of the wrist toward the middle finger. It has to pass the head line and reach near the heart line to complete the middle of the M.`,
      `Trace the lines with a fingertip. If you can draw an M without a gap, call it a clear M; if one or two parts are faint, call it a soft M.`,
     ]),
    ]],
    ['illusion', 'Telling a real M from an illusion', [
     `Palms are full of fine creases, so depending on the angle and how much you cup your hand, M-like illusions are common.`,
     ul([
      `<b>An M that only appears when the hand is cupped</b>: cupping the palm folds the skin and deepens vertical creases that look like a fate line. Check whether it is still there when the hand is flat.`,
      `<b>Fragments acting as a fate line</b>: several short vertical creases in a row can look like one line from a distance. Up close, they are separate pieces.`,
      `<b>An M made of shadows</b>: light from the side throws shadows across the curves of the palm and creates lines that are not there. Look again under even, frontal light.`,
      `<b>Mistaking the health line for the fate line</b>: a line slanting down from the little-finger side produces a tilted M if you read it as the fate line. Remember, the fate line runs vertically through the middle of the palm.`,
     ]),
    ]],
    ['meaning', 'What the M means in traditional readings', [
     `Traditional palmistry reads the M as a hand where four big currents lock into one structure. Energy (life line), judgment (head line), relationships (heart line) and direction (fate line) are connected, symbolizing strength gathered in one direction rather than scattered.`,
     ul([
      `<b>Intuition and insight</b>: the most widespread reading is an ability to sense people and situations quickly.`,
      `<b>Drive and self-direction</b>: a clear fate line is itself read as a hand that chooses its own path, so the M is often linked with leadership or running one's own business.`,
      `<b>Balance</b>: because work and relationships, thought and feeling are connected, some readings describe a person who rarely tips too far one way.`,
     ]),
     `A faint or missing M does not mean the opposite personality. A palm without a fate line has its own reading: a hand that follows a free-flowing path rather than a fixed one. See <a class="link" href="/guide/fate-line-changes/">when the fate line is missing or split</a> for more.`,
    ]],
    ['myths', 'Claims that go too far', [
     ul([
      `<b>"An M guarantees wealth."</b> Linking it directly to money is an internet exaggeration. Palm lines describe tendencies; they do not predict bank balances.`,
      `<b>"Only a tiny percentage of people have an M."</b> There is no reliable statistic. It is genuinely uncommon because clear fate lines are uncommon, but once illusions are counted, many people say they have one.`,
      `<b>"People with an M cannot lie, or always spot lies."</b> An exaggerated version of the intuition reading. Enjoy it as a joke.`,
      `<b>"An M on only one hand means nothing."</b> Having it on one hand is actually common. Comparing both hands, your foundation and your present, is the traditional way to read it.`,
     ]),
    ]],
    ['compare', 'Comparing hands and line clarity', [
     `The M story gets richer when you look at both hands, because tradition reads the non-dominant hand as your foundation and the dominant hand as what you have built.`,
     ul([
      `<b>A clear M on both hands</b>: a natural sense of direction and the drive you have built point the same way.`,
      `<b>An M on the dominant hand only</b>: a hand that has woven work, relationships and judgment together through effort, someone who built their own way through experience.`,
      `<b>An M on the non-dominant hand only</b>: the temperament is there underneath, but right now several directions are still open.`,
      `<b>A soft M with a faint fate line</b>: the structure is in place, but the direction is still flexible. Fine lines like the fate line can deepen over time.`,
     ]),
     `Look at clarity too. Tradition reads an M made of four deep, crisp lines strongly, and an M with thin or faint parts gently. Clarity depends heavily on lighting and skin condition, though, so never judge from one photo.`,
    ]],
    ['app', 'Exploring the M structure with the app', [
     `The app does not detect an M as such, but it does show measurements for the four lines that form one. Check whether a fate line was found, and how long the head and heart lines are relative to palm width, to get a sense of your palm's structure.`,
     ul([
      `If the fate line shows as not found, the middle stroke of the M is probably faint or absent.`,
      `If a fate line is found and both the head and heart lines are on the long side, your palm may be close to an M.`,
      `The same hand can show a fate line in one photo and not in another, so take two or three shots following the <a class="link" href="/guide/photo-checklist/">photo checklist</a>.`,
     ]),
    ]],
   ],
   related: ['simian-line', 'fate-line-changes', 'minor', 'photo-checklist'],
  },
  // ------------------------------------------------------------------
  'life-line-patterns': {
   emo: '🌿', card: 'Life line patterns in detail', small: 'Breaks · double life line · branches · islands',
   crumb: 'Life line patterns',
   title: 'Life Line Patterns: Breaks, Double Life Lines, Branches and Islands · Hoa the Fox Sage',
   desc: 'How do you read a broken or doubled life line, branches rising or falling from it, or islands and chains along it? Traditional readings, how to rule out photo illusions, and the lifespan myth.',
   h1: '🌿 Life line patterns, from breaks to islands',
   bubble: 'Ho ho, the life line is no ruler for measuring years. Let us peer into the stories hidden in each bend.',
   lead: `The life line is the first line most people notice, and the one with the most misunderstandings. "My life line is broken" and "I have two life lines" are among the most common questions in palm reading. The basics of length, depth and curve are covered in the <a class="link" href="/guide/life/">life line guide</a>. Here we go one step further and compare detailed patterns one by one: breaks, overlaps, double life lines, branches, islands and chains, with tips for telling each one apart from a photo illusion.`,
   note: NOTE_LINES,
   sections: [
    ['basics', 'First: the life line is about vitality, not lifespan', [
     `In traditional palmistry, the life line represents physical and mental energy, the rhythm of daily life and your relationship with your surroundings. The idea that its length shows how long you will live is a baseless myth. People with short life lines live long lives, and people with long ones do not always.`,
     `When reading patterns, the traditional question is not "is this mark good or bad?" but <b>"where does the flow of energy change?"</b> Breaks and islands mark places where the flow changes for a while; branches mark places where a new flow begins. Some schools map positions on the line to ages, but hand sizes and starting points differ so much that many readers consider exact ages unrealistic.`,
    ]],
    ['breaks', 'A broken life line: three shapes to tell apart', [
     `"Broken" covers several shapes, and each is read differently.`,
     ul([
      `<b>Overlapping break</b>: the line stops, but the end of the old line and the start of the new one run side by side. Tradition reads this most gently, as a transition you prepared for, such as a move, a job change or a new routine.`,
      `<b>Break that continues inward</b>: the new line restarts on the thumb side. Read as a period of narrowing your scope and building inner strength.`,
      `<b>Break that continues outward</b>: the new line starts toward the center of the palm. Read as a period of widening your range or stepping into a new environment.`,
      `<b>Clean gap</b>: the line stops with no overlap. Read as a symbol of bigger change, but many of these are not true breaks at all; they are creases or shadows in the photo.`,
     ]),
     `When short lines form a small square around a break, tradition calls it a protective mark: change happens, but you come through it smoothly.`,
    ]],
    ['double', 'The double life line (sister line)', [
     `A second line running parallel to the life line on its inner, thumb side is called a double life line or sister line. In Western palmistry it is also known as the line of Mars.`,
     `It is read as <b>a second axis supporting your energy</b>: good resilience, a strong supporter in your life, or running two lives side by side, such as a main job and a side project, or work and family. If the sister line runs the whole length of the life line, the support lasts; if it covers only part, you are boosted during that stretch.`,
     `One caution: the base of the thumb is naturally full of fine creases. Several short, faint creases are not a sister line. Only a clear line running in the same direction as the life line for a centimeter or two counts.`,
    ]],
    ['branches', 'Branches rising and falling', [
     ul([
      `<b>Branches rising toward the fingers</b> stand for motivation, new challenges and effort paying off. Some readers refine this by the finger the branch points to: index for goals and confidence, middle for responsibility and work, ring for expression and recognition.`,
      `<b>Branches falling toward the wrist</b> are read as times of spreading energy thin or needing rest. Not a bad sign, more a reminder to pace yourself.`,
      `<b>A fork at the end</b>: when the line splits near the wrist and one branch heads toward the outer palm (the mount of the Moon), it is read as interest in travel, moving and new surroundings.`,
      `<b>Short lines crossing the life line</b>: in tradition, short lines cutting across from the thumb mound symbolize outside influences or stress. Most are ordinary skin creases, so it is best not to read too much into them.`,
     ]),
     `The Hoa app counts life line branches and factors them into the reading. Many branches do not mean a complicated life; they are read as a hand rich in experience.`,
    ]],
    ['islands', 'Islands, chains and stars', [
     ul([
      `<b>Island (a small oval loop)</b>: the line briefly splits and rejoins. Tradition reads it as a period when energy is scattered or focus is hard. When the line becomes clear again after the island, that period is passed.`,
      `<b>Chain (a run of small loops)</b>: the line is not smooth but made of linked loops, symbolizing a sensitive, receptive period. Some schools read chaining at the start of the line as sensitivity to surroundings in childhood.`,
      `<b>Star (three or four short lines crossing at one point)</b>: said to mark a sudden event, though most stars are fine creases that happen to cross.`,
     ]),
     `These markings are especially prone to photo illusions. Skin texture, pores and reflections often look like islands or chains. <b>The Hoa app does not detect islands, chains or stars.</b> It looks at continuity (breaks), branches, clarity and thickness.`,
    ]],
    ['illusion', 'Checklist: real pattern or photo illusion?', [
     ol([
      `Look at the hand both flat and slightly cupped. A break that only shows when cupped is probably a crease.`,
      `Change the direction of the light. Islands or breaks that vanish when the light moves are shadows.`,
      `Take two or three photos of the same hand. Only patterns that appear in the same place in every photo count.`,
      `Wash and fully dry your hands first. Hand cream and sweat reflect light and make lines look broken.`,
      `Compare with the other hand. Tradition gives more weight to patterns that appear in similar places on both hands.`,
     ]),
    ]],
    ['myths', 'Common life line myths', [
     ul([
      `<b>"A short life line means a short life."</b> A baseless myth. Palm lines do not reveal lifespan.`,
      `<b>"A broken life line means a serious accident."</b> Breaks are read as changes in daily life, and most are creases or shadows.`,
      `<b>"A life line close to the thumb means a weak body."</b> A narrow curve is read as a calm temperament that conserves energy, nothing to do with health.`,
      `<b>"Marks on the life line show exact ages."</b> Timing methods exist, but schools disagree; treat them as fun only.`,
     ]),
     `If you are worried about your health, talk to a medical professional, not a palm reader. Palm reading works best as an enjoyable way to reflect on yourself.`,
    ]],
   ],
   related: ['palm-changes', 'photo-checklist', 'fate-line-changes', 'mounts'],
  },
  // ------------------------------------------------------------------
  'heart-line-love': {
   emo: '💕', card: 'Heart line shapes and love styles', small: 'Curved · straight · forked · where it ends',
   crumb: 'Heart line and love',
   title: 'Heart Line Shapes and Love Styles: Curved, Straight, Forked and Where It Ends · Hoa the Fox Sage',
   desc: 'How does traditional palmistry read relationship styles from the heart line: whether it curves or runs straight, which finger it ends under, and whether it forks? A comparison by type, with relationship tips.',
   h1: '💕 Heart line shapes and relationship styles',
   bubble: 'Ho ho, the path of the heart is carved at the very top of the palm. See whether it bends, runs straight, and where it stops.',
   lead: `The heart line starts below the little finger and crosses the upper palm. In traditional palmistry it represents how you express feelings, what you look for in love and friendship, and how you handle emotions. It is the first line people check when they are curious about love. Going one step beyond the <a class="link" href="/guide/heart/">heart line guide</a>, this article sorts heart lines by four criteria (curve, end point, forks, and depth and markings) and compares the relationship styles each suggests.`,
   note: `The Hoa the Fox Sage app measures the heart line's length, curvature, end zone, branches and clarity, and uses them in the love score and fox type. Lines the app does not measure, such as marriage lines, appear here only as traditional palmistry reference.`,
   sections: [
    ['curve', 'Criterion 1. Curve: curved vs. straight', [
     ul([
      `<b>A strongly curved heart line</b> sweeps upward toward the index or middle finger. It is read as an expressive style that shows feelings openly. Visible love matters (affection, anniversaries, time together), and it hopes for the same warmth in return.`,
      `<b>A straight heart line</b> crosses the palm with barely any curve. It is read as a style that processes feelings calmly and shows love through actions rather than words: keeping promises and being steadily there. Less expression does not mean less feeling.`,
      `<b>A gently curved line</b> is where most hands fall: a balanced style that moves between expression and restraint depending on the situation.`,
     ]),
     `When two people's heart lines curve differently, one may think "why don't you ever say it?" while the other thinks "I showed you". Simply using palm reading as a reason to talk about how you each express affection can help a relationship.`,
    ]],
    ['end', 'Criterion 2. End point: which finger does it stop under?', [
     ul([
      `<b>Ends under the index finger</b>: read as idealistic, looking for a serious relationship, valuing respect and trust, and loyal once committed. The Hoa app also adds to the love score when the heart line reaches below the index finger.`,
      `<b>Ends between the index and middle fingers</b>: balances ideals and reality. Warm but practical, strong at relationships where feelings and everyday life are shared.`,
      `<b>Ends under the middle finger</b>: read as practical with clear personal standards. Values its own time and space in love and is comfortable with a relationship that respects independence.`,
      `<b>Runs all the way to the palm's edge</b>: read as a wide emotional range and strong empathy, easily absorbing others' feelings. The advice that comes with it: make time to look after your own emotions.`,
     ]),
    ]],
    ['fork', 'Criterion 3. Forks at the end', [
     ul([
      `<b>A two-pronged end</b> is the most welcome shape, read as a heart that balances head and heart, ideal and reality. Often one branch points to the index finger and one toward the middle finger.`,
      `<b>Three or more prongs</b>: sociable and good at getting along with many kinds of people.`,
      `<b>Branches dropping downward</b>: some schools read these as memories of emotional upset or disappointment, and at the same time as a heart that grew deeper through them.`,
      `<b>Short branches rising upward</b>: excitement, new connections and experiences that lift the heart.`,
     ]),
     `The Hoa app counts heart line branches. If your result shows them, use the notes above to read them.`,
    ]],
    ['depth', 'Criterion 4. Depth, clarity and markings', [
     ul([
      `<b>Deep, crisp heart line</b>: strong, clear emotions. Affection and hurt are both felt vividly.`,
      `<b>Thin, faint heart line</b>: a delicate style that holds feelings quietly, expressing little but remembering long.`,
      `<b>Chained heart line</b>: a period of rich sensitivity and frequent emotional change.`,
      `<b>A break in the middle</b>: read as a time when your view of relationships shifted, though it is often a crease in the photo, so compare several shots.`,
     ]),
    ]],
    ['gap', 'A hidden criterion: the gap between heart and head lines', [
     `The space between the heart line and the head line below it is easy to overlook. Traditional palmistry reads it as the room between your heart and your mind.`,
     ul([
      `<b>A wide gap</b>: open-minded and generous, accepting of other views and giving partners breathing room. Some say a very wide gap can mean a heart that wanders easily.`,
      `<b>A narrow gap</b>: feeling and judgment sit close together, read as careful and cautious. Deep once open, but it may take time to get there.`,
      `<b>A gap that narrows and widens</b>: a person whose openness varies a lot with the situation.`,
     ]),
     `A hand where the two lines merge completely has a simian line, covered in <a class="link" href="/guide/simian-line/">the simian line, fully explained</a>. To check, hold your palm flat and compare the gap below the index finger with the gap below the little finger.`,
    ]],
    ['styles', 'Five relationship styles from line combinations', [
     `Reading the heart line together with the head line makes the story richer. Here are some common combinations, simplified.`,
     ul([
      `<b>The expresser</b>: curved heart line plus a sloping head line. Emotionally rich, loves romantic moments.`,
      `<b>The devoted</b>: heart line reaching below the index finger plus a long life line. Gives their heart fully and dreams of a lasting bond.`,
      `<b>The partner</b>: forked heart line plus a straight head line. Strong at relationships built on talking things through and balancing feelings with practicalities.`,
      `<b>The independent</b>: straight heart line ending under the middle finger. Comfortable with a mature relationship that respects each other's space.`,
      `<b>The empath</b>: long heart line to the palm's edge plus many branches. A partner who is also a best friend, caring for everyone around.`,
     ]),
    ]],
    ['tips', 'Using heart line stories in a relationship', [
     ol([
      `Compare heart lines with a partner or friend and talk about how you each tend to express feelings. Palm reading is a great excuse to start that conversation.`,
      `Once you know your styles differ, each pick one way of showing affection the other appreciates, and try it.`,
      `Never use a reading to judge someone. "Your heart line is short, so you are cold" is not what palm reading is for.`,
      `For reading palms as a pair, see <a class="link" href="/guide/compatibility/">how to compare palms with a partner or friend</a>.`,
     ]),
    ]],
    ['myths', 'Love line myths', [
     ul([
      `<b>"A short heart line means you cannot love."</b> A short heart line simply reads as a concise way of expressing feelings.`,
      `<b>"The number of marriage lines equals the number of marriages."</b> Marriage lines symbolize meaningful bonds, not a count. The Hoa app does not measure them.`,
      `<b>"A broken heart line means a breakup."</b> A break reads as a change of perspective at most, and most are creases in the photo.`,
     ]),
    ]],
   ],
   related: ['compatibility', 'head-line-career', 'minor', 'simian-line'],
  },
  // ------------------------------------------------------------------
  'head-line-career': {
   emo: '⭐', card: 'Head line, thinking style and work', small: 'Length · slope · start point · work fit',
   crumb: 'Head line and work',
   title: 'Head Line Length and Slope: Thinking Style and Work That Fits · Hoa the Fox Sage',
   desc: 'How does traditional palmistry read thinking and work style from the head line: long or short, straight or sloping, joined to the life line or not? Types, matching work styles and practical tips.',
   h1: '⭐ Head line length and slope: how you think and work',
   bubble: 'Ho ho, the road your thoughts travel runs through the middle of your palm. Its length and slope even reveal your work habits.',
   lead: `The head line starts near the beginning of the life line and crosses the middle of the palm. Its name makes people think it shows whether you are clever, but in traditional palmistry the head line represents <b>how you think and the rhythm of your thinking</b>, not intelligence. Following the <a class="link" href="/guide/head/">head line guide</a>, this article sorts thinking styles by the line's length, slope, start point and ending, then suggests work styles and practical tips that suit each.`,
   note: `The Hoa the Fox Sage app measures the head line's length (relative to palm width), slope, curvature, start point, breaks and branches, and uses them in the money and career scores and the fox type. The career notes below are traditional readings for reference only, not a basis for choosing a career.`,
   sections: [
    ['length', 'Length: the rhythm of thought', [
     ul([
      `<b>Long head line (past the ring finger toward the palm's edge)</b>: thinks things through to the end, compares options, builds a case before deciding, and can stay with a complex problem without tiring. Read as suited to planning, analysis, research and writing.`,
      `<b>Medium length (between the middle and ring fingers)</b>: the most common length, balancing depth and speed. Adapts to most work environments.`,
      `<b>Short head line (stops near the middle finger)</b>: grasps the point quickly and acts at once. Read as strong in field response, sales, operations, sport and hands-on making, where quick judgment matters.`,
     ]),
     `No length is better than another. A long head line may decide slowly; a short one may miss details. Each simply has different things to balance.`,
    ]],
    ['angle', 'Slope: realist vs. imaginer', [
     ul([
      `<b>A straight head line</b> reads as logical and practical. Strong with numbers, rules and structure, and hard to persuade without evidence. Finance, engineering, law and data come up often. In the Hoa app, a long straight head line adds to the money and career scores.`,
      `<b>A gently sloping head line</b> uses logic and imagination together. Read as suited to planning, marketing and teaching, where people and ideas meet.`,
      `<b>A line sloping steeply toward the mount of the Moon (lower outer palm)</b> reads as rich imagination and sensitivity. Design, writing, music and content creation are frequently mentioned.`,
      `<b>A head line that curves upward at the end</b> reads as practical and results-oriented, with a good eye for business, negotiation and how money is made.`,
     ]),
    ]],
    ['start', 'Start point: the link with the life line', [
     ul([
      `<b>Starts joined to the life line</b>: prepares carefully and checks surroundings before moving. Feels safe with a plan and is good at coordinating within a team.`,
      `<b>Starts slightly apart from the life line</b>: independent and quick to step forward. Little fear of new things, energized by environments where they decide for themselves.`,
      `<b>Starts inside the life line and crosses it</b>: read as sensitive and meticulous. Catches details but tends to bottle up stress, so getting thoughts out of your head is good advice.`,
     ]),
    ]],
    ['shape', 'Endings and markings', [
     ul([
      `<b>A forked end (the "writer's fork")</b>: the ability to see one problem from two perspectives, combining logic and imagination, reality and ideals.`,
      `<b>A wavy head line</b>: varied interests and lots of curiosity. Suited to cross-disciplinary work.`,
      `<b>A break in the middle</b>: a period when your thinking changed direction, such as switching majors or careers. Check for photo creases too.`,
      `<b>Head and heart lines merged into one</b>: covered in <a class="link" href="/guide/simian-line/">the simian line, fully explained</a>.`,
     ]),
    ]],
    ['observe', 'Practical check: measuring length and slope', [
     `Judging length and slope by eye is easy to get wrong. Set up reference lines like this for a more accurate read.`,
     ol([
      `Hold your palm flat with the fingers lightly together.`,
      `Imagine a straight line running down from between the middle and ring fingers toward the wrist. If the head line crosses it, it is long; if not, short.`,
      `Imagine a horizontal line from the head line's start point to the outer edge of the palm. If the head line ends well below it, it slopes; if roughly level, it is straight.`,
      `Check whether the head line starts joined to the life line or a few millimeters apart.`,
      `Repeat on the other hand and compare.`,
     ]),
     `The Hoa app does this automatically from your photo. Length is measured as a ratio of palm width, so it compares fairly regardless of hand size, and slope is calculated from how far the head line drops. It is fun to compare the measurements on your result screen with what you see yourself.`,
    ]],
    ['work', 'Work styles and tips by type', [
     `Here is how head line shapes translate into work habits. Use it as a hint toward the way of working that suits you.`,
     ul([
      `<b>Long and straight: the architect</b>. Strengths: analysis, structure, anticipating risk. Tip: set the deadline first and define "good enough" in advance so you decide faster.`,
      `<b>Short and straight: the doer</b>. Strengths: quick judgment, handling things on the ground. Tip: before big decisions, check just three items on a list to cut mistakes.`,
      `<b>Long and sloping: the creator</b>. Strengths: ideas, empathy, expression. Tip: jot ideas down the moment they arrive, and team up with a practical colleague for execution.`,
      `<b>Short and sloping: the intuitive</b>. Strengths: reading the room, quick reflexes. Tip: add a step where you check gut decisions against numbers later.`,
      `<b>Forked: the translator</b>. Strengths: connecting different viewpoints. Tip: you shine as the bridge between teams, but practice stating your own opinion clearly too.`,
     ]),
    ]],
    ['team', 'Comparing head lines with colleagues', [
     `People with different head lines fill each other's gaps. A straight line turns a sloping line's ideas into reality; a sloping line notices the human side a straight line might miss. Long and short head lines together balance depth and speed.`,
     `When friction arises, it is often a difference in thinking rhythm, not ability. Try saying it out loud: "I need time to think before I decide," or "I like to start and adjust as I go."`,
    ]],
    ['myths', 'Head line myths', [
     ul([
      `<b>"A long head line means you are smart."</b> Length reflects the rhythm of thought, not intelligence.`,
      `<b>"A drooping head line means depression."</b> It symbolizes imagination and sensitivity. Mental health is a matter for professionals, not palm lines.`,
      `<b>"Your head line can tell you which job to choose."</b> Palm reading is a fun prompt for reflection; careers are chosen through experience, interests and real skills.`,
     ]),
    ]],
   ],
   related: ['fate-line-changes', 'heart-line-love', 'hand-shapes', 'simian-line'],
  },
  // ------------------------------------------------------------------
  'fate-line-changes': {
   emo: '🏆', card: 'When the fate line is missing or split', small: 'Career turning points · realistic reading',
   crumb: 'Fate line changes',
   title: 'No Fate Line, Broken or Forked: Reading Career Turning Points Realistically · Hoa the Fox Sage',
   desc: 'What does it mean if your fate line is missing, broken or forked? What each starting point is said to mean, the traditional reading of career turning points, and a realistic way to take it.',
   h1: '🏆 When the fate line is missing or split',
   bubble: 'Ho ho, no visible fate line does not mean no road. Some who walk without a map travel the farthest.',
   lead: `The fate line rises from near the wrist toward the middle finger. Traditional palmistry links it with work, social roles and a sense of direction. Yet it varies more between people than any other major line: many people have a faint one or none at all, and many have one that breaks or splits. That is why "Does no fate line mean no luck?" is such a common worry. Following the <a class="link" href="/guide/fate/">fate line guide</a>, this article separates the cases (missing, broken, forked), explains the traditional reading of career turning points, and offers a realistic way to take it all.`,
   note: `The Hoa the Fox Sage app measures whether a fate line is present and its length, breaks and branches, and uses them in the career score and fox type. If no fate line is found in the photo, the rules that depend on it simply do not apply; the result is not tilted against you.`,
   sections: [
    ['none', 'No fate line: the free-path hand', [
     `A palm without a fate line is more common than you might think. Tradition does not read it as "no luck" but as <b>a hand that makes its own path rather than following a set one</b>. Instead of being tied to one job or role, it moves flexibly with experience and is good at changing direction to fit the situation.`,
     ul([
      `It is said to show up often among freelancers, creators and people who juggle several kinds of work.`,
      `Some people's fate lines are faint when young and deepen with age. Fine lines can change with how you live.`,
      `If the sun line or head line is especially clear, some readers say those lines take over the sense of direction.`,
     ]),
    ]],
    ['start', 'Start point: where the sense of direction comes from', [
     ul([
      `<b>Starts in the middle of the wrist</b>: someone who chose their direction early and walks it steadily.`,
      `<b>Branches off the life line</b>: a direction shaped by family, close people or upbringing, such as carrying on a family business or finding a path with family support.`,
      `<b>Starts at the mount of the Moon (lower outer palm)</b>: direction found through meeting others, the public and outside opportunities. Often linked with people-facing or public work.`,
      `<b>Starts mid-palm near the head line</b>: a late bloomer who finds their direction later. Tradition says after thirty or so, but treat timing as a loose hint.`,
     ]),
    ]],
    ['breaks', 'A broken fate line: symbol of a turning point', [
     ul([
      `<b>Overlapping break</b>: the new line begins before the old one ends. Read as a prepared transition, such as lining up a new job in advance or growing a side project into the main one.`,
      `<b>Break with a gap</b>: a pause to find direction again, a time of study or exploration. A gap is not a failure.`,
      `<b>Continues in a new direction after the break</b>: a switch of field entirely. If the new line heads toward the ring finger, expression and recognition; toward the index finger, goals and leadership.`,
     ]),
     `Some methods estimate timing from where the break sits, but hand sizes and starting points vary too much to be precise. A fate line that looks broken in a photo is also often caused by creases or light.`,
    ]],
    ['forks', 'Forked and multiple fate lines', [
     ul([
      `<b>Forked at the top</b>: managing two jobs or roles at once, such as a main job and creative work, or career and family.`,
      `<b>Two parallel lines</b>: some schools read two careers at once, or a strong supporter.`,
      `<b>Many short fragments</b>: finding your path through many kinds of work. A varied résumé can be a strength.`,
      `<b>Stops at the heart line</b>: a moment when relationships or feelings, more than work, change your direction.`,
      `<b>Stops at the head line</b>: a time when you adjust course by your own judgment.`,
     ]),
    ]],
    ['sun', 'Fate line and sun line together', [
     `A thin vertical line running parallel to the fate line, toward the ring finger, may be the sun line. If the fate line represents which path you walk, the sun line represents the satisfaction and recognition you find on it.`,
     ul([
      `<b>Clear fate line + clear sun line</b>: direction and fulfilment together, often read as being recognized through your work.`,
      `<b>No fate line + clear sun line</b>: carving out a place through talent and expression rather than a set path. Often linked with creative or independent work.`,
      `<b>Clear fate line + no sun line</b>: quietly fulfilling responsibilities, finding meaning in the process more than in recognition.`,
      `<b>Neither</b>: a very common palm, read as building direction freely through varied experiences.`,
     ]),
     `The Hoa app does not measure the sun line. You can read more about it and other minor lines in <a class="link" href="/guide/minor/">minor lines and common myths</a>.`,
    ]],
    ['qna', 'Common questions about the fate line', [
     ul([
      `<b>Is it harder to succeed without a fate line?</b> No. A palm without one is read as flexible and self-directed. No line decides success.`,
      `<b>My right hand has one and my left does not.</b> Very common. If only the dominant hand has it, it reads as a direction you built yourself.`,
      `<b>My fate line seems to have appeared suddenly.</b> Fine lines can deepen or fade with lifestyle and skin condition, or the photo conditions may have changed. Compare under the same conditions.`,
      `<b>I have several fate lines.</b> Read as many roles and interests. The longest, clearest one is treated as the main fate line.`,
     ]),
    ]],
    ['real', 'A realistic way to take it', [
     `Fate line readings resonate most when you are wrestling with a career question. But palm lines do not decide the future. These guidelines keep the story healthy.`,
     ol([
      `<b>Use it as a question, not a prophecy</b>: not "my fate line forks, so I must change jobs", but "am I weighing two directions right now?"`,
      `<b>Read several lines together</b>: the fate line balances out when read with the head line (how you decide) and the life line (energy).`,
      `<b>Compare several photos</b>: the fate line is the faintest major line and comes and goes between photos. Compare two or three and trust only what they share.`,
      `<b>Make real decisions with real information</b>: job changes, starting a business or going back to school depend on experience, finances, the market and advice from people you trust.`,
     ]),
    ]],
    ['app', 'Reading the fate line in your Hoa result', [
     ul([
      `If a fate line was found, compare its length and breaks with the patterns in this article.`,
      `If it shows as not found, you may have a free-path hand, or it may have been too faint in the photo. Try again using the <a class="link" href="/guide/photo-checklist/">photo checklist</a>.`,
      `Even without a fate line, your fox type and scores come from the other lines' signals, so the result is not penalized.`,
     ]),
    ]],
   ],
   related: ['head-line-career', 'm-line', 'palm-changes', 'life-line-patterns'],
  },
  // ------------------------------------------------------------------
  mounts: {
   emo: '⛰️', card: 'The seven mounts of the palm', small: 'Venus · Jupiter · Saturn · Apollo · Mercury · Moon · Mars',
   crumb: 'Mounts of the palm',
   title: 'Mounts of the Palm for Beginners: Venus, Jupiter, Saturn, Apollo, Mercury, Moon and Mars · Hoa the Fox Sage',
   desc: 'What do the fleshy mounts of the palm mean in traditional palmistry? Where the mounts of Venus, Jupiter, Saturn, Apollo (Sun), Mercury, the Moon and Mars are, what they symbolize, how to read them and what to watch out for.',
   h1: '⛰️ A beginner\'s guide to the seven mounts of the palm',
   bubble: 'Ho ho, the palm is not a flat field but a land of hills and valleys. If the lines are roads, the mounts are the villages.',
   lead: `If palm lines are roads across the hand, the mounts, the slightly raised fleshy pads of the palm, are the villages those roads pass through. Western palmistry named each mount after a planet and read personality from it, and Eastern traditions also divided the palm into regions. This beginner's guide explains where the seven classic mounts are, what each symbolizes, how mounts are read, and the caveats that matter.`,
   note: NOTE_TRAD + ` In particular, the app does not measure the height, firmness or size of the mounts, and these are hard to judge from a single photo.`,
   sections: [
    ['map', 'The map: where are the seven mounts?', [
     `Hold your palm up with the fingers pointing up.`,
     ul([
      `<b>Mount of Venus</b>: the fleshy base of the thumb, enclosed by the life line`,
      `<b>Mount of Jupiter</b>: just below the index finger`,
      `<b>Mount of Saturn</b>: just below the middle finger`,
      `<b>Mount of Apollo (the Sun)</b>: just below the ring finger`,
      `<b>Mount of Mercury</b>: just below the little finger`,
      `<b>Mount of the Moon (Luna)</b>: the lower outer edge of the palm on the little-finger side, near the wrist`,
      `<b>Mounts of Mars</b>: inside the life line between thumb and index finger (lower Mars), on the outer edge between Mercury and the Moon (upper Mars), and the hollow in the center of the palm (the plain of Mars)`,
     ]),
    ]],
    ['meaning', 'What each mount traditionally symbolizes', [
     ul([
      `<b>Venus: affection and vitality</b>. Love, warmth and the capacity to enjoy life. Full and springy reads as warm-hearted and lively; flat reads as reserved and moderate.`,
      `<b>Jupiter: ambition and confidence</b>. Leadership, aspiration and self-esteem. Well developed reads as unafraid to step forward.`,
      `<b>Saturn: responsibility and reflection</b>. Caution, patience and time spent thinking alone. On most hands it is naturally fairly flat.`,
      `<b>Apollo: expression and recognition</b>. Creativity, charm, self-expression and satisfaction in work. The sun line runs here.`,
      `<b>Mercury: communication and wit</b>. Way with words, business sense and learning speed. The Mercury line points here.`,
      `<b>Moon: imagination and sensitivity</b>. Imagination, intuition and interest in travel and change. This is why a head line sloping toward it reads as an imaginative mind.`,
      `<b>Mars: courage and endurance</b>. Lower Mars stands for the courage to act, upper Mars for the endurance to hold on, and the plain of Mars for the balance between them.`,
     ]),
    ]],
    ['howto', 'How to read a mount', [
     `Mounts show up better when you touch them and look from the side than in a photo. Tradition used three criteria.`,
     ol([
      `<b>Height</b>: cup your palm slightly and look across it at eye level to see which mounts stand out.`,
      `<b>Firmness</b>: press each with a finger. Does it push back firmly or sink softly?`,
      `<b>Displacement</b>: if a mount's peak leans toward the neighboring finger instead of sitting right below its own, the two mounts' qualities are read as blending.`,
     ]),
     `Finding your single most developed mount is the starting point. Evenly developed mounts read as balance; one or two standouts read as those qualities being strong.`,
    ]],
    ['lines', 'How mounts and lines work together', [
     `Mounts get their full meaning when read with the lines.`,
     ul([
      `A heart line reaching Jupiter (below the index finger) reads as idealistic love, while one stopping at Saturn (below the middle finger) reads as practical love. The mount where a line ends colors the line.`,
      `The life line encloses Venus, so the wider its curve, the larger the mount of Venus and the greater the vitality.`,
      `The fate line heads for Saturn, the sun line for Apollo, and the Mercury line for Mercury.`,
      `A head line sloping toward the Moon reads as imagination; one running straight toward upper Mars reads as realism.`,
     ]),
     `The "zone under the fingers where the heart line ends" and the "head line slope" that the Hoa app measures are exactly these mount connections. The app does not measure mount height, but which mount a line heads for is reflected in the result.`,
    ]],
    ['combo', 'Common mount combinations', [
     ul([
      `<b>Jupiter + Apollo</b>: strong at setting goals and expressing yourself in front of others, often linked with presenting and leading.`,
      `<b>Venus + Moon</b>: warmth plus imagination, the artist's combination.`,
      `<b>Mercury + lower Mars</b>: words plus action, read as the entrepreneur's combination.`,
      `<b>Saturn + upper Mars</b>: caution plus endurance, the craftsperson's or researcher's combination.`,
     ]),
    ]],
    ['marks', 'Small markings on the mounts', [
     `Traditional palmistry also named the small marks that appear on mounts. Most are fine creases forming shapes by chance, so do not read too much into them, but here are the classic ones for fun.`,
     ul([
      `<b>Star (three or four short lines crossing at a point)</b>: a sudden brightening of the mount's energy. A star on Apollo is famously read as unexpected recognition.`,
      `<b>Triangle</b>: the ability to use that mount's talent in a structured way.`,
      `<b>Square</b>: a protective sign, getting through difficulties smoothly.`,
      `<b>Grille (crosshatched fine lines)</b>: some schools read scattered or overused energy in that area.`,
      `<b>Vertical lines</b>: boosting the mount's energy, generally read positively.`,
     ]),
     `These marks often appear and disappear with lighting and skin texture. Only pay attention to ones that stay in the same place and shape every time you look.`,
    ]],
    ['selfcheck', 'Self-check: your mounts step by step', [
     ol([
      `In good light, open your dominant hand and cup it slightly so the mounts stand out.`,
      `Look across the palm at eye level and find the single fullest mount.`,
      `Press each mount lightly with your thumb and compare firmness.`,
      `Note your most developed and flattest mounts.`,
      `Repeat with the other hand and compare.`,
      `Read the symbols above and ask yourself, "Do I have that side to me?"`,
     ]),
    ]],
    ['caution', 'Caveats when reading mounts', [
     ul([
      `<b>Hand size and fleshiness</b>: build, exercise habits and type of work all change how padded a palm is. Manual work can make certain areas firmer.`,
      `<b>Photo limits</b>: mount height barely shows in a flat photo, and light direction can make mounts look raised or sunken.`,
      `<b>No health readings</b>: old stories judged health from mount color or firmness, but neither lines nor mounts can tell you about health.`,
      `<b>A tool for fun and reflection</b>: mount readings work best as a prompt to think about your temperament.`,
     ]),
    ]],
   ],
   related: ['hand-shapes', 'east-vs-west', 'minor', 'heart-line-love'],
  },
  // ------------------------------------------------------------------
  'hand-shapes': {
   emo: '🔥', card: 'Four hand shapes and finger ratios', small: 'Fire · Earth · Air · Water hands',
   crumb: 'Hand shapes',
   title: 'The Four Hand Shapes (Fire, Earth, Air, Water) and Finger Ratios · Hoa the Fox Sage',
   desc: 'The four elemental hand types of traditional palmistry (fire, earth, air and water hands), how to measure palm and finger proportions yourself, what each finger symbolizes, finger ratios and caveats.',
   h1: '🔥 Four hand shapes and what finger ratios suggest',
   bubble: 'Ho ho, the old sages looked at the whole hand before a single line. You must know the shape of the bowl to see what it holds.',
   lead: `Traditional palmistry looks at the shape of the whole hand before reading any lines. Whether the palm is square or long, and whether the fingers are long or short compared with the palm, sets the foundation of temperament. The most popular classification is Western palmistry's four elemental types: fire, earth, air and water hands. This guide shows you how to measure your own hand, describes each type, explains what individual finger lengths and ratios are said to mean, and covers the caveats.`,
   note: NOTE_TRAD + ` Hand shape and finger ratios are not measured by the app, and the app's line lengths are ratios of palm width, so they compare fairly regardless of hand size.`,
   sections: [
    ['measure', 'Measure first: palm proportions and finger length', [
     ol([
      `<b>Palm length</b>: from the top wrist crease to the crease at the base of the middle finger.`,
      `<b>Palm width</b>: across the widest part of the palm, from below the index finger to below the little finger.`,
      `<b>Middle finger length</b>: from the crease at its base to the fingertip.`,
      `<b>Decide</b>: if palm length and width are similar, the palm is square; if length is clearly greater, it is long. If the middle finger is about three-quarters of the palm length or more, the fingers are long; otherwise, short.`,
     ]),
     `If a ruler is awkward, trace your hand on paper and measure the outline. Schools differ slightly on the cut-offs, so if you are borderline, consider yourself a blend of two types.`,
    ]],
    ['four', 'The four elemental hand types', [
     ul([
      `<b>🔥 Fire hand (long palm + short fingers)</b>: passion, drive and spontaneity. Acts the moment an idea strikes and excels at starting new things, though sustaining one thing for a long time may take practice. Said to have many clear lines.`,
      `<b>🌏 Earth hand (square palm + short fingers)</b>: diligence, practicality and steadiness. Finds satisfaction in making and fixing things with the hands and in work with visible results. Said to have few, deep lines.`,
      `<b>🌬️ Air hand (square palm + long fingers)</b>: intellectual curiosity, communication and analysis. Strong with words, writing and information, and loves a good conversation. Said to have fine, crisp lines.`,
      `<b>💧 Water hand (long palm + long fingers)</b>: sensitivity, intuition and empathy. A strong artistic sense and sensitivity to others' feelings. Often said to have many delicate fine lines.`,
     ]),
    ]],
    ['fingers', 'What each finger symbolizes', [
     `Western palmistry gave each finger the same planetary name as the mount beneath it, reading the strength of that quality from the finger's relative length.`,
     ul([
      `<b>Thumb: willpower</b>. Long and firm reads as strong will and self-direction. Some readers compare the top joint (will) with the second joint (logic).`,
      `<b>Index (Jupiter): confidence</b>. Longer than the ring finger reads as leadership and self-assurance; shorter, as a careful, quieter confidence.`,
      `<b>Middle (Saturn): responsibility</b>. The longest finger and the reference point. Especially long reads as serious and highly responsible.`,
      `<b>Ring (Apollo): expression</b>. Longer than the index reads as expressiveness, adventurousness and creativity.`,
      `<b>Little (Mercury): communication</b>. Reaching the top crease of the ring finger reads as eloquence and persuasiveness.`,
     ]),
    ]],
    ['ratio', 'The index-to-ring finger ratio', [
     `The ratio between index and ring finger length interests researchers as well as palmists. Some studies have explored links between this ratio and the hormonal environment before birth, but most assessments say the evidence is far too weak to predict an individual's personality or abilities.`,
     `So treat this ratio as fun too. Measuring is easy: open your palm, keep the fingers together, and measure the index and ring fingers from their base creases to the tips. Traditional readings take a longer index finger as goal-oriented and self-assured, a longer ring finger as expressive and adventurous, and similar lengths as balanced.`,
    ]],
    ['tips', 'Fingertip shapes and thumb angle', [
     `Western palmistry also looked at fingertip shape and how far the thumb opens.`,
     ul([
      `<b>Square fingertips</b>: values order and practicality, good at following rules and procedures.`,
      `<b>Pointed (conic) fingertips</b>: sensitivity and a refined aesthetic sense.`,
      `<b>Spatulate fingertips (widening at the end)</b>: active and inventive, enjoys trying new methods.`,
      `<b>Rounded fingertips</b>: the most common, balanced and adaptable.`,
     ]),
     `<b>Thumb angle</b> is another fun observation. With the palm open and the thumb relaxed outward, a wide angle between thumb and index finger (close to 90 degrees) reads as open and generous; a narrow one (45 degrees or less), as careful and cautious. Fingers that bend back easily are sometimes read as adaptable, stiff ones as consistent. Joint flexibility depends a lot on physiology and exercise, though, so keep it light.`,
    ]],
    ['combine', 'Reading hand shape and lines together', [
     ul([
      `<b>Fire hand + short straight head line</b>: a very fast decision-maker. A brief pause before big decisions helps.`,
      `<b>Earth hand + deep life line</b>: steadiness plus stamina.`,
      `<b>Air hand + long head line</b>: a planner's hand, strong in both analysis and communication.`,
      `<b>Water hand + curved heart line</b>: an artist's hand, rich in feeling and expression.`,
     ]),
     `Tradition holds that the same lines tell a different story on a different hand shape. Think of hand shape as your base temperament and the lines as the way that temperament flows.`,
    ]],
    ['caution', 'Caveats and common myths', [
     ul([
      `<b>Hand size has nothing to do with type.</b> Types are about proportions. A big hand is not automatically fire, nor a small one water.`,
      `<b>No type is better than another.</b> Even traditional palmistry did not rank them.`,
      `<b>Keep joint or shape changes separate from palm reading.</b> If finger joints swell or change shape, that is a question for a doctor, not a palmist.`,
      `<b>It is fine not to fit neatly.</b> Many hands sit between two types.`,
     ]),
    ]],
   ],
   related: ['mounts', 'east-vs-west', 'head-line-career', 'palm-changes'],
  },
  // ------------------------------------------------------------------
  'palm-changes': {
   emo: '🌱', card: 'Do palm lines really change?', small: 'Age and lifestyle · how to keep a palm log',
   crumb: 'Do palm lines change?',
   title: 'Do Palm Lines Change? Age, Lifestyle and How to Track Your Own · Hoa the Fox Sage',
   desc: 'Do palm lines stay the same for life, or change? The difference between major creases formed before birth and fine lines that shift, the effects of age, habits and photo conditions, and how to keep your own palm log.',
   h1: '🌱 Do palm lines really change?',
   bubble: 'Ho ho, the great roads seldom move, but the footpaths change with the seasons. Let us see what changes and what stays.',
   lead: `You may have heard both "your palm lines change if you work hard" and "palm lines are fixed at birth". Each is half right. The major creases form before birth and change little over a lifetime, but fine lines and the clarity of lines can shift quite a bit with age and lifestyle. On top of that, the same hand can look different in photos taken under different conditions. This guide explains what changes and what stays, and how to observe and log changes in your own palm.`,
   note: `The Hoa the Fox Sage app measures the four major lines in a single photo. This article is a reference for understanding how palms change; the app does not automatically compare or store results over time (photos are never stored on a server).`,
   sections: [
    ['formation', 'When do palm lines form?', [
     `The major flexion creases of the palm are known to form mostly early in pregnancy, around the third to fourth month, as the fingers and palm develop. The hand's first opening and closing movements and the structure of the skin are both thought to play a part.`,
     `So the basic position and shape of the big creases, such as the life, head and heart lines, are already set at birth and change little in adulthood. That is the basis of "palm lines are inborn". Fingerprints also form before birth and stay for life.`,
    ]],
    ['what', 'What changes and what stays', [
     ul([
      `<b>Rarely changes</b>: the basic position, start point and overall direction of the life, head and heart lines; big structures like a simian line.`,
      `<b>Can change gradually</b>: line depth and clarity, how long the ends appear, and whether thin vertical lines like the fate and sun lines are visible.`,
      `<b>Changes often</b>: fine creases, short branches, thin lines on the thumb mound and fine lines near the wrist.`,
     ]),
     `Traditional palmistry knew this. It read the non-dominant hand as the foundation, the dominant hand as what you have built, and fine lines as your current flow.`,
    ]],
    ['why', 'What makes palm lines look different', [
     ul([
      `<b>Age</b>: skin loses elasticity and moisture over time, so fine creases multiply and the area around the major lines can look busier.`,
      `<b>How you use your hands</b>: playing an instrument, sports, tools or long hours of typing can deepen creases in particular directions.`,
      `<b>Weight and palm padding</b>: changes in how padded the palm is affect crease depth and how long lines appear.`,
      `<b>Skin condition</b>: dry skin makes fine lines stand out; moisturized skin or hand cream makes lines look fainter. Seasons matter too.`,
      `<b>Temporary states</b>: hands soaked in water, contracted from cold or slightly swollen all show lines differently.`,
     ]),
     `Tradition says "change your mindset and life, and your palm changes too". That is not scientifically proven, but since hand use and habits can affect fine lines, it is not entirely wrong either.`,
    ]],
    ['photo', 'Why your lines look different in photos', [
     `If you photograph the same hand several times and get slightly different results in the app, it is usually the photo conditions, not your palm, that changed.`,
     ul([
      `Different light direction and brightness make the same line look deeper or fainter.`,
      `How far you spread your fingers and flatten your palm changes how long and curved lines look.`,
      `Camera distance and angle subtly shift how lines relate to each other.`,
      `A faint fate line or branch may be detected in one photo and missed in the next.`,
     ]),
     `So if you want to see real change, keeping photo conditions identical matters more than anything.`,
    ]],
    ['log', 'How to keep a palm log', [
     ol([
      `<b>Set a baseline</b>: choose which hand to photograph and use the same one every time. Logging both hands is even better.`,
      `<b>Fix place and light</b>: the same window at the same time of day (say, 10 a.m.) in natural light.`,
      `<b>Fix your pose</b>: fingers slightly apart, palm flat, and the same camera distance (about 25 to 30 cm) every time.`,
      `<b>Fix your hand's condition</b>: wash and fully dry your hands, and shoot before applying hand cream.`,
      `<b>Pick an interval</b>: once a month or once a season is plenty. More often, and you will barely see differences.`,
      `<b>Add notes</b>: jot down life changes from that period (a new job, a new sport, practicing an instrument). Comparing later becomes much more fun.`,
      `<b>Compare</b>: put two photos side by side and focus on line ends, branches and fate line clarity rather than the big lines.`,
     ]),
     `If you want to log app results too, take a screenshot of the result screen. Hoa never stores your photo on a server, so your log stays on your phone.`,
    ]],
    ['kids', 'Children\'s palms and differences between hands', [
     `Children's palms often look simpler, with fewer lines than adults'. The major creases are already there, but fine lines multiply as the child grows and uses their hands. Photographing a child's palm under the same conditions each year makes a charming growth record.`,
     `Logging differences between your two hands is another good method. On your first entry, photograph both hands side by side and compare:`,
     ul([
      `How do the lengths and end points of the life, head and heart lines differ between hands?`,
      `Is there a fate line on only one hand?`,
      `Which hand has more branches and fine lines?`,
      `Does the difference grow or shrink over time?`,
     ]),
     `Traditionally, the dominant hand shows more change. In practice the dominant hand's skin folds and rubs more often, so fine-line changes may indeed show more there.`,
    ]],
    ['qna', 'Frequently asked questions', [
     ul([
      `<b>How long before I see change?</b> It varies, but meaningful differences usually appear over months to years. Differences over a few weeks are mostly photo conditions.`,
      `<b>My fox type changed in the app.</b> Usually the photo conditions changed, or your hand sits on a boundary so a small difference tips it to another fox. Use the result from your clearest photo as your reference.`,
      `<b>Which hand should I log?</b> Both is best. If you pick one, choose your dominant hand.`,
     ]),
    ]],
    ['myths', 'Myths about change', [
     ul([
      `<b>"Drawing on your lines or surgically altering them changes your luck."</b> Palm lines are symbols of tendencies, not causes of luck. Changing a line does not change your life.`,
      `<b>"Fading lines mean your luck has turned."</b> Clarity depends heavily on skin condition and photo conditions.`,
      `<b>"A child's palm will be completely different as an adult."</b> The basic structure of the major creases stays; fine lines develop with growth.`,
     ]),
    ]],
   ],
   related: ['photo-checklist', 'life-line-patterns', 'east-vs-west', 'fate-line-changes'],
  },
  // ------------------------------------------------------------------
  compatibility: {
   emo: '🤝', card: 'Comparing palms with a partner or friend', small: 'Similarities · complements · conversation starters',
   crumb: 'Comparing palms',
   title: 'How to Compare Palms with a Partner or Friend: Similarities and Complements · Hoa the Fox Sage',
   desc: 'A practical guide to reading palms together: comparing heart, head, life and fate lines one by one, what similar and different palms suggest, conversation starters and things to avoid.',
   h1: '🤝 How to compare palms with a partner or friend',
   bubble: 'Ho ho, lay two palms side by side and the stories double. Let us find where your roads run together and where they cross.',
   lead: `Palm reading is far more fun with two people. Lay your palms side by side, notice that "my heart line curves but yours is straight", and before long you are talking about how you each feel and express things. This is not a guide to judging whether you are "compatible". Instead, it is a practical walkthrough of what to compare line by line, how to read similarities and differences, and which questions open up a good conversation.`,
   note: `The Hoa the Fox Sage app analyzes one person's palm photo at a time. Each of you can run your own analysis, then lay the results (fox type, scores and line measurements) side by side and compare them in the order below. This article is a traditional palmistry reference.`,
   sections: [
    ['prepare', 'Preparation: compare like with like', [
     ol([
      `Agree on the same hand for both of you, such as your dominant hands. If you have time, compare both hands.`,
      `Look in the same place under the same light with palms flat. If you are comparing photos, take them under the same conditions.`,
      `Each run the Hoa app and note your fox type, four scores and line measurements.`,
      `Agree up front that the goal is "how are we different?", not "who has the better palm?"`,
     ]),
    ]],
    ['heart', 'Heart lines: how you express feelings', [
     ul([
      `<b>Both curved</b>: an expressive pair. You notice each other's affection easily, but emotions can surge together, so a rule of pausing before reacting helps.`,
      `<b>Both straight</b>: calm and stable. With little said out loud you may only guess at each other's feelings, so set aside time now and then to say it in words.`,
      `<b>Curved + straight</b>: the most common and most complementary pairing. One brings atmosphere, the other stability. The key is knowing you speak different languages of affection.`,
      `<b>Different end points</b>: when an index-finger ending (idealist) meets a middle-finger ending (pragmatist), your pictures of a relationship may differ. Align concrete expectations like anniversaries and how often you text.`,
     ]),
     `See <a class="link" href="/guide/heart-line-love/">heart line shapes and love styles</a> for more on reading heart lines.`,
    ]],
    ['head', 'Head lines: speed and style of decisions', [
     ul([
      `<b>Long + short head lines</b>: one deliberates, the other decides on the spot. Split roles for decisions like trip plans or big purchases: the short line narrows options quickly, the long line does the final review.`,
      `<b>Straight + sloping</b>: realist meets imaginer. Ideas plus execution make a strong pair for building something together.`,
      `<b>Similar head lines</b>: your thinking flows alike, so conversation is easy. You may share blind spots, though, so get an outside opinion on big decisions.`,
     ]),
    ]],
    ['life', 'Life lines: energy and daily rhythm', [
     ul([
      `<b>Wide curve + narrow curve</b>: an active person and a calm one. Weekends may look different, so plan both shared activities and time to recharge separately.`,
      `<b>Both wide</b>: a couple or friendship that loves exploring and staying active together.`,
      `<b>Both narrow</b>: a relationship comfortable with quiet time together.`,
     ]),
    ]],
    ['fate', 'Fate lines: sense of direction', [
     `Fate lines vary so much that one person often has a clear line and the other none. The clear line is read as bringing plans and goals to the relationship; the missing line, flexibility and spontaneity. Knowing this difference makes long-term talks (moving, careers, savings) much smoother. See <a class="link" href="/guide/fate-line-changes/">when the fate line is missing or split</a> for more.`,
    ]],
    ['fox', 'Comparing fox types', [
     `The twelve foxes in the Hoa app are names that bundle palm signals into an easy-to-grasp personality. Once you both have a fox, look up the "good matches" on each fox's page in the <a class="link" href="/foxes/">twelve foxes guide</a>.`,
     ul([
      `The same fox means similar palm signals, so you likely share a lot of common ground and tastes.`,
      `Different foxes: compare each fox's strengths and talk about what you each bring.`,
      `Fox types can change with the photo, so enjoy the result lightly.`,
     ]),
    ]],
    ['others', 'With friends, family and coworkers', [
     `Comparing palms is not just for couples. Shift the focus with the relationship and the conversation becomes genuinely useful.`,
     ul([
      `<b>Friends</b>: compare life line curves (activity level) and heart lines (expression). You will end up talking about who plans the outings and who livens them up.`,
      `<b>Family</b>: lay parents', children's and siblings' palms side by side and look for shared lines. Hand shapes and crease structures are often surprisingly alike.`,
      `<b>Coworkers</b>: comparing head lines (decision speed and style) can lead to a light chat about splitting work. Never use palm reading in performance reviews or hiring; it would be unfair.`,
     ]),
    ]],
    ['sheet', 'A sample comparison sheet', [
     `Recording these items in a table makes it easy to compare again later.`,
     ul([
      `<b>Heart line</b>: curve (curved/straight), end point (index/between/middle/edge), forked or not`,
      `<b>Head line</b>: length (long/medium/short), slope (straight/sloping), start (joined to life line or apart)`,
      `<b>Life line</b>: curve width (wide/average/narrow), branches or not`,
      `<b>Fate line</b>: present/faint/absent, start point`,
      `<b>Hoa result</b>: fox type, money, love, health and career scores`,
      `<b>Three similarities / three differences</b>: fill these in together while you talk`,
     ]),
     `Filling in that last row together is the real point of the exercise. Similarities give you common ground; differences give you clues to understanding each other.`,
    ]],
    ['questions', 'Ten conversation starters', [
     ol([
      `How do you usually show it when you are happy?`,
      `When something bothers you, do you say so right away or later?`,
      `How long do you think before a big decision?`,
      `Spontaneous trips: love them or hate them?`,
      `How much time alone do you need?`,
      `What are you most absorbed in these days?`,
      `Where do you want to be in five years?`,
      `What is something I did that you were really grateful for?`,
      `In what ways do you think we are alike?`,
      `In what ways do you think we are different?`,
     ]),
    ]],
    ['caution', 'Things to avoid', [
     ul([
      `<b>Do not pass judgment</b>: "our palms say we are not compatible" misses the point. Relationships are built by effort, not by lines.`,
      `<b>Only with consent</b>: a palm photo is personal. Look at or photograph someone's palm only if they agree. Hoa never uploads photos to a server, but be thoughtful about sharing.`,
      `<b>Do not decide on marriage or breakups by palm</b>: make important decisions through conversation and real experience.`,
     ]),
    ]],
   ],
   related: ['heart-line-love', 'head-line-career', 'fate-line-changes', 'hand-shapes'],
  },
  // ------------------------------------------------------------------
  'east-vs-west': {
   emo: '🌏', card: 'Eastern vs. Western palmistry', small: 'Which hand · line names · reading approach',
   crumb: 'East vs. West',
   title: 'Eastern vs. Western Palmistry: From Which Hand to Read to How Lines Are Interpreted · Hoa the Fox Sage',
   desc: 'How do Eastern and Western palmistry differ? Origins and history, which hand each reads, the names of lines and regions, differences in interpretive approach, and palm reading culture today.',
   h1: '🌏 Eastern and Western palmistry compared',
   bubble: 'Ho ho, sages of the East and the West looked at the same palm and told different tales. Set them side by side and you see more.',
   lead: `Palm reading traditions go back a long way in both East and West. Looking at the same life line, one tradition calls it the "earth line" while another describes it as the line encircling the mount of Venus. Which hand to read first, how to divide the palm and what a reading is for also differ. This guide compares the origins of the two traditions, their rules for left and right hands, the names of lines and regions, and their interpretive approaches, and explains which stories Hoa draws on.`,
   note: `This article introduces the history and differences of palm reading cultures as a traditional palmistry reference. The Hoa the Fox Sage app focuses on the four major lines shared by both traditions and does not measure the eight trigram regions or mount height.`,
   sections: [
    ['origin', 'Origins and history', [
     ul([
      `<b>East</b>: in China, palm reading developed alongside face reading as a branch of physiognomy, the study of reading temperament and fortune from appearance. It spread to Korea and Japan, where each country made it its own. India also has a long, continuous palm reading tradition.`,
      `<b>West</b>: records of hand reading go back to ancient Greece. Through the Middle Ages and the Renaissance it merged with astrology, producing the system of naming fingers and mounts after planets. In the 19th and early 20th centuries, famous palmists such as "Cheiro" popularized it, and the four-element classification of hand shapes spread around the same time.`,
     ]),
     `The two traditions influenced each other, so the palm reading we encounter today often blends Eastern and Western elements.`,
    ]],
    ['hands', 'Left and right: how the rules differ', [
     ul([
      `<b>The traditional Eastern rule: "men left, women right"</b>. Men's left hands and women's right hands are read first, a rule said to come from yin-yang thought, where left is yang and right is yin. Some still use it, but these days it is often combined with the dominant-hand rule.`,
      `<b>The common Western rule: the dominant hand</b>. The non-dominant hand shows your foundation; the dominant hand shows what you have built. Regardless of gender, a right-hander's left hand is the foundation and right hand the present.`,
      `<b>What they share</b>: both traditions valued comparing both hands. Not judging from one hand alone is a shared piece of wisdom.`,
     ]),
     `The Hoa app does not distinguish left from right; it reads whichever palm is in the photo. See <a class="link" href="/guide/hands/">left or right hand, and photo tips</a> for more.`,
    ]],
    ['names', 'Names of lines and regions', [
     ul([
      `<b>Life line</b>: some Eastern traditions call it the "earth line", symbolizing foundational strength, family and vitality. In the West it is the life line encircling the mount of Venus, read for energy and the flow of daily life.`,
      `<b>Head line</b>: in the East, the "human line", symbolizing wisdom and dealings between people. The Western head line reads thinking style.`,
      `<b>Heart line</b>: in the East, the "heaven line", symbolizing relations with elders and superiors and the spirit of the heart. The Western heart line reads love and emotional expression.`,
      `<b>Fate line</b>: Eastern stories often tie it to advancement and business; in the West it is the line of Saturn, read for responsibility and career.`,
      `<b>Regions</b>: Eastern traditions divide the palm into eight regions matching the eight trigrams plus a center, while the West uses planetary mounts like Venus and Jupiter.`,
     ]),
     `The heaven, human and earth lines reflect an Eastern worldview of holding sky, people and ground in one palm. The names alone reveal how differently the two traditions looked at the hand.`,
    ]],
    ['view', 'Different approaches to interpretation', [
     ul([
      `<b>East: the flow of fortune and harmony</b>. Eastern palmistry was used alongside face reading and birth-chart traditions, and tended to look at the timing and harmony of a person's fortune. The hand's color, warmth and the balance of its regions mattered too.`,
      `<b>West: personality and temperament</b>. Western palmistry systematically breaks down hand shape, fingers, mounts and lines to analyze character and talent. In the modern era many tried to explain it in psychological language.`,
      `<b>Today</b>: popular palm culture in Korea and Japan delights in naming special shapes, like the simian line, the M on the palm, or Japan's "conqueror's line". In the West, the four-element hand types and mount readings are especially popular.`,
     ]),
    ]],
    ['asia', 'Palm reading in Korea, Japan and India', [
     ul([
      `<b>Korea</b>: palm reading settled into everyday life alongside face reading. A classic example is the widespread belief that people with a simian line "either succeed big or are very stubborn". Today, looking up special shapes like the M or the money line on social media is popular.`,
      `<b>Japan</b>: palm reading is hugely popular, with distinctive names for particular shapes. For example, when the fate, sun and money lines meet at one point, it is called the "conqueror's line". There are many books and TV segments on the subject.`,
      `<b>India</b>: an ancient palm reading tradition known as Hasta Samudrika Shastra reads hand shape, lines and small palm markings together, often linked with astrology. Some believe parts of Western palmistry were influenced by Indian tradition.`,
     ]),
     `The way each culture enjoys it differs, but the wish to find your own story in your palm is the same everywhere. That is why palm reading is still a conversation starter all over the world.`,
    ]],
    ['hoa', 'Which stories does Hoa draw on?', [
     `Hoa focuses on the shapes of the four major lines that appear in both Eastern and Western palmistry (life, head, heart and fate), turning widely shared traditional readings into playful stories. The rules favor signals read similarly in both traditions, such as adding to the love score when the heart line reaches below the index finger.`,
     `Features that are hard to judge from one photo, such as trigram regions, mount height, or the hand's color and warmth, are not used. The process is explained openly in <a class="link" href="/guide/how/">how Hoa reads palms</a>.`,
    ]],
    ['tips', 'Tips for enjoying both traditions', [
     ol([
      `Look at both hands, and read them the Eastern way (by gender) and the Western way (by dominant hand). Comparing how the readings change is half the fun.`,
      `Call the same line by both its Eastern name (heaven, human, earth) and its Western name to understand what it symbolizes from more angles.`,
      `In either tradition, palm reading is a story for reflection and conversation. Use it to think about who you are, not as a fixed prophecy.`,
     ]),
    ]],
   ],
   related: ['mounts', 'hand-shapes', 'palm-changes', 'm-line'],
  },
  // ------------------------------------------------------------------
  'photo-checklist': {
   emo: '📸', card: 'Palm photo checklist', small: 'Light · background · angle · focus · troubleshooting',
   crumb: 'Photo checklist',
   title: 'Palm Photo Not Working? A Practical Checklist for Light, Background, Angle and Focus · Hoa the Fox Sage',
   desc: 'Lines not detected, or different results every time? A practical checklist for lighting, background, angle, focus and hand condition, with fixes by symptom, for clearer palm photos.',
   h1: '📸 Palm photo not working? A practical checklist',
   bubble: 'Ho ho, even a sage\'s eyes blur in a dark room. Fix the light and the angle, and the lines come out far clearer.',
   lead: `Palm lines are thinner and fainter than most people expect. Depending on how you take the photo, the same hand can show crisp lines or almost none. If the Hoa app tells you lines are hard to detect, or your results change every time, it is almost always the photo conditions. The basics are in <a class="link" href="/guide/hands/">left or right hand, and photo tips</a>; this article goes further, with item-by-item checklists for light, background, angle, focus and hand condition, plus fixes by symptom.`,
   note: `The Hoa the Fox Sage app finds the four major lines in your photo and measures their length, curvature, breaks and branches. Photos are analyzed only on your phone (in the browser) and never stored on a server.`,
   sections: [
    ['light', '1. Lighting checklist', [
     ul([
      `<b>Brightness</b>: does your palm look bright enough on screen? In dim light the camera smooths away noise and fine lines with it.`,
      `<b>Evenness</b>: is one side of the palm bright and the other in shadow? Keep the shadow of your phone or body off your hand.`,
      `<b>Natural light</b>: bright indirect light by a window is best. Direct sunlight is so strong it can wash lines out.`,
      `<b>Flash off</b>: a flash blows out the center of the palm and erases lines.`,
      `<b>Slightly angled light</b>: light coming a little from the side (from above the fingers) casts faint shadows in the creases and makes lines stand out. Too far to the side, though, and the shadows of the mounts look like lines.`,
      `<b>Color temperature</b>: very yellow or red light lowers the contrast between skin and lines. Use white light where possible.`,
     ]),
    ]],
    ['bg', '2. Background checklist', [
     ul([
      `<b>Plain background</b>: a dark, plain surface (a black desk, a dark cloth) sharpens the hand's outline so the palm is easier to find.`,
      `<b>Contrast with your skin</b>: avoid beige floors or wooden desks close to your skin tone.`,
      `<b>No glare</b>: glass or glossy desks reflect light and create bright smudges on the palm.`,
      `<b>Nothing else in frame</b>: keep other people's hands and hand-shaped objects out of the shot.`,
     ]),
    ]],
    ['angle', '3. Angle and distance checklist', [
     ul([
      `<b>Straight on</b>: the camera should be parallel to your palm. An angled shot squashes the lines on one side.`,
      `<b>The right distance</b>: the palm should fill 60 to 70 percent of the frame, with the first wrist crease and the base of the fingers both in shot. About 25 to 30 cm usually works.`,
      `<b>Standard lens (1x)</b>: the ultra-wide (0.5x) lens distorts the edges, and getting too close blurs focus.`,
      `<b>Fingers slightly apart</b>: pressed together, the upper palm creases fold; spread too wide, the palm stretches and lines flatten.`,
      `<b>Straight wrist</b>: bending it back stretches the palm; bending it forward deepens creases and exaggerates lines.`,
     ]),
    ]],
    ['focus', '4. Focus and camera settings checklist', [
     ul([
      `<b>Tap to focus on the palm</b>: tap the center of your palm on screen before shooting.`,
      `<b>Prevent shake</b>: rest your elbow on a table or hold the phone firmly with your other hand. Shake is the first thing that erases fine lines.`,
      `<b>Portrait mode and beauty filters off</b>: skin-smoothing features are effectively line erasers.`,
      `<b>Clean the lens</b>: a fingerprint on the lens fogs the whole picture. It is a surprisingly common culprit.`,
      `<b>Avoid digital zoom</b>: moving closer is sharper than zooming in.`,
     ]),
    ]],
    ['hand', '5. Hand condition checklist', [
     ul([
      `<b>Clean, dry hands</b>: wash and dry them fully. Water and sweat reflect light.`,
      `<b>Hand cream afterwards</b>: creams and oils fill the lines and add shine.`,
      `<b>Not too cold</b>: cold hands contract, adding fine creases that make the lines look busy.`,
      `<b>Check for ink and stickers</b>: doodles on the palm can be mistaken for lines.`,
      `<b>Rings and watches</b>: generally fine, but make sure a ring turned palm-side or a watch does not cover the palm.`,
     ]),
    ]],
    ['symptoms', 'Fixes by symptom', [
     ul([
      `<b>The app says lines are hard to detect</b> → move somewhere brighter, turn the flash off, flatten your palm and try again.`,
      `<b>Only the fate line is missing</b> → it is naturally the faintest line. Angle the light from above the fingers and take two or three shots. If it still does not show, your palm may simply not have one.`,
      `<b>The life line comes out short</b> → make sure the first wrist crease is in the frame. If the bottom of the palm is cut off, the life line is detected as short.`,
      `<b>Different results every time</b> → fix the distance, the light and how far you open your hand. Use your clearest photo as the reference.`,
      `<b>Too many lines, or lines in odd places</b> → fine creases may be standing out. Even out the light, warm your hands and try again.`,
      `<b>The photo looks yellow or dark</b> → move to white light or daylight.`,
     ]),
    ]],
    ['pick', 'Picking the best shot', [
     `Even with good conditions, take two or three photos and choose. Check them in this order.`,
     ol([
      `Zoom in on the area between thumb and index finger where the life and head lines begin. If it is blurry, focus landed on the fingers or the background.`,
      `Make sure there is no washed-out white patch in the middle of the palm.`,
      `Confirm that the wrist crease and the base of the fingers are both in the frame.`,
      `Pick the photo where the faint fate line shows best. If the fate line is visible, the other lines are captured well too.`,
     ]),
    ]],
    ['device', 'Phone camera tips', [
     ul([
      `<b>Lock focus and exposure</b>: in many camera apps, pressing and holding on the screen locks focus and exposure, so brightness does not jump when your hand moves. Handy for comparison shots.`,
      `<b>Exposure adjustment</b>: after focusing, nudge the brightness slider down slightly to keep the palm from washing out.`,
      `<b>HDR</b>: auto HDR usually helps, but if lines look unnaturally harsh or smeared, try turning it off.`,
      `<b>Timer</b>: if one-handed shooting is awkward, use a 2 to 3 second timer or ask someone to help. Shake drops dramatically.`,
      `<b>Shoot in the app or pick from your gallery</b>: you can also take a good photo with your normal camera app using the settings above and choose it from your gallery.`,
     ]),
    ]],
    ['final', 'A 30-second final check', [
     ol([
      `Hands washed and dried?`,
      `Bright, even light, flash off?`,
      `Dark, plain background?`,
      `Camera parallel to the palm, 1x lens, 25 to 30 cm away?`,
      `Palm filling 60 to 70 percent of the frame, wrist crease and finger bases included?`,
      `Tapped to focus on the palm?`,
     ]),
     `All six checked? Then it is time to show Hoa your palm. Your photo is analyzed only on your phone and never stored.`,
    ]],
   ],
   related: ['palm-changes', 'life-line-patterns', 'm-line', 'compatibility'],
  },
 },
};
