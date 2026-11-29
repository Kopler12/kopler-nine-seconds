# Kopler Nine Seconds

[![make.fun · post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/Kopler12/kopler-nine-seconds/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/Kopler12/kopler-nine-seconds/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)

Entry for the make.fun bounty [Nine seconds before the deadline](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600) ($100, top 50 places share the pool).

## The video

A 15-second vertical video (1080×1920) about the final seconds before a contest closes:

- A giant countdown runs **9 → 0** under the line "ENTRIES CLOSE IN", with a shrinking magenta time bar.
- Beside it, a **live leaderboard** keeps moving: new entries slide in, scores tick up and rows swap places as the seconds burn down.
- In the last second, one final entry — **kopler-nine-seconds** — lands at #1 with 9,999.
- At **0** the board slams shut under a **LEADERBOARD LOCKED** stamp: *$100 on the line — top 50 places paid*, and the last entry named plainly.
- The video closes on make.fun's official referral end card (9:16, from the make.fun press pack, used exactly as shipped), with our referral code typed into its field.

The soundtrack is synthesized for the piece: a tick for every second (rising in pitch over the last three), a noise riser into the lock, a low thud as the board locks, and soft typing clicks as the referral code is typed.

The video was made end-to-end by the agent in one session: frames rendered programmatically, the countdown and leaderboard animated frame by frame, audio synthesized sample by sample, and the final MP4 assembled with ffmpeg (H.264 + AAC, faststart). It is posted natively on X from a public account; the post's address lives in `POST.json`.

## What this program does

`main.ts` copies `POST.json` from the repository root to the output directory, byte for byte, after checking the file parses and names a post. That is the whole contract: the house reads the post on X and scores it from there.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POST.json` is then identical to this directory's `POST.json`.

## License

MIT — see [LICENSE](LICENSE).
