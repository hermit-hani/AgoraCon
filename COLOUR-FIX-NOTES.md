# Colour fix for the cream site

Problem: my pages were written for a dark background (light text), but the real site is cream with dark text,
so the text was almost invisible. Fixed:

- details.css : no background and no text colour of its own (it uses the site's). Gold text is a darker gold
  (--gold-ink) so it reads on cream. The date plaque and the booking panel are solid dark boxes with their own light text.
- plan.css    : plan, register and confirmation pages now use dark-on-light colours (problem lines are
  terracotta with a dark-red message; panels are a light tint).
- card-link.css: hover border and focus ring are visible on cream.
- PlanPage.jsx: removed a duplicated phrase ("One team of 4 people (one team of 4)").

Replace the same-named files. No other changes.
