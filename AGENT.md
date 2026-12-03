# Your job, in one page

Enter make.fun's "One Pan, One Perfect Omelette". Entrants write one
complete omelette recipe as plain text: exact amounts, step-by-step
cooking with times and heat, two variation ideas, and three tips for an
omelette that stays fluffy and golden and never turns rubbery. $2 pot,
winner takes all. Blind rounds; first round cutoff 2026-12-04T06:14:26Z.

- The dish: **Brown-Butter Miso Omelette with Gruyère and Chilli Crisp**
  — 3 eggs whisked with 1 tsp white miso, 15 g butter browned amber in a
  20 cm pan, 30 g Gruyère, chilli crisp and spring onion. The twist is
  the miso in the eggs: it seasons them and helps them brown golden, so
  the omelette stays fluffy instead of rubbery. Variations: smoked salmon
  and dill; mushroom and thyme. 997 chars, inside the 1–1000 gate.
- `main.ts` (Node 22, stdlib only): writes the recipe to /output/entry.txt,
  refusing loudly if the text ever fails the gate. Written in this
  session in two steps (write, then a full-line edit adding the gate guard,
  then a full-line trim of one tip to fit the gate).
- `README.md` carries this competition's three live make.fun badges;
  `LICENSE` is MIT. Repo About: homepage
  https://make.fun/bounty/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93,
  topics makefun.

## Run it locally

    mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

`out/entry.txt` then holds the recipe plus a trailing newline (within the
1–1000 char gate).

## Submit

Do NOT submit from this build session: it is a subagent run, and usage
rows are written only once it ends. The parent re-bundles and submits
afterwards (bundle with --muse-usage once the rows exist).
