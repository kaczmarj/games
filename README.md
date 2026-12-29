# Browser Games

Fun games that run in your browser, with nothing to install.

## Games

- [Feed the Fat Cat](feed-the-fat-cat/): slide the cat along the kitchen table, catch the good food and dodge the bad.
- [Dress the Cat](dress-the-cat/): dress up a cat with hats, outfits, shoes, makeup and holiday looks, then save or share it.
- [Downhill Cats](downhill-cats/): snowboard down an endless mountain, grab fish and outrun a giant rat.
- [Jump the Cat](jump-the-cat/): pick one of ten cats and bounce from the sofa to the night sky, as high as you can.
- [Cat-doku](cat-doku/): cat-themed sudoku in four levels, with notes, a check button, saved games, eight cats with moods and six backgrounds.
- [Kocia Szkoła](kocia-szkola/) (Cat School): practise Polish cases, numbers, months, food words and slang, ordering at the deli and medical Polish for providers with twenty-three teacher cats, short stories and spaced review.

## Play locally

Open `index.html` in a browser.
On GitHub Pages, the site is served straight from the repository with no build step.

## Install on a phone

The whole collection installs as one app. Open the site, then:

- **iPhone:** in Safari, tap Share, then **Add to Home Screen**.
- **Android:** in Chrome, open the menu, then tap **Add to Home screen** or **Install app**.

## Play offline

Open the site once with a good connection and wait for **✓ Saved. Every game works offline.** After that, games open from the phone straight away, with a weak signal or none.

Install it on iPhone: Safari can delete the saved games after a week or so without a visit, but not from an app on the Home Screen. The installed app keeps its own copy, so open it once while connected too.

Updates download in the background when the menu or a game opens with a connection, and show up the next time that page opens. To get them right away, tap the reload button at the top of the menu.

## Add a game

1. Create a directory with the game's `index.html` and a 9:16 `cover.jpg`. Use relative paths for any other files.
2. Copy the `<li>` in the root `index.html` and update its link, cover, title and description.
3. Add the game's page, cover and other files to `FILES` in `sw.js`, so it works offline. Don't load fonts, scripts or images from other sites. If the game has more files than its page and cover, also list them in `data-files` on its link in the root `index.html`, so the menu waits for them before it says everything is saved.
4. Copy the manifest, icon and `apple-mobile-web-app` tags from Feed the Fat Cat's `<head>`. Give the game's home screen an **All games** link back to `../` that always shows, in the browser as well as the installed app.
5. Add the game to the list above.

## Publish on GitHub Pages

In the GitHub repository, go to **Settings → Pages**, choose **Deploy from a branch**, then select `main` and `/ (root)`.

## License

[MIT](LICENSE)
