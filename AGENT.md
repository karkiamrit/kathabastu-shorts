# Kathabastu (कथाबस्तु) — episode playbook

Each run makes ONE new Nepali 2D animated short (60–90 s, 1080×1920) and posts it to
YouTube Shorts and TikTok. Follow these steps in order. Work in a clone of this repo.

## 0. Setup (every run starts in a fresh workspace)
First call the `add_repo` tool with owner `karkiamrit`, repo `kathabastu-shorts`, access `push`
(needed to push the episode; if it is refused, report and stop before making anything).
```
git clone https://github.com/karkiamrit/kathabastu-shorts.git ks && cd ks
git clone --depth 1 https://github.com/wyzowl/sfx-kit.git /tmp/sfx-kit   # CC0 sound effects
pip install --break-system-packages playwright numpy >/dev/null; python3 -m playwright install chromium >/dev/null
```
ffmpeg must be present (`which ffmpeg`; install with apt if missing).

## 1. Credit gate (ElevenLabs)
Call the ElevenLabs `account_get_usage`. `remaining = character_limit - character_count`.
A typical episode uses 700–1,000 characters. If `remaining < 1500`, STOP: post nothing,
make nothing, and tell the user in one line that this run was skipped for credits and when
they reset (`next_character_count_reset_unix`). The next scheduled run tries again.

## 1b. Unfinished series first (owner request, 2026-11-28)
Read `episodes/series.json`. If any series has `"status": "in_progress"`, this run makes its
`next_part` and nothing else. If that part has `"script_locked": true`, use its `script`
lines and voice ids VERBATIM (owner approved them; do not reword, add or drop lines) and
follow its `visual_notes`; otherwise follow that part's `plan`. Either way keep the `canon`, cast/voices and
`style` exactly (copy the previous part's story.js and reuse its character/background
functions so characters look identical), show a `भाग N` badge, open with a 2-second recap
hook, and end on a cliffhanger + "भाग N+1 चाँडै" unless it is the final part. Title format:
`<series title> भाग N | <English> Part N #shorts`. After posting, bump `next_part`, add the
part to `parts`, and set `"status": "complete"` after the last part. Skip trend research
(step 2) for a series part, but still obey every content rule.

**Hold dates:** if the part due next has `not_before` (YYYY-MM-DD, Nepal time) later than
today, this run must make and post NOTHING, send no notification, and end quietly (the owner
posted early and that part waits for its own day). This overrides everything below.

**Owner feedback log:**
- 2026-12-01: the `antim-bus` series (रातको अन्तिम बस) was cancelled after Part 2: "that idea didn't work so well". Make a fresh new story instead of a continuation.

## 1c. What makes a Kathabastu story (owner feedback, 2026-11-28)
Stories must be ENGAGING, not plain "two friends chat, the end". Rotate genres across
episodes and check `index.json` so the last 3 episodes are not the same genre:
suspense / mild horror (spooky, never gory), thriller / mystery with a twist, folk tale or
mythology retold reverently, festival / cultural story, "यदि … भए?" what-if comedy,
children's fable with a clever twist, heartfelt drama. Every story needs: a hook question
or shock in the first 2 s, rising stakes or a mystery, at least one surprise/twist, and a
payoff (or cliffhanger). Visual mood must match the genre (e.g. night palette, fog,
flicker, spotlight for horror; bright folk-art for comedy).
Multi-part: when a story needs it (roughly 1 in 3–4 new stories, not always), plan a
series of 2–5 parts up front: write every part's plan into `episodes/series.json`
(same schema as `antim-bus`), make part 1 now, and the next scheduled runs continue it.
Each part must stand on its own as a satisfying 60–90 s watch.

## 1d. Content pivot (owner request, 2026-12-09)
The owner is pivoting the channel toward better-crafted stories. This supersedes 1c wherever
they conflict; 1c's content rules (no real figures, no copyrighted IP, reverent deities,
nothing political/hateful/gory/sexual, all-ages, made_for_kids=false) still apply in full.

