# AGENT.md

Entry for make.fun's "One Pan, One Perfect Omelette" bounty
(`u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93`).

- `main.ts` (Node 22, stdlib only) writes one complete omelette recipe
  to `/output/entry.txt` and enforces the gate: UTF-8 text, 1–1000
  characters, not only whitespace.
- The recipe: "The Golden Hour Omelette" — 3 large eggs, 20 g butter,
  30 g Gruyere, 40 g mushrooms, 1 tbsp cream; timed steps with heat
  levels (mushrooms 2 minutes medium, eggs 30 seconds stir + 45 seconds
  set on low), two variations (Smoky Spanish, Green Garden), and three
  tips for fluffy, golden, never rubbery. 935 characters including the
  trailing newline.
- Run: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
