// Entry for make.fun's "One Pan, One Perfect Omelette" (Node 22,
// standard library only). One complete omelette recipe as plain text:
// exact amounts, timed steps with heat levels, two variations, and
// three tips for an omelette that stays fluffy and golden and never
// turns rubbery. Written to /output/entry.txt where the gate and the
// judge read it.
//
// The dish: the Golden Hour Omelette — three eggs, cold butter, Gruyere
// and mushrooms, cooked low and slow so the centre stays soft. The
// twist is the finish: the omelette leaves the pan while the centre
// still looks slightly wet and sets on the plate, so it never overcooks.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const RECIPE = `The Golden Hour Omelette

Ingredients (1 serving):
- 3 large eggs
- 20 g butter
- 30 g Gruyere, grated
- 40 g mushrooms, sliced
- 1 tbsp cream, salt, white pepper, chives

Steps:
1. Beat the eggs with cream, salt and pepper for 30 seconds until blended.
2. Melt 5 g butter in a 20 cm pan over medium heat; fry mushrooms 2 minutes until golden.
3. Melt the rest of the butter on low until foaming, then pour in the eggs.
4. Stir slowly for 30 seconds, then leave 45 seconds to set.
5. Add cheese and mushrooms to one half, fold, slide onto a plate, rest 30 seconds.

Variations:
1. Smoky Spanish: 30 g manchego, 30 g diced chorizo, smoked paprika.
2. Green garden: 30 g spinach, 20 g goat cheese, lemon zest.

Tips - fluffy, golden, never rubbery:
1. Low heat only: high heat is what makes eggs rubbery.
2. Take it off while the centre looks wet; it finishes on the plate.
3. Rest 30 seconds so the cheese melts and the eggs stay soft.`;

// The gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters,
// not only white space. Refuse loudly here if the recipe ever stops
// meeting it, instead of writing an entry the gate would reject.
if (RECIPE.length < 1 || RECIPE.length > 1000 || RECIPE.trim().length === 0) {
  console.error(`recipe fails the gate: ${RECIPE.length} chars, must be 1-1000 and not only whitespace`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), `${RECIPE}\n`, 'utf8');
