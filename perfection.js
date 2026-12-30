
const perfectionKey = "sve-checklist.perfection";
let perfectionState = {};
let perfectionCanSave = true;
try {
  const stored = JSON.parse(localStorage.getItem(perfectionKey) || "{}");
  if (stored && typeof stored === "object" && !Array.isArray(stored)) perfectionState = stored;
} catch {}
const perfectionRows = [];
const perfectionAssetRoot = new URL(".", document.currentScript.src);
// Stardew Valley artwork © ConcernedApe. Private local game assets.
const perfectionSprites = {
  "Produce & Forage Shipped": {
    "Wild Horseradish": "Spring_Foraging/Wild_Horseradish.png",
    "Daffodil": "Spring_Foraging/Daffodil.png",
    "Leek": "Spring_Foraging/Leek.png",
    "Dandelion": "Spring_Foraging/Dandelion.png",
    "Parsnip": "Spring_Crops/Parsnip.png",
    "Cave Carrot": "Exotic_Foraging/Cave_Carrot.png",
    "Coconut": "Exotic_Foraging/Coconut.png",
    "Cactus Fruit": "Exotic_Foraging/Cactus_Fruit.png",
    "Banana": "Vanilla-Perfection/Sprites/Banana.png",
    "Sap": "Vanilla-Perfection/Sprites/Sap.png",
    "Large Egg (white)": "Animal/Large_Egg.png",
    "Egg (white)": "Vanilla-Perfection/Sprites/Egg.png",
    "Egg (brown)": "Vanilla-Perfection/Sprites/Brown_Egg.png",
    "Large Egg (brown)": "Animal/Large_Brown_Egg.png",
    "Milk": "Vanilla-Perfection/Sprites/Milk.png",
    "Large Milk": "Animal/Large_Milk.png",
    "Green Bean": "Spring_Crops/Green_Bean.png",
    "Cauliflower": "Spring_Crops/Cauliflower.png",
    "Potato": "Spring_Crops/Potato.png",
    "Garlic": "Vanilla-Perfection/Sprites/Garlic.png",
    "Kale": "Vanilla-Perfection/Sprites/Kale.png",
    "Rhubarb": "Vanilla-Perfection/Sprites/Rhubarb.png",
    "Melon": "Summer_Crops/Melon.png",
    "Tomato": "Summer_Crops/Tomato.png",
    "Morel": "Vanilla-Perfection/Sprites/Morel.png",
    "Blueberry": "Summer_Crops/Blueberry.png",
    "Fiddlehead Fern": "Chef/Fiddlehead_Fern.png",
    "Hot Pepper": "Summer_Crops/Hot_Pepper.png",
    "Wheat": "Fodder/Wheat.png",
    "Radish": "Vanilla-Perfection/Sprites/Radish.png",
    "Red Cabbage": "Dye/Red_Cabbage.png",
    "Starfruit": "Vanilla-Perfection/Sprites/Starfruit.png",
    "Corn": "Fall_Crops/Corn.png",
    "Unmilled Rice": "Vanilla-Perfection/Sprites/Unmilled_Rice.png",
    "Eggplant": "Fall_Crops/Eggplant.png",
    "Artichoke": "Vanilla-Perfection/Sprites/Artichoke.png",
    "Pumpkin": "Fall_Crops/Pumpkin.png",
    "Bok Choy": "Vanilla-Perfection/Sprites/Bok_Choy.png",
    "Yam": "Fall_Crops/Yam.png",
    "Chanterelle": "Vanilla-Perfection/Sprites/Chanterelle.png",
    "Cranberries": "Vanilla-Perfection/Sprites/Cranberries.png",
    "Holly": "Vanilla-Perfection/Sprites/Holly.png",
    "Beet": "Vanilla-Perfection/Sprites/Beet.png",
    "Ostrich Egg": "Vanilla-Perfection/Sprites/Ostrich_Egg.png",
    "Salmonberry": "Vanilla-Perfection/Sprites/Salmonberry.png",
    "Amaranth": "Vanilla-Perfection/Sprites/Amaranth.png",
    "Pale Ale": "Vanilla-Perfection/Sprites/Pale_Ale.png",
    "Hops": "Vanilla-Perfection/Sprites/Hops.png",
    "Void Egg": "Vanilla-Perfection/Sprites/Void_Egg.png",
    "Mayonnaise": "Vanilla-Perfection/Sprites/Mayonnaise.png",
    "Duck Mayonnaise": "Vanilla-Perfection/Sprites/Duck_Mayonnaise.png",
    "Void Mayonnaise": "Vanilla-Perfection/Sprites/Void_Mayonnaise.png",
    "Clay": "Construction/Clay.png",
    "Copper Bar": "Blacksmith/Copper_Bar.png",
    "Iron Bar": "Blacksmith/Iron_Bar.png",
    "Gold Bar": "Blacksmith/Gold_Bar.png",
    "Iridium Bar": "Vanilla-Perfection/Sprites/Iridium_Bar.png",
    "Refined Quartz": "Vanilla-Perfection/Sprites/Refined_Quartz.png",
    "Honey (any)": "Artisan/Honey.png",
    "Pickles (any)": "Vanilla-Perfection/Sprites/Pickles.png",
    "Jelly (any)": "Artisan/Jelly.png",
    "Beer": "Vanilla-Perfection/Sprites/Beer.png",
    "Wine (any)": "Enchanter/Wine.png",
    "Juice (any)": "Vanilla-Perfection/Sprites/Juice.png",
    "Poppy": "Chef/Poppy.png",
    "Copper Ore": "Vanilla-Perfection/Sprites/Copper_Ore.png",
    "Iron Ore": "Vanilla-Perfection/Sprites/Iron_Ore.png",
    "Coal": "Vanilla-Perfection/Sprites/Coal.png",
    "Gold Ore": "Vanilla-Perfection/Sprites/Gold_Ore.png",
    "Iridium Ore": "Vanilla-Perfection/Sprites/Iridium_Ore.png",
    "Wood": "Construction/Wood.png",
    "Stone": "Construction/Stone.png",
    "Nautilus Shell": "Field_Research/Nautilus_Shell.png",
    "Coral": "Vanilla-Perfection/Sprites/Coral.png",
    "Rainbow Shell": "Vanilla-Perfection/Sprites/Rainbow_Shell.png",
    "Spice Berry": "Summer_Foraging/Spice_Berry.png",
    "Sea Urchin": "Dye/Sea_Urchin.png",
    "Grape": "Summer_Foraging/Grape.png",
    "Spring Onion": "Vanilla-Perfection/Sprites/Spring_Onion.png",
    "Strawberry": "Vanilla-Perfection/Sprites/Strawberry.png",
    "Sweet Pea": "Summer_Foraging/Sweet_Pea.png",
    "Common Mushroom": "Fall_Foraging/Common_Mushroom.png",
    "Wild Plum": "Fall_Foraging/Wild_Plum.png",
    "Hazelnut": "Fall_Foraging/Hazelnut.png",
    "Blackberry": "Fall_Foraging/Blackberry.png",
    "Winter Root": "Winter_Foraging/Winter_Root.png",
    "Crystal Fruit": "Winter_Foraging/Crystal_Fruit.png",
    "Snow Yam": "Winter_Foraging/Snow_Yam.png",
    "Sweet Gem Berry": "Vanilla-Perfection/Sprites/Sweet_Gem_Berry.png",
    "Crocus": "Winter_Foraging/Crocus.png",
    "Red Mushroom": "Exotic_Foraging/Red_Mushroom.png",
    "Sunflower": "Dye/Sunflower.png",
    "Purple Mushroom": "Exotic_Foraging/Purple_Mushroom.png",
    "Cheese": "Artisan/Cheese.png",
    "Goat Cheese": "Artisan/Goat_Cheese.png",
    "Cloth": "Artisan/Cloth.png",
    "Truffle": "Chef/Truffle.png",
    "Truffle Oil": "Artisan/Truffle_Oil.png",
    "Coffee Bean": "Vanilla-Perfection/Sprites/Coffee_Bean.png",
    "Goat Milk": "Vanilla-Perfection/Sprites/Goat_Milk.png",
    "Large Goat Milk": "Animal/Large_Goat_Milk.png",
    "Wool": "Animal/Wool.png",
    "Duck Egg": "Animal/Duck_Egg.png",
    "Duck Feather": "Dye/Duck_Feather.png",
    "Caviar": "JojaMart/Caviar.png",
    "Rabbit's Foot": "Enchanter/Rabbit's_Foot.png",
    "Aged Roe (any)": "Vanilla-Perfection/Sprites/Aged_Roe.png",
    "Ancient Fruit": "JojaMart/Ancient_Fruit.png",
    "Mead": "Vanilla-Perfection/Sprites/Mead.png",
    "Tulip": "Vanilla-Perfection/Sprites/Tulip.png",
    "Summer Spangle": "Vanilla-Perfection/Sprites/Summer_Spangle.png",
    "Fairy Rose": "Vanilla-Perfection/Sprites/Fairy_Rose.png",
    "Blue Jazz": "Vanilla-Perfection/Sprites/Blue_Jazz.png",
    "Apple": "Fodder/Apple.png",
    "Green Tea": "Vanilla-Perfection/Sprites/Green_Tea.png",
    "Apricot": "Artisan/Apricot.png",
    "Orange": "Artisan/Orange.png",
    "Peach": "Vanilla-Perfection/Sprites/Peach.png",
    "Pomegranate": "Enchanter/Pomegranate.png",
    "Cherry": "Vanilla-Perfection/Sprites/Cherry.png",
    "Bug Meat": "Vanilla-Perfection/Sprites/Bug_Meat.png",
    "Hardwood": "Construction/Hardwood.png",
    "Maple Syrup": "Chef/Maple_Syrup.png",
    "Oak Resin": "Enchanter/Oak_Resin.png",
    "Pine Tar": "Exotic_Foraging/Pine_Tar.png",
    "Slime": "Adventurer/Slime.png",
    "Bat Wing": "Adventurer/Bat_Wing.png",
    "Solar Essence": "Adventurer/Solar_Essence.png",
    "Void Essence": "Adventurer/Void_Essence.png",
    "Fiber": "Vanilla-Perfection/Sprites/Fiber.png",
    "Battery Pack": "Vanilla-Perfection/Sprites/Battery_Pack.png",
    "Dinosaur Mayonnaise": "JojaMart/Dinosaur_Mayonnaise.png",
    "Roe (any)": "Vanilla-Perfection/Sprites/Roe.png",
    "Squid Ink": "Vanilla-Perfection/Sprites/Squid_Ink.png",
    "Tea Leaves": "Vanilla-Perfection/Sprites/Tea_Leaves.png",
    "Ginger": "Vanilla-Perfection/Sprites/Ginger.png",
    "Taro Root": "Vanilla-Perfection/Sprites/Taro_Root.png",
    "Pineapple": "Vanilla-Perfection/Sprites/Pineapple.png",
    "Mango": "Vanilla-Perfection/Sprites/Mango.png",
    "Cinder Shard": "Vanilla-Perfection/Sprites/Cinder_Shard.png",
    "Magma Cap": "Vanilla-Perfection/Sprites/Magma_Cap.png",
    "Bone Fragment": "Vanilla-Perfection/Sprites/Bone_Fragment.png",
    "Radioactive Ore": "Vanilla-Perfection/Sprites/Radioactive_Ore.png",
    "Radioactive Bar": "Vanilla-Perfection/Sprites/Radioactive_Bar.png",
    "Smoked Fish (any)": "Vanilla-Perfection/Sprites/Smoked_Fish.png",
    "Moss": "Vanilla-Perfection/Sprites/Moss.png",
    "Mystic Syrup": "Vanilla-Perfection/Sprites/Mystic_Syrup.png",
    "Raisins": "Vanilla-Perfection/Sprites/Raisins.png",
    "Dried Fruit (any)": "Vanilla-Perfection/Sprites/Dried_Fruit.png",
    "Dried Mushrooms (any)": "Vanilla-Perfection/Sprites/Dried_Mushrooms.png",
    "Carrot": "Vanilla-Perfection/Sprites/Carrot.png",
    "Summer Squash": "Vanilla-Perfection/Sprites/Summer_Squash.png",
    "Broccoli": "Vanilla-Perfection/Sprites/Broccoli.png",
    "Powdermelon": "Vanilla-Perfection/Sprites/Powdermelon.png"
  },
  "Obelisks on Farm": {
    "Earth Obelisk": "Vanilla-Perfection/Sprites/Earth_Obelisk.png",
    "Water Obelisk": "Vanilla-Perfection/Sprites/Water_Obelisk.png",
    "Desert Obelisk": "Vanilla-Perfection/Sprites/Desert_Obelisk.png",
    "Island Obelisk": "Vanilla-Perfection/Sprites/Island_Obelisk.png"
  },
  "Gold Clock on Farm": {
    "Gold Clock": "Vanilla-Perfection/Sprites/Gold_Clock.png"
  },
  "Monster Slayer Hero": {
    "Slimes (1,000)": "Vanilla-Perfection/Sprites/Green_Slime.png",
    "Void Spirits (150)": "Vanilla-Perfection/Sprites/Shadow_Brute.png",
    "Bats (200)": "Vanilla-Perfection/Sprites/Bat.png",
    "Skeletons (50)": "Vanilla-Perfection/Sprites/Skeleton.png",
    "Cave Insects (80)": "Vanilla-Perfection/Sprites/Bug.png",
    "Duggies (30)": "Vanilla-Perfection/Sprites/Duggy.png",
    "Dust Sprites (500)": "Vanilla-Perfection/Sprites/Dust_Sprite.png",
    "Rock Crabs (60)": "Vanilla-Perfection/Sprites/Rock_Crab.png",
    "Mummies (100)": "Vanilla-Perfection/Sprites/Mummy.png",
    "Pepper Rex (50)": "Vanilla-Perfection/Sprites/Pepper_Rex.png",
    "Serpents (250)": "Vanilla-Perfection/Sprites/Serpent.png",
    "Magma Sprites (150)": "Vanilla-Perfection/Sprites/Magma_Sprite.png"
  },
  "Great Friends": {
    "Alex (8 hearts)": "Vanilla-Perfection/Sprites/Alex.png",
    "Elliott (8 hearts)": "Vanilla-Perfection/Sprites/Elliott.png",
    "Harvey (8 hearts)": "Vanilla-Perfection/Sprites/Harvey.png",
    "Sam (8 hearts)": "Vanilla-Perfection/Sprites/Sam.png",
    "Sebastian (8 hearts)": "Vanilla-Perfection/Sprites/Sebastian.png",
    "Shane (8 hearts)": "Vanilla-Perfection/Sprites/Shane.png",
    "Abigail (8 hearts)": "Vanilla-Perfection/Sprites/Abigail.png",
    "Emily (8 hearts)": "Vanilla-Perfection/Sprites/Emily.png",
    "Haley (8 hearts)": "Vanilla-Perfection/Sprites/Haley.png",
    "Leah (8 hearts)": "Vanilla-Perfection/Sprites/Leah.png",
    "Maru (8 hearts)": "Vanilla-Perfection/Sprites/Maru.png",
    "Penny (8 hearts)": "Vanilla-Perfection/Sprites/Penny.png",
    "Caroline (10 hearts)": "Vanilla-Perfection/Sprites/Caroline.png",
    "Clint (10 hearts)": "Vanilla-Perfection/Sprites/Clint.png",
    "Demetrius (10 hearts)": "Vanilla-Perfection/Sprites/Demetrius.png",
    "Dwarf (10 hearts)": "Vanilla-Perfection/Sprites/Dwarf.png",
    "Evelyn (10 hearts)": "Vanilla-Perfection/Sprites/Evelyn.png",
    "George (10 hearts)": "Vanilla-Perfection/Sprites/George.png",
    "Gus (10 hearts)": "Vanilla-Perfection/Sprites/Gus.png",
    "Jas (10 hearts)": "Vanilla-Perfection/Sprites/Jas.png",
    "Jodi (10 hearts)": "Vanilla-Perfection/Sprites/Jodi.png",
    "Kent (10 hearts)": "Vanilla-Perfection/Sprites/Kent.png",
    "Krobus (10 hearts)": "Vanilla-Perfection/Sprites/Krobus.png",
    "Leo (10 hearts)": "Vanilla-Perfection/Sprites/Leo.png",
    "Lewis (10 hearts)": "Vanilla-Perfection/Sprites/Lewis.png",
    "Linus (10 hearts)": "Vanilla-Perfection/Sprites/Linus.png",
    "Marnie (10 hearts)": "Vanilla-Perfection/Sprites/Marnie.png",
    "Pam (10 hearts)": "Vanilla-Perfection/Sprites/Pam.png",
    "Pierre (10 hearts)": "Vanilla-Perfection/Sprites/Pierre.png",
    "Robin (10 hearts)": "Vanilla-Perfection/Sprites/Robin.png",
    "Sandy (10 hearts)": "Vanilla-Perfection/Sprites/Sandy.png",
    "Vincent (10 hearts)": "Vanilla-Perfection/Sprites/Vincent.png",
    "Willy (10 hearts)": "Vanilla-Perfection/Sprites/Willy.png",
    "Wizard (10 hearts)": "Vanilla-Perfection/Sprites/Wizard.png"
  },
  "Farmer Level": {
    "Farming": "Vanilla-Perfection/Sprites/Farming_Skill_Icon.png",
    "Fishing": "Vanilla-Perfection/Sprites/Fishing_Skill_Icon.png",
    "Foraging": "Vanilla-Perfection/Sprites/Foraging_Skill_Icon.png",
    "Mining": "Vanilla-Perfection/Sprites/Mining_Skill_Icon.png",
    "Combat": "Vanilla-Perfection/Sprites/Combat_Skill_Icon.png"
  },
  "Found All Stardrops": {
    "Stardew Valley Fair (2,000 star tokens)": "Vanilla-Perfection/Sprites/Stardrop.png",
    "Mines floor 100": "Vanilla-Perfection/Sprites/Stardrop.png",
    "Spouse or roommate (12.5 hearts)": "Vanilla-Perfection/Sprites/Stardrop.png",
    "Krobus (20,000g)": "Vanilla-Perfection/Sprites/Stardrop.png",
    "Old Master Cannoli (Sweet Gem Berry)": "Vanilla-Perfection/Sprites/Stardrop.png",
    "Willy's Master Angler letter": "Vanilla-Perfection/Sprites/Stardrop.png",
    "Complete museum donations": "Vanilla-Perfection/Sprites/Stardrop.png"
  },
  "Cooking Recipes Made": {
    "Fried Egg": "Chef/Fried_Egg.png",
    "Omelet": "Vanilla-Perfection/Sprites/Omelet.png",
    "Salad": "Vanilla-Perfection/Sprites/Salad.png",
    "Cheese Cauliflower": "Vanilla-Perfection/Sprites/Cheese_Cauliflower.png",
    "Baked Fish": "Vanilla-Perfection/Sprites/Baked_Fish.png",
    "Parsnip Soup": "Vanilla-Perfection/Sprites/Parsnip_Soup.png",
    "Vegetable Medley": "Vanilla-Perfection/Sprites/Vegetable_Medley.png",
    "Complete Breakfast": "Vanilla-Perfection/Sprites/Complete_Breakfast.png",
    "Fried Calamari": "Vanilla-Perfection/Sprites/Fried_Calamari.png",
    "Strange Bun": "Vanilla-Perfection/Sprites/Strange_Bun.png",
    "Lucky Lunch": "Vanilla-Perfection/Sprites/Lucky_Lunch.png",
    "Fried Mushroom": "Vanilla-Perfection/Sprites/Fried_Mushroom.png",
    "Pizza": "Vanilla-Perfection/Sprites/Pizza.png",
    "Bean Hotpot": "Vanilla-Perfection/Sprites/Bean_Hotpot.png",
    "Glazed Yams": "Vanilla-Perfection/Sprites/Glazed_Yams.png",
    "Carp Surprise": "Vanilla-Perfection/Sprites/Carp_Surprise.png",
    "Hashbrowns": "Vanilla-Perfection/Sprites/Hashbrowns.png",
    "Pancakes": "Vanilla-Perfection/Sprites/Pancakes.png",
    "Salmon Dinner": "Vanilla-Perfection/Sprites/Salmon_Dinner.png",
    "Fish Taco": "Vanilla-Perfection/Sprites/Fish_Taco.png",
    "Crispy Bass": "Vanilla-Perfection/Sprites/Crispy_Bass.png",
    "Pepper Poppers": "Vanilla-Perfection/Sprites/Pepper_Poppers.png",
    "Bread": "Vanilla-Perfection/Sprites/Bread.png",
    "Tom Kha Soup": "Vanilla-Perfection/Sprites/Tom_Kha_Soup.png",
    "Trout Soup": "Vanilla-Perfection/Sprites/Trout_Soup.png",
    "Chocolate Cake": "Vanilla-Perfection/Sprites/Chocolate_Cake.png",
    "Pink Cake": "Vanilla-Perfection/Sprites/Pink_Cake.png",
    "Rhubarb Pie": "Vanilla-Perfection/Sprites/Rhubarb_Pie.png",
    "Cookie": "Vanilla-Perfection/Sprites/Cookie.png",
    "Spaghetti": "Vanilla-Perfection/Sprites/Spaghetti.png",
    "Fried Eel": "Vanilla-Perfection/Sprites/Fried_Eel.png",
    "Spicy Eel": "Vanilla-Perfection/Sprites/Spicy_Eel.png",
    "Sashimi": "Vanilla-Perfection/Sprites/Sashimi.png",
    "Maki Roll": "Chef/Maki_Roll.png",
    "Tortilla": "Vanilla-Perfection/Sprites/Tortilla.png",
    "Red Plate": "Vanilla-Perfection/Sprites/Red_Plate.png",
    "Eggplant Parmesan": "Vanilla-Perfection/Sprites/Eggplant_Parmesan.png",
    "Rice Pudding": "Vanilla-Perfection/Sprites/Rice_Pudding.png",
    "Ice Cream": "Vanilla-Perfection/Sprites/Ice_Cream.png",
    "Blueberry Tart": "Vanilla-Perfection/Sprites/Blueberry_Tart.png",
    "Autumn's Bounty": "Vanilla-Perfection/Sprites/Autumn_s_Bounty.png",
    "Pumpkin Soup": "Vanilla-Perfection/Sprites/Pumpkin_Soup.png",
    "Super Meal": "Vanilla-Perfection/Sprites/Super_Meal.png",
    "Cranberry Sauce": "Vanilla-Perfection/Sprites/Cranberry_Sauce.png",
    "Stuffing": "Vanilla-Perfection/Sprites/Stuffing.png",
    "Farmer's Lunch": "Vanilla-Perfection/Sprites/Farmer_s_Lunch.png",
    "Survival Burger": "Vanilla-Perfection/Sprites/Survival_Burger.png",
    "Dish O' The Sea": "Vanilla-Perfection/Sprites/Dish_O_The_Sea.png",
    "Miner's Treat": "Vanilla-Perfection/Sprites/Miner_s_Treat.png",
    "Roots Platter": "Vanilla-Perfection/Sprites/Roots_Platter.png",
    "Triple Shot Espresso": "Vanilla-Perfection/Sprites/Triple_Shot_Espresso.png",
    "Seafoam Pudding": "Vanilla-Perfection/Sprites/Seafoam_Pudding.png",
    "Algae Soup": "Vanilla-Perfection/Sprites/Algae_Soup.png",
    "Pale Broth": "Vanilla-Perfection/Sprites/Pale_Broth.png",
    "Plum Pudding": "Vanilla-Perfection/Sprites/Plum_Pudding.png",
    "Artichoke Dip": "Vanilla-Perfection/Sprites/Artichoke_Dip.png",
    "Stir Fry": "Vanilla-Perfection/Sprites/Stir_Fry.png",
    "Roasted Hazelnuts": "Vanilla-Perfection/Sprites/Roasted_Hazelnuts.png",
    "Pumpkin Pie": "Vanilla-Perfection/Sprites/Pumpkin_Pie.png",
    "Radish Salad": "Vanilla-Perfection/Sprites/Radish_Salad.png",
    "Fruit Salad": "Vanilla-Perfection/Sprites/Fruit_Salad.png",
    "Blackberry Cobbler": "Vanilla-Perfection/Sprites/Blackberry_Cobbler.png",
    "Cranberry Candy": "Vanilla-Perfection/Sprites/Cranberry_Candy.png",
    "Bruschetta": "Vanilla-Perfection/Sprites/Bruschetta.png",
    "Coleslaw": "Vanilla-Perfection/Sprites/Coleslaw.png",
    "Fiddlehead Risotto": "Vanilla-Perfection/Sprites/Fiddlehead_Risotto.png",
    "Poppyseed Muffin": "Vanilla-Perfection/Sprites/Poppyseed_Muffin.png",
    "Chowder": "Vanilla-Perfection/Sprites/Chowder.png",
    "Fish Stew": "Vanilla-Perfection/Sprites/Fish_Stew.png",
    "Escargot": "Vanilla-Perfection/Sprites/Escargot.png",
    "Lobster Bisque": "Vanilla-Perfection/Sprites/Lobster_Bisque.png",
    "Maple Bar": "Vanilla-Perfection/Sprites/Maple_Bar.png",
    "Crab Cakes": "Vanilla-Perfection/Sprites/Crab_Cakes.png",
    "Shrimp Cocktail": "Vanilla-Perfection/Sprites/Shrimp_Cocktail.png",
    "Ginger Ale": "Vanilla-Perfection/Sprites/Ginger_Ale.png",
    "Banana Pudding": "Vanilla-Perfection/Sprites/Banana_Pudding.png",
    "Mango Sticky Rice": "Vanilla-Perfection/Sprites/Mango_Sticky_Rice.png",
    "Poi": "Vanilla-Perfection/Sprites/Poi.png",
    "Tropical Curry": "Vanilla-Perfection/Sprites/Tropical_Curry.png",
    "Squid Ink Ravioli": "Vanilla-Perfection/Sprites/Squid_Ink_Ravioli.png",
    "Moss Soup": "Vanilla-Perfection/Sprites/Moss_Soup.png"
  },
  "Crafting Recipes Made": {
    "Cherry Bomb": "Vanilla-Perfection/Sprites/Cherry_Bomb.png",
    "Bomb": "Vanilla-Perfection/Sprites/Bomb.png",
    "Mega Bomb": "Vanilla-Perfection/Sprites/Mega_Bomb.png",
    "Gate": "Vanilla-Perfection/Sprites/Gate.png",
    "Wood Fence": "Vanilla-Perfection/Sprites/Wood_Fence.png",
    "Stone Fence": "Vanilla-Perfection/Sprites/Stone_Fence.png",
    "Iron Fence": "Vanilla-Perfection/Sprites/Iron_Fence.png",
    "Hardwood Fence": "Vanilla-Perfection/Sprites/Hardwood_Fence.png",
    "Sprinkler": "Vanilla-Perfection/Sprites/Sprinkler.png",
    "Quality Sprinkler": "Vanilla-Perfection/Sprites/Quality_Sprinkler.png",
    "Iridium Sprinkler": "Vanilla-Perfection/Sprites/Iridium_Sprinkler.png",
    "Mayonnaise Machine": "Vanilla-Perfection/Sprites/Mayonnaise_Machine.png",
    "Bee House": "Vanilla-Perfection/Sprites/Bee_House.png",
    "Preserves Jar": "Vanilla-Perfection/Sprites/Preserves_Jar.png",
    "Cheese Press": "Vanilla-Perfection/Sprites/Cheese_Press.png",
    "Loom": "Vanilla-Perfection/Sprites/Loom.png",
    "Keg": "Vanilla-Perfection/Sprites/Keg.png",
    "Oil Maker": "Vanilla-Perfection/Sprites/Oil_Maker.png",
    "Cask": "Vanilla-Perfection/Sprites/Cask.png",
    "Fish Smoker": "Vanilla-Perfection/Sprites/Fish_Smoker.png",
    "Dehydrator": "Vanilla-Perfection/Sprites/Dehydrator.png",
    "Basic Fertilizer": "Vanilla-Perfection/Sprites/Basic_Fertilizer.png",
    "Quality Fertilizer": "Vanilla-Perfection/Sprites/Quality_Fertilizer.png",
    "Deluxe Fertilizer": "Vanilla-Perfection/Sprites/Deluxe_Fertilizer.png",
    "Speed-Gro": "Vanilla-Perfection/Sprites/Speed_Gro.png",
    "Deluxe Speed-Gro": "Vanilla-Perfection/Sprites/Deluxe_Speed_Gro.png",
    "Hyper Speed-Gro": "Vanilla-Perfection/Sprites/Hyper_Speed_Gro.png",
    "Basic Retaining Soil": "Vanilla-Perfection/Sprites/Basic_Retaining_Soil.png",
    "Quality Retaining Soil": "Vanilla-Perfection/Sprites/Quality_Retaining_Soil.png",
    "Deluxe Retaining Soil": "Vanilla-Perfection/Sprites/Deluxe_Retaining_Soil.png",
    "Tree Fertilizer": "Vanilla-Perfection/Sprites/Tree_Fertilizer.png",
    "Wild Seeds (Sp)": "Vanilla-Perfection/Sprites/Spring_Seeds.png",
    "Wild Seeds (Su)": "Vanilla-Perfection/Sprites/Summer_Seeds.png",
    "Wild Seeds (Fa)": "Vanilla-Perfection/Sprites/Fall_Seeds.png",
    "Wild Seeds (Wi)": "Vanilla-Perfection/Sprites/Winter_Seeds.png",
    "Ancient Seeds": "Vanilla-Perfection/Sprites/Ancient_Seeds.png",
    "Grass Starter": "Fodder/Grass_Starter.png",
    "Blue Grass Starter": "Vanilla-Perfection/Sprites/Blue_Grass_Starter.png",
    "Tea Sapling": "Vanilla-Perfection/Sprites/Tea_Sapling.png",
    "Fiber Seeds": "Vanilla-Perfection/Sprites/Fiber_Seeds.png",
    "Mystic Tree Seed": "Vanilla-Perfection/Sprites/Mystic_Tree_Seed.png",
    "Wood Floor": "Vanilla-Perfection/Sprites/Wood_Floor.png",
    "Rustic Plank Floor": "Vanilla-Perfection/Sprites/Rustic_Plank_Floor.png",
    "Straw Floor": "Vanilla-Perfection/Sprites/Straw_Floor.png",
    "Weathered Floor": "Vanilla-Perfection/Sprites/Weathered_Floor.png",
    "Crystal Floor": "Vanilla-Perfection/Sprites/Crystal_Floor.png",
    "Stone Floor": "Vanilla-Perfection/Sprites/Stone_Floor.png",
    "Stone Walkway Floor": "Vanilla-Perfection/Sprites/Stone_Walkway_Floor.png",
    "Brick Floor": "Vanilla-Perfection/Sprites/Brick_Floor.png",
    "Wood Path": "Vanilla-Perfection/Sprites/Wood_Path.png",
    "Gravel Path": "Vanilla-Perfection/Sprites/Gravel_Path.png",
    "Cobblestone Path": "Vanilla-Perfection/Sprites/Cobblestone_Path.png",
    "Stepping Stone Path": "Vanilla-Perfection/Sprites/Stepping_Stone_Path.png",
    "Crystal Path": "Vanilla-Perfection/Sprites/Crystal_Path.png",
    "Spinner": "Vanilla-Perfection/Sprites/Spinner.png",
    "Trap Bobber": "Vanilla-Perfection/Sprites/Trap_Bobber.png",
    "Sonar Bobber": "Vanilla-Perfection/Sprites/Sonar_Bobber.png",
    "Cork Bobber": "Vanilla-Perfection/Sprites/Cork_Bobber.png",
    "Quality Bobber": "Vanilla-Perfection/Sprites/Quality_Bobber.png",
    "Treasure Hunter": "Vanilla-Perfection/Sprites/Treasure_Hunter.png",
    "Dressed Spinner": "Vanilla-Perfection/Sprites/Dressed_Spinner.png",
    "Barbed Hook": "Vanilla-Perfection/Sprites/Barbed_Hook.png",
    "Magnet": "Vanilla-Perfection/Sprites/Magnet.png",
    "Bait": "Vanilla-Perfection/Sprites/Bait.png",
    "Deluxe Bait": "Vanilla-Perfection/Sprites/Deluxe_Bait.png",
    "Wild Bait": "Vanilla-Perfection/Sprites/Wild_Bait.png",
    "Magic Bait": "Vanilla-Perfection/Sprites/Magic_Bait.png",
    "Challenge Bait": "Vanilla-Perfection/Sprites/Challenge_Bait.png",
    "Crab Pot": "Vanilla-Perfection/Sprites/Crab_Pot.png",
    "Sturdy Ring": "Vanilla-Perfection/Sprites/Sturdy_Ring.png",
    "Warrior Ring": "Vanilla-Perfection/Sprites/Warrior_Ring.png",
    "Ring of Yoba": "Vanilla-Perfection/Sprites/Ring_of_Yoba.png",
    "Thorns Ring": "Vanilla-Perfection/Sprites/Thorns_Ring.png",
    "Glowstone Ring": "Vanilla-Perfection/Sprites/Glowstone_Ring.png",
    "Iridium Band": "Vanilla-Perfection/Sprites/Iridium_Band.png",
    "Field Snack": "Vanilla-Perfection/Sprites/Field_Snack.png",
    "Bug Steak": "Vanilla-Perfection/Sprites/Bug_Steak.png",
    "Life Elixir": "Vanilla-Perfection/Sprites/Life_Elixir.png",
    "Oil of Garlic": "Vanilla-Perfection/Sprites/Oil_of_Garlic.png",
    "Monster Musk": "Vanilla-Perfection/Sprites/Monster_Musk.png",
    "Fairy Dust": "Vanilla-Perfection/Sprites/Fairy_Dust.png",
    "Warp Totem: Beach": "Vanilla-Perfection/Sprites/Warp_Totem_Beach.png",
    "Warp Totem: Mountains": "Vanilla-Perfection/Sprites/Warp_Totem_Mountains.png",
    "Warp Totem: Farm": "Vanilla-Perfection/Sprites/Warp_Totem_Farm.png",
    "Warp Totem: Desert": "Vanilla-Perfection/Sprites/Warp_Totem_Desert.png",
    "Warp Totem: Island": "Vanilla-Perfection/Sprites/Warp_Totem_Island.png",
    "Rain Totem": "Vanilla-Perfection/Sprites/Rain_Totem.png",
    "Treasure Totem": "Vanilla-Perfection/Sprites/Treasure_Totem.png",
    "Torch": "Vanilla-Perfection/Sprites/Torch.png",
    "Campfire": "Vanilla-Perfection/Sprites/Campfire.png",
    "Wooden Brazier": "Vanilla-Perfection/Sprites/Wooden_Brazier.png",
    "Stone Brazier": "Vanilla-Perfection/Sprites/Stone_Brazier.png",
    "Gold Brazier": "Vanilla-Perfection/Sprites/Gold_Brazier.png",
    "Carved Brazier": "Vanilla-Perfection/Sprites/Carved_Brazier.png",
    "Stump Brazier": "Vanilla-Perfection/Sprites/Stump_Brazier.png",
    "Barrel Brazier": "Vanilla-Perfection/Sprites/Barrel_Brazier.png",
    "Skull Brazier": "Vanilla-Perfection/Sprites/Skull_Brazier.png",
    "Marble Brazier": "Vanilla-Perfection/Sprites/Marble_Brazier.png",
    "Wood Lamp-post": "Vanilla-Perfection/Sprites/Wood_Lamp_post.png",
    "Iron Lamp-post": "Vanilla-Perfection/Sprites/Iron_Lamp_post.png",
    "Jack-O-Lantern": "Vanilla-Perfection/Sprites/Jack_O_Lantern.png",
    "Charcoal Kiln": "Vanilla-Perfection/Sprites/Charcoal_Kiln.png",
    "Crystalarium": "Vanilla-Perfection/Sprites/Crystalarium.png",
    "Furnace": "Vanilla-Perfection/Sprites/Furnace.png",
    "Heavy Furnace": "Vanilla-Perfection/Sprites/Heavy_Furnace.png",
    "Lightning Rod": "Vanilla-Perfection/Sprites/Lightning_Rod.png",
    "Solar Panel": "Vanilla-Perfection/Sprites/Solar_Panel.png",
    "Recycling Machine": "Vanilla-Perfection/Sprites/Recycling_Machine.png",
    "Seed Maker": "Vanilla-Perfection/Sprites/Seed_Maker.png",
    "Slime Incubator": "Vanilla-Perfection/Sprites/Slime_Incubator.png",
    "Ostrich Incubator": "Vanilla-Perfection/Sprites/Ostrich_Incubator.png",
    "Slime Egg-Press": "Vanilla-Perfection/Sprites/Slime_Egg_Press.png",
    "Tapper": "Vanilla-Perfection/Sprites/Tapper.png",
    "Heavy Tapper": "Vanilla-Perfection/Sprites/Heavy_Tapper.png",
    "Worm Bin": "Vanilla-Perfection/Sprites/Worm_Bin.png",
    "Deluxe Worm Bin": "Vanilla-Perfection/Sprites/Deluxe_Worm_Bin.png",
    "Bone Mill": "Vanilla-Perfection/Sprites/Bone_Mill.png",
    "Geode Crusher": "Vanilla-Perfection/Sprites/Geode_Crusher.png",
    "Mushroom Log": "Vanilla-Perfection/Sprites/Mushroom_Log.png",
    "Bait Maker": "Vanilla-Perfection/Sprites/Bait_Maker.png",
    "Tub o' Flowers": "Vanilla-Perfection/Sprites/Tub_o_Flowers.png",
    "Wicked Statue": "Vanilla-Perfection/Sprites/Wicked_Statue.png",
    "Flute Block": "Vanilla-Perfection/Sprites/Flute_Block.png",
    "Drum Block": "Vanilla-Perfection/Sprites/Drum_Block.png",
    "Chest": "Vanilla-Perfection/Sprites/Chest.png",
    "Stone Chest": "Vanilla-Perfection/Sprites/Stone_Chest.png",
    "Big Chest": "Vanilla-Perfection/Sprites/Big_Chest.png",
    "Big Stone Chest": "Vanilla-Perfection/Sprites/Big_Stone_Chest.png",
    "Wood Sign": "Vanilla-Perfection/Sprites/Wood_Sign.png",
    "Stone Sign": "Vanilla-Perfection/Sprites/Stone_Sign.png",
    "Dark Sign": "Vanilla-Perfection/Sprites/Dark_Sign.png",
    "Text Sign": "Vanilla-Perfection/Sprites/Text_Sign.png",
    "Garden Pot": "Vanilla-Perfection/Sprites/Garden_Pot.png",
    "Scarecrow": "Vanilla-Perfection/Sprites/Scarecrow.png",
    "Deluxe Scarecrow": "Vanilla-Perfection/Sprites/Deluxe_Scarecrow.png",
    "Staircase": "Vanilla-Perfection/Sprites/Staircase.png",
    "Explosive Ammo": "Vanilla-Perfection/Sprites/Explosive_Ammo.png",
    "Transmute (Fe)": "Vanilla-Perfection/Sprites/Transmute_Fe.png",
    "Transmute (Au)": "Vanilla-Perfection/Sprites/Transmute_Au.png",
    "Mini-Jukebox": "Vanilla-Perfection/Sprites/Mini_Jukebox.png",
    "Mini-Obelisk": "Vanilla-Perfection/Sprites/Mini_Obelisk.png",
    "Farm Computer": "Vanilla-Perfection/Sprites/Farm_Computer.png",
    "Hopper": "Vanilla-Perfection/Sprites/Hopper.png",
    "Cookout Kit": "Vanilla-Perfection/Sprites/Cookout_Kit.png",
    "Tent Kit": "Vanilla-Perfection/Sprites/Tent_Kit.png",
    "Statue Of The Dwarf King": "Vanilla-Perfection/Sprites/Statue_Of_The_Dwarf_King.png",
    "Statue Of Blessings": "Vanilla-Perfection/Sprites/Statue_Of_Blessings.png",
    "Anvil": "Vanilla-Perfection/Sprites/Anvil.png",
    "Mini-Forge": "Vanilla-Perfection/Sprites/Mini_Forge.png"
  },
  "Fish Caught": {
    "Pufferfish": "Specialty_Fish/Pufferfish.png",
    "Anchovy": "Vanilla-Perfection/Sprites/Anchovy.png",
    "Tuna": "Ocean_Fish/Tuna.png",
    "Sardine": "Ocean_Fish/Sardine.png",
    "Bream": "Night_Fishing/Bream.png",
    "Largemouth Bass": "Lake_Fish/Largemouth_Bass.png",
    "Smallmouth Bass": "Vanilla-Perfection/Sprites/Smallmouth_Bass.png",
    "Rainbow Trout": "Vanilla-Perfection/Sprites/Rainbow_Trout.png",
    "Salmon": "Vanilla-Perfection/Sprites/Salmon.png",
    "Walleye": "Night_Fishing/Walleye.png",
    "Perch": "Vanilla-Perfection/Sprites/Perch.png",
    "Carp": "Lake_Fish/Carp.png",
    "Catfish": "River_Fish/Catfish.png",
    "Pike": "Vanilla-Perfection/Sprites/Pike.png",
    "Sunfish": "River_Fish/Sunfish.png",
    "Red Mullet": "Vanilla-Perfection/Sprites/Red_Mullet.png",
    "Herring": "Vanilla-Perfection/Sprites/Herring.png",
    "Eel": "Night_Fishing/Eel.png",
    "Octopus": "Vanilla-Perfection/Sprites/Octopus.png",
    "Red Snapper": "Ocean_Fish/Red_Snapper.png",
    "Squid": "Vanilla-Perfection/Sprites/Squid.png",
    "Seaweed": "Vanilla-Perfection/Sprites/Seaweed.png",
    "Green Algae": "Vanilla-Perfection/Sprites/Green_Algae.png",
    "Sea Cucumber": "Vanilla-Perfection/Sprites/Sea_Cucumber.png",
    "Super Cucumber": "Vanilla-Perfection/Sprites/Super_Cucumber.png",
    "Ghostfish": "Specialty_Fish/Ghostfish.png",
    "White Algae": "Vanilla-Perfection/Sprites/White_Algae.png",
    "Stonefish": "Vanilla-Perfection/Sprites/Stonefish.png",
    "Crimsonfish": "Vanilla-Perfection/Sprites/Crimsonfish.png",
    "Angler": "Vanilla-Perfection/Sprites/Angler.png",
    "Ice Pip": "Vanilla-Perfection/Sprites/Ice_Pip.png",
    "Lava Eel": "Vanilla-Perfection/Sprites/Lava_Eel.png",
    "Legend": "Vanilla-Perfection/Sprites/Legend.png",
    "Sandfish": "Specialty_Fish/Sandfish.png",
    "Scorpion Carp": "Vanilla-Perfection/Sprites/Scorpion_Carp.png",
    "Flounder": "Vanilla-Perfection/Sprites/Flounder.png",
    "Midnight Carp": "Vanilla-Perfection/Sprites/Midnight_Carp.png",
    "Clam": "Crab_Pot/Clam.png",
    "Mutant Carp": "Vanilla-Perfection/Sprites/Mutant_Carp.png",
    "Sturgeon": "Lake_Fish/Sturgeon.png",
    "Tiger Trout": "River_Fish/Tiger_Trout.png",
    "Bullhead": "Lake_Fish/Bullhead.png",
    "Tilapia": "Ocean_Fish/Tilapia.png",
    "Chub": "Field_Research/Chub.png",
    "Dorado": "Vanilla-Perfection/Sprites/Dorado.png",
    "Albacore": "Vanilla-Perfection/Sprites/Albacore.png",
    "Shad": "River_Fish/Shad.png",
    "Lingcod": "Vanilla-Perfection/Sprites/Lingcod.png",
    "Halibut": "Vanilla-Perfection/Sprites/Halibut.png",
    "Lobster": "Crab_Pot/Lobster.png",
    "Crayfish": "Crab_Pot/Crayfish.png",
    "Crab": "Crab_Pot/Crab.png",
    "Cockle": "Crab_Pot/Cockle.png",
    "Mussel": "Crab_Pot/Mussel.png",
    "Shrimp": "Crab_Pot/Shrimp.png",
    "Snail": "Crab_Pot/Snail.png",
    "Periwinkle": "Crab_Pot/Periwinkle.png",
    "Oyster": "Crab_Pot/Oyster.png",
    "Woodskip": "Specialty_Fish/Woodskip.png",
    "Glacierfish": "Vanilla-Perfection/Sprites/Glacierfish.png",
    "Void Salmon": "JojaMart/Void_Salmon.png",
    "Slimejack": "Vanilla-Perfection/Sprites/Slimejack.png",
    "Midnight Squid": "Vanilla-Perfection/Sprites/Midnight_Squid.png",
    "Spook Fish": "Vanilla-Perfection/Sprites/Spook_Fish.png",
    "Blobfish": "Vanilla-Perfection/Sprites/Blobfish.png",
    "Stingray": "Vanilla-Perfection/Sprites/Stingray.png",
    "Lionfish": "Vanilla-Perfection/Sprites/Lionfish.png",
    "Blue Discus": "Vanilla-Perfection/Sprites/Blue_Discus.png",
    "River Jelly": "Vanilla-Perfection/Sprites/River_Jelly.png",
    "Cave Jelly": "Vanilla-Perfection/Sprites/Cave_Jelly.png",
    "Sea Jelly": "Vanilla-Perfection/Sprites/Sea_Jelly.png",
    "Goby": "Vanilla-Perfection/Sprites/Goby.png"
  },
  "Golden Walnuts Found": {
    "General · Golden Coconut at Clint": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "General · Island fishing": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "East · Jungle path to Leo's hut": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "East · Banana altar gorilla": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "East · Tree inside Leo's hut": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "East · Bush south of Gem Bird Shrine": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "East · Gem Birds puzzle": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "West · Harvest island crops": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "West · Gourmand Frog melon": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "West · Gourmand Frog wheat": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "West · Gourmand Frog garlic": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "West · Journal Scrap #6 beach dig": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "West · Mussel nodes": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "West · Inside shipwreck": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "West · Beach mole": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "West · Blue starfish triangle dig": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "West · Tidepool starfish diamond dig": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "West · Tidepool X dig": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "West · Tidepool sand-indent diamond dig": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "West · Coconut tree near west pond": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "West · Pirate's Wife quest": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "West · Journal Scrap #4 dig": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "West · Cliff below Qi's Walnut Room": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "West · North of Qi's Walnut Room along water": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "West · Tiger Slime Grove monster drop": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "West · Tiger Slime Grove mahogany bush": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "West · Tiger Slime Grove grass circle dig": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "West · Bush across west river bridge": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "West · Simon Says cave": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "West · Cliff east of Tiger Slime Grove": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "West · Pebble diamond east of farm Parrot Express": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "West · Hidden northeast path from Parrot Express": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "West · Cliff overlooking farmhouse": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "North · Stone circle west of entry stairs dig": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "North · Hidden grove west of entry stairs": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "North · Flower circle northeast of stairs dig": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "North · Stone circle east of flower circle dig": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "North · Textured sand southeast of Field Office dig": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "North · Stone circle north of dig site": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "North · Bush west across dig-site bridge": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "North · Two plants across hidden east dig-site bridge": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "North · Field Office large animal fossil": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "North · Field Office snake fossil": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "North · Mummified frog": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "North · Mummified bat": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "North · Purple flowers survey (22)": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "North · Purple starfish survey (18)": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "North · Hidden by tree southeast of volcano entry": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "North · Sand arc east of volcano entry dig": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "North · Curved tree northeast of volcano entry (slingshot)": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "North · Journal Scrap #10 palm-tree dig": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "North · Stone circle far northwest dig": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "North · Hidden far northwest bush": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "North · Two bushes via lava river west passage": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "North · Volcano rocks": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "North · Volcano enemies": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "North · Volcano metal crates": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "North · Volcano common chest": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "North · Volcano rare chest": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "North · Forge entry and exit": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "South · Cliff overlooking south beach": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "South · Starfish pool fishing": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "South · Yellow starfish diamond dig": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "South · Mermaid puzzle": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "South · Pirate Cove darts": "Vanilla-Perfection/Sprites/Golden_Walnut.png",
    "South · Pirate Cove barrel-area dig": "Vanilla-Perfection/Sprites/Golden_Walnut.png"
  }
};
let perfectionInitialized = false;
const perfectionSearch = document.getElementById("perfection-search");
const perfectionRemaining = document.getElementById("perfection-remaining");

