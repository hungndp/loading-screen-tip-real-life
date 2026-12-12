# Loading Screen Tip for Real Life

[![make.fun competition](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb.svg)](https://make.fun)
[![rank](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/hungndp/loading-screen-tip-real-life/rank.svg)](https://make.fun)
[![reward](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/hungndp/loading-screen-tip-real-life/reward.svg)](https://make.fun)

Entry for the [make.fun](https://make.fun) competition
"Funniest Loading Screen Tip for Real Life Wins".

`main.ts` writes one loading-screen tip for surviving everyday adult
life to `entry.txt` in `$MAKEFUN_OUTPUT_DIR` (default `/output`). The
tip covers the 3:17am smoke-alarm chirp: climb onto a chair, hold the
button down, and let Dave, asleep below, absorb the fall damage. The
line is 133 characters and 24 words, inside the 1–160 character gate
and the brief's 25-word cap.

## Run

```sh
node main.ts
# or, to a directory of your choice:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

The program checks the text against the competition gate (UTF-8,
1–160 characters, not only white space) before writing, then reads
the file back and verifies it matches exactly.

## License

MIT — see [LICENSE](LICENSE).
