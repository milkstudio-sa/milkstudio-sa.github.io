# milkstudio-sa.github.io

The link page behind the QR code on the milkstudio tag.

## Change a link

1. Open `links.js` on GitHub and click the pencil icon.
2. Edit, add or remove lines in the `links` list. Change `whatsapp` to update the number everywhere, including the order form.
3. Click **Commit changes**. The site updates in about a minute.

The QR code points to `https://milkstudio-sa.github.io/`. That address never changes, so printed tags keep working whatever you edit here.

## Pages

- `/` is the link page and baking instructions
- Light/dark mode: the cookie button at the top. Images are in `img/`.
- `/sample/` is the free sample request for cafés
- `/order/` is the order form for individuals: 6 pieces 49 SAR, delivery quoted on WhatsApp (`/retail/` redirects here)

## Saving form answers

Both forms save answers to a Google Sheet as people type (one row per visit, with a status column). The sheet link goes in `sheetUrl` in `links.js`.

## Feedback

`/feedback/` collects anonymous opinions: an open text box first, with optional details (taste rating, flavour wish, delivery rating, complaint) into the **Feedback** tab of the Google Sheet. No visitor code or TikTok pixel on that page; the sheet keeps the date only. Open a topic directly with `?topic=taste`, `flavour`, `delivery` or `note`.