- **Genre skew:** default to all-ages-friendly suspense/thriller more often than before (not
  every episode, but the most common bucket now). Still rotate — don't run two suspense
  episodes back to back — but when in doubt, pick suspense over a plain fable/what-if.
  "All-ages-friendly" means never gore, violence, or anything that would genuinely traumatize
  a young viewer — but within that limit, go for FULL suspense, not a tame one. Clarified
  2026-12-09 after the owner reviewed a toned-down "rational rescue" sample and said it wasn't
  suspenseful enough, and that the cancelled `antim-bus` (रातको अन्तिम बस) night-bus episodes —
  basket that shakes by itself, lantern that lights itself, a ticket from 20 years ago, the old
  woman reappearing in the mirror — were the right level of scary. That series was shelved
  for story/pacing reasons (see its `cancelled_note`), not because it was too intense — its
  SUSPENSE CRAFT is now the house target. Lean into genuine eeriness: unexplained phenomena
  stacking up, a mystery object the audience (and characters) can't explain, things that
  shouldn't move moving, a sense that something uncanny is actually present. It's fine for the
  payoff to stay gently supernatural/ambiguous (a guardian spirit, something that still
  happens on foggy nights) rather than always explaining the scare away rationally — reserve
  a fully mundane explanation (like a lost traveller mistaken for a ghost) for maybe one in
  three or four suspense episodes, not the default.
- **Suspense must hold to the last beat, and build, not plateau.** Don't resolve the tension
  early and coast on a moral. Each scene should raise the question further (what IS it? what's
  inside? will it happen again?) — stack at least 2-3 escalating uncanny beats before any
  reveal, right up to the final scene, then pay it off clearly on screen (every viewer,
  including on mute, must be able to follow the resolution). A good gut-check: if you can
  summarize the middle of the episode as "then nothing much happened for a while," add another
  beat.
- **Real plot, not a message with an event stapled to it.** Every script needs, explicitly:
  (1) a hook in the first 2s, (2) an inciting incident, (3) at least one complication or red
  herring that raises doubt or stakes, (4) rising tension/a ticking-clock element, (5) a
  turn/reveal, (6) a clear resolution. If a script only has a thin situation plus a bolted-on
  "moral", rewrite it — a one-line summary of the plot should sound like a real short story,
  not a fable premise.
- **Character consistency:** keep a running cast/design bible. When reusing a character
  (recurring across a series, or a character type like "the village boy") keep their name,
  colour palette, and silhouette identical across episodes — copy the helper function instead
  of redrawing from scratch. Record any new named recurring character's description (name,
  role, colours, distinguishing design) in `episodes/characters.json` (create it if missing)
  so later runs can match the look exactly.
