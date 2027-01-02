# Stardew Valley Modded Checklist

[Open the checklist](https://yen-zo.github.io/SVExpandedChecklist/) · [Changelog](CHANGELOG.md)

A fan-made checklist by **Yenzo Studios** for Stardew Valley and Stardew Valley Expanded. Track Community Center donations, filter by season, and work toward vanilla 1.6 Perfection.

![Normal-mode desktop checklist in the updated light theme](docs/checklist.png)

![Desktop checklist in the updated dark theme](docs/checklist-dark.png)

## Features

- **Season filters:** Select one or more of the four seasons to show relevant items and year-round sources.
- **Donations:** Click or tap an item to mark its full required quantity as donated. Bundle and room counts update automatically.
- **Item details:** Hover item, bundle, or room icons for sourcing and reward information. Click an icon to open its relevant wiki page. Completed items use colors matching their sprites.
- **Settings:** Switch between list and compressed tile views. Toggle light or dark mode with the button in the top right.
- **Next Up:** Jump to the closest unfinished bundles or Perfection categories; the target briefly highlights.
- **Faster loading:** Lazy-loaded images and shared sprite sheets reduce downloads while browsing.
- **Saved progress:** Each mode remembers progress independently. Settings supports copying, importing, and deleting individual or all checklist backups, with a preview and confirmation.

## Checklist modes

Use the Checklist mode selector to switch between five independent modes:

- [Vanilla Community Center](https://yen-zo.github.io/SVExpandedChecklist/Vanilla-Checklist/)
- [Vanilla Remixed bundles](https://yen-zo.github.io/SVExpandedChecklist/Remixed-Checklist/)
- [Vanilla Perfection](https://yen-zo.github.io/SVExpandedChecklist/Vanilla-Perfection/)
- [Stardew Valley Expanded](https://yen-zo.github.io/SVExpandedChecklist/Expanded-Checklist/)
- [Expanded hard mode](https://yen-zo.github.io/SVExpandedChecklist/Expanded-Hard-Checklist/)

In bundle modes, Settings can show the optional Missing Bundle. Gold and silver stars indicate required quality. Remixed mode lets you match the bundles and item rolls from your own save.

Perfection covers all 11 official categories. Expand a category to mark its requirements, search by item name, or show only unfinished requirements. The score uses the game's weights and rounds down. Paid perfection waivers are not included.

<img src="docs/summer.png" width="320" alt="Mobile dark-mode controls, Expanded hard mode, and Summer selected">

## Run locally

Download the repository and open index.html, or serve the project locally:

    python -m http.server 8000 --bind 127.0.0.1

Open http://localhost:8000. Progress is saved per browser and site address, independently of your game save. No account or build step is needed.

Run `node --test tests/checklist-data.test.cjs` to validate the bundled data.

## Sources and artwork

- [Vanilla remixed bundles](https://stardewvalleywiki.com/Remixed_Bundles), checked against game data.
- [Vanilla bundles](https://stardewvalleywiki.com/Bundles), [Perfection](https://stardewvalleywiki.com/Perfection), [collections](https://stardewvalleywiki.com/Collections), [crafting](https://stardewvalleywiki.com/Crafting), and [golden walnut locations](https://stardewvalleywiki.com/Golden_Walnut) from the main Stardew Valley wiki. Requirements are summarized as factual game data.
- [Normal bundles](https://stardewvalleyexpanded.wiki.gg/wiki/Bundles) and [hard bundles](https://stardewvalleyexpanded.wiki.gg/wiki/Hard_Bundles) from the Stardew Valley Expanded wiki; checked against the mod's game data.
- [SVBold](https://fontstruct.com/fontstructions/show/1543428/svbold) and [SVThin](https://fontstruct.com/fontstructions/show/1543912/svthin) by Omniros (FontStruct), with the supplied SIL Open Font License files in `fonts/`.
- [Gold icon](https://stardewvalleywiki.com/File:Gold.png) from Stardew Valley; credits to ConcernedApe.
- Stardew Valley and SVE item artwork belongs to its respective creators. This project is unofficial.
- The live site uses GoatCounter for anonymous, cookie-free visit estimates. Checklist progress stays in your browser.
