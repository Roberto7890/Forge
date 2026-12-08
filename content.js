/* Forge course content.
   Each unit lives in its own file in the units/ folder, loaded in the order listed in index.html.
   Question types:
   mc    {k:'mc', q, o:[options], a:index of correct, e:explanation}
   tf    {k:'tf', q, a:0 for True / 1 for False, e}
   match {k:'match', q, p:[[left,right] x4]}
   bank  {k:'bank', s:[text before blank, text after blank], w:[word choices], a:index, e}
   Each unit needs a unique id (progress is tracked by it, so units can be reordered safely).
   Keep each lesson at about 6 questions (3–5 minutes).
   Content has NOT yet been reviewed by a senior estimator / welding supervisor — use the in-app "Flag" button. */
const COURSE = [];
