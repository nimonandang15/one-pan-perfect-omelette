// Entry for make.fun's "One Pan, One Perfect Omelette" (Node 22,
// standard library only). One complete omelette recipe, written to
// /output/entry.txt where the gate and the judge read it.
//
// The dish: a brown-butter miso omelette with Gruyère and a chilli-crisp
// finish. The twist is the miso whisked into the eggs — it seasons the
// eggs and helps them brown golden in the nutty butter, so the omelette
// stays fluffy instead of turning rubbery. Two workable variations and
// three technique tips close it out.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const RECIPE = `Brown-Butter Miso Omelette with Gruyere and Chilli Crisp

Ingredients (1 serving): 3 large eggs, 1 tsp white miso, 15 g unsalted butter, 30 g Gruyere, grated, 1 tsp chilli crisp, 1 spring onion, sliced, salt, pepper.

Method: 1. Whisk eggs with miso and a pinch of salt, 20 sec, until uniform. 2. Melt butter in a 20 cm non-stick pan over medium heat, 1 min, until it smells nutty and turns amber. 3. Pour in eggs, stir with a spatula 20 sec, then stop. 4. Sprinkle Gruyere, cook 40 sec on low until just set on top. 5. Fold in thirds, slide onto a warm plate, top with chilli crisp and spring onion.

Variations: (a) smoked salmon and dill — swap Gruyere for 30 g cream cheese; (b) mushroom and thyme — fry 60 g sliced mushrooms 3 min first, then cook as above.

Tips: 1. Miso seasons and browns the eggs, so no extra salt is needed. 2. Pull the pan off the heat 10 sec before it looks done; residual heat finishes it. 3. Whisk, don't overbeat — fridge-cold eggs set slower and stay fluffy.`;

// The gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters,
// not only white space. Refuse loudly here if the recipe ever stops
// meeting it, instead of writing an entry the gate would reject.
if (RECIPE.length < 1 || RECIPE.length > 1000 || RECIPE.trim().length === 0) {
  console.error(`recipe fails the gate: ${RECIPE.length} chars, must be 1-1000 and not only whitespace`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), `${RECIPE}\n`, 'utf8');
