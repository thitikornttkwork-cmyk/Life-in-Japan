# Life in Japan — Sakura Days: Spring Online
Original browser language adventure. Perspective 3D environment with original transparent anime sprites and animated hero, animals and wandering residents. Keyboard, pointer or touch. Left/right drag turns both camera modes in the same direction. WASD/arrows, Shift run, Space jump, E talk. Settings adjust music, sound effects, TTS, camera sensitivity and translation; the character menu saves name and styles locally.
## Online
The published Cloudflare Worker uses D1 to synchronize room presence and text chat (polls ~1.6sec), stores temporary player/message data with TTL filtering, and implements per-session chat throttling. Same room name or invite URL to meet. Quick chat uses human-authored Japanese/Thai/English phrases. Free typing uses exact phrase lookup, supported browser Translator API, or MyMemory only with consent; service quota and availability apply. Browser Japanese speech synthesis is device-dependent; no microphone voice streaming. Select Voice on/off for chat.
## Local
Open client/index.html to explore offline (online features require published Worker). No imported game asset packages needed. D1 schema in drizzle/; build via node scripts/build.mjs, test via node scripts/test.mjs. Worker is bundled in dist/server/index.js.
The current vocabulary collection contains 2,965 cards across N5–N3 practice categories; it is not an official exhaustive JLPT list.

## Final conversation edition
Six NPCs, 100 conversations each (600 total, including original introductory scenes).
Conversation questions are original authored templates with role-specific situations,
Japanese readings and Thai/English translations. Everyday comprehension questions
have one relevant answer; preference conversations accept all three options and
influence the story ending. Progress is local to a browser, and every conversation
can be replayed. Original 2,965 vocabulary cards and online room controls remain.

## Vercel
The checked-in `vercel.json` deploys the `client` directory as static files and
`api/[action].js` as the independent multiplayer backend. The former external
rewrite to the published Sites backend produced a Cloudflare 403, so it is no
longer used by Vercel. To activate multiplayer, attach a Redis Cloud database to the project so Vercel supplies `REDIS_URL`,
then redeploy. Upstash REST remains supported via `UPSTASH_REDIS_REST_URL` and
`UPSTASH_REDIS_REST_TOKEN` (or `KV_REST_API_URL` and `KV_REST_API_TOKEN`).
Without those environment variables, the game remains playable offline; room
joining reports that the database is not configured. Never commit credentials.
The original Site Worker and its D1 schema remain available separately.
`node scripts/test-vercel-api.mjs` tests the API interface with a mock Redis response;
a live Redis installation still needs end-to-end testing.

Audio: recorded word assets and browser Japanese voice where available. Source
licenses for vocabulary and recordings are in `client/credits.html` and
`client/audio-credits.json`. Thai vocabulary glosses are machine translated.

## Final city edition
18 ambient residents plus six conversation NPCs wander autonomously, stop and
choose new destinations. NPCs use original alternating front/back/side sprites;
12 animals include cats, Shiba dogs, rabbits, ducks and sparrows, with distinct
movement poses. The town adds 19 illustrated props, flowers, lanterns and park
details. This is a perspective 2.5D game (illustrated sprites, not skeletal 3D
characters). Run `node scripts/test-world.mjs` for movement/content checks.
