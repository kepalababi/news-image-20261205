# The World in One Day — Saturday, 5 December 2026

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/kepalababi/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/kepalababi/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

A newspaper front page summing up the world news of **Saturday, 5 December 2026**, as one 1024×1024 PNG. The program (`main.ts`, Node 22, standard library only) copies the pre-rendered `entry.png` to `/output/entry.png` after proving it is a whole PNG — correct magic bytes, every chunk CRC intact, IEND trailer present, within the 1024×1024 and 1 MiB caps — so both runs write identical bytes, with no network.

## The six stories

1. **The Gulf — F-16 goes down in the Strait of Hormuz.** A US F-16 went down near the strait on Friday and its pilot was rescued by an uncrewed drone boat; the cause is under investigation. A tanker was also attacked off Fujairah, its crew safe. (US Central Command; AP/Xinhua)
2. **Ukraine — Russian missiles kill at least 12.** Strikes hit Kyiv and a dam across the Dnipro river overnight and on Saturday, Ukrainian officials said.
3. **Economy — US jobs stall.** November payrolls fell by 6,000, essentially flat, and unemployment eased to 4.0%. (US Bureau of Labor Statistics)
4. **Space — China samples a tiny asteroid.** Tianwen-2 touched Kamo'oalewa, the smallest body ever sampled; its rocks return in late 2027. (CNSA / SpaceNews)
5. **Washington — Trump names Waltz press secretary.** Mike Waltz, the UN ambassador, takes the White House podium from 1 January.
6. **Indonesia — Papua riots kill 64.** Two days of rioting in Papua leave 64 dead and more than 11,100 people driven from their homes.

Also today: the Saudi-led coalition intercepts a Houthi missile and drone aimed at Riyadh; gunmen kill eight at Pakistan's Reko Diq mine; Nvidia delays its 10-Q filing.

Every headline and figure was checked against live reporting on 5–6 December 2026; nothing was invented. Where the cause of an incident was still under investigation, the image says so.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
