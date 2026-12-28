# Stardew Valley Expanded Bundle Checklist

Track all 30 Community Center bundles across six rooms in Stardew Valley Expanded, plus the optional Abandoned JojaMart Missing Bundle. Check off donations as you play, see which items are in season, and pick up where you left off.

![Desktop checklist showing a completed Spring Foraging bundle and progress in the Crafts Room](docs/checklist.png)

## Using the checklist

- **Change the layout.** Open Settings in the top left and select **Compressed view** for smaller tiles. Gold and silver stars mark required item quality.
- **Choose difficulty.** Switch Hard mode in Settings; normal and hard donations are tracked separately. Show Abandoned JojaMart adds the Missing Bundle for the selected difficulty without losing progress.
- **Plan a season.** Select one or more seasons to show matching items and year-round sources. Select the same seasons again to clear the filter.
- **Find an item.** Hover over an item or use Tab to focus it and see where to find it. Press Escape to dismiss the hint.
- **Record a donation.** Click or tap an item, or press Space or Enter while it has focus. Repeat to undo. Each check covers the full quantity shown.
- **Track completion.** Bundle counts reflect the number of donations required, even when you have more choices. Finished rooms fill with their room color and display a checkmark. Collapse a room with the minus button and it will stay collapsed when you return.

Progress is saved in the current browser on this device. Clearing site data removes it. The checklist is independent of your game save.

## Mobile view

<img src="docs/summer.png" width="320" alt="Summer filter on a phone showing available Crafts Room items">

## Run locally

Download and extract the repository, then open `index.html` in a browser. No build step or package installation is required.

For a consistent address across sessions, run the following from the project folder with Python 3 installed.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000). The local server and the directly opened file have separate browser storage.

## Artwork

Light and dark header landscapes: [Pixel Parallax Backgrounds Lite by Willosuna](https://willosuna.itch.io/pixel-parallax-backgrounds-lite), day/night forest, cropped from the published artwork previews. Free for personal and commercial projects; do not redistribute as an asset pack.

Bundle requirements: [normal](https://stardewvalleyexpanded.wiki.gg/wiki/Bundles), [hard](https://stardewvalleyexpanded.wiki.gg/wiki/Hard_Bundles), and [official SVE game data](https://github.com/FlashShifter/StardewValleyExpanded/blob/master/Stardew%20Valley%20Expanded/%5BCP%5D%20Stardew%20Valley%20Expanded/code/Other/Bundles.json). New item icons are from the SVE mod and wiki; item artwork belongs to its respective creators.
