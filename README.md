# Stardew Valley Expanded Bundle Checklist

[Open the checklist](https://yen-zo.github.io/SVExpandedChecklist/) · [Changelog](CHANGELOG.md)

A fan-made checklist by **Yenzo Studios** for all 30 Community Center bundles in Stardew Valley Expanded. Track donations, find item sources, and filter by season without losing your progress.

![Normal-mode desktop checklist in the updated light theme](docs/checklist.png)

![Desktop checklist in the updated dark theme](docs/checklist-dark.png)

## Features

- **Season filters:** Select one or more of the four seasons to show relevant items and year-round sources.
- **Donations:** Click or tap an item to mark its full required quantity as donated. Bundle and room counts update automatically.
- **Item details:** Hover or keyboard-focus an item for its source. Completed items use colors matching their sprites.
- **Settings:** Switch between list and compressed tile views. Toggle light or dark mode with the button in the top right.
- **Saved progress:** Donations, theme, layout, and collapsed rooms are remembered in your browser.

## Hard mode and JojaMart

Open Settings to enable **Hard mode** or **Show Abandoned JojaMart**. Normal and hard mode have separate saved donations, and the optional Missing Bundle appears at the bottom for the chosen difficulty. Gold and silver stars indicate required quality.

<img src="docs/summer.png" width="320" alt="Mobile dark-mode checklist with the hard mode indicator and Summer selected">

## Run locally

Download the repository and open index.html, or serve the project locally:

    python -m http.server 8000 --bind 127.0.0.1

Open http://localhost:8000. Progress is saved per browser and site address, independently of your game save. No account or build step is needed.

## Sources and artwork

- [Normal bundles](https://stardewvalleyexpanded.wiki.gg/wiki/Bundles) and [hard bundles](https://stardewvalleyexpanded.wiki.gg/wiki/Hard_Bundles) from the Stardew Valley Expanded wiki; checked against the mod's game data.
- [SVBold](https://fontstruct.com/fontstructions/show/1543428/svbold) and [SVThin](https://fontstruct.com/fontstructions/show/1543912/svthin) by Omniros (FontStruct), with the supplied SIL Open Font License files in `fonts/`.
- [Gold icon](https://stardewvalleywiki.com/File:Gold.png) from Stardew Valley; credits to ConcernedApe.
- Stardew Valley and SVE item artwork belongs to its respective creators. This project is unofficial.
- The live site uses GoatCounter for anonymous, cookie-free visit estimates. Donation progress stays in your browser.