const perfectionHeaderIcons = {
  "Produce & Forage Shipped": "Spring_Crops/Parsnip.png",
  "Obelisks on Farm": "Vanilla-Perfection/Sprites/Earth_Obelisk.png",
  "Gold Clock on Farm": "Vanilla-Perfection/Sprites/Gold_Clock.png",
  "Monster Slayer Hero": "Vanilla-Perfection/Sprites/Green_Slime.png",
  "Great Friends": "Vanilla-Perfection/Sprites/Abigail.png",
  "Farmer Level": "Vanilla-Perfection/Sprites/Farming_Skill_Icon.png",
  "Found All Stardrops": "Vanilla-Perfection/Sprites/Stardrop.png",
  "Cooking Recipes Made": "Chef/Fried_Egg.png",
  "Crafting Recipes Made": "Vanilla-Perfection/Sprites/Chest.png",
  "Fish Caught": "Specialty_Fish/Pufferfish.png",
  "Golden Walnuts Found": "Vanilla-Perfection/Sprites/Golden_Walnut.png"
};

function renderPerfection() {
  if (!perfectionInitialized) {
    const container = document.getElementById("perfection-categories");
    document.querySelector(".perfection-note")?.append(" Stardew Valley artwork © ConcernedApe. Private test using locally installed game assets.");
    for (const category of perfectionCategories) {
      const details = document.createElement("details");
      details.className = "perfection-category";
      details.dataset.category = category.id;
      const summary = document.createElement("summary");
      const title = document.createElement("strong");
      title.textContent = category.title;
      const count = document.createElement("span");
      count.className = "perfection-count";
      const emblem = document.createElement("img");
      emblem.alt = "";
      emblem.loading = "lazy";

      emblem.width = emblem.height = 32;
      emblem.style.cssText = "flex: none; object-fit: contain; image-rendering: pixelated";
      setSpriteImage(emblem, new URL(perfectionHeaderIcons[category.title], perfectionAssetRoot).href);
      emblem.dataset.tooltipTitle = category.title;
      emblem.dataset.wikiSource = "Stardew Valley Wiki";
      emblem.setAttribute("aria-description", "View the wiki guide for this perfection category.");
      summary.append(wikiIcon(emblem,vanillaWiki+category.source,category.title), title, count);
      details.append(summary);
      const groups = new Map();
      const entries = [];
      for (const data of category.items) {
        const [name, max] = Array.isArray(data) ? data : [data, 1];
        const key = category.id + ":" + name;
        const row = document.createElement("label");
        row.className = "perfection-entry";
        const info = perfectionInfo[category.id][name];
        row.dataset.tooltipTitle = name;
        row.dataset.wikiSource = "Stardew Valley Wiki: " + ({ship:"Shipping / Crops / Foraging",fish:"Fish",cook:"Cooking",craft:"Crafting"}[category.id] || category.title);
        row.setAttribute("aria-description", info.tip);
        const text = document.createElement("span");
        text.textContent = name;
        const sprite = perfectionSprites[category.title]?.[name];
        if (typeof sprite === "string") {
          const icon = document.createElement("img");
          icon.className = "perfection-sprite";
          icon.loading = "lazy";
          icon.decoding = "async";
          icon.alt = "";
          icon.width = icon.height = 28;

          icon.style.cssText = "image-rendering: pixelated; flex: none; object-fit: contain";
          setSpriteImage(icon, new URL(sprite, perfectionAssetRoot).href);
          text.style.cssText = "display: flex; align-items: center; gap: 8px";
          text.prepend(wikiIcon(icon,perfectionWikiUrl(category,name),name));
        }
        const input = document.createElement("input");
        input.setAttribute("aria-label", name);
        input.setAttribute("aria-description", info.tip);
        const value = Math.min(max, Math.max(0, Math.floor(Number(perfectionState[key]) || 0)));
        if (max === 1) {
          input.type = "checkbox";
          input.checked = value === 1;
          row.append(text, input);
        } else {
          input.type = "number";
          input.min = "0";
          input.max = String(max);
          input.step = "1";
          input.value = String(value);
          input.setAttribute("aria-label", name + " (out of " + max + ")");
          const counter = document.createElement("span");
          counter.className = "perfection-number";
          counter.append(input, " / " + max);
          row.append(text, counter);
        }
        input.addEventListener("change", () => {
          let next = max === 1 ? Number(input.checked) : Math.min(max, Math.max(0, Math.floor(Number(input.value) || 0)));
          if (max > 1) input.value = String(next);
          perfectionState[key] = next;
          try { localStorage.setItem(perfectionKey, JSON.stringify(perfectionState)); perfectionCanSave = true; } catch { perfectionCanSave = false; }
          updatePerfection();
          filterPerfection();
        });
        const groupName = info.group || "";
        if (!groups.has(groupName)) {
          const group = document.createElement("section");
          group.className = "perfection-group";
          const list = document.createElement("div");
          list.className = "perfection-list";
          if (groupName) {
            const heading = document.createElement("h3");
            heading.textContent = groupName;
            heading.className = "perfection-group-title";
            const season = ["Spring","Summer","Fall","Winter"].find(s => groupName.startsWith(s + " "));
            if (season) heading.dataset.season = season;
            group.append(heading);
          }
          group.append(list);
          groups.set(groupName,{group,list});
        }
        groups.get(groupName).list.append(row);
        entries.push({row,input,name,max,group:groupName,seasons:info.seasons || ["Any"]});

      }
      const source = document.createElement("p");
      source.className = "perfection-source";
      const link = document.createElement("a");
      link.textContent = "Wiki guide";
      link.href = "https://stardewvalleywiki.com/" + category.source;
      link.target = "_blank";
      link.rel = "noopener";
      source.append(link);
      if (category.id === "ship" || category.id === "fish") source.append(" — Seasonal filters show normal outdoor availability; alternate locations or year-round sources may be available.");
      if (!category.partial) source.append(" · This category adds its score only when every requirement is complete.");
      const order = ["Spring crops","Summer crops","Fall crops","Winter crops","Multi-season crops","Spring forage","Summer forage","Fall forage","Winter forage","Multi-season forage","Forage","Spring fruit trees","Summer fruit trees","Fall fruit trees","Ginger Island","Farm animals","Artisan goods","Trees & resources","Mining & materials","Monster drops"];
      const grouped = [...groups.entries()];
      if (category.id === "ship") grouped.sort((a,b) => order.indexOf(a[0]) - order.indexOf(b[0]));
      details.append(...grouped.map(([,g]) => g.group), source);
      container.append(details);
      perfectionRows.push({category,details,count,entries,groups});
    }
    perfectionSearch.addEventListener("input", filterPerfection);
    perfectionRemaining.addEventListener("change", filterPerfection);
    perfectionInitialized = true;
  }
  updatePerfection();
  filterPerfection();
}