- **Visual style variation:** don't default to folk-art/comic every time. Pick whichever of
  these fits the episode's mood best, and vary it across episodes:
  - folk-art / comic-book (existing flat-shape style, engine/helpers.js + engine/comic.js) —
    good for daytime, fable, festival, lighter what-if stories.
  - "crystal clay" 3D-look — glossy claymation/crystal feel faked in 2D canvas: soft radial
    highlights, rim-light gradients, rounded specular dots on shapes, deeper ambient-occlusion
    shadows under forms, slightly desaturated/cool backgrounds. Good for suspense/thriller,
    night scenes, mystery mood.
  - "lego" brick style — characters and props built from blocky rectangular "bricks" with a
    flat top-highlight + darker side-shading per brick, stud circles on visible top faces,
    thick black outlines, bright saturated plastic colours. Good for lighter/comedic/kids
    episodes or when a toy-playset feel suits the story.
  Write the chosen style's shape helpers directly in that episode's story.js (reuse an
  existing style's helpers only when the story and style match); don't force one style's
  characters into another style's episode.

## 2. Research what is trending (10–15 min of searching, no more)
- WebSearch (several queries, mode "standard", "extended" if thin): trending animated / 2D /
  cartoon YouTube Shorts and TikToks in Nepal and India this week; Nepali "what if" shorts;
  mythology animation shorts; Nepali festivals or news hooks coming up in the next 2 weeks
  (Dashain, Tihar, Chhath, Holi, Teej, Buddha Jayanti, Indra Jatra, cricket/football moments,
  exam season, monsoon, etc.).
- Note 3–5 top reference videos (title, channel, why it works: hook, format, length).
- Read `episodes/index.json` and do NOT repeat a topic or the same "what if" twist.
- Pick ONE original concept that fits the channel: Nepali-language storytelling,
  "यदि … भए?" what-ifs, folk tales, mythology retold respectfully, everyday Nepali life humour.
  Use references for format and energy only. Never copy another creator's script, characters,
  art, title wording or audio.

### Content rules (hard)
- No real, named public figures (sportspeople, politicians, celebrities) as characters or
  named in the story; use original characters instead (see the Nemraj episode idea).
- No copyrighted characters, brands, logos, film/TV/game IP, song lyrics or melodies.
- Deities and religious stories: reverent and accurate to the tradition; humour may come
  from the situation, never mocks a deity, a faith or a community. End warmly.
- Nothing political, communal, hateful, sexual, violent-gory, medical/financial advice,
  or misinformation. Facts stated as facts must be true.
- Suitable for all ages, but upload with made_for_kids = false.

## 3. Script (Nepali, Devanagari)
- 6–8 scenes, 12–20 spoken lines total, each line ≤ ~60 characters (long lines fail on the
  ElevenLabs free tier). Hook question in the first 2 seconds. End with a comment prompt.
- Voices (ElevenLabs voice ids):
  - Narrator (always): Ram `y0MwmNFdzDdYeB1EYYkk`
  - Young/playful male: Ashok `dn3M2FqG5VIRePAJqGHz` · Young male: Aswin `9P6nFewEyR3y0aY0G6Bs`
  - Deep elder / villain: Abi `VfsxF66VGZk4V1ei06Bi`
  - Female: Sarita `ljCTqT1biPnI7ZjS5gyi` · Expressive female: Kaanchi `BTUIboFmihb87sfmikzP`
  - Model `eleven_v3`, `generations_count` 1. Audio tags like `[excited]`, `[playful]` allowed.

## 4. Voices
Create one ElevenLabs flow for the episode. Generate lines STRICTLY ONE AT A TIME:
generate → wait ~6 s → `creative_get_generations` → download `full_res_url` with curl into
`episodes/<slug>/el/<clip>.mp3` → next line. If a call says "busy", wait 60 s and retry that
same line, at most 3 times per line; if still busy, stop the run and report (nothing posted).
Then trim silence into `vo/`:
```
ffmpeg -i el/X.mp3 -af "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse" -ar 44100 -ac 1 vo/X.wav
```

## 5. Animate: write `episodes/<slug>/story.js` and `episode.json`
Copy the structure of `episodes/2026-11-24-krishna-ramayan/` (comic-book style) or design a
new look (folk-art style like the Nemraj video). Scene functions `c0..cN(t)` draw with the
helpers; finish with `const DUR=[...],FN=[c0,...];` (DUR = planned seconds per scene).

Helpers available (engine/helpers.js, engine/comic.js):
- shapes: `circ, ell, rr, poly, line, limb, grad, txt, wrap, ss (smoothstep), lerp, rnd`
- comic: `page(), panel(x,y,w,h,t,t0,fn,{tilt}), caption(text,x,y,maxW,t0,t1,t), bubble(text,x,y,tailX,tailY,t0,t1,t,name), burst(text,x,y,r,t0,t1,t), speed(...), rays2(cx,cy,c1,c2,n,t), note(...)`
- folk-art: `border(), sun, peak/range, terraces, flags (prayer flags), birds, cloud, house, wall`
- characters: `boy(...)` (kid, poses: run/kick/arms up/back view with jersey), `woman, father, goat,
  krishna, ram, ravan (sage:true for disguise), hanuman, deer, tree, hut, palace, chariot, flagH, lanka`
- Add new characters/props in story.js when the story needs them (flat shapes, 6–8 px ink
  outlines, bold colours). Keep everything original.
On-screen text never shows audio tags: `sub()`/`bubble()` strip `[whispers]` etc. automatically,
but strip them yourself in any other text you draw (txt(), cards, notes).
In exterior road scenes keep characters inside or beside the bus, never standing in the road.
Layout rules: canvas 1080×1920; keep text between y=150 and y=1600 (TikTok UI covers the
bottom ~320 px and the right ~120 px); captions ≥ 46 px; every spoken line also appears on
screen (caption or bubble) so the video works on mute.

`episode.json`: `scenes[i].cues` = `[[oldTime, ["clipName"...]], ...]` matching when each
caption/bubble appears in scene i; `sfx` = `[[scene, oldTime, "sfx-kit id", gainDb], ...]`
(ids from /tmp/sfx-kit/sounds.json: whooshes, pops, impacts, risers, shimmers, celebration,
cinematic hits, foley-paper-slide, appear-poof, sting-*); `bells`, `flute` (spans where a
flute is on screen), `drone` true, `page_turn` true for comic style.
The builder stretches scenes so every voice line fits; you never need to time audio by hand.

Check before the full render: `python3 build.py episodes/<slug> --stills 3 15 30 45 60`,
build a contact sheet with ffmpeg xstack, LOOK at it, fix overlaps/clipping/illegible text.
Then `python3 build.py episodes/<slug>` → `episodes/<slug>/video.mp4`.

## 6. SEO pack (write to `episodes/<slug>/meta.json`)
- `title` (≤ 95 chars): Nepali hook question + 1–2 emojis + English keyword tail, e.g.
  `यदि कृष्णजी रामायणमा भएको भए? 🦚 | What if Krishna was in Ramayan #shorts`
- `description`: 3–5 short lines Nepali + 1–2 lines English summary, a comment question,
  "Voices: ElevenLabs", then 10–15 hashtags mixing Nepali + English + niche
  (#कथाबस्तु #kathabastu #nepali #nepalitiktok #shorts #animation #whatif + topic tags).
- `tags` (YouTube, 12–20): topic words in English and romanised Nepali.
- `tiktok_caption` (≤ 2,000 chars): hook line, 2 lines story, question, 8–15 hashtags.
- Post time: the run fires in the Nepal evening, which is prime time; post immediately.

## 7. Publish
1. Commit `episodes/<slug>/` (story.js, episode.json, meta.json, vo/, video.mp4; not el/ or
   stills) and update `episodes/index.json` (slug, date, title, concept, references). Push to
   main. Public file URL:
   `https://raw.githubusercontent.com/karkiamrit/kathabastu-shorts/main/episodes/<slug>/video.mp4`
   Confirm it returns HTTP 200 and the right size (curl -I) before posting.
2. YouTube (Windsor.ai for Social Media, connector `youtube`, account `122057`):
   `execute_action` `upload_video` with video_url, title, description, tags, category_id "1"
   (Film & Animation), made_for_kids false, privacy_status "public". Record the video id/url.
3. TikTok (Buffer org `6b0651c02579815fa19b0639`, TikTok channel `6b0653868541f09ecb963490` = kathabastu;
   `create_post` with schedulingType automatic, mode shareNow, video asset = the raw URL, text = tiktok_caption,
   metadata.tiktok.isAiGenerated true — keep TikTok's AI label on every post, owner confirmed 2026-11-28). If the Buffer connector is available, use it to post the same video URL with
   `tiktok_caption` to the Kathabastu TikTok channel. If Buffer is not connected, send the
   video file and caption to the user instead (SendUserFile + message) so they can post it.
4. Add the YouTube/TikTok links to index.json, commit, push.

## 8. Report
Send the user one short message: concept + why (trend reference), YouTube link, TikTok
status, characters used and ElevenLabs credits left. Attach video.mp4.
If anything failed, say exactly which step and that nothing else was posted.
