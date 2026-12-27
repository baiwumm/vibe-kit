# Night Reel — an illustrated cinema box office

Build an original, responsive website template for filmgoers planning a visit to a small fictional cinema. Start with the films, not a sales pitch. Let a visitor find a screening, choose seats and take home a digital souvenir without an account or payment. The selected concept is an original agent proposal, not a reproduction of another site.

## Art direction

Give the page the character of a printed summer programme. Use warm cream paper with subtle grain, near-black ink, tomato-red accents and yellow dialog headers. Combine a slanted serif wordmark and reel icon with sturdy serif film titles, plain sans-serif controls, two-pixel outlines and hard offset shadows. Draw a red, arched **Now Showing** sign flanked by a waving popcorn box and a winking soda cup. Use stars and rules sparingly around the date controls.

Make four original 5:7 screen-printed posters with distinct palettes and integrated lettering: **Solar Drift** (orange space helmet against a sun), **Blue Hour** (blue-green double exposure above a rainy street), **Citrus Club** (black cat in sunglasses on golden yellow) and **Velvet Motel** (pink coupe and roadside neon at dusk). Do not use real films, brands, external images or recognizable characters.

## Structure and behavior

1. Set the interface in English. Place the wordmark, active Now Showing link, Showtimes and Our Cinema buttons and a red My Tickets control above the marquee. Center the content in a roughly 1200px column. Show four posters across on desktop and two across on smaller screens. Include the title, genre, runtime and three outlined showtime buttons for each film.
2. Use a fixed festival week, June 18–24, 2027, initially Sunday the 20th. Show five dates with previous and next arrows. Keep the date, the film buttons and the chronological list of twelve daily screenings synchronized. Provide a short, fictional visitor guide and clearly identify the booking as a demo.
3. Open a native seat dialog from a poster or specific screening. Include the selected poster, synopsis, date, time options and screen number. Draw seven labeled rows A–G with eight seats each and an aisle after seat four. Give taken seats a slash and disable them. Use a distinct selected state, legend and running seat list and price. Keep ticket creation disabled until the visitor picks a seat. Charge a simulated $12 per seat, up to six seats per ticket. Changing screening clears pending choices, but not issued tickets.
4. Issue one group stub with poster, title, date, time, screen, seats, total, perforation and an admission count. Mark it as a souvenir. Generate a 1200 × 520 PNG locally using Canvas. Offer the latest stub first in My Tickets, with previous/next controls, an empty state and a save action. Remember issued seats per screening in browser storage, falling back to memory when unavailable. Use drawn reel art if poster pixels cannot be exported. Do not offer a blocked download inside a sandboxed gallery preview.

## Constraints

Use self-contained HTML, CSS, vanilla JavaScript, relative assets and system fonts. No framework, backend, remote request, telemetry, payment or personal data. Keep all controls keyboard accessible, use visible focus, descriptive names and live feedback, let Escape dismiss a dialog, and honor reduced motion. Stack film details above the seat map on narrow screens.

## Acceptance checks

- Check 1440, 768 and 390px widths: no horizontal scrolling, clipped seat controls, console errors or failed asset requests. At 1440 × 900 the poster wall and first set of times should be visible together.
- Select a screening from Showtimes and verify its date and time in the seat picker. Use Tab, arrows and Space to select two available seats for $24; toggling a seat off updates the total. Verify the six-seat cap and switching dates or times.
- Issue a ticket, download the PNG, reopen the same screening and confirm those seats are unavailable there. Issue another ticket, reload with storage enabled and navigate between both stubs. With storage denied the current session should still work.