function entryProgress(entry) {
  return entry.max === 1 ? Number(entry.input.checked) : Number(entry.input.value) || 0;
}

function updatePerfection() {
  let score = 0, categoriesComplete = 0;
  for (const {category,details,count,entries} of perfectionRows) {
    const total = entries.reduce((sum,e) => sum + e.max, 0);
    const done = entries.reduce((sum,e) => sum + entryProgress(e), 0);
    const complete = done === total;
    const fraction = category.id === "skills" ? Math.floor(done / 2) / 25
      : category.partial ? done / total : Number(complete);
    score += category.weight * fraction;
    categoriesComplete += Number(complete);
    count.replaceChildren(done + " / " + total);
    const weight = document.createElement("small");
    weight.textContent = category.weight + "% of score";
    count.append(weight);
    details.classList.toggle("is-complete", complete);
    entries.forEach(e => e.row.classList.toggle("is-done", entryProgress(e) === e.max));
  }
  const wholeScore = Math.floor(score + 1e-9);
  const meter = document.getElementById("bundle-progress");
  meter.max = 100;
  meter.value = wholeScore;
  meter.setAttribute("aria-label", "Earned perfection percentage");
  document.getElementById("progress").textContent =
    wholeScore + "% perfection · " + categoriesComplete + " of " + perfectionRows.length + " categories complete" + (perfectionCanSave ? "" : " (progress not saved)");
}

function filterPerfection() {
  const query = perfectionSearch.value.trim().toLowerCase();
  const unfinished = perfectionRemaining.checked;
  const selected = [...document.querySelectorAll(".season-btn.active")].map(b => b.dataset.season);
  let any = false;
  for (const {category, details, entries, groups} of perfectionRows) {
    const categoryMatch = category.title.toLowerCase().includes(query);
    for (const entry of entries) {
      const match = categoryMatch || entry.name.toLowerCase().includes(query) || entry.group.toLowerCase().includes(query);
      const available = !selected.length || entry.seasons.includes("Any") || selected.some(s => entry.seasons.includes(s));
      entry.row.hidden = !match || !available || (unfinished && entryProgress(entry) === entry.max);
    }
    for (const {group,list} of groups.values()) group.hidden = !list.querySelector(".perfection-entry:not([hidden])");
    details.hidden = !entries.some(e => !e.row.hidden);
    if (query && !details.hidden) details.open = true;
    any ||= !details.hidden;
  }
  document.getElementById("perfection-empty").hidden = any;
  updateNextUp();
}
