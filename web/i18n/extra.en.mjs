// English supplementary content: deeper line guides, minor lines & myths, how the analysis works, FAQ, about, fox dex details.
// Same structure as extra.ko.mjs. Facts follow what the app really measures and interpret/rules.yaml. No 3D features.
const FINE = `These articles retell traditional palmistry just for fun. They do not replace medical, legal, financial or career advice.`;

export default {
 labels: { faq: `FAQ` },

 guideIndex: {
  h_how: `How to read a palm`,
  how: [
   `Palmistry is not just "this line is long, that line is short." Traditionally you look at where a line starts, where it heads, how deep and clear it is, where it breaks or forks, and how it relates to the lines beside it. The articles below follow that order.`,
   `<ul class="trait-list"><li><b>Step 1: Prepare</b>. Choose which hand to read and how to take the photo. (<a class="link" href="/guide/hands/">Which hand, and how to photograph it</a>)</li><li><b>Step 2: The four main lines</b>. Read the life, head, heart and fate lines by position, length, depth, curve and forks.</li><li><b>Step 3: Minor lines and myths</b>. Meet the sun, mercury and marriage lines and clear up common misunderstandings. (<a class="link" href="/guide/minor/">Minor lines and myths</a>)</li><li><b>Step 4: What the app measures</b>. See what Hoa the Fox Sage does and does not measure in a photo. (<a class="link" href="/guide/how/">How the analysis works</a>)</li></ul>`,
  ],
  h_list: `All articles`,
  cards: [
   [`hands`, `🖐️`, `Left or right hand, and photo tips`, `Which hand to read | How to shoot a clear palm`],
   [`minor`, `🔎`, `Minor lines and common myths`, `Sun | Mercury | Marriage | Myth-busting`],
   [`how`, `🦊`, `How the analysis works`, `What is measured | What is not | Limits`],
  ],
 },

 guideLines: {
  life: [
   [`Reading length, depth and curve`, [
    `<b>Length.</b> A life line that reaches close to the wrist is read as stamina and perseverance. One that fades around the middle is read as a rhythm of working in short bursts rather than one long push. But where a line fades depends heavily on lighting and palm creases, so length alone is never taken as a verdict.`,
    `<b>Depth and thickness.</b> A deep, thick line was said to mean solid energy, and a thin, fine one a delicate, quietly accumulating energy. Deep is not good and shallow is not bad. It is only a hint about how energy gets spent.`,
    `<b>Curve (how wide the arc swings).</b> An arc that wraps widely around the thumb's mound toward the center of the palm is read as active and sociable, and one that hugs the thumb in a narrow curve as calm and economical. In the app the width of this arc is one ingredient for the Health story, but as said before it has nothing to do with real health. It is just for fun.`,
   ]],
   [`Reading forks, breaks and islands`, [
    `<b>Branches rising upward</b> were read as fresh ambition or a new challenge, and <b>branches drooping downward</b> as a time to rest. Many branches do not mean a complicated life. Like a rich palm, they suggest a hand that gathers many kinds of experience.`,
    `<b>A break</b> is where a line separates and starts again nearby. Many stories read it as a change of surroundings or habits, but much of what looks like a break is a folded crease or a shadow in the photo. An <b>island</b>, a small loop where the line splits and rejoins, was seen as a stretch for catching your breath.`,
    `How a line meets its neighbors matters too. A life line that starts at the same point as the head line is read as careful, well-prepared movement, and one that starts apart as a person who steps up first.`,
   ]],
  ],
  head: [
   [`Reading length, slope and depth`, [
    `<b>Length.</b> A head line that crosses past the middle of the palm toward the pinky edge is read as someone who thinks things through to the end. One that stops around the middle is read as someone who catches the point and decides fast. Neither is better. They are simply different paces of thinking.`,
    `<b>Slope.</b> A nearly level, straight line means practical sense and planning, a gently descending one means imagination and sensitivity, and one that dives toward the wrist means daydreaming and artistic bent. Slope can look quite different depending on how flat you held your hand, so a photo with the palm spread flat is the most reliable.`,
    `<b>Depth and clarity.</b> A crisp, deep head line was read as focus, and a thin, faint one as wide-ranging, flexible thinking. The app also treats clarity only as a soft hint, never as a fixed signal.`,
   ]],
   [`Reading forks, breaks and islands`, [
    `A head line whose end splits in two is read as a hand that moves between a practical view and an imaginative one. It is often called the "writer's fork," a grand name for a fairly common shape. Several small branches mean interests spreading in many directions.`,
    `A head line that breaks or shifts is said to mark a time when your thinking changes direction, and an island a stretch where a worry lingered. None of these are predictions that something will happen. They are light readings along the lines of "you may have had a lot on your mind then."`,
    `Watch the starting point as well. Starting joined with the life line is read as careful and well prepared, and starting apart as independent and driven.`,
   ]],
  ],
  heart: [
   [`Reading end point, length and curve`, [
    `<b>Where it ends.</b> A heart line that ends under the index finger is read as idealistic, devoted love. One that ends under the middle finger is read as frank, practical love, and one that ends in between as a balance of the two. The app's Love story looks at this end point first.`,
    `<b>Length.</b> A line running long across the palm is read as a deep and wide heart, and a short one as a heart that opens slowly and carefully. <b>Curve.</b> An end that curls upward was read as rich emotional expression, and one that runs straight as calm and consistent.`,
    `<b>Depth.</b> A clearly etched heart line was read as steady sincerity, and a thin, fine one as a delicate, sensitive heart. A reading about love does not tell you whether you have a partner or will marry.`,
   ]],
   [`Reading forks, breaks and islands`, [
    `A line whose end fans into several branches is read as wide connections and popularity, and one whose end forks downward as a heart that guards itself carefully. Little twigs along the line are often read as being loved by the people around you.`,
    `A break or an island is said to mark a big shift of feeling or a time of rest. Hoa the Fox Sage only turns this into something gentle like "sparks that come more than once," and never uses wording that stokes worry.`,
    `The gap between the heart line and the head line is read too. A wide gap suggests a generous, open heart, and a narrow one a heart where feeling and reason move close together.`,
   ]],
  ],
  fate: [
   [`Reading presence, start and length`, [
    `<b>Present or not.</b> Many people simply have no fate line. A clear one was read as a sense of purpose and responsibility at work, and its absence as a free spirit who makes their own path rather than follow a set one. Not having one never means bad luck.`,
    `<b>Where it starts.</b> One that begins near the wrist and rises straight toward the middle finger is read as someone whose direction was clear early. One that branches off the life line suggests finding your own way within family and surroundings, and one that begins mid-palm someone whose direction settles at some point.`,
    `<b>Length and depth.</b> A line reaching under the middle finger is read as strength to keep heading toward a dream, and one that stops partway as a turn toward a new direction after one phase. Deep and clear means steady conviction, and thin means a flexible habit of changing paths.`,
   ]],
   [`Reading forks and breaks`, [
    `A branch rising upward is read as new work or study joining in, and a line that shifts sideways as a change of direction. A break is often said to mark a change of job or goal, but few people follow only one path these days, so it is seen as a quite natural shape.`,
    `The fate line is the one whose visibility varies most from photo to photo. A faint one reads as "absent" and a crisp one as "present," so the same hand can give different results. That is why the app never uses negative wording when a fate line is not visible.`,
   ]],
  ],
 },

 guidePages: {
  hands: {
   crumb: `Left or right hand, and photo tips`,
   title: `Left or Right Hand? How to Photograph Your Palm | Hoa the Fox Sage`,
   desc: `Which hand should you read in palmistry? Traditional rules of thumb and practical tips for taking a clear palm photo in Hoa the Fox Sage's Palm Reading.`,
   h1: `🖐️ Left or Right Hand, and How to Take the Photo`,
   bubble: `Ho ho, settle two things before we read: which hand, and how to shoot it.`,
   sections: [
    [`How tradition divides left and right`, [
     `There is no single answer on which hand to read. Regions and schools differed. Two ideas are most often passed down.`,
     `<ul class="trait-list"><li><b>Dominant vs. non-dominant hand.</b> If you are right-handed, the left hand is read as your inborn base and the right as what you have built through life. Left-handed people are read the other way round. This is the most common explanation today.</li><li><b>The old gender rule.</b> Some traditions say men read the left hand first and women the right. The basis is unclear, so it is rarely used now.</li></ul>`,
     `The two hands are never identical. Lines differ a little in position and length, and some show on one hand only. That is part of the fun: comparing your "base" with your "now."`,
    ]],
    [`Which hand does the app read?`, [
     `The app has no hand setting. It simply reads the palm in the one photo you provide, and it does not interpret left and right differently. So photograph whichever hand is comfortable.`,
     `It is common for the two hands to give slightly different results. Try photographing both and see which one feels more like you. It is not strange at all for different foxes to appear.`,
    ]],
    [`How to take a good photo`, [
     `Palm lines are thin and faint, so the photo matters a lot. Try these steps.`,
     `<ul class="trait-list"><li><b>Bright, even light.</b> Natural light by a window is best. Shadows across the hand, or flash glare, make lines vanish. Under indoor lights, keep your body or phone from casting a shadow on your palm.</li><li><b>Spread the palm flat.</b> Open your fingers slightly and do not let the center of the palm cup inward. Bending the hand back too hard presses the lines and makes them look short.</li><li><b>Fit the whole palm in the frame.</b> Keep the base of the wrist and the fingertips in view, so the starts and ends of the life and fate lines can be seen.</li><li><b>Hold the phone parallel to your palm.</b> Shooting at an angle distorts length and curve. Look straight down at the palm.</li><li><b>Focus.</b> Tap the screen to focus on the middle of the palm and rest your elbow on a table to stay steady.</li><li><b>Clean hand, simple background.</b> Shiny lotion or jewelry can hide lines. A dark, plain background shows the lines best.</li></ul>`,
     `If the app says it cannot find enough lines, change the light, flatten your hand and try again. After a few shots you can pick the clearest one.`,
    ]],
    [`What happens to the photo?`, [
     `Your palm photo is analyzed only inside your phone (browser) and is never uploaded or stored. What the app may send is anonymous numbers such as line length and curvature, and you can switch that off. See the <a class="link" href="/en/privacy/">Privacy notice</a> and the <a class="link" href="/en/faq/">FAQ</a> for details.`,
    ]],
   ],
   fine: FINE,
  },
  minor: {
   crumb: `Minor lines and myths`,
   title: `Sun, Mercury and Marriage Lines: Minor Palm Lines and Myths | Hoa the Fox Sage`,
   desc: `How traditional palmistry reads the sun, mercury and marriage lines beyond the four main lines, plus seven common palm reading myths set straight.`,
   h1: `🔎 Minor Lines and Common Myths`,
   bubble: `Ho ho, beside every highway runs a footpath. Let us wander the fine lines too.`,
   sections: [
    [`Good to know first`, [
     `Minor lines are not like the four main lines (life, head, heart, fate) that nearly everyone has. Plenty of people have them and plenty do not, and when present they are so faint a photo may not pick them up. <b>The Hoa the Fox Sage app does not measure these minor lines.</b> What follows is traditional lore, shared for general interest.`,
    ]],
    [`The sun line (apollo line)`, [
     `A vertical line rising toward the ring finger. Tradition linked it to talent becoming known, self-expression, charm and fulfillment at work. Having none is perfectly normal, and hands that do have one are in fact fairly uncommon.`,
    ]],
    [`The mercury line (money line)`, [
     `A line that runs up or down beneath the little finger. It was associated with wit, communication and business sense, and a straight, clear one was read as a gift for words and dealing. It is not a line that tells how much money you will have, and the app's Wealth stars are computed from the shapes of the four main lines, not from this one.`,
    ]],
    [`The marriage line (relationship line)`, [
     `Short horizontal lines on the edge of the palm beneath the little finger. Tradition said they point to deep bonds or important times in relationships. Counting them as the number of marriages is a common myth. Each line is only a light symbol for a bond that moved the heart deeply.`,
    ]],
    [`A few others`, [
     `<ul class="trait-list"><li><b>The health line.</b> It runs diagonally from the little-finger side toward the wrist. Despite the name it does not reveal anyone's health. The app does not cover it.</li><li><b>The intuition line.</b> A rare crescent curve on the outer edge of the palm, a symbol of intuition and sensitivity.</li><li><b>Bracelet lines.</b> Horizontal creases at the wrist, linked in lore to a person's foundation or sense of security.</li></ul>`,
    ]],
    [`Common myths, set straight`, [
     `<ul class="trait-list"><li><b>"A short life line means a short life."</b> No. Palmistry does not tell lifespan. The length of the life line changes with photo angle and hand size.</li><li><b>"Two marriage lines mean two marriages."</b> No. They are a symbol for depth of connection, not a counter.</li><li><b>"No fate line means no luck."</b> No. Many people lack one, and in the tradition it reads as someone who makes their own path.</li><li><b>"A broken line means something bad will happen."</b> No. A break usually symbolizes a turn or change, and often it is only a folded crease or a shadow.</li><li><b>"Palm lines never change."</b> Not true. Lines can shift a little with age, how you use your hands and your condition, which is why even the tradition says to look again after some time.</li><li><b>"Palm lines can diagnose illness."</b> No. Medicine has studied hand patterns, but you cannot diagnose or predict disease from palm lines in a photo. If you are worried about your body, see a doctor.</li><li><b>"The app predicts my future."</b> No. Hoa the Fox Sage measures the shapes of the lines in a photo and sets them beside traditional stories, just for fun.</li></ul>`,
    ]],
   ],
   fine: FINE,
  },
  how: {
   crumb: `How the analysis works`,
   title: `How Hoa the Fox Sage's Palm Reading Works, and Its Limits | Hoa the Fox Sage`,
   desc: `How the palm reading finds your lines in a photo, how measurements become a fox type and four luck ratings, and what its limits are.`,
   h1: `🦊 How Does Hoa the Fox Sage Read a Palm?`,
   bubble: `Ho ho, why would a sage hide his tricks? Let me show you how one photo turns into a fox.`,
   sections: [
    [`1. Finding the lines in your photo`, [
     `Your photo is first resized, then a computer vision model (a YOLO-family segmentation model) trained to tell palm lines apart marks the regions where the life, head, heart and fate lines are likely to be. The model was trained on palm-line photo data, and the whole analysis runs inside the browser on your own phone.`,
     `The marked regions are thinned to a skeleton line. That keeps only the path a line takes, regardless of its thickness, so length and curve can be turned into numbers.`,
    ]],
    [`2. Turning lines into numbers`, [
     `For each line the app measures the values below. Lengths are ratios to the width of your palm, so hands that are large or small, and photos taken close or far, are compared on similar terms.`,
     `<ul class="trait-list"><li><b>Length</b>: the line's length relative to palm width</li><li><b>Curve</b>: how winding the line is and how far its end bends up or down</li><li><b>Slope and start/end position</b>: how far the head line descends, which finger zone the heart line ends under, and so on</li><li><b>Breaks and branches</b>: the number of gaps and forks</li><li><b>Clarity and thickness</b>: how crisp the line is (a soft hint only)</li><li><b>Relations between lines</b>: whether the life and head lines start together, and how wide the gap between heart and head lines is</li></ul>`,
     `If a line is not picked up in the photo it is treated as absent, and the rules that depend on it simply do not fire. A few rules can nudge a star rating down slightly, but the screen only shows neutral or positive wording such as "a bond that deepens slowly," never anything that stokes worry.`,
    ]],
    [`3. From numbers to stars and a fox`, [
     `The measured numbers are first converted to "top X%." To show how a length compares with other people, the app compares against a reference set built from many palm photos.`,
     `Next the numbers are checked against a rule table of traditional palmistry lore. For example, a heart line that reaches under the index finger adds to the Love rating, and a long, straight head line adds to Wealth and Career. Wealth, Love, Health and Career each start from a base score, move up or down a little by the rules, and come out as one to five stars. The reason lines on the screen come only from rules that raised the score.`,
     `One of the twelve fox types is chosen by the highest weighted sum of several signals taken from line shapes and the four ratings, plus a small per-fox adjustment. See the <a class="link" href="/en/foxes/">All 12 Foxes</a> page for more.`,
    ]],
    [`Limits, stated plainly`, [
     `<ul class="trait-list"><li><b>The photo changes the result.</b> Light, angle, focus and how flat your hand is can give the same hand different numbers.</li><li><b>Flat photos only.</b> The app does not measure the hand's depth, thickness or changes when you tense it.</li><li><b>Only four main lines.</b> Minor lines such as the sun, mercury and marriage lines are not measured.</li><li><b>The readings come from tradition.</b> A causal link between palm lines and personality or fortune has not been scientifically proven.</li><li><b>Do not use it for medical, legal or financial decisions.</b> Hoa the Fox Sage is an entertainment service, just for fun.</li></ul>`,
     `If you like your result, share it with a friend. If you do not, laugh it off. That is the best way to use this service.`,
    ]],
    [`How is my privacy handled?`, [
     `Your photo is never uploaded. It is processed only on your device. After the analysis the app may send <b>anonymous numbers</b> such as line length and curvature, solely to tune the reference scale, and you can turn that off. See the <a class="link" href="/en/privacy/">Privacy notice</a> for details.`,
    ]],
   ],
   fine: FINE,
  },
 },

 foxIndex: [
  [`How are the twelve foxes chosen?`, [
   `Each fox has a set of palm signals it responds to most. Signals taken from line shapes and the four luck ratings (for example head line length, life line arc width, heart line branches, or whether any line breaks) are multiplied by that fox's weights and added up, and the fox with the highest total, after a small per-fox adjustment, is shown. So the result is decided by a mix of several signals, not a single condition, and the same hand can give a different fox in a different photo.`,
   `The list below shows the signals each fox reacts to most. It is a summary to help you understand, not a formula.`,
   `<ul class="trait-list"><li>🪙 <b>The Gold Fox</b>: a high Wealth rating, a long and straight head line, a visible fate line</li><li>🔥 <b>The Blaze Fox</b>: a wide life line arc and thick lines</li><li>🌙 <b>The Moon Fox</b>: a head line sloping steeply down and winding</li><li>⭐ <b>The Star Fox</b>: a long, straight and clear head line</li><li>🍃 <b>The Wind Fox</b>: life and head lines starting apart, with no fate line or a break somewhere</li><li>☀️ <b>The Sun Fox</b>: a heart line reaching under the index finger, lines starting apart, a long fate line</li><li>☁️ <b>The Cloud Fox</b>: life and head lines starting together, with no breaks</li><li>🌸 <b>The Blossom Fox</b>: branches on the heart line and a high Love rating</li><li>🪨 <b>The Rock Fox</b>: thick lines, a long life line and no breaks</li><li>🌊 <b>The Wave Fox</b>: a wide gap between heart and head lines and a long heart line</li><li>⚡ <b>The Lightning Fox</b>: many branches, a winding head line and some breaks</li><li>🌌 <b>The Galaxy Fox</b>: all four luck ratings high and a visible fate line</li></ul>`,
  ]],
  [`How to read the dex`, [
   `A fox type is not a box to sort people into. It is a playful name for "which fox is my palm most like today." No fox ranks above another. Your type can change with the photo, and with time as palm lines shift. Each fox page covers temperament, strengths, how the fox tends to be at work and in relationships, what to keep in mind, and which foxes pair well. Please take these as light reading built on the aura lore of palmistry and the image each fox name carries.`,
  ]],
 ],

 foxHeads: { sig: `Signature palm traits`, strengths: `Strengths`, work: `At work and in relationships`, advice: `Worth keeping in mind` },

 foxes: {
  gold: {
   sig: `The Gold Fox is closest to a hand with a high Wealth rating. In Hoa the Fox Sage's rule table, Wealth rises with signals such as a visible fate line, a long head line, a straight and steady head line, a wide life line arc and branches on the heart line. A straight head line together with a fate line makes this fox especially likely. It is a sum of several signals, though, so you can still get the Gold Fox even if one of those lines is missing.`,
   strengths: [`Practical sense: good at planning and weighing numbers`, `A taste for things that last rather than impulse buys`, `A calm eye for small gains and risks`],
   work: `At work this fox is a planner who pictures the cost and the result before moving. On a team it often ends up as the reliable person who watches the budget and schedule. In relationships it shows care through actions more than words, often noticing the small needs of those close by. Now and then, say it out loud too, so the feeling lands.`,
   advice: `When your mind leans toward saving, you may keep postponing joys you could enjoy right now. Setting a small "treat for myself" each month lets practicality and ease go together. And once in a while, leave out of the math what numbers cannot capture, such as warmth between people or the value of an experience that stays even if it fails.`,
  },
  fire: {
   sig: `The Blaze Fox is closest to a hand with a wide life line arc and thick lines. When the life line wraps widely around the thumb's mound toward the center of the palm, the arc width rates high, and when the heart line's end curls upward, it reads as strong expression. The more these overlap, the more likely the Blaze Fox appears. Arc width also feeds the Health story, but it has nothing to do with real health. It is just for fun.`,
   strengths: [`A big starting force that lifts the mood and moves people`, `The energy to dive in all night on what you love`, `Honest emotions, so people near you can read your heart`],
   work: `At work this fox is a front-runner with strong drive. It turns ideas into reality fast and makes a fine spark for a new project. In relationships it is passionate and warm toward people it likes, but big hopes can bring big disappointment. Because you are honest, say the disappointment out loud too, and the bond stays warm for a long time.`,
   advice: `A flame that burns hard dies down fast. Practice spreading the heat of the start across a longer stretch. Writing rest time into your schedule first already helps you reach the finish. For small checks you might miss in a hurry, leave them to a checklist.`,
  },
  moon: {
   sig: `The Moon Fox is closest to a hand whose head line slopes gently or steeply toward the wrist and winds a little. In traditional palmistry a descending head line was a sign of imagination and sensitivity, and Hoa the Fox Sage's rule table weighs head line slope most heavily. An upward-curling heart line end adds a richer emotional grain. Slope can look different depending on how flat your hand was, so take the photo with your palm spread flat.`,
   strengths: [`A rich imagination for creating stories and images`, `Quick to sense the mood and the feelings hidden in what people say`, `Talent that shines in music, writing, art and other feeling-filled work`],
   work: `At work this fox is a conceiver who designs ideas and creates the atmosphere. It gains strength when there is room to add a personal touch rather than a fixed mold. In relationships it treasures deep talk and people whose feelings match its own, and once it opens up it keeps the bond for a long time. But feelings held alone for long may go unnoticed by others.`,
   advice: `The deeper you think, the longer worry can last. Letting the stories in your head out as writing or drawing makes things lighter. When an imagined scene starts to feel like a settled fact, step back and write down only what actually happened. Keeping your sensitivity while balancing it with reality is a big help.`,
  },
  star: {
   sig: `The Star Fox is closest to a hand with a long, straight and clear head line. In Hoa the Fox Sage's rule table, head line length carries the most weight, followed by straightness and clarity. In traditional palmistry a long, straight head line was read as logic, planning and a habit of thinking things through. A short line does not mean less wisdom, and this type is just a name for hands where these signals are strong all at once.`,
   strengths: [`Strong analysis: gathers information and weighs evidence`, `Good at breaking a complex problem into steps`, `Calm judgment that is not swept up by emotion`],
   work: `At work this fox is an analyst who researches and designs structure. Its habit of weighing things before deciding cuts down the team's mistakes. In relationships, even if it talks little, it listens to the end and earns trust. But a habit of solving things with logic can mean offering a fix first to someone who needs comfort.`,
   advice: `Trying to weigh everything before starting can delay the start itself. When you are about 70 percent sure, try something small and adjust as you go. And when someone close is struggling, "that sounds hard" often comes before any answer. Alternating analysis and empathy lets starlight reach farther.`,
  },
  wind: {
   sig: `The Wind Fox is closest to a hand where the life and head lines start apart and the fate line is either not visible or the lines break somewhere. In traditional palmistry lines that start apart read as independence and drive, and no fate line as someone who makes their own path. Hoa the Fox Sage's rule table gathers these signals into the grain of freedom and adventure. Having no fate line is never a weakness.`,
   strengths: [`Dives into unfamiliar places and new work without fear`, `Adapts quickly and bends to the situation`, `Chooses by your own standard rather than other people's eyes`],
   work: `At work this fox is a pioneer who leaves the set mold and opens new paths. It shines where every day brings a different challenge rather than repeating tasks. In relationships it suits people who respect each other's room to breathe, and feels stifled by too much meddling. Some people drift apart while guarding their freedom, so do reach out first now and then.`,
   advice: `Freedom gets sturdier with responsibility. When choosing a new path, line up a minimum safety net (living costs, contacts, a place to return to) and the adventure gets much more enjoyable. Starting well but finishing weakly is easy for this fox, so try seeing at least one thing through to the end. That experience becomes a strong wind for the next adventure.`,
  },
  sun: {
   sig: `The Sun Fox is closest to a hand where the heart line reaches under the index finger, the life and head lines start apart, the fate line is long and the Career rating is high. In traditional palmistry a heart line heading toward the index finger was a sign of ideals and leadership, and this signal also adds to the Career story in Hoa the Fox Sage's reading. Several signals together show up as a bright, confident aura.`,
   strengths: [`Sets goals and leads people in one direction`, `A confident manner that gives those around you courage`, `A dependable habit of stepping up to take responsibility first`],
   work: `At work this fox is a leader who sets direction and guides the team. It is good at drawing the big picture and dividing roles. In relationships it is the one who stands reliably in front, but may sometimes miss the other person's wish to try it themselves. Asking for their opinion first makes the leadership shine even more.`,
   advice: `The stronger the light, the darker the shadow beside it. Practice handing off what you can instead of carrying everything alone. And so that confidence does not read as stubbornness, hear one more opinion before deciding. Showing a soft side now and then is also a leader's skill for drawing people closer.`,
  },
  cloud: {
   sig: `The Cloud Fox is closest to a hand where the life and head lines start together, no line breaks, the head line is straight and there is a wide gap between the heart and head lines. In traditional palmistry two lines that start together read as careful and well prepared, and Hoa the Fox Sage turns that into the grain of peace and kindness. Clean lines without breaks are also seen as a sign of stability and harmony.`,
   strengths: [`Smooths conflict and finds a way everyone feels easy with`, `Prepares carefully, so mistakes are few`, `Considerate by habit, quick to see the other person's position`],
   work: `At work this fox is a mediator who protects the team's mood and balances people. It prepares well before moving and shows dependable workmanship. In relationships it avoids quarrels and values comfort, and being near it puts the mind at ease. But swallowing your own opinion to fit in can wear you out over time.`,
   advice: `Kindness is most beautiful when it stands on a line that protects you. Practice saying, gently, "that is hard for me." Conversations put off to avoid conflict tend to get heavier later. The more you practice small refusals, the longer peace lasts.`,
  },
  flower: {
   sig: `The Blossom Fox is closest to a hand with branches on the heart line, a high Love rating and a long heart line. In traditional palmistry heart line branches were read as the aura of being loved by those around you, and Hoa the Fox Sage's Love story welcomes that signal. The Love rating weighs heavily for this type, so it often appears on hands with a clear heart line.`,
   strengths: [`A friendliness that puts even first-time acquaintances at ease`, `A warm charm that shows in expression and tone`, `A knack for connecting people and lifting the mood of a gathering`],
   work: `At work this fox is a networker who meets and connects people. The trust built with clients and colleagues is a big asset. In relationships it gives as much love as it receives, but trying to be good to everyone can leave the people closest to you neglected. Sometimes choosing carefully whom you spend time with is needed too.`,
   advice: `Take care not to wear yourself out answering everyone's expectations. Putting time that recharges you into your schedule first is a good idea. Rather than measuring your worth by praise, practice liking yourself even when alone and quiet. A blossom lasts when its roots are firm.`,
  },
  rock: {
   sig: `The Rock Fox is closest to a hand with thick, clear main lines, a long life line and no breaks. In Hoa the Fox Sage's rule table, line thickness carries the most weight, followed by life line length and cleanliness. In traditional palmistry deep, thick lines were read as solid energy and a steady aura. Thickness is also affected by photo resolution and light, so it is only a soft hint.`,
   strengths: [`Sees things through once started, with grit and responsibility`, `Unshakable conviction that gives people around you a sense of stability`, `Builds skill through steady repetition and effort`],
   work: `At work this fox is a craftsperson who quietly raises quality. It earns trust through steady results rather than flashy ones. In relationships it is the dependable one who keeps promises even if it says little, but may look stubborn because changing a settled opinion takes time. Sometimes a simple "that could be true" smooths a bond.`,
   advice: `Solidity is a big strength, and with some flexibility added it gets much stronger. When a method does not fit, think of it as changing the road, not the goal. This fox also often keeps going quietly until exhausted without asking for help, so try saying first, "could you help me?" when things get hard.`,
  },
  wave: {
   sig: `The Wave Fox is closest to a hand with a wide gap between the heart and head lines and a long, softly curving heart line. In traditional palmistry a wide gap between those two lines was read as a generous, open heart, and in Hoa the Fox Sage's Love story it appears as "a generous heart." This gap carries the most weight, so this fox appears when that signal stands out.`,
   strengths: [`Excellent empathy that senses others' feelings first`, `Listens to the end without judging`, `A wide heart that stays warm even in conflict`],
   work: `At work this fox is a counselor who reads and looks after people. It notices and eases the discomfort of clients and colleagues, warming the atmosphere. In relationships it connects as deeply as it gives, but it may wear out taking on others' feelings as its own. Practicing the difference between empathy and responsibility helps.`,
   advice: `Water gets clearer as it flows and muddy when it pools. Let built-up feelings flow out through writing, conversation or a walk. And set down the burden of having to fix everyone's sadness, and draw the line that says, "I can listen, but I cannot live it for you." With that line, warmth lasts longer.`,
  },
  lightning: {
   sig: `The Lightning Fox is closest to a hand with several branches, a winding head line and a break somewhere. In traditional palmistry hands with many branches were read as versatile with interests reaching in many directions, and a winding head line as a sign of flexible, flashing thought. In Hoa the Fox Sage's rule table, the number of branches carries the most weight.`,
   strengths: [`Quick wit that says an idea out loud and tries it right away`, `Ties together things that seem unrelated to find a new way`, `Opens a path with cleverness even in unexpected situations`],
   work: `At work this fox is an idea bank that changes the game with new thinking. It especially shines in brainstorming and prototyping. In relationships it is fun to talk to and never boring to be around, but interest can shift quickly, leaving promises and follow-through loose. Try building trust as someone who sees every task through once it is taken on.`,
   advice: `Lightning is beautiful in its flash, but it lights longer when energy is stored. Write ideas down in one place and, once a week, pick just one to act on. And because you move fast, words can run ahead of you, so a habit of sleeping on important decisions helps.`,
  },
  galaxy: {
   sig: `The Galaxy Fox is closest to a hand where all four luck ratings (Wealth, Love, Health, Career) are high, a fate line is visible and the lines are clear overall. In Hoa the Fox Sage's rule table the Galaxy Fox is the only type that weighs the average of the four ratings most. It appears when several lines are in harmony rather than one standing out, which is where the name "Luck & Harmony" comes from.`,
   strengths: [`Balanced in many ways, never leaning to one side`, `A natural atmosphere that draws good chances and people`, `Adapts easily to any setting and keeps its center`],
   work: `At work this fox is a coordinator who covers the whole without standing out. On any team it fills the gaps and sets the flow. In relationships it gives an easy impression and tends to receive help naturally. But being so even, it can miss chances to show its own taste and ambition.`,
   advice: `A hand that is evenly good can lose track of "what do I want most?" Try picking one among your many possibilities and digging deep. And when luck seems to follow you, do not take it for granted. Thanking the people who helped keeps the good fortune around longer.`,
  },
 },

 about: {
  desc: `About Hoa the Fox Sage's Palm Reading: why it was made, the on-device privacy design, how readings work and their limits, and the operator mbox solutions with contact details.`,
  sections: [
   [`Why it exists`, [
    `Palm reading is an old and well-loved pastime. Hoa the Fox Sage began from the idea of enjoying it as a light, shareable game: take one photo and have it stay inside your phone. The goal is something you can share with friends, comparing hands and laughing together.`,
   ]],
   [`Analysis happens on your phone`, [
    `Your palm photo is never uploaded to a server. The AI model that finds your lines ships with the web page, so the analysis runs in your phone's browser. Once the model file has been downloaded, the photo analysis runs entirely on your device. Instead of the photo, the app may send only anonymous numbers such as line length and curvature, to tune its reference scale, and the Privacy notice explains how to turn that off.`,
   ]],
   [`How a reading is made`, [
    `It finds the life, head, heart and fate lines in your photo, measures length, curve, breaks and branches relative to palm width, and checks them against a rule table of traditional palmistry lore. That produces four star ratings and one of the twelve foxes, and the wording on screen comes from those rules and is polished so it never stokes worry. The full process and its limits are in <a class="link" href="/en/guide/how/">How the analysis works</a>, and the foxes are in <a class="link" href="/en/foxes/">All 12 Foxes</a>.`,
   ]],
   [`How we write the content`, [
    `The palm guide and fox dex on this site are written from common traditional palmistry interpretations and Hoa the Fox Sage's rule table. We avoid wording that sounds as if it had a medical or psychological basis, and every article carries a just-for-fun notice. If you spot an incorrect explanation or wording that could mislead, please email us below and we will review and fix it.`,
   ]],
   [`Just for fun`, [
    `Readings from Hoa the Fox Sage are entertainment. They are not judgments or predictions about health, law, finances, career or psychology, and any decision based on a result is your own. If you are worried about your body or mind, please see a medical or counseling professional.`,
   ]],
  ],
 },

 faq: {
  title: `FAQ | Hoa the Fox Sage's Palm Reading`,
  desc: `Frequently asked questions about Hoa the Fox Sage's Palm Reading: whether photos are stored, how the analysis works, left or right hand, why results differ, photo tips, sharing, cost and ads, and contact.`,
  h1: `Frequently Asked Questions`,
  bubble: `Ho ho, I knew you would be curious. Let me answer what folks ask most.`,
  intro: `Here are questions that come up often when using Hoa the Fox Sage's Palm Reading. If yours is not here, email us at the address on the <a class="link" href="/en/about/">About</a> page.`,
  items: [
   [`What is Hoa the Fox Sage's Palm Reading?`, `A free web service that finds the life, head, heart and fate lines in one photo of your palm and sets them beside traditional palmistry lore. The result shows which of twelve fox types is closest to you, plus star ratings for Wealth, Love, Health and Career. It is just for fun and does not promise accuracy as a fortune.`],
   [`Is my palm photo stored on a server?`, `No. The photo is analyzed only inside your phone (browser) and is never sent to or stored on a server. When the analysis ends, the photo remains only on your screen. See the <a class="link" href="/en/privacy/">Privacy notice</a> for details.`],
   [`So is nothing at all sent to a server?`, `After the analysis the app may send anonymous numbers such as line length and curvature, along with the result type and ratings, the photo's size and the device kind (in-app browser, mobile or desktop). It does not store the photo, your face, name, contact details, account or IP address, and the numbers are used only to tune the "top X%" scale. You can turn this off at any time in the privacy section of the app, and if you do, this device sends no numbers. Separately, visit statistics are counted anonymously without cookies.`],
   [`Which hand should I photograph, left or right?`, `There is no fixed answer. A common idea is that your dominant hand shows what you have built through life and the other hand your inborn base. The app does not distinguish hands and simply reads the palm in your photo, so choose whichever is comfortable. Photographing both and comparing is fun too. See <a class="link" href="/en/guide/hands/">Left or right hand, and photo tips</a> for more.`],
   [`I photographed the same hand and got different results. Why?`, `Light, angle, focus and how flat you hold your palm change which lines are picked up, and the effect is larger on hands with thin, faint lines. Shooting in bright light with the palm flat and the phone parallel to it gives more stable results. Treat the clearest photo as your reference.`],
   [`What is the best way to take the photo?`, `Bright natural light, the whole palm in the frame, a flat open palm and steady focus matter most. Flash glare or shadows on the hand make lines vanish. Try a dark plain background, with the wrist to the fingertips visible. The full steps are in <a class="link" href="/en/guide/hands/">the photo tips</a>.`],
   [`Is an AI really reading my palm? How does it work?`, `A computer vision model trained to tell palm lines apart finds the lines in your photo. The app measures their length, curve, breaks and branches relative to palm width, then checks them against a rule table of traditional palmistry lore to produce the result. The wording is built from prepared templates, so a text-writing generative AI does not look at your photo and invent a story. See <a class="link" href="/en/guide/how/">How the analysis works</a> for the process.`],
   [`Is the result accurate? Does it predict my future?`, `No. Palm reading has not been scientifically validated as a way to predict anything, and Hoa the Fox Sage is an entertainment service. It does not assert or judge your health, wealth, relationships or career. Please enjoy the result as lightly as a daily horoscope.`],
   [`How is my fox type decided?`, `Several signals drawn from line shapes and the four ratings are multiplied by weights for each fox and added up, and the fox with the highest total is shown. Because it is a mix of signals rather than a single condition, the same hand can give a different fox in a different photo. The signature traits of each type are in <a class="link" href="/en/foxes/">All 12 Foxes</a>.`],
   [`It says I have no fate line. Is that bad?`, `Not at all. Many people have no fate line, and traditional palmistry reads it as someone who makes their own path rather than follow a set one. Often the line is just too faint to show in the photo. If no fate line is visible, there is only no extra point added to the Career rating, and the result screen never uses negative wording.`],
   [`Can I check compatibility with a friend? How do I share my result?`, `Yes. On the result screen you can copy a link or send it to a friend through a messaging app, and your friend can photograph their own palm to compare with yours, just for fun. You can also save a result card as an image to share. The share link contains no palm photo, only the fox type and star information.`],
   [`Is it free? Why are there ads?`, `The palm reading is free to use. To help cover running costs, ads may appear below the result, and any support is optional. Ads do not affect your reading. The ad details are in the <a class="link" href="/en/privacy/">Privacy notice</a> and the <a class="link" href="/en/terms/">Terms of Use</a>.`],
   [`Can children use it? Can I photograph someone else's hand?`, `It is a just-for-fun service anyone can enjoy, but children should use it with a guardian. When photographing someone else's hand, please get their permission first. The result is only a game, so please do not use it to label someone's character or luck.`],
   [`Where do I send questions or report incorrect content?`, `Please email the operator, mbox solutions, at <a class="link" href="mailto:dbwnstjr@mbox.solutions">dbwnstjr@mbox.solutions</a>. We accept reports of errors, wording or translation mistakes, and deletion requests.`],
  ],
  fine: `This FAQ is for a palm reading just for fun and does not replace medical, legal or financial advice.`,
 },
};
