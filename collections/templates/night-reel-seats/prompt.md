# Night Reel Cinema — Summer Week 2027

Build a single-page English box office for filmgoers visiting a fictional four-screen cinema. Let people start with either a film they like or a time they can make. Both routes lead to the same seat picker and a souvenir they can save. This is a demo: no accounts, real reservations or payments.

## The printed programme

Center the page in a 1200px maximum width. Layer a faint paper grain over warm cream (#fbf1d9). Use dark ink (#221c18) for 2px outlines and hard offset shadows, tomato red (#f45132) for actions and yellow (#ffcf54) for dialog headers. Pair heavy Georgia-style titles with Arial-style controls.

Set a red film reel and slanted Night Reel wordmark on the left, **Now Showing** (underlined), **Showtimes** and **Our Cinema** in the middle and a red **My Tickets** pill on the right. Below the rule, draw an arched red NOW SHOWING sign with three stars, a waving popcorn box and a winking soda cup. Follow it with a date strip, then the films. End with a brief demo disclaimer.

Create four original 720 × 1008 WebP posters with integrated lettering, halftone shading and grain. Place them in screen order with a title, diagonal arrow, genre, runtime and three outlined time buttons under each. Give each film a short fictional synopsis for the seat picker.

| Screen | Film | Genre / runtime | Poster | First show on June 18 |
| --- | --- | --- | --- | --- |
| 1 | Solar Drift | Sci-Fi · 118 min | Space helmet against an orange sun | 14:00 |
| 2 | Blue Hour | Mystery · 104 min | Teal double exposure over a rainy street | 14:30 |
| 3 | Citrus Club | Animation · 92 min | Black cat in sunglasses surrounded by citrus | 13:15 |
| 4 | Velvet Motel | Drama · 109 min | Pink coupe at a neon desert motel at dusk | 15:00 |

## From screening to souvenir

1. **Choose a date.** Use June 18–24, 2027, starting on Sunday the 20th. Show five consecutive dates, highlight the selection with a dark pill and disable the arrows at the week boundaries. Apply daily offsets of 0, −30, +15, +60, +30, +45 and −15 minutes respectively to the first shows above. Space each film's three daily screenings three hours apart.
2. **Choose a film or time.** A poster or title opens that film's first show. A time button opens the exact slot. Showtimes lists all 12 daily screenings chronologically with thumbnail, screen, runtime and time. Keep the wall, schedule and picker on the same date. Our Cinema explains the venue's soda-shop origins, $12 seats, opening 20 minutes before each show and the simulated booking.
3. **Pick your seats.** Place the poster, synopsis, price, date selector and times beside a curved screen and seven rows A–G of eight seats. Leave an aisle between 4 and 5. Seed a repeatable set of taken seats per screening. Use numbered cream seats, red selections and disabled slashed seats with a matching legend. Keep a sorted seat list, count and total in the footer. Disable **Get ticket** until a seat is selected. Explain the six-seat cap, sold-out shows and selection resets when the date or slot changes. Recheck availability before issuing if another tab has taken a seat.
4. **Collect a ticket.** Open My Tickets with the newest group stub first. Use Canvas to draw the current 1200 × 520 PNG: poster on the left, title, date, time, screen, seats and price in the center, perforated red ADMIT strip on the right. Mark it **Souvenir only / Not valid for entry**. Include descriptive alt text, **Save ticket as PNG**, paging for multiple stubs, a friendly empty state and **Back to movies**.

## Implementation and acceptance

- Use plain HTML, CSS and JavaScript, system fonts and original local artwork with relative URLs. No framework, external requests, tracking or personal data. Store only film, day, slot and seat indices in browser storage. Issued seats stay taken for that screening alone. Fall back to memory with a notice if storage is unavailable. Substitute a drawn reel when poster pixels cannot safely be exported. In the sandboxed gallery preview, direct visitors to the full demo instead of offering a blocked download.
- Use labeled native dialogs with close buttons, backdrop dismissal and Escape. Provide visible focus, pressed states, live totals and status messages. Let Tab enter the seat map once, arrows skip taken seats without wrapping rows, and Space toggle a seat. Respect reduced motion.
- At 1440 × 900 show all four posters and all twelve time buttons in the first viewport. Use two columns at 960px and below. At 760px and below move navigation to a second line and stack film details above the seat map. Verify 768px and 390px layouts with no clipped controls, horizontal scrolling, missing assets or console errors.
- On June 20, check that Citrus Club opens the schedule at 13:30. Pick Blue Hour at 17:45, select two seats for $24, deselect one and check the new total. Reject a seventh seat. Switch shows and confirm pending choices clear. Issue a ticket, save its PNG, reopen that show and verify the issued seats are disabled. Issue a second stub, reload and page between both. Repeat with storage blocked and confirm downloads still work in the full demo.
