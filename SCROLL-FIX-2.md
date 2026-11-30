# ScrollManager.jsx: race fix

Replaces src/components/ScrollManager.jsx only.

Bug: the scroll position was remembered from scroll events, which the browser delivers once per frame.
A fast click could navigate before the last event fired, so the list's saved position was stale
(sometimes 0) and Back returned to the top. It did not happen every time, which is why it is easy to miss.

Fix: the position is also sampled at the moment a navigation starts (click, key press, Back/Forward),
which always happens before the page is swapped.
Tested: 4 of 4 full runs pass (open from deep in the list -> details at top -> Back and the page's own
"All events" link return to the same position -> refresh keeps place).
