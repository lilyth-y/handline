// English counterparts for guides-batch2.ko.mjs (structure must match for i18n tests).
const ul = (items) => `<ul class="trait-list">${items.map((x) => `<li>${x}</li>`).join('')}</ul>`;
const ol = (items) => `<ol class="step-list">${items.map((x) => `<li>${x}</li>`).join('')}</ol>`;
const BATCH_DATE = '2026-12-14';
const NOTE_TRAD = 'The Hoa the Fox Sage app focuses on the four major lines. This article covers traditional palmistry references; sun, marriage and bracelet lines are not measured separately.';
const DISC = 'This is entertainment and self-reflection, not medical, legal or financial advice.';

export default {
 'beginner-guide': {
  emo: '📖', card: 'Palm reading for beginners', small: 'Order · vocabulary · mistakes',
  crumb: 'Beginner guide',
  title: 'Beginner palm reading: the four major lines · Hoa the Fox Sage',
  desc: 'How to read the life, head, heart and fate lines in order, basic vocabulary, and mistakes to avoid when you start at home.',
  h1: '📖 Palm reading for beginners',
  bubble: 'Start with the four big lines. The rest of the palm will make sense later.',
  lead: 'Palmistry is symbolic language, not a verdict on your future. One line’s length does not define your whole life. Instead, creases are a mirror for energy, thought and feeling. This guide walks complete beginners through a calm first reading at home. Hoa the Fox Sage uses the same four lines in photos, so you can compare what you see with the app afterward.',
  note: NOTE_TRAD + ' ' + DISC,
  sections: [
   ['why', 'Why read palms at all?', [
    'Traditional palmistry is observation and story, not fortune-telling. Lines shift appearance with light and skin condition. Treat a reading like a light journal entry about today’s you.',
    'It never replaces medical tests or career counseling. For health, see a clinician; for money or law, see qualified professionals.',
    'Hoa analyzes photos only on your device and does not store them. After this guide, try the app to see how words become numbers and fox types.',
   ]],
   ['vocab', 'Core vocabulary', [
    ul([
     '<b>Life line</b>: the big curve around the thumb. Vitality and rhythm, not lifespan.',
     '<b>Head line</b>: horizontal line across the upper palm. Thinking style and balance of realism and imagination.',
     '<b>Heart line</b>: horizontal line under the fingers. How you open your heart. Not a marriage counter.',
     '<b>Fate line</b>: vertical line toward the middle finger. Optional; direction and work attitude.',
    ]),
    'Minor lines come later in the <a class="link" href="/guide/minor/">minor lines guide</a>. Four lines are enough to start.',
   ]],
   ['steps', 'Suggested order', [
    ol([
     'Compare both hands in good light. See <a class="link" href="/guide/hands/">which hand to read</a>.',
     'Note the life line’s curve, head line slope, where the heart line ends, and whether a fate line shows.',
     'Write start points and spacing between neighbors before judging length.',
     'Recheck breaks with another photo; many are shadow or fold artifacts.',
     'End with a gentle note, not a verdict.',
    ]),
   ]],
   ['mistakes', 'Common beginner mistakes', [
    ul([
     '<b>One line only</b>: lines work in context.',
     '<b>One hand only</b>: tradition uses both active and passive hands.',
     '<b>Dark photos</b>: missing lines look “absent”. Use the <a class="link" href="/guide/photo-checklist/">photo checklist</a>.',
     '<b>Negative labels</b>: breaks can mean transitions, not doom.',
    ]),
   ]],
  ],
  related: ['life', 'hands', 'how', 'palm-myths'],
 },
 'sun-line': {
  date: BATCH_DATE,
  dateModified: BATCH_DATE,
  emo: '☀️', card: 'Sun (Apollo) line', small: 'Place · length · absent line',
  crumb: 'Sun line',
  title: 'Sun line (Apollo line) in traditional palmistry · Hoa the Fox Sage',
  desc: 'Find the vertical Apollo line rising from under the ring finger, tell it apart from fate line and horizontal creases, and read length and branches as symbolism.',
  h1: '☀️ Reading the sun line',
  bubble: 'Some palms carry a fine vertical track under the ring finger, not a line across the palm.',
  lead: 'The sun or Apollo line usually starts on the mount under the ring finger and runs upward toward that finger. It is not the head or heart line crossing the palm. Tradition links it to creativity, expression and satisfaction in work, not automatic wealth. Hoa does not measure this line; use this article when inspecting your palm by eye.',
  note: 'Start with the <a class="link" href="/guide/minor/">minor lines overview</a>, then use this page for sun line placement and myths.',
  fine: 'If the sun line is faint, read expression through head and heart line stories too.',
  sections: [
   ['find', 'How to find it', [
    'Spread the palm and look at the padded area under the ring finger. A faint vertical crease climbing toward the finger is the classic sun line. The fate line often rises centrally from the wrist; the sun line sits to its ring-finger side.',
    'Do not confuse horizontal wrinkles with the head or heart lines. Direction and start point matter. Side lighting helps faint lines.',
   ]],
   ['tell', 'Tell similar lines apart', [
    ul([
     '<b>Fate line</b>: vertical toward the middle finger, often more central.',
     '<b>Marriage lines</b>: short horizontals on the little-finger edge. See the <a class="link" href="/guide/marriage-line/">marriage line guide</a>.',
     '<b>Head and heart lines</b>: bold horizontals across the upper palm.',
     '<b>Health line</b>: diagonal toward the little finger, not a sun line.',
    ]),
    'Tilt the hand slightly so a shadow is not faking a crease in one photo.',
   ]],
   ['read', 'Length, depth, branches', [
    ul([
     '<b>Long and clear</b>: moments of being seen, performance, craft shown to others.',
     '<b>Fading or broken</b>: shifting interests, not bad luck.',
     '<b>Upward branch</b>: new hobby or side project.',
     '<b>Downward branch</b>: rest and recharge.',
     '<b>Near the heart line</b>: recognition through relationships.',
     '<b>Near the head line</b>: recognition through skill and results.',
    ]),
   ]],
   ['none', 'When it is faint or missing', [
    'Very common. Tradition also describes backstage mastery and quiet completion. Use major line stories from the app as your base.',
   ]],
   ['myths', 'Myths', [
    ul([
     '<b>Sun line = celebrity</b>: symbolism only.',
     '<b>Sun line = money</b>: different from the mercury line.',
     '<b>No line = no talent</b>: false; talent is never one crease.',
    ]),
   ]],
  ],
  related: ['minor', 'mounts', 'm-line', 'photo-checklist'],
 },
 'marriage-line': {
  emo: '💍', card: 'Marriage (union) lines', small: 'Place · count myths',
  crumb: 'Marriage lines',
  title: 'Marriage lines under the little finger · Hoa the Fox Sage',
  desc: 'Short horizontal lines under the little finger: relationship symbolism without counting weddings.',
  h1: '💍 Marriage (union) lines',
  bubble: 'Small lines, big metaphors. Do not count them as weddings.',
  lead: 'These fine horizontals sit between the heart line and the little finger. Tradition speaks of deep bonds and partnership, not a scoreboard of marriages. Hoa never predicts marriage count or divorce.',
  note: NOTE_TRAD,
  sections: [
   ['loc', 'Location', [
    'Lift the little finger slightly and look for short parallels above the wrist-side folds. “Later” placement is symbolic age talk, not a calendar.',
    'Compare both hands: innate tendency versus lived habit.',
   ]],
   ['shape', 'Shapes', [
    ul([
     '<b>One clear line</b>: depth and loyalty in bonds.',
     '<b>Several short lines</b>: varied meetings, not a wedding tally.',
     '<b>Upward tip</b>: warm closure or fond memory.',
     '<b>Downward tip</b>: heavy learning period.',
     '<b>Break</b>: stage change, not guaranteed separation.',
     '<b>Close to heart line</b>: quick to open emotionally.',
    ]),
   ]],
   ['with-heart', 'Read with the heart line', [
    'Heart line length and curve color how you love. App love scores come from heart line measures, not marriage lines.',
   ]],
   ['myths', 'Myths', [
    ul([
     '<b>Line count = marriages</b>: discredited shortcut.',
     '<b>Deep = happy</b>: depth follows skin and photo light.',
     '<b>No lines = alone forever</b>: very common to see none.',
    ]),
   ]],
  ],
  related: ['heart-line-love', 'heart', 'compatibility', 'palm-myths'],
 },
 'mercury-line': {
  emo: '💰', card: 'Mercury (money) line', small: 'Start · curve · myths',
  crumb: 'Mercury line',
  title: 'Mercury line and everyday resource habits · Hoa the Fox Sage',
  desc: 'The diagonal under the little finger: negotiation and craft, not lottery numbers.',
  h1: '💰 Mercury line',
  bubble: 'This line talks about how resources move, not your bank password.',
  lead: 'Starting near the little finger, the mercury line curves inward. Tradition stresses trade, skill and connecting people, not investment tips. App wealth scores are playful text from major lines.',
  note: NOTE_TRAD,
  sections: [
   ['find', 'Finding it', [
    'Look for a small diagonal from the little finger root. Curves toward the life line suggest saving; toward the center suggest circulation.',
    'Hand work can deepen creases here.',
   ]],
   ['types', 'Shapes', [
    ul([
     '<b>Long curve</b>: planned flows, side income imagery.',
     '<b>Several short lines</b>: many small streams.',
     '<b>Touching life line</b>: tight link between daily life and money story.',
     '<b>Break</b>: habit change, not crisis prophecy.',
    ]),
   ]],
   ['habits', 'Habits, not headlines', [
    'Ask how you spend attention and time. Real answers live in budgets and journals, not creases.',
   ]],
   ['app', 'And the app', [
    'Hoa does not trace the mercury line. Wealth text mixes major line measures. A clear palm crease may still be invisible to the camera.',
   ]],
  ],
  related: ['minor', 'head-line-career', 'mounts', 'palm-myths'],
 },
 'bracelet-lines': {
  emo: '⭕', card: 'Bracelet (rascette) lines', small: 'Count · breaks',
  crumb: 'Bracelet lines',
  title: 'Bracelet lines at the wrist · Hoa the Fox Sage',
  desc: 'Horizontal wrist creases as symbolism for rhythm and stability, not lifespan.',
  h1: '⭕ Bracelet lines',
  bubble: 'The wrist guards the palm like a gate.',
  lead: 'Bracelet or rascette lines wrap the wrist. Many traditions call them baseline rhythm, though anatomy explains most of what you see. This article stays symbolic and light.',
  note: NOTE_TRAD + ' Not measured by the app.',
  sections: [
   ['count', 'How many lines?', [
    'One to three is typical; four appears sometimes. Age math per line varies by school; treat it as play.',
    ul([
     '<b>One clear line</b>: simple routines.',
     '<b>Two lines</b>: balance motif.',
     '<b>Three or more</b>: layered experience metaphor.',
    ]),
   ]],
   ['shape', 'Breaks and chains', [
    'Apparent breaks shift when you flex the wrist. Star shapes are usually overlapping fine lines.',
   ]],
   ['care', 'Photos', [
    'Include the first wrist crease when photographing or life line length skews. See the <a class="link" href="/guide/photo-checklist/">checklist</a>.',
   ]],
   ['myths', 'Avoid', [
    ul([
     '<b>Wrist lines predict death</b>: no.',
     '<b>More lines = more luck</b>: anatomy.',
     '<b>Break = serious illness</b>: not medical.',
    ]),
   ]],
   ['daily', 'Everyday use', [
    'Bracelet lines are a gentle reminder to include the wrist in photos so the life line length stays honest. Notice how typing-heavy days make wrist creases look sharper.',
    'The app does not score bracelet lines, but cropping the wrist shortens measured life lines in photos.',
   ]],
  ],
  related: ['life', 'palm-changes', 'hands', 'photo-checklist'],
 },
 'girdle-of-venus': {
  emo: '💫', card: 'Girdle of Venus', small: 'Place · sensitivity',
  crumb: 'Girdle of Venus',
  title: 'Girdle of Venus: sensitivity arc · Hoa the Fox Sage',
  desc: 'A fine arc between life and heart territories: aesthetics and empathy, not moral judgment.',
  h1: '💫 Girdle of Venus',
  bubble: 'Sometimes a quiet ring of feeling hugs the thumb side.',
  lead: 'This arc runs under the heart line along the life line’s inner edge. Old books mixed it with scandal; modern reading prefers art and empathy language.',
  note: NOTE_TRAD,
  sections: [
   ['spot', 'Not the heart line', [
    'Heart line is the bold upper horizontal; the girdle sits lower, hugging the thumb mount. Move the hand to rule out shadow arcs.',
   ]],
   ['read', 'Traditional tones', [
    ul([
     '<b>Clear arc</b>: aesthetic pull, deep reaction to stories and music.',
     '<b>Broken arc</b>: seasons of needing boundaries.',
     '<b>Double arc</b>: rare metaphor for layered intuition.',
     '<b>Absent</b>: normal; sensitivity still exists.',
    ]),
   ]],
   ['life', 'Daily use', [
    'Ask whether you feed your senses and whether solitude is sufficient. Rest can change how lines look.',
   ]],
   ['myths', 'Myths', [
    ul([
     '<b>Girdle = vice</b>: outdated.',
     '<b>Girdle = instability</b>: cannot conclude.',
    ]),
   ]],
   ['pairs', 'Pair with other lines', [
    'A clear girdle plus a long curved heart line suggests you recharge through shared art and conversation. A straight head line with little girdle may show care through plans, not words. Neither is superior.',
    'Read alongside <a class="link" href="/guide/hand-shapes/">hand shapes</a> for a fuller picture.',
   ]],
  ],
  related: ['heart', 'mounts', 'hand-shapes', 'intuition-line'],
 },
 'intuition-line': {
  emo: '🔮', card: 'Intuition (luna) line', small: 'Moon mount · travel metaphor',
  crumb: 'Intuition line',
  title: 'Intuition line along the moon mount · Hoa the Fox Sage',
  desc: 'A rare crescent on the outer palm: imagination and change, not supernatural claims.',
  h1: '🔮 Intuition line',
  bubble: 'A moonlit curve may or may not appear on the outer edge.',
  lead: 'The intuition or luna line follows the outer palm’s base. It is uncommon. Tradition links it to imagination and curiosity about new places, not psychic proof. Hoa does not score it.',
  note: NOTE_TRAD,
  sections: [
   ['find', 'Finding it', [
    'View the hand from the side along the little finger edge. Do not confuse life line branches with a full crescent.',
   ]],
   ['mean', 'Symbolism', [
    ul([
     '<b>Clear crescent</b>: image-based thinking, spatial sense.',
     '<b>Broken crescent</b>: taste reshaped by moves.',
     '<b>Many tiny arcs</b>: often fine lines only.',
    ]),
   ]],
   ['with-head', 'With the head line', [
    'A head line sloping toward the moon mount pairs with imaginative reads. The app partly reflects head line slope.',
   ]],
   ['travel', 'Travel metaphor', [
    'Branches toward the outer palm are not travel tickets. Ask if you crave new input, that is all.',
   ]],
   ['practice', 'Practice notes', [
    'Most hands lack a intuition line; note head line slope, life line outer branches and outer-edge crescents instead.',
    'Monthly photos in the same light pair nicely with the <a class="link" href="/guide/palm-changes/">changes guide</a>.',
    'No line means no prophecy; absence does not mean you lack imagination.',
   ]],
  ],
  related: ['mounts', 'head-line-career', 'east-vs-west', 'beginner-guide'],
 },
 'palm-myths': {
  emo: '❌', card: 'Palmistry myths debunked', small: 'Life · love · money · health',
  crumb: 'Myths',
  title: '15 common palmistry myths · Hoa the Fox Sage',
  desc: 'Short internet lies about life span, marriage counts, money and health, corrected with links to deeper guides.',
  h1: '❌ Common palmistry myths',
  bubble: 'No palm writes misfortune in permanent ink.',
  lead: 'Palmistry suffers from viral one-liners. Hoa keeps tones calm and entertainment-only. This page collects frequent myths and points to longer guides.',
  note: DISC,
  sections: [
   ['life', 'Life line', [
    ul([
     '<b>Short life line = short life</b>: false. See <a class="link" href="/guide/life/">life line guide</a>.',
     '<b>Break = accident</b>: often shadow. See <a class="link" href="/guide/life-line-patterns/">patterns</a>.',
     '<b>Double life line = double life</b>: overstated metaphor.',
    ]),
   ]],
   ['love', 'Heart and marriage lines', [
    ul([
     '<b>Marriage line count</b>: not reliable. See <a class="link" href="/guide/marriage-line/">marriage lines</a>.',
     '<b>Straight heart line = cold</b>: expression style, not temperature.',
    ]),
   ]],
   ['money', 'Money and success', [
    ul([
     '<b>M = rich</b>: exaggeration. See <a class="link" href="/guide/m-line/">M line</a>.',
     '<b>No mercury line = poor</b>: common to lack one. See <a class="link" href="/guide/mercury-line/">mercury line</a>.',
     '<b>Sun line = fame</b>: see <a class="link" href="/guide/sun-line/">sun line</a>.',
    ]),
   ]],
   ['special', 'Special lines and health', [
    ul([
     '<b>Simian line = disease</b>: no medical claim. See <a class="link" href="/guide/simian-line/">simian line</a>.',
     '<b>Health line diagnoses</b>: name is misleading. See <a class="link" href="/guide/minor/">minor lines</a>.',
     '<b>Palm diagnoses cancer</b>: impossible. Use clinicians.',
    ]),
   ]],
   ['app', 'App results', [
    'Fox type may shift with photo conditions. Use your clearest shot and read guides for context.',
   ]],
   ['more', 'More viral myths', [
    ul([
     '<b>Fox type change = luck change</b>: labels only.',
     '<b>Low career stars</b>: playful text, not job advice.',
     '<b>Low compare percent</b>: not a reason to end a friendship.',
     '<b>AI fortune-telling</b>: line detection only, not prophecy.',
    ]),
   ]],
  ],
  related: ['minor', 'how', 'palm-faq', 'beginner-guide'],
 },
 'palm-faq': {
  emo: '❓', card: 'Palm reading FAQ', small: 'Hands · change · photos · ethics',
  crumb: 'Palm FAQ',
  title: 'Palm reading FAQ: 12 answers · Hoa the Fox Sage',
  desc: 'Which hand to read, whether lines change, photo failures, other people’s photos, religion and science.',
  h1: '❓ Palm reading FAQ',
  bubble: 'Good questions repeat because palms deserve attention.',
  lead: 'Site-wide FAQ covers service use. This page is about reading technique and ethics.',
  note: DISC,
  sections: [
   ['hand', 'Which hand?', [
    '<b>Q. Left or right?</b><br>A. Many schools read both: passive and active hands. Right-handers often treat the right as active. Details: <a class="link" href="/guide/hands/">hands guide</a>.',
    '<b>Q. Big differences between hands?</b><br>A. Normal. See <a class="link" href="/guide/palm-changes/">changes</a>.',
   ]],
   ['change', 'Do lines change?', [
    '<b>Q. Major positions?</b><br>A. Mostly stable; fines lines shift with life and skin.',
    '<b>Q. Children’s palms?</b><br>A. Play only; creases differ from adults.',
   ]],
   ['photo', 'Photos and app', [
    '<b>Q. App missed a line?</b><br>A. Usually lighting. See <a class="link" href="/guide/photo-checklist/">checklist</a>.',
    '<b>Q. Gallery photos?</b><br>A. Fine if the palm is sharp.',
    '<b>Q. Someone else’s hand?</b><br>A. Only with their permission.',
   ]],
   ['ethics', 'Religion, science, anxiety', [
    '<b>Q. Against my faith?</b><br>A. Personal choice; Hoa is entertainment.',
    '<b>Q. Scientific?</b><br>A. Not proven science; symbolic play.',
    '<b>Q. Anxious about results?</b><br>A. Close the app and read guides only; palmistry is optional.',
    '<b>Q. With children?</b><br>A. Keep it playful; avoid heavy predictions.',
    '<b>Q. A reader disagreed with me?</b><br>A. Schools differ; no single authority.',
   ]],
   ['links', 'Related guides', [
    'Start at <a class="link" href="/guide/beginner-guide/">beginner guide</a>, myths at <a class="link" href="/guide/palm-myths/">myths</a>, service questions at <a class="link" href="/faq/">site FAQ</a>, photos at <a class="link" href="/guide/photo-checklist/">checklist</a>.',
   ]],
  ],
  related: ['hands', 'how', 'palm-myths', 'photo-checklist'],
 },
 'children-line': {
  date: BATCH_DATE,
  dateModified: BATCH_DATE,
  emo: '🌱', card: 'Children (vertical) lines', small: 'Place · care metaphor',
  crumb: 'Children lines',
  title: 'Vertical “children” lines inside the life line · Hoa the Fox Sage',
  desc: 'Fine verticals between thumb and life line: traditional nurturing symbolism without counting children or predicting fertility.',
  h1: '🌱 Children lines',
  bubble: 'Small verticals are not a census.',
  lead: 'Vertical creases between the thumb and the life line were once read as offspring or dependents. Ethical practice today rejects counting children or predicting fertility. Read them as metaphors for what you nurture: projects, pets, students or art. Medical and family planning questions belong with clinicians.',
  note: 'See the <a class="link" href="/guide/minor/">minor lines overview</a> first; this page covers placement, confusion and ethics only. Hoa does not measure these lines.',
  fine: 'Worries about family or health should go to a clinician, not creases.',
  sections: [
   ['zone', 'Which zone', [
    'Spread the thumb and look inside the life line toward the palm centre for faint verticals parallel to the life line, not short horizontals on the little-finger edge.',
    'Thin skin and heavy hand use add fine lines. Use side light and the <a class="link" href="/guide/photo-checklist/">photo checklist</a> instead of counting marks in one photo.',
   ]],
   ['tell', 'Tell similar marks apart', [
    ul([
     '<b>Life line branches</b>: split from the life line and follow its curve.',
     '<b>Health line</b>: diagonal toward the little finger. See <a class="link" href="/guide/minor/">minor lines</a>.',
     '<b>Girdle of Venus</b>: arcs, not verticals. See <a class="link" href="/guide/girdle-of-venus/">girdle guide</a>.',
     '<b>Fate line</b>: stronger vertical toward the middle finger from the wrist.',
    ]),
    'Compare both hands; marks on one hand alone may reflect recent habits.',
   ]],
   ['read', 'Symbolic reading', [
    ul([
     '<b>One clear vertical</b>: steady care for one long-term focus.',
     '<b>Many faint lines</b>: many interests, not a number.',
     '<b>Forked tip</b>: split attention season, not bad luck.',
     '<b>Curving toward heart line</b>: care tied to relationships.',
     '<b>None visible</b>: very common.',
    ]),
    'Pair with <a class="link" href="/guide/mounts/">mounts</a> for colour, not prediction.',
   ]],
   ['myths', 'Common myths', [
    ul([
     '<b>Count = children</b>: not a reliable rule.',
     '<b>Length and lifespan</b>: unrelated to the life line length myth.',
     '<b>None = infertility</b>: no medical meaning; never say this to others.',
     '<b>Depth and gender</b>: folklore without basis.',
    ]),
    'More myths: <a class="link" href="/guide/palm-myths/">myth roundup</a>.',
   ]],
   ['nurture', 'Nurture metaphors', [
    'Extend the symbol to language study, gardens, long projects or communities you maintain. Marriage lines speak to short horizontals; children lines speak to what you watch grow over time. See <a class="link" href="/guide/marriage-line/">marriage lines</a> without turning either into a scoreboard.',
   ]],
   ['app', 'With the Hoa app', [
    'The app measures four major lines only. Missing children lines does not invalidate your reading. Friend match and fox type are entertainment, not family advice.',
   ]],
  ],
  related: ['life', 'minor', 'mounts', 'marriage-line'],
 },
};