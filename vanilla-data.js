// Stardew Valley 1.6 standard bundles: https://stardewvalleywiki.com/Bundles
const vanillaBundles = [
  {
    "id": "box1-m1",
    "title": "Spring Foraging",
    "required": 4,
    "items": [
      {
        "id": "box1-m1-s1",
        "name": "Wild Horseradish",
        "amount": 1,
        "image": "Spring_Foraging/Wild_Horseradish.png",
        "season": [
          "Spring"
        ],
        "tooltipText": "Spring forage or Spring Seeds"
      },
      {
        "id": "box1-m1-s2",
        "name": "Daffodil",
        "amount": 1,
        "image": "Spring_Foraging/Daffodil.png",
        "season": [
          "Spring"
        ],
        "tooltipText": "Spring forage or Spring Seeds"
      },
      {
        "id": "box1-m1-s3",
        "name": "Leek",
        "amount": 1,
        "image": "Spring_Foraging/Leek.png",
        "season": [
          "Spring"
        ],
        "tooltipText": "Spring forage or Spring Seeds"
      },
      {
        "id": "box1-m1-s4",
        "name": "Dandelion",
        "amount": 1,
        "image": "Spring_Foraging/Dandelion.png",
        "season": [
          "Spring"
        ],
        "tooltipText": "Spring forage or Spring Seeds"
      }
    ]
  },
  {
    "id": "box1-m2",
    "title": "Summer Foraging",
    "required": 3,
    "items": [
      {
        "id": "box1-m2-s1",
        "name": "Grape",
        "amount": 1,
        "image": "Summer_Foraging/Grape.png",
        "season": [
          "Summer",
          "Fall"
        ],
        "tooltipText": "Summer foraging OR fall crop"
      },
      {
        "id": "box1-m2-s2",
        "name": "Spice Berry",
        "amount": 1,
        "image": "Summer_Foraging/Spice_Berry.png",
        "season": [
          "Summer"
        ],
        "tooltipText": "Summer forage or fruit bat cave"
      },
      {
        "id": "box1-m2-s3",
        "name": "Sweet Pea",
        "amount": 1,
        "image": "Summer_Foraging/Sweet_Pea.png",
        "season": [
          "Summer"
        ],
        "tooltipText": "Summer foraging"
      }
    ]
  },
  {
    "id": "box1-m3",
    "title": "Fall Foraging",
    "required": 4,
    "items": [
      {
        "id": "box1-m3-s1",
        "name": "Common Mushroom",
        "amount": 1,
        "image": "Fall_Foraging/Common_Mushroom.png",
        "season": [
          "Fall",
          "Spring"
        ],
        "tooltipText": "Fall foraging OR Secret Woods in spring OR mushroom cave"
      },
      {
        "id": "box1-m3-s2",
        "name": "Wild Plum",
        "amount": 1,
        "image": "Fall_Foraging/Wild_Plum.png",
        "season": [
          "Fall"
        ],
        "tooltipText": "Fall forage or fruit bat cave"
      },
      {
        "id": "box1-m3-s3",
        "name": "Hazelnut",
        "amount": 1,
        "image": "Fall_Foraging/Hazelnut.png",
        "season": [
          "Fall"
        ],
        "tooltipText": "Fall foraging"
      },
      {
        "id": "box1-m3-s4",
        "name": "Blackberry",
        "amount": 1,
        "image": "Fall_Foraging/Blackberry.png",
        "season": [
          "Fall"
        ],
        "tooltipText": "Fall forage or fruit bat cave; shake bushes on Fall 8–11"
      }
    ]
  },
  {
    "id": "box1-m4",
    "title": "Winter Foraging",
    "required": 4,
    "items": [
      {
        "id": "box1-m4-s1",
        "name": "Winter Root",
        "amount": 1,
        "image": "Winter_Foraging/Winter_Root.png",
        "season": [
          "Winter"
        ],
        "tooltipText": "Dig soil or artifact spots in winter OR blue slimes (Mines 41–79)"
      },
      {
        "id": "box1-m4-s2",
        "name": "Crystal Fruit",
        "amount": 1,
        "image": "Winter_Foraging/Crystal_Fruit.png",
        "season": [
          "Winter"
        ],
        "tooltipText": "Winter forage OR Dust Sprites (Mines 41–79)"
      },
      {
        "id": "box1-m4-s3",
        "name": "Snow Yam",
        "amount": 1,
        "image": "Winter_Foraging/Snow_Yam.png",
        "season": [
          "Winter"
        ],
        "tooltipText": "Hoe soil or artifact spots during winter"
      },
      {
        "id": "box1-m4-s4",
        "name": "Crocus",
        "amount": 1,
        "image": "Winter_Foraging/Crocus.png",
        "season": [
          "Winter"
        ],
        "tooltipText": "Winter foraging"
      }
    ]
  },
  {
    "id": "box1-m5",
    "title": "Construction",
    "required": 4,
    "items": [
      {
        "id": "box1-m5-s1",
        "name": "Wood",
        "amount": 99,
        "image": "Construction/Wood.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Chop trees"
      },
      {
        "id": "box1-m5-s2",
        "name": "Wood",
        "amount": 99,
        "image": "Construction/Wood.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Chop trees"
      },
      {
        "id": "box1-m5-s3",
        "name": "Stone",
        "amount": 99,
        "image": "Construction/Stone.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Break rocks"
      },
      {
        "id": "box1-m5-s4",
        "name": "Hardwood",
        "amount": 10,
        "image": "Construction/Hardwood.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Large stumps, logs, or mahogany trees"
      }
    ]
  },
  {
    "id": "box1-m6",
    "title": "Exotic Foraging",
    "required": 5,
    "items": [
      {
        "id": "box1-m6-s1",
        "name": "Coconut",
        "amount": 1,
        "image": "Exotic_Foraging/Coconut.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Calico Desert forage, Oasis, or palm trees in the desert/Ginger Island"
      },
      {
        "id": "box1-m6-s2",
        "name": "Cactus Fruit",
        "amount": 1,
        "image": "Exotic_Foraging/Cactus_Fruit.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Desert forage or Oasis"
      },
      {
        "id": "box1-m6-s3",
        "name": "Cave Carrot",
        "amount": 1,
        "image": "Exotic_Foraging/Cave_Carrot.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Dig in the Mines"
      },
      {
        "id": "box1-m6-s4",
        "name": "Red Mushroom",
        "amount": 1,
        "image": "Exotic_Foraging/Red_Mushroom.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Mines, mushroom cave, tapped Mushroom Tree, or Secret Woods in summer/fall"
      },
      {
        "id": "box1-m6-s5",
        "name": "Purple Mushroom",
        "amount": 1,
        "image": "Exotic_Foraging/Purple_Mushroom.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Mines, mushroom cave, or fall forage on the Forest Farm"
      },
      {
        "id": "box1-m6-s6",
        "name": "Maple Syrup",
        "amount": 1,
        "image": "Chef/Maple_Syrup.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Tap maple trees"
      },
      {
        "id": "box1-m6-s7",
        "name": "Oak Resin",
        "amount": 1,
        "image": "Enchanter/Oak_Resin.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Tap oak trees"
      },
      {
        "id": "box1-m6-s8",
        "name": "Pine Tar",
        "amount": 1,
        "image": "Exotic_Foraging/Pine_Tar.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Tap pine trees"
      },
      {
        "id": "box1-m6-s9",
        "name": "Morel",
        "amount": 1,
        "image": "Vanilla-Perfection/Sprites/Morel.png",
        "season": [
          "Spring",
          "Any"
        ],
        "tooltipText": "Secret Woods or Forest Farm in spring, or mushroom cave"
      }
    ]
  },
  {
    "id": "box2-m1",
    "title": "Spring Crops",
    "required": 4,
    "items": [
      {
        "id": "box2-m1-s1",
        "name": "Parsnip",
        "amount": 1,
        "image": "Spring_Crops/Parsnip.png",
        "season": [
          "Spring"
        ],
        "tooltipText": "Grow in spring"
      },
      {
        "id": "box2-m1-s2",
        "name": "Green Bean",
        "amount": 1,
        "image": "Spring_Crops/Green_Bean.png",
        "season": [
          "Spring"
        ],
        "tooltipText": "Grow in spring"
      },
      {
        "id": "box2-m1-s3",
        "name": "Cauliflower",
        "amount": 1,
        "image": "Spring_Crops/Cauliflower.png",
        "season": [
          "Spring"
        ],
        "tooltipText": "Grow in spring"
      },
      {
        "id": "box2-m1-s4",
        "name": "Potato",
        "amount": 1,
        "image": "Spring_Crops/Potato.png",
        "season": [
          "Spring"
        ],
        "tooltipText": "Grow in spring"
      }
    ]
  },
  {
    "id": "box2-m2",
    "title": "Summer Crops",
    "required": 4,
    "items": [
      {
        "id": "box2-m2-s1",
        "name": "Tomato",
        "amount": 1,
        "image": "Summer_Crops/Tomato.png",
        "season": [
          "Summer"
        ],
        "tooltipText": "Grow in summer"
      },
      {
        "id": "box2-m2-s2",
        "name": "Hot Pepper",
        "amount": 1,
        "image": "Summer_Crops/Hot_Pepper.png",
        "season": [
          "Summer"
        ],
        "tooltipText": "Grow in summer"
      },
      {
        "id": "box2-m2-s3",
        "name": "Blueberry",
        "amount": 1,
        "image": "Summer_Crops/Blueberry.png",
        "season": [
          "Summer"
        ],
        "tooltipText": "Grow in summer"
      },
      {
        "id": "box2-m2-s4",
        "name": "Melon",
        "amount": 1,
        "image": "Summer_Crops/Melon.png",
        "season": [
          "Summer"
        ],
        "tooltipText": "Grow in summer"
      }
    ]
  },
  {
    "id": "box2-m3",
    "title": "Fall Crops",
    "required": 4,
    "items": [
      {
        "id": "box2-m3-s1",
        "name": "Corn",
        "amount": 1,
        "image": "Fall_Crops/Corn.png",
        "season": [
          "Summer",
          "Fall"
        ],
        "tooltipText": "Grow in summer or fall"
      },
      {
        "id": "box2-m3-s2",
        "name": "Eggplant",
        "amount": 1,
        "image": "Fall_Crops/Eggplant.png",
        "season": [
          "Fall"
        ],
        "tooltipText": "Grow in fall"
      },
      {
        "id": "box2-m3-s3",
        "name": "Pumpkin",
        "amount": 1,
        "image": "Fall_Crops/Pumpkin.png",
        "season": [
          "Fall"
        ],
        "tooltipText": "Grow in fall"
      },
      {
        "id": "box2-m3-s4",
        "name": "Yam",
        "amount": 1,
        "image": "Fall_Crops/Yam.png",
        "season": [
          "Fall"
        ],
        "tooltipText": "Grow in fall"
      }
    ]
  },
  {
    "id": "box2-m4",
    "title": "Quality Crops",
    "required": 3,
    "items": [
      {
        "id": "box2-m4-s1",
        "name": "Gold quality Parsnip",
        "amount": 5,
        "image": "Spring_Crops/Parsnip.png",
        "season": [
          "Spring"
        ],
        "tooltipText": "Spring crop, gold quality or better"
      },
      {
        "id": "box2-m4-s2",
        "name": "Gold quality Melon",
        "amount": 5,
        "image": "Summer_Crops/Melon.png",
        "season": [
          "Summer"
        ],
        "tooltipText": "Summer crop, gold quality or better"
      },
      {
        "id": "box2-m4-s3",
        "name": "Gold quality Pumpkin",
        "amount": 5,
        "image": "Fall_Crops/Pumpkin.png",
        "season": [
          "Fall"
        ],
        "tooltipText": "Fall crop, gold quality or better"
      },
      {
        "id": "box2-m4-s4",
        "name": "Gold quality Corn",
        "amount": 5,
        "image": "Fall_Crops/Corn.png",
        "season": [
          "Summer",
          "Fall"
        ],
        "tooltipText": "Summer/fall crop, gold quality or better"
      }
    ]
  },
  {
    "id": "box2-m5",
    "title": "Animal",
    "required": 5,
    "items": [
      {
        "id": "box2-m5-s1",
        "name": "Large Milk",
        "amount": 1,
        "image": "Animal/Large_Milk.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Happy cow"
      },
      {
        "id": "box2-m5-s2",
        "name": "Large Egg (Brown)",
        "amount": 1,
        "image": "Animal/Large_Brown_Egg.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Happy brown chicken"
      },
      {
        "id": "box2-m5-s3",
        "name": "Large Egg (White)",
        "amount": 1,
        "image": "Animal/Large_Egg.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Happy white chicken"
      },
      {
        "id": "box2-m5-s4",
        "name": "Large Goat Milk",
        "amount": 1,
        "image": "Animal/Large_Goat_Milk.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Happy goat"
      },
      {
        "id": "box2-m5-s5",
        "name": "Wool",
        "amount": 1,
        "image": "Animal/Wool.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Sheep OR rabbit"
      },
      {
        "id": "box2-m5-s6",
        "name": "Duck Egg",
        "amount": 1,
        "image": "Animal/Duck_Egg.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Duck"
      }
    ]
  },
  {
    "id": "box2-m6",
    "title": "Artisan",
    "required": 6,
    "items": [
      {
        "id": "box2-m6-s1",
        "name": "Truffle Oil",
        "amount": 1,
        "image": "Artisan/Truffle_Oil.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Truffle in Oil Maker"
      },
      {
        "id": "box2-m6-s2",
        "name": "Cloth",
        "amount": 1,
        "image": "Artisan/Cloth.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Wool in Loom, recycled Soggy Newspaper, Desert Trader or Mummies"
      },
      {
        "id": "box2-m6-s3",
        "name": "Goat Cheese",
        "amount": 1,
        "image": "Artisan/Goat_Cheese.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Goat Milk in Cheese Press"
      },
      {
        "id": "box2-m6-s4",
        "name": "Cheese",
        "amount": 1,
        "image": "Artisan/Cheese.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Milk in Cheese Press"
      },
      {
        "id": "box2-m6-s5",
        "name": "Honey",
        "amount": 1,
        "image": "Artisan/Honey.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Bee House outside winter OR Oasis"
      },
      {
        "id": "box2-m6-s6",
        "name": "Jelly",
        "amount": 1,
        "image": "Artisan/Jelly.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Fruit in Preserves Jar"
      },
      {
        "id": "box2-m6-s7",
        "name": "Apple",
        "amount": 1,
        "image": "Fodder/Apple.png",
        "season": [
          "Fall"
        ],
        "tooltipText": "Apple tree in fall OR fruit bat cave"
      },
      {
        "id": "box2-m6-s8",
        "name": "Apricot",
        "amount": 1,
        "image": "Artisan/Apricot.png",
        "season": [
          "Spring"
        ],
        "tooltipText": "Apricot tree in spring OR fruit bat cave"
      },
      {
        "id": "box2-m6-s9",
        "name": "Orange",
        "amount": 1,
        "image": "Artisan/Orange.png",
        "season": [
          "Summer"
        ],
        "tooltipText": "Orange tree in summer OR fruit bat cave"
      },
      {
        "id": "box2-m6-s10",
        "name": "Peach",
        "amount": 1,
        "image": "Vanilla-Perfection/Sprites/Peach.png",
        "season": [
          "Summer"
        ],
        "tooltipText": "Peach tree in summer OR fruit bat cave"
      },
      {
        "id": "box2-m6-s11",
        "name": "Pomegranate",
        "amount": 1,
        "image": "Enchanter/Pomegranate.png",
        "season": [
          "Fall"
        ],
        "tooltipText": "Pomegranate tree in fall OR fruit bat cave"
      },
      {
        "id": "box2-m6-s12",
        "name": "Cherry",
        "amount": 1,
        "image": "Vanilla-Perfection/Sprites/Cherry.png",
        "season": [
          "Spring"
        ],
        "tooltipText": "Cherry tree in spring OR fruit bat cave"
      }
    ]
  },
  {
    "id": "box3-m1",
    "title": "River Fish",
    "required": 4,
    "items": [
      {
        "id": "box3-m1-s1",
        "name": "Sunfish",
        "amount": 1,
        "image": "River_Fish/Sunfish.png",
        "season": [
          "Spring",
          "Summer"
        ],
        "tooltipText": "Spring/summer, river, 6am–7pm, clear or windy weather"
      },
      {
        "id": "box3-m1-s2",
        "name": "Catfish",
        "amount": 1,
        "image": "River_Fish/Catfish.png",
        "season": [
          "Spring",
          "Summer",
          "Fall",
          "Winter"
        ],
        "tooltipText": "Spring/fall: rivers in rain, 6am–midnight; summer: Secret Woods or Witch's Swamp in rain; winter: Rain Totem"
      },
      {
        "id": "box3-m1-s3",
        "name": "Shad",
        "amount": 1,
        "image": "River_Fish/Shad.png",
        "season": [
          "Spring",
          "Summer",
          "Fall"
        ],
        "tooltipText": "Spring/summer/fall, river, rain, 9am–2am"
      },
      {
        "id": "box3-m1-s4",
        "name": "Tiger Trout",
        "amount": 1,
        "image": "River_Fish/Tiger_Trout.png",
        "season": [
          "Fall",
          "Winter"
        ],
        "tooltipText": "Fall/winter, river, 6am–7pm"
      }
    ]
  },
  {
    "id": "box3-m2",
    "title": "Lake Fish",
    "required": 4,
    "items": [
      {
        "id": "box3-m2-s1",
        "name": "Largemouth Bass",
        "amount": 1,
        "image": "Lake_Fish/Largemouth_Bass.png",
        "season": [
          "Any"
        ],
        "tooltipText": "All seasons, mountain lake, 6am–7pm"
      },
      {
        "id": "box3-m2-s2",
        "name": "Carp",
        "amount": 1,
        "image": "Lake_Fish/Carp.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Mountain lake in spring–fall, or Secret Woods/sewer year-round, any time"
      },
      {
        "id": "box3-m2-s3",
        "name": "Bullhead",
        "amount": 1,
        "image": "Lake_Fish/Bullhead.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Mountain lake, any season/time"
      },
      {
        "id": "box3-m2-s4",
        "name": "Sturgeon",
        "amount": 1,
        "image": "Lake_Fish/Sturgeon.png",
        "season": [
          "Summer",
          "Winter"
        ],
        "tooltipText": "Summer/winter, mountain lake, 6am–7pm"
      }
    ]
  },
  {
    "id": "box3-m3",
    "title": "Ocean Fish",
    "required": 4,
    "items": [
      {
        "id": "box3-m3-s1",
        "name": "Sardine",
        "amount": 1,
        "image": "Ocean_Fish/Sardine.png",
        "season": [
          "Spring",
          "Fall",
          "Winter"
        ],
        "tooltipText": "Spring/fall/winter, ocean, 6am–7pm"
      },
      {
        "id": "box3-m3-s2",
        "name": "Tuna",
        "amount": 1,
        "image": "Ocean_Fish/Tuna.png",
        "season": [
          "Summer",
          "Winter"
        ],
        "tooltipText": "Summer/winter, ocean, 6am–7pm; Ginger Island ocean year-round"
      },
      {
        "id": "box3-m3-s3",
        "name": "Red Snapper",
        "amount": 1,
        "image": "Ocean_Fish/Red_Snapper.png",
        "season": [
          "Summer",
          "Fall",
          "Winter"
        ],
        "tooltipText": "Summer/fall, ocean, rain, 6am–7pm; winter with Rain Totem"
      },
      {
        "id": "box3-m3-s4",
        "name": "Tilapia",
        "amount": 1,
        "image": "Ocean_Fish/Tilapia.png",
        "season": [
          "Summer",
          "Fall"
        ],
        "tooltipText": "Summer/fall, ocean, 6am–2pm; Ginger Island rivers year-round"
      }
    ]
  },
  {
    "id": "box3-m4",
    "title": "Night Fishing",
    "required": 3,
    "items": [
      {
        "id": "box3-m4-s1",
        "name": "Walleye",
        "amount": 1,
        "image": "Night_Fishing/Walleye.png",
        "season": [
          "Fall",
          "Winter"
        ],
        "tooltipText": "Fall, rain, noon–2am, rivers/mountain lake/forest pond; winter with Rain Totem"
      },
      {
        "id": "box3-m4-s2",
        "name": "Bream",
        "amount": 1,
        "image": "Night_Fishing/Bream.png",
        "season": [
          "Any"
        ],
        "tooltipText": "All seasons, river, 6pm–2am"
      },
      {
        "id": "box3-m4-s3",
        "name": "Eel",
        "amount": 1,
        "image": "Night_Fishing/Eel.png",
        "season": [
          "Spring",
          "Fall"
        ],
        "tooltipText": "Spring/fall, ocean, rain, 4pm–2am"
      }
    ]
  },
  {
    "id": "box3-m5",
    "title": "Crab Pot",
    "required": 5,
    "items": [
      {
        "id": "box3-m5-s1",
        "name": "Lobster",
        "amount": 1,
        "image": "Crab_Pot/Lobster.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Ocean crab pot"
      },
      {
        "id": "box3-m5-s2",
        "name": "Crayfish",
        "amount": 1,
        "image": "Crab_Pot/Crayfish.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Freshwater crab pot"
      },
      {
        "id": "box3-m5-s3",
        "name": "Crab",
        "amount": 1,
        "image": "Crab_Pot/Crab.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Ocean crab pot OR Rock/Lava Crabs in Mines"
      },
      {
        "id": "box3-m5-s4",
        "name": "Cockle",
        "amount": 1,
        "image": "Crab_Pot/Cockle.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Ocean crab pot OR beach"
      },
      {
        "id": "box3-m5-s5",
        "name": "Mussel",
        "amount": 1,
        "image": "Crab_Pot/Mussel.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Ocean crab pot OR beach"
      },
      {
        "id": "box3-m5-s6",
        "name": "Shrimp",
        "amount": 1,
        "image": "Crab_Pot/Shrimp.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Ocean crab pot"
      },
      {
        "id": "box3-m5-s7",
        "name": "Snail",
        "amount": 1,
        "image": "Crab_Pot/Snail.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Freshwater crab pot"
      },
      {
        "id": "box3-m5-s8",
        "name": "Periwinkle",
        "amount": 1,
        "image": "Crab_Pot/Periwinkle.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Freshwater crab pot"
      },
      {
        "id": "box3-m5-s9",
        "name": "Oyster",
        "amount": 1,
        "image": "Crab_Pot/Oyster.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Ocean crab pot OR beach"
      },
      {
        "id": "box3-m5-s10",
        "name": "Clam",
        "amount": 1,
        "image": "Crab_Pot/Clam.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Ocean crab pot OR beach"
      }
    ]
  },
  {
    "id": "box3-m6",
    "title": "Specialty Fish",
    "required": 4,
    "items": [
      {
        "id": "box3-m6-s1",
        "name": "Pufferfish",
        "amount": 1,
        "image": "Specialty_Fish/Pufferfish.png",
        "season": [
          "Summer"
        ],
        "tooltipText": "Summer, ocean, sun, noon–4pm; Ginger Island ocean year-round"
      },
      {
        "id": "box3-m6-s2",
        "name": "Ghostfish",
        "amount": 1,
        "image": "Specialty_Fish/Ghostfish.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Mines ponds on floors 20/60 OR ghost drops"
      },
      {
        "id": "box3-m6-s3",
        "name": "Sandfish",
        "amount": 1,
        "image": "Specialty_Fish/Sandfish.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Desert pond, 6am–8pm, any season"
      },
      {
        "id": "box3-m6-s4",
        "name": "Woodskip",
        "amount": 1,
        "image": "Specialty_Fish/Woodskip.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Secret Woods or Forest Farm, any season/time"
      }
    ]
  },
  {
    "id": "box4-m1",
    "title": "Blacksmith's",
    "required": 3,
    "items": [
      {
        "id": "box4-m1-s1",
        "name": "Copper Bar",
        "amount": 1,
        "image": "Blacksmith/Copper_Bar.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Smelt copper ore"
      },
      {
        "id": "box4-m1-s2",
        "name": "Iron Bar",
        "amount": 1,
        "image": "Blacksmith/Iron_Bar.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Smelt iron ore or craft Transmute (Fe)"
      },
      {
        "id": "box4-m1-s3",
        "name": "Gold Bar",
        "amount": 1,
        "image": "Blacksmith/Gold_Bar.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Smelt gold ore or craft Transmute (Au)"
      }
    ]
  },
  {
    "id": "box4-m2",
    "title": "Geologist's",
    "required": 4,
    "items": [
      {
        "id": "box4-m2-s1",
        "name": "Quartz",
        "amount": 1,
        "image": "Gelogist/Quartz.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Mines"
      },
      {
        "id": "box4-m2-s2",
        "name": "Earth Crystal",
        "amount": 1,
        "image": "Gelogist/Earth_Crystal.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Mines floors 1–39, geodes/omni geodes or Duggies"
      },
      {
        "id": "box4-m2-s3",
        "name": "Frozen Tear",
        "amount": 1,
        "image": "Gelogist/Frozen_Tear.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Mines floors 41–79, frozen/omni geodes or Dust Sprites"
      },
      {
        "id": "box4-m2-s4",
        "name": "Fire Quartz",
        "amount": 1,
        "image": "Gelogist/Fire_Quartz.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Mines floors 81–119, magma/omni geodes"
      }
    ]
  },
  {
    "id": "box4-m3",
    "title": "Adventurer's",
    "required": 2,
    "items": [
      {
        "id": "box4-m3-s1",
        "name": "Slime",
        "amount": 99,
        "image": "Adventurer/Slime.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Slimes"
      },
      {
        "id": "box4-m3-s2",
        "name": "Bat Wing",
        "amount": 10,
        "image": "Adventurer/Bat_Wing.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Bats"
      },
      {
        "id": "box4-m3-s3",
        "name": "Solar Essence",
        "amount": 1,
        "image": "Adventurer/Solar_Essence.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Ghosts, Squid Kids, Metal Heads, Mummies, Iridium Bats, Sunfish pond or Krobus"
      },
      {
        "id": "box4-m3-s4",
        "name": "Void Essence",
        "amount": 1,
        "image": "Adventurer/Void_Essence.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Shadow monsters; also Serpents or Krobus"
      }
    ]
  },
  {
    "id": "box5-m1",
    "title": "Chef's",
    "required": 6,
    "items": [
      {
        "id": "box5-m1-s1",
        "name": "Maple Syrup",
        "amount": 1,
        "image": "Chef/Maple_Syrup.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Tap maple tree"
      },
      {
        "id": "box5-m1-s2",
        "name": "Fiddlehead Fern",
        "amount": 1,
        "image": "Chef/Fiddlehead_Fern.png",
        "season": [
          "Summer"
        ],
        "tooltipText": "Summer Secret Woods forage, prehistoric Skull Cavern floors, or Green Rain Trees"
      },
      {
        "id": "box5-m1-s3",
        "name": "Truffle",
        "amount": 1,
        "image": "Chef/Truffle.png",
        "season": [
          "Spring",
          "Summer",
          "Fall"
        ],
        "tooltipText": "Pig foraging outdoors"
      },
      {
        "id": "box5-m1-s4",
        "name": "Poppy",
        "amount": 1,
        "image": "Chef/Poppy.png",
        "season": [
          "Summer"
        ],
        "tooltipText": "Grow in summer"
      },
      {
        "id": "box5-m1-s5",
        "name": "Maki Roll",
        "amount": 1,
        "image": "Chef/Maki_Roll.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Cook any fish, seaweed and rice; learn recipe from Queen of Sauce or Stardrop Saloon"
      },
      {
        "id": "box5-m1-s6",
        "name": "Fried Egg",
        "amount": 1,
        "image": "Chef/Fried_Egg.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Cook one egg; recipe known from start"
      }
    ]
  },
  {
    "id": "box5-m2",
    "title": "Dye",
    "required": 6,
    "items": [
      {
        "id": "box5-m2-s1",
        "name": "Red Mushroom",
        "amount": 1,
        "image": "Exotic_Foraging/Red_Mushroom.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Mines, mushroom cave, tapped Mushroom Tree, or Secret Woods in summer/fall"
      },
      {
        "id": "box5-m2-s2",
        "name": "Sea Urchin",
        "amount": 1,
        "image": "Dye/Sea_Urchin.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Beach tide pools beyond the repaired bridge; also Beach Farm and crab mating season"
      },
      {
        "id": "box5-m2-s3",
        "name": "Sunflower",
        "amount": 1,
        "image": "Dye/Sunflower.png",
        "season": [
          "Summer",
          "Fall"
        ],
        "tooltipText": "Grow in summer or fall"
      },
      {
        "id": "box5-m2-s4",
        "name": "Duck Feather",
        "amount": 1,
        "image": "Dye/Duck_Feather.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Happy duck"
      },
      {
        "id": "box5-m2-s5",
        "name": "Aquamarine",
        "amount": 1,
        "image": "Dye/Aquamarine.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Aquamarine nodes, mine crates or fishing treasure"
      },
      {
        "id": "box5-m2-s6",
        "name": "Red Cabbage",
        "amount": 1,
        "image": "Dye/Red_Cabbage.png",
        "season": [
          "Summer"
        ],
        "tooltipText": "Summer crop; seeds from Pierre in year 2+, Traveling Cart, or Skull Cavern monster drops"
      }
    ]
  },
  {
    "id": "box5-m3",
    "title": "Field Research",
    "required": 4,
    "items": [
      {
        "id": "box5-m3-s1",
        "name": "Purple Mushroom",
        "amount": 1,
        "image": "Exotic_Foraging/Purple_Mushroom.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Mines, mushroom cave, or fall forage on the Forest Farm"
      },
      {
        "id": "box5-m3-s2",
        "name": "Nautilus Shell",
        "amount": 1,
        "image": "Field_Research/Nautilus_Shell.png",
        "season": [
          "Winter",
          "Any"
        ],
        "tooltipText": "Winter beach forage, Beach Farm year-round, or Demetrius mail"
      },
      {
        "id": "box5-m3-s3",
        "name": "Chub",
        "amount": 1,
        "image": "Field_Research/Chub.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Mountain lake or Cindersap Forest river, any time/season"
      },
      {
        "id": "box5-m3-s4",
        "name": "Frozen Geode",
        "amount": 1,
        "image": "Field_Research/Frozen_Geode.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Mines 41–79"
      }
    ]
  },
  {
    "id": "box5-m4",
    "title": "Fodder",
    "required": 3,
    "items": [
      {
        "id": "box5-m4-s1",
        "name": "Wheat",
        "amount": 10,
        "image": "Fodder/Wheat.png",
        "season": [
          "Summer",
          "Fall"
        ],
        "tooltipText": "Grow in summer or fall"
      },
      {
        "id": "box5-m4-s2",
        "name": "Hay",
        "amount": 10,
        "image": "Fodder/Hay.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Harvest grass with silo or wheat; purchase at Marnie's Ranch or Desert Trader"
      },
      {
        "id": "box5-m4-s3",
        "name": "Apple",
        "amount": 3,
        "image": "Fodder/Apple.png",
        "season": [
          "Fall"
        ],
        "tooltipText": "Apple tree in fall OR fruit bat cave"
      }
    ]
  },
  {
    "id": "box5-m5",
    "title": "Enchanter's",
    "required": 4,
    "items": [
      {
        "id": "box5-m5-s1",
        "name": "Oak Resin",
        "amount": 1,
        "image": "Enchanter/Oak_Resin.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Tap oak tree"
      },
      {
        "id": "box5-m5-s2",
        "name": "Wine",
        "amount": 1,
        "image": "Enchanter/Wine.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Fruit in Keg"
      },
      {
        "id": "box5-m5-s3",
        "name": "Rabbit's Foot",
        "amount": 1,
        "image": "Enchanter/Rabbit's_Foot.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Rabbit product, Serpent drop in Skull Cavern, or a cat gift"
      },
      {
        "id": "box5-m5-s4",
        "name": "Pomegranate",
        "amount": 1,
        "image": "Enchanter/Pomegranate.png",
        "season": [
          "Fall"
        ],
        "tooltipText": "Pomegranate tree in fall OR fruit bat cave"
      }
    ]
  },
  {
    "id": "box6-m1",
    "title": "2,500 Bundle",
    "required": 1,
    "items": [
      {
        "id": "box6-m1-s1",
        "name": "G",
        "amount": 2500,
        "image": "Vault/2500_Bundle.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Donate the specified gold amount."
      }
    ]
  },
  {
    "id": "box6-m2",
    "title": "5,000 Bundle",
    "required": 1,
    "items": [
      {
        "id": "box6-m2-s1",
        "name": "G",
        "amount": 5000,
        "image": "Vault/5000_Bundle.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Donate the specified gold amount."
      }
    ]
  },
  {
    "id": "box6-m3",
    "title": "10,000 Bundle",
    "required": 1,
    "items": [
      {
        "id": "box6-m3-s1",
        "name": "G",
        "amount": 10000,
        "image": "Vault/10000_Bundle.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Donate the specified gold amount."
      }
    ]
  },
  {
    "id": "box6-m4",
    "title": "25,000 Bundle",
    "required": 1,
    "items": [
      {
        "id": "box6-m4-s1",
        "name": "G",
        "amount": 25000,
        "image": "Vault/25000_Bundle.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Donate the specified gold amount."
      }
    ]
  },
  {
    "id": "box7-m1",
    "title": "Missing Bundle",
    "required": 5,
    "items": [
      {
        "id": "box7-m1-s1",
        "name": "Silver quality Wine",
        "amount": 1,
        "image": "Enchanter/Wine.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Age wine in a cask to at least silver"
      },
      {
        "id": "box7-m1-s2",
        "name": "Dinosaur Mayonnaise",
        "amount": 1,
        "image": "JojaMart/Dinosaur_Mayonnaise.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Dinosaur Egg in mayonnaise machine"
      },
      {
        "id": "box7-m1-s3",
        "name": "Prismatic Shard",
        "amount": 1,
        "image": "JojaMart/Prismatic_Shard.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Mining OR Omni Geodes"
      },
      {
        "id": "box7-m1-s4",
        "name": "Gold quality Ancient Fruit",
        "amount": 5,
        "image": "JojaMart/Ancient_Fruit.png",
        "season": [
          "Spring",
          "Summer",
          "Fall"
        ],
        "tooltipText": "Grow ancient seeds to gold quality or better"
      },
      {
        "id": "box7-m1-s5",
        "name": "Gold quality Void Salmon",
        "amount": 1,
        "image": "JojaMart/Void_Salmon.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Witch's Swamp, any season; gold quality or better"
      },
      {
        "id": "box7-m1-s6",
        "name": "Caviar",
        "amount": 1,
        "image": "JojaMart/Caviar.png",
        "season": [
          "Any"
        ],
        "tooltipText": "Sturgeon roe in preserves jar"
      }
    ]
  }
];
