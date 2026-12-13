const FLOOR_DATA_CONST = [
  {
    person: "Zoey",
    category: "Laundry",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Rachel",
    category: "Fridge",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Gabe",
    category: "Junk drawer",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Josh",
    category: "Fast food chains",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Ellie",
    category: "Rom Coms",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Zoey",
    category: "Movies",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Andrea",
    category: "Disney characters",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Tanner",
    category: "Superheros",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Emma",
    category: "Taylor Swift Lyrics",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Nolan",
    category: "States",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Nic",
    category: "Kitchen gadgets",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Syd",
    category: "Famous people who died before turning 30",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Pat",
    category: "The Office",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "John",
    category: "Garage",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Rachel",
    category: "Holidays",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Nic",
    category: "Fair foods",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Aimee",
    category: "Chicago tourist stuff",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Devin",
    category: "Pop divas",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "John",
    category: "Sports",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Ellie",
    category: "Books",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Beth",
    category: "Reality tv shows",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Joey",
    category: "MLB Teams",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Nolan",
    category: "Math",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Aimee",
    category: "Airport Codes",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Syd",
    category: "Dogs",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Beth",
    category: "Disney Channel Original Movies",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Josh",
    category: "Brand slogans",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Emma",
    category: "Horses",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Pat",
    category: "City Skylines",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Tanner",
    category: "Video Game Characters",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Andrea",
    category: "Broadway shows",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Frankie",
    category: "Harry Potter characters",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Gabe",
    category: "Comedians",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Frankie",
    category: "Amusement Parks",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Devin",
    category: "Spirit Halloween Catalogue",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Joey",
    category: "Pokemon",
    hasPlayed: false,
    isStillInTheGame: true,
  },
] as const;

export type GameDetails = {
  data: FloorData[];
};
type UsedCategories = (typeof FLOOR_DATA_CONST)[number]["category"];

type UnusedCategoriesFromConst = Exclude<Category, UsedCategories>;

export type Category =
  | "GA Christmas Albums"
  | "GA Christmas Candies"
  | "GA Christmas Cities"
  | "GA Christmas Gifts"
  | "GA Christmas Movies"
  | "GA Christmas Song Lyrics"
  | "GA Christmas TV Shows"
  | "GA Christmas Classic Toys"
  | "GA Christmas Its Cold Outside"
  | "GA Christmas Matthew Luke"
  | "GA Christmas Twas the Night";

/**
 * Anything the game will accept as a category key.
 *
 * The curated categories in this file are a closed union, which is what keeps
 * `CATEGORY_METADATA` exhaustive and gives contributors autocomplete. Community
 * categories only exist at runtime, so the game itself has to key off a plain
 * string. `string & {}` keeps the literal suggestions in editors while still
 * accepting a `community:<id>` key.
 *
 * Resolve one of these into something renderable with `resolveCategory` in
 * `app/categories/registry.ts` -- never index `CATEGORY_METADATA` directly.
 */
export type CategoryId = Category | (string & {});

export interface FloorData {
  person: string;
  category: CategoryId;
  hasPlayed: boolean;
  isStillInTheGame: boolean;
}

// const ChilisCategory: CategoryMetadata = {
//   name: "Chilis",
//   folder: "chilis",
//   examples: [],
// };

const GAXmasAlbumsCategory: CategoryMetadata = {
  name: "GA Christmas Albums",
  folder: "ga-xmas-albums",
  examples: [
    {
      name: "Elvis Presley",
      image: "elvis-presley.png",
      alternatives: [],
    },
    {
      name: "Mariah Carey",
      image: "mariah-carey.png",
      alternatives: [],
    },
    {
      name: "Taylor Swift",
      image: "taylor-swift.png",
      alternatives: [],
    },
    {
      name: "Justin Bieber",
      image: "justin-bieber.png",
      alternatives: [],
    },
    {
      name: "Mickey Mouse",
      image: "mickey-mouse.png",
      alternatives: [],
    },
    {
      name: "Spiderman",
      image: "spiderman.png",
      alternatives: ["Spidey"],
    },
    {
      name: "Frank Sinatra",
      image: "frank-sinatra.png",
      alternatives: [],
    },
    {
      name: "Garth Brooks",
      image: "garth-brooks.png",
      alternatives: [],
    },
    {
      name: "Kelly Clarkson",
      image: "kelly-clarkson.png",
      alternatives: [],
    },
    {
      name: "Dolly Parton",
      image: "dolly-parton.png",
      alternatives: [],
    },
    {
      name: "Elmo",
      image: "elmo.png",
      alternatives: [],
    },
    {
      name: "Willie Nelson",
      image: "willie-nelson.png",
      alternatives: [],
    },
    {
      name: "Barbra Streisand",
      image: "barbra-streisand.png",
      alternatives: [],
    },
    {
      name: "Cher",
      image: "cher.png",
      alternatives: [],
    },
    {
      name: "Whitney Houston",
      image: "whitney-houston.png",
      alternatives: [],
    },
    {
      name: "Beach Boys",
      image: "beach-boys.png",
      alternatives: [],
    },
    {
      name: "Chipmunks",
      image: "chipmunks.png",
      alternatives: [],
    },
    {
      name: "John Legend",
      image: "john-legend.png",
      alternatives: [],
    },
    {
      name: "Reba McEntire",
      image: "reba-mcentire.png",
      alternatives: [],
    },
    {
      name: "Michael Buble",
      image: "michael-buble.png",
      alternatives: [],
    },
    {
      name: "Jessica Simpson",
      image: "jessica-simpson.png",
      alternatives: [],
    },
    {
      name: "Mormon Tabernacle Choir",
      image: "mormon-tabernacle-choir.png",
      alternatives: [],
    },
    {
      name: "Jackson 5",
      image: "jackson-5.png",
      alternatives: ["Jackson Five"],
    },
    {
      name: "Hanson",
      image: "hanson.png",
      alternatives: [],
    },
    {
      name: "Trans Siberian Orchestra",
      image: "trans-siberian-orchestra.png",
      alternatives: [],
    },
    {
      name: "Hilary Duff",
      image: "hilary-duff.png",
      alternatives: [],
    },
    {
      name: "Pentatonix",
      image: "pentatonix.png",
      alternatives: [],
    },
    {
      name: "Bing Cosby",
      image: "bing-cosby.png",
      alternatives: [],
    },
    {
      name: "Celine Dion",
      image: "celine-dion.png",
      alternatives: [],
    },
    {
      name: "Julie Andrews",
      image: "julie-andrews.png",
      alternatives: [],
    },
    {
      name: "John Denver",
      image: "john-denver.png",
      alternatives: [],
    },
    {
      name: "Louis Armstrong",
      image: "louis-armstrong.png",
      alternatives: [],
    },
    {
      name: "The Monkees",
      image: "the-monkees.png",
      alternatives: [],
    },
    {
      name: "The Killers",
      image: "the-killers.png",
      alternatives: [],
    },
    {
      name: "Dean Martin",
      image: "dean-martin.png",
      alternatives: [],
    },
    {
      name: "Kenny Rogers",
      image: "kenny-rogers.png",
      alternatives: [],
    },
    {
      name: "Meghan Trainor",
      image: "meghan-trainor.png",
      alternatives: [],
    },
    {
      name: "Idina Menzel",
      image: "idina-menzel.png",
      alternatives: [],
    },
    {
      name: "Josh Groban",
      image: "josh-groban.png",
      alternatives: [],
    },
    {
      name: "Gwen Stefani",
      image: "gwen-stefani.png",
      alternatives: [],
    },
  ],
};

const GAXmasCandiesCategory: CategoryMetadata = {
  name: "GA Christmas Candy",
  folder: "ga-xmas-candy",
  examples: [
    {
      name: "M&Ms",
      image: "m-ms.png",
      alternatives: ["M&M's", "M and Ms", "M and M's", "MMs"],
    },
    {
      name: "Candy Canes",
      image: "candy-canes.png",
      alternatives: ["Candy Cane"],
    },
    {
      name: "Reese’s Peanut Butter Trees",
      image: "reeses-peanut-butter-trees.png",
      alternatives: [
        "Reese's Peanut Butter Trees",
        "Reeses Peanut Butter Trees",
        "Reese's Trees",
        "Reeses Trees",
        "Peanut Butter Trees",
      ],
    },
    {
      name: "Hershey’s Kisses",
      image: "hersheys-kisses.png",
      alternatives: [
        "Hershey's Kisses",
        "Hersheys Kisses",
        "Hershey Kisses",
        "Kisses",
        "Hershey's Kiss",
      ],
    },
    {
      name: "Chocolate Covered Cherries",
      image: "chocolate-covered-cherries.png",
      alternatives: [
        "Chocolate-Covered Cherries",
        "Chocolate Covered Cherry",
        "Cherry Cordials",
        "Cordial Cherries",
      ],
    },
    {
      name: "Twix",
      image: "twix.png",
      alternatives: ["Twix Bar"],
    },
    {
      name: "Tootsie Rolls",
      image: "tootsie-rolls.png",
      alternatives: ["Tootsie Roll"],
    },
    {
      name: "Nerds",
      image: "nerds.png",
      alternatives: ["Nerd"],
    },
    {
      name: "Gumdrops",
      image: "gumdrops.png",
      alternatives: ["Gumdrop", "Gum Drops", "Gum Drop"],
    },
    {
      name: "Dubble Bubble",
      image: "dubble-bubble.png",
      alternatives: ["Double Bubble", "Dubble Bubble Gum", "Double Bubble Gum"],
    },
    {
      name: "Haribo Gummy Bears",
      image: "haribo-gummy-bears.png",
      alternatives: [
        "Gummy Bears",
        "Gummy Bear",
        "Haribo",
        "Haribo Bears",
        "Gummi Bears",
      ],
    },
    {
      name: "Ferrero Rocher",
      image: "ferrero-rocher.png",
      alternatives: ["Ferrero", "Rocher"],
    },
    {
      name: "Ring Pops",
      image: "ring-pops.png",
      alternatives: ["Ring Pop"],
    },
    {
      name: "Fun Dip",
      image: "fun-dip.png",
      alternatives: ["Fundip"],
    },
    {
      name: "Sour Patch Kids Coal",
      image: "sour-patch-kids-coal.png",
      alternatives: [
        "Sour Patch Coal",
        "Sour Patch Kids",
        "Coal Sour Patch Kids",
        "Christmas Sour Patch Kids",
      ],
    },
    {
      name: "Gushers",
      image: "gushers.png",
      alternatives: ["Fruit Gushers", "Gussher"],
    },
    {
      name: "Skittles",
      image: "skittles.png",
      alternatives: ["Skittle"],
    },
    {
      name: "Twizzlers Licorice",
      image: "twizzlers-licorice.png",
      alternatives: [
        "Twizzlers",
        "Twizzler",
        "Licorice",
        "Red Licorice",
        "Red Vines",
      ],
    },
    {
      name: "Kinder Chocolate",
      image: "kinder-chocolate.png",
      alternatives: ["Kinder"],
    },
    {
      name: "Rice Krispy Treats",
      image: "rice-krispy-treats.png",
      alternatives: [
        "Rice Krispies Treats",
        "Rice Krispy Treat",
        "Rice Krispies Treat",
        "Rice Crispy Treats",
        "Rice Krispies",
      ],
    },
    {
      name: "Jelly Belly",
      image: "jelly-belly.png",
      alternatives: ["Jelly Bellies", "Jelly Beans", "Jelly Bean"],
    },
    {
      name: "Lifesavers",
      image: "lifesavers.png",
      alternatives: ["Life Savers", "LifeSaver", "Life Saver"],
    },
    {
      name: "Dots",
      image: "dots.png",
      alternatives: ["Dot"],
    },
    {
      name: "Russel Stover Chocolate",
      image: "russel-stover-chocolate.png",
      alternatives: [
        "Russell Stover",
        "Russel Stover",
        "Russell Stover Chocolates",
        "Russell Stover Chocolate",
      ],
    },
    {
      name: "Snickers Trees",
      image: "snickers-trees.png",
      alternatives: ["Snickers Tree", "Snickers", "Snickers Christmas Trees"],
    },
    {
      name: "Nerd Gummy Clusters",
      image: "nerd-gummy-clusters.png",
      alternatives: [
        "Nerds Gummy Clusters",
        "Gummy Clusters",
        "Nerds Clusters",
      ],
    },
    {
      name: "Whitman’s Chocolates",
      image: "whitmans-chocolates.png",
      alternatives: [
        "Whitman's Chocolates",
        "Whitmans Chocolates",
        "Whitman's",
        "Whitmans",
        "Whitman's Sampler",
      ],
    },
    {
      name: "Peeps",
      image: "peeps.png",
      alternatives: ["Peep", "Marshmallow Peeps"],
    },
    {
      name: "Pez",
      image: "pez.png",
      alternatives: ["Pez Dispenser", "Pez Candy"],
    },
    {
      name: "Candy Necklace",
      image: "candy-necklace.png",
      alternatives: ["Candy Necklaces", "Candy Beads"],
    },
    {
      name: "Sour Punch Straws",
      image: "sour-punch-straws.png",
      alternatives: ["Sour Punch", "Sour Straws"],
    },
    {
      name: "Ghiradeli Chocolate",
      image: "ghiradeli-chocolate.png",
      alternatives: [
        "Peppermint Squares",
        "Ghirardelli Chocolate",
        "Ghirardelli",
        "Ghiradelli",
        "Ghirardelli Squares",
      ],
    },
    {
      name: "Tic Tacs",
      image: "tic-tacs.png",
      alternatives: ["Tic Tac", "Tictacs", "Tictac"],
    },
    {
      name: "Sweet Tarts",
      image: "sweet-tarts.png",
      alternatives: ["SweeTarts", "Sweetarts", "Swee Tart", "Sweet Tart"],
    },
    {
      name: "York",
      image: "york.png",
      alternatives: ["York Peppermint Patty", "Peppermint Patty", "York Patty"],
    },
    {
      name: "Reeses Pieces",
      image: "reeses-pieces.png",
      alternatives: ["Reese's Pieces", "Reeses Pieces", "Reese Pieces"],
    },
    {
      name: "Andes Chocolate",
      image: "andes-chocolate.png",
      alternatives: ["Andes Mints", "Andes", "Andes Mint", "Andes Chocolates"],
    },
    {
      name: "Cadbury Caramellos",
      image: "cadbury-caramellos.png",
      alternatives: ["Caramello", "Caramellos", "Cadbury Caramello", "Cadbury"],
    },
    {
      name: "Dove",
      image: "dove.png",
      alternatives: ["Dove Chocolate", "Dove Chocolates", "Dove Promises"],
    },
  ],
};

const GAXmasCitiesCategory: CategoryMetadata = {
  name: "GA Christmas Cities",
  folder: "ga-xmas-cities",
  examples: [
    {
      name: "Paris",
      image: "paris.png",
      alternatives: ["Paris France", "City of Light"],
    },
    {
      name: "New York City",
      image: "new-york-city.png",
      alternatives: ["NYC", "New York", "The Big Apple"],
    },
    {
      name: "Los Angeles",
      image: "los-angeles.png",
      alternatives: ["LA", "L.A."],
    },
    {
      name: "Las Vegas",
      image: "las-vegas.png",
      alternatives: ["Vegas"],
    },
    {
      name: "Rome",
      image: "rome.png",
      alternatives: ["Roma", "Rome Italy"],
    },
    {
      name: "Washington D.C.",
      image: "washington-dc.png",
      alternatives: ["Washington DC", "DC", "D.C.", "Washington"],
    },
    {
      name: "London",
      image: "london.png",
      alternatives: ["London UK", "London England"],
    },
    {
      name: "Venice",
      image: "venice.png",
      alternatives: ["Venezia", "Venice Italy"],
    },
    {
      name: "Moscow",
      image: "moscow.png",
      alternatives: ["Moscow Russia"],
    },
    {
      name: "Tokyo",
      image: "tokyo.png",
      alternatives: ["Tokyo Japan"],
    },
    {
      name: "Dallas",
      image: "dallas.png",
      alternatives: ["Dallas Texas", "Dallas TX"],
    },
    {
      name: "Orlando",
      image: "orlando.png",
      alternatives: ["Orlando Florida", "Orlando FL"],
    },
    {
      name: "Berlin",
      image: "berlin.png",
      alternatives: ["Berlin Germany"],
    },
    {
      name: "Phoenix",
      image: "phoenix.png",
      alternatives: ["Phoenix Arizona", "Phoenix AZ"],
    },
    {
      name: "Sydney",
      image: "sydney.png",
      alternatives: ["Sydney Australia"],
    },
    {
      name: "Toronto",
      image: "toronto.png",
      alternatives: ["Toronto Canada"],
    },
    {
      name: "Chicago",
      image: "chicago.png",
      alternatives: ["Chi-Town", "Chicago Illinois", "Chicago IL"],
    },
    {
      name: "Rio de Janeiro",
      image: "rio-de-janeiro.png",
      alternatives: ["Rio", "Rio de Janeiro Brazil"],
    },
    {
      name: "San Francisco",
      image: "san-francisco.png",
      alternatives: ["SF", "San Fran", "Frisco"],
    },
    {
      name: "St. Louis",
      image: "st-louis.png",
      alternatives: ["St Louis", "Saint Louis"],
    },
    {
      name: "New Orleans",
      image: "new-orleans.png",
      alternatives: ["NOLA", "The Big Easy"],
    },
    {
      name: "Miami",
      image: "miami.png",
      alternatives: ["South Beach", "Miami Florida", "Miami FL"],
    },
    {
      name: "Salt Lake City",
      image: "salt-lake-city.png",
      alternatives: ["Salt Lake", "SLC"],
    },
    {
      name: "Seattle",
      image: "seattle.png",
      alternatives: ["Seattle Washington", "Seattle WA", "Emerald City"],
    },
    {
      name: "Barcelona",
      image: "barcelona.png",
      alternatives: ["Barca", "Barcelona Spain"],
    },
    {
      name: "Cleveland",
      image: "cleveland.png",
      alternatives: ["Cleveland Ohio", "Cleveland OH", "The Cleve"],
    },
    {
      name: "Amsterdam",
      image: "amsterdam.png",
      alternatives: ["Amsterdam Netherlands"],
    },
    {
      name: "San Antonio",
      image: "san-antonio.png",
      alternatives: ["San Antonio Texas", "San Antonio TX"],
    },
    {
      name: "Atlanta",
      image: "atlanta.png",
      alternatives: ["ATL", "Hotlanta", "Atlanta Georgia", "Atlanta GA"],
    },
    {
      name: "Athens",
      image: "athens.png",
      alternatives: ["Athens Greece"],
    },
    {
      name: "Boston",
      image: "boston.png",
      alternatives: ["Boston Massachusetts", "Boston MA", "Beantown"],
    },
    {
      name: "Baltimore",
      image: "baltimore.png",
      alternatives: ["Baltimore Maryland", "Baltimore MD", "Bmore"],
    },
    {
      name: "Honolulu",
      image: "honolulu.png",
      alternatives: ["Honolulu Hawaii", "Honolulu HI"],
    },
    {
      name: "Philadelphia",
      image: "philadelphia.png",
      alternatives: ["Philly"],
    },
    {
      name: "Minnesota",
      image: "minnesota.png",
      alternatives: ["Minneapolis", "Twin Cities", "MN"],
    },
    {
      name: "Vienna",
      image: "vienna.png",
      alternatives: ["Vienna Austria", "Wien"],
    },
    {
      name: "Nashville",
      image: "nashville.png",
      alternatives: ["Music City", "Nashville Tennessee", "Nashville TN"],
    },
    {
      name: "San Diego",
      image: "san-diego.png",
      alternatives: ["San Diego California", "San Diego CA"],
    },
    {
      name: "North Pole, Alaska",
      image: "north-pole-alaska.png",
      alternatives: ["North Pole Alaska", "North Pole", "Santa's Workshop"],
    },
    {
      name: "Jackson Hole",
      image: "jackson-hole.png",
      alternatives: ["Jackson Hole Wyoming", "Jackson Hole WY", "Jackson"],
    },
  ],
};

const GAXmasGiftsCategory: CategoryMetadata = {
  name: "GA Christmas Gifts",
  folder: "ga-xmas-gifts",
  examples: [
    {
      name: "Gift Cards",
      image: "gift-cards.png",
      alternatives: ["Gift Card"],
    },
    {
      name: "AirPods",
      image: "airpods.png",
      alternatives: [
        "Earbuds",
        "Airpods",
        "Apple AirPods",
        "Air Pod",
        "AirPods Pro",
      ],
    },
    {
      name: "Golf Clubs",
      image: "golf-clubs.png",
      alternatives: ["Golf Club", "Golf Set", "Clubs"],
    },
    {
      name: "Xbox",
      image: "xbox.png",
      alternatives: [
        "video games",
        "Xbox Series X",
        "Xbox One",
        "Gaming Console",
      ],
    },
    {
      name: "Purse",
      image: "purse.png",
      alternatives: ["Handbag", "Shoulder Bag", "Crescent Bag", "Hobo Bag"],
    },
    {
      name: "Guitar",
      image: "guitar.png",
      alternatives: [
        "musical instrument",
        "Acoustic Guitar",
        "Electric Guitar",
        "Guitar Case",
      ],
    },
    {
      name: "Sunglasses",
      image: "sunglasses.png",
      alternatives: ["Shades", "Sun Glasses"],
    },
    {
      name: "Backpack",
      image: "backpack.png",
      alternatives: ["Bookbag", "Book Bag", "Daypack", "Rucksack"],
    },
    {
      name: "Foosball Table",
      image: "foosball-table.png",
      alternatives: ["Foosball", "Table Soccer"],
    },
    {
      name: "TV",
      image: "tv.png",
      alternatives: ["Television", "Smart TV", "Flat Screen"],
    },
    {
      name: "Eyeshadow",
      image: "eyeshadow.png",
      alternatives: ["makeup", "Eyeshadow Palette", "Eye Shadow", "Cosmetics"],
    },
    {
      name: "Stuffed Animals",
      image: "stuffed-animals.png",
      alternatives: [
        "Stuffed Animal",
        "Plushies",
        "Plush",
        "Teddy Bear",
        "Stuffies",
      ],
    },
    {
      name: "KitchenAid Mixer",
      image: "kitchenaid-mixer.png",
      alternatives: ["Stand Mixer", "Mixer", "KitchenAid", "Kitchen Aid Mixer"],
    },
    {
      name: "iPad",
      image: "ipad.png",
      alternatives: ["tablet", "Apple iPad", "iPads"],
    },
    {
      name: "Nintendo Switch",
      image: "nintendo-switch.png",
      alternatives: ["switch", "switch 2", "the switch", "Nintendo"],
    },
    {
      name: "Balls",
      image: "balls.png",
      alternatives: [
        "Sports Equipment",
        "Basketball",
        "Soccer Ball",
        "Sports Balls",
      ],
    },
    {
      name: "Bicycle",
      image: "bicycle.png",
      alternatives: ["bike", "Bicycles", "Bikes"],
    },
    {
      name: "Kindle",
      image: "kindle.png",
      alternatives: ["e-reader", "e-book reader", "E-Reader", "Amazon Kindle"],
    },
    {
      name: "Drill",
      image: "drill.png",
      alternatives: ["Power Drill", "Cordless Drill"],
    },
    {
      name: "Cookbooks",
      image: "cookbooks.png",
      alternatives: ["Cookbook", "Recipe Books", "Recipe Book"],
    },
    {
      name: "Vacuum",
      image: "vacuum.png",
      alternatives: ["Vacuum Cleaner", "Upright Vacuum", "Hoover"],
    },
    {
      name: "Treadmill",
      image: "treadmill.png",
      alternatives: ["Walking Pad", "Running Machine"],
    },
    {
      name: "Shirts",
      image: "shirts.png",
      alternatives: ["T-Shirts", "Clothing", "Shirt", "T-Shirt", "Tees"],
    },
    {
      name: "Money",
      image: "money.png",
      alternatives: [
        "Cash",
        "20 bucks",
        "20 Dollar Bills",
        "Twenty Dollar Bills",
        "Bills",
      ],
    },
    {
      name: "Grill",
      image: "grill.png",
      alternatives: ["Barbecue", "BBQ", "Gas Grill", "Outdoor Grill"],
    },
    {
      name: "Trampoline",
      image: "trampoline.png",
      alternatives: ["Trampolines"],
    },
    {
      name: "Luggage",
      image: "luggage.png",
      alternatives: ["suitcases", "Suitcase", "Bags"],
    },
    {
      name: "Sports Team Gear",
      image: "sports-team-gear.png",
      alternatives: [
        "Sports Gear",
        "Team Gear",
        "Sweatshirt",
        "Hoodie",
        "Jersey",
      ],
    },
    {
      name: "Spa",
      image: "spa.png",
      alternatives: [
        "massage",
        "gift card for a massage",
        "Spa Gift Card",
        "Massage Gift Card",
      ],
    },
    {
      name: "Tumbler",
      image: "tumbler.png",
      alternatives: [
        "Stanley",
        "Stanley Cup",
        "Stanley Mug",
        "Water Bottle",
        "Travel Mug",
      ],
    },
    {
      name: "Jewelry Box",
      image: "jewelry-box.png",
      alternatives: [
        "Jewelry",
        "Jewelry Bag",
        "Jewellery Box",
        "Rings",
        "Earrings",
      ],
    },
    {
      name: "Activity Books",
      image: "activity-books.png",
      alternatives: [
        "books",
        "Activity Book",
        "Coloring Books",
        "Puzzle Books",
      ],
    },
    {
      name: "Lego",
      image: "lego.png",
      alternatives: ["LEGO", "Legos", "LEGOs", "Lego Set", "Building Blocks"],
    },
    {
      name: "Couch",
      image: "couch.png",
      alternatives: ["Sofa", "Sectional", "Loveseat"],
    },
    {
      name: "Camera",
      image: "camera.png",
      alternatives: ["Digital Camera", "Sony Camera", "Mirrorless Camera"],
    },
    {
      name: "Boots",
      image: "boots.png",
      alternatives: ["Boot", "Shoes", "Winter Boots", "Slippers"],
    },
    {
      name: "Computer",
      image: "computer.png",
      alternatives: ["Mac", "iMac", "Desktop", "Apple Computer"],
    },
    {
      name: "Card Games",
      image: "card-games.png",
      alternatives: ["games", "Card Game", "Board Games"],
    },
    {
      name: "Blankets",
      image: "blankets.png",
      alternatives: ["Blanket", "Throw Blankets", "Throws"],
    },
  ],
};

const GAXmasMoviesCategory: CategoryMetadata = {
  name: "GA Christmas Movies",
  folder: "ga-xmas-movies",
  examples: [
    {
      name: "A Christmas Story",
      image: "a-christmas-story.png",
      alternatives: ["Christmas Story"],
    },
    {
      name: "Die Hard",
      image: "die-hard.png",
      alternatives: [],
    },
    {
      name: "Elf",
      image: "elf.png",
      alternatives: [],
    },
    {
      name: "National Lampoon's Christmas Vacation",
      image: "national-lampoons-christmas-vacation.png",
      alternatives: ["National Lampoons Christmas Vacation"],
    },
    {
      name: "Home Alone",
      image: "home-alone.png",
      alternatives: [],
    },
    {
      name: "How the Grinch Stole Christmas",
      image: "how-the-grinch-stole-christmas.png",
      alternatives: ["The Grinch Stole Christmas", "Grinch Stole Christmas"],
    },
    {
      name: "The Nightmare Before Christmas",
      image: "the-nightmare-before-christmas.png",
      alternatives: ["Nightmare Before Christmas"],
    },
    {
      name: "The Polar Express",
      image: "the-polar-express.png",
      alternatives: ["Polar Express"],
    },
    {
      name: "It's a Wonderful Life",
      image: "its-a-wonderful-life.png",
      alternatives: ["Its a Wonderful Life", "Wonderful Life"],
    },
    {
      name: "The Santa Clause",
      image: "the-santa-clause.png",
      alternatives: ["Santa Clause", "Santa Claus"],
    },
    {
      name: "White Christmas",
      image: "white-christmas.png",
      alternatives: [],
    },
    {
      name: "Bad Santa",
      image: "bad-santa.png",
      alternatives: [],
    },
    {
      name: "Gremlins",
      image: "gremlins.png",
      alternatives: [],
    },
    {
      name: "Mickey's Christmas Carol",
      image: "mickeys-christmas-carol.png",
      alternatives: ["Mickeys Christmas Carol", "Mickey Christmas Carol"],
    },
    {
      name: "Miracle on 34th Street",
      image: "miracle-on-34th-street.png",
      alternatives: ["Miracle on 34th St", "34th Street"],
    },
    {
      name: "Scrooged",
      image: "scrooged.png",
      alternatives: [],
    },
    {
      name: "Spirited",
      image: "spirited.png",
      alternatives: [],
    },
    {
      name: "The Grinch",
      image: "the-grinch.png",
      alternatives: ["Grinch"],
    },
    {
      name: "While You Were Sleeping",
      image: "while-you-were-sleeping.png",
      alternatives: [],
    },
    {
      name: "The Christmas Chronicles",
      image: "the-christmas-chronicles.png",
      alternatives: ["Christmas Chronicles"],
    },
    {
      name: "Four Christmases",
      image: "four-christmases.png",
      alternatives: ["4 Christmases"],
    },
    {
      name: "Home Alone 2",
      image: "home-alone-2.png",
      alternatives: ["Home Alone 2: Lost in New York", "Home Alone Two"],
    },
    {
      name: "Jingle All the Way",
      image: "jingle-all-the-way.png",
      alternatives: [],
    },
    {
      name: "Last Christmas",
      image: "last-christmas.png",
      alternatives: [],
    },
    {
      name: "Love Actually",
      image: "love-actually.png",
      alternatives: [],
    },
    {
      name: "Meet Me in St. Louis",
      image: "meet-me-in-st-louis.png",
      alternatives: ["Meet Me in St Louis", "Meet Me in Saint Louis"],
    },
    {
      name: "The Muppet Christmas Carol",
      image: "the-muppet-christmas-carol.png",
      alternatives: [
        "Muppets Christmas Carol",
        "Muppet Christmas Carol",
        "The Muppets Christmas Carol",
      ],
    },
    {
      name: "Noelle",
      image: "noelle.png",
      alternatives: [],
    },
    {
      name: "8-Bit Christmas",
      image: "8-bit-christmas.png",
      alternatives: ["Eight Bit Christmas", "8 Bit Christmas"],
    },
    {
      name: "Arthur Christmas",
      image: "arthur-christmas.png",
      alternatives: [],
    },
    {
      name: "The Holiday",
      image: "the-holiday.png",
      alternatives: ["Holiday"],
    },
    {
      name: "Christmas with the Kranks",
      image: "christmas-with-the-kranks.png",
      alternatives: ["Christmas With the Kranks", "With the Kranks"],
    },
    {
      name: "Ernest Saves Christmas",
      image: "ernest-saves-christmas.png",
      alternatives: [],
    },
    {
      name: "Holiday Inn",
      image: "holiday-inn.png",
      alternatives: [],
    },
    {
      name: "Prancer",
      image: "prancer.png",
      alternatives: [],
    },
    {
      name: "Red One",
      image: "red-one.png",
      alternatives: [],
    },
    {
      name: "The Holdovers",
      image: "the-holdovers.png",
      alternatives: ["Holdovers"],
    },
    {
      name: "Batman Returns",
      image: "batman-returns.png",
      alternatives: [],
    },
    {
      name: "You've Got Mail",
      image: "youve-got-mail.png",
      alternatives: ["Youve Got Mail"],
    },
    {
      name: "Swiss Family Robinson",
      image: "swiss-family-robinson.png",
      alternatives: [],
    },
  ],
};

const GAXmasSongLyricsCategory: CategoryMetadata = {
  name: "GA Christmas Song Lyrics",
  folder: "ga-xmas-song-lyrics",
  examples: [
    {
      name: "Chestnuts",
      text: "_____ roasting on an open fire",
      alternatives: [],
    },
    {
      name: "Outside",
      text: "Baby it’s cold _____",
      alternatives: [],
    },
    {
      name: "Silent",
      text: "_____ night, holy night",
      alternatives: [],
    },
    {
      name: "Lord",
      text: "Joy to the world the _____ has come",
      alternatives: [],
    },
    {
      name: "Dreaming",
      text: "I’m _____ of a white Christmas",
      alternatives: [],
    },
    {
      name: "Beginning",
      text: "It’s _____ to look a lot like Christmas",
      alternatives: [],
    },
    {
      name: "Reindeer",
      text: "The most famous _____ of all",
      alternatives: [],
    },
    {
      name: "Lamb",
      text: "Said the night wind to the little _____",
      alternatives: [],
    },
    {
      name: "Dashing",
      text: "_____ through the snow",
      alternatives: [],
    },
    {
      name: "Eggnog",
      text: "She’d been drinking too much _____",
      alternatives: [],
    },
    {
      name: "Drum",
      text: "Shall I play for you on my _____",
      alternatives: [],
    },
    {
      name: "Sleeping",
      text: "He sees you when you’re _____",
      alternatives: [],
    },
    {
      name: "Mary",
      text: "_____ did you know that your baby boy",
      alternatives: [],
    },
    {
      name: "Triumphant",
      text: "O come all ye faithful, joyful and _____",
      alternatives: [],
    },
    {
      name: "Ring",
      text: "Jingle bells swing and jingle bells ___",
      alternatives: [],
    },
    {
      name: "Apparel",
      text: "Don we now our gay _____",
      alternatives: [],
    },
    {
      name: "Newborn",
      text: "Glory to the _____ King",
      alternatives: [],
    },
    {
      name: "Snowman",
      text: "In the meadow we can build a _____",
      alternatives: [],
    },
    {
      name: "Heart",
      text: "Last Christmas I gave you my _____",
      alternatives: [],
    },
    {
      name: "Roses",
      text: "Raindrops on _____",
      alternatives: [],
    },
    {
      name: "Fire",
      text: "But the _____ is so delightful",
      alternatives: [],
    },
    {
      name: "Thistle",
      text: "Sister Suzie sitting on a _____",
      alternatives: [],
    },
    {
      name: "Thirty-Nine",
      text: "Touch you with a _____ and a half foot pole",
      alternatives: [],
    },
    {
      name: "Season",
      text: "It’s the hap-happiest _____ of all",
      alternatives: [],
    },
    {
      name: "Blue",
      text: "I’ll have a _____ Christmas without you",
      alternatives: [],
    },
    {
      name: "Toys",
      text: "Down through the chimney with lots of _____",
      alternatives: [],
    },
    {
      name: "Midnight",
      text: "It came upon a _____ clear",
      alternatives: [],
    },
    {
      name: "Done",
      text: "So this is Christmas and what have you _____?",
      alternatives: [],
    },
    {
      name: "Tidings",
      text: "Good _____ we bring to you and your kin",
      alternatives: [],
    },
    {
      name: "All",
      text: "_____ I want for Christmas is you, baby",
      alternatives: [],
    },
    {
      name: "World",
      text: "Feed the _____, let them know it’s Christmas time",
      alternatives: [],
    },
    {
      name: "Snow",
      text: "We’re riding in a wonderland of _____",
      alternatives: [],
    },
    {
      name: "Cheer",
      text: "Time for toys and time for _____",
      alternatives: [],
    },
    {
      name: "Stockings",
      text: "So hang your _____ and say your prayers",
      alternatives: [],
    },
    {
      name: "Bad",
      text: "Cause I ain’t been nuttin’ but _____",
      alternatives: [],
    },
    {
      name: "Moor",
      text: "Field and fountain, ____ and mountain",
      alternatives: [],
    },
    {
      name: "divine",
      text: "O night _____, O night when Christ was born",
      alternatives: [],
    },
    {
      name: "Mele",
      text: "_____ Kalikimaka",
      alternatives: [],
    },
    {
      name: "Mistletoe",
      text: "Oh-ho the _____ is hung where you can see",
      alternatives: [],
    },
    {
      name: "Silver",
      text: "____ and gold decorations",
      alternatives: [],
    },
  ],
};

const GAXmasTvShowsCategory: CategoryMetadata = {
  name: "GA Christmas TV Shows",
  folder: "ga-xmas-tv-shows",
  examples: [
    {
      name: "Friends",
      image: "friends.png",
      alternatives: [],
    },
    {
      name: "Seinfeld",
      image: "seinfeld.png",
      alternatives: [],
    },
    {
      name: "The Simpsons",
      image: "the-simpsons.png",
      alternatives: ["Simpsons"],
    },
    {
      name: "The Office",
      image: "the-office.png",
      alternatives: ["Office"],
    },
    {
      name: "Addams Family",
      image: "addams-family.png",
      alternatives: ["The Addams Family"],
    },
    {
      name: "30 Rock",
      image: "30-rock.png",
      alternatives: ["Thirty Rock"],
    },
    {
      name: "Schitt’s Creek",
      image: "schitts-creek.png",
      alternatives: ["Schitts Creek"],
    },
    {
      name: "Black-ish",
      image: "black-ish.png",
      alternatives: ["Blackish"],
    },
    {
      name: "Malcolm in the Middle",
      image: "malcolm-in-the-middle.png",
      alternatives: [],
    },
    {
      name: "Gilmore Girls",
      image: "gilmore-girls.png",
      alternatives: [],
    },
    {
      name: "Boy Meets World",
      image: "boy-meets-world.png",
      alternatives: [],
    },
    {
      name: "Brady Bunch",
      image: "brady-bunch.png",
      alternatives: ["The Brady Bunch"],
    },
    {
      name: "Batman",
      image: "batman.png",
      alternatives: [],
    },
    {
      name: "CSI",
      image: "csi.png",
      alternatives: [
        "CSI: Crime Scene Investigation",
        "Crime Scene Investigation",
      ],
    },
    {
      name: "Downton Abbey",
      image: "downton-abbey.png",
      alternatives: [],
    },
    {
      name: "The Flash",
      image: "the-flash.png",
      alternatives: ["Flash"],
    },
    {
      name: "Everybody Loves Raymond",
      image: "everybody-loves-raymond.png",
      alternatives: [],
    },
    {
      name: "I Love Lucy",
      image: "i-love-lucy.png",
      alternatives: [],
    },
    {
      name: "Saved by the Bell",
      image: "saved-by-the-bell.png",
      alternatives: [],
    },
    {
      name: "Parks and Rec",
      image: "parks-and-rec.png",
      alternatives: [
        "Parks and Recreation",
        "Parks & Rec",
        "Parks & Recreation",
      ],
    },
    {
      name: "Glee",
      image: "glee.png",
      alternatives: [],
    },
    {
      name: "Gossip Girl",
      image: "gossip-girl.png",
      alternatives: [],
    },
    {
      name: "Hannah Montana",
      image: "hannah-montana.png",
      alternatives: [],
    },
    {
      name: "It’s Always Sunny in Philadelphia",
      image: "its-always-sunny-in-philadelphia.png",
      alternatives: [
        "Its Always Sunny in Philadelphia",
        "Always Sunny in Philadelphia",
        "It's Always Sunny",
        "Always Sunny",
      ],
    },
    {
      name: "Law and Order SVU (Special Victims Unit)",
      image: "law-and-order-svu-special-victims-unit.png",
      alternatives: [
        "Law & Order: SVU",
        "Law & Order SVU",
        "Law and Order: Special Victims Unit",
        "Law & Order: Special Victims Unit",
        "SVU",
      ],
    },
    {
      name: "The Monkees",
      image: "the-monkees.png",
      alternatives: ["Monkees"],
    },
    {
      name: "The Wonder Years",
      image: "the-wonder-years.png",
      alternatives: ["Wonder Years"],
    },
    {
      name: "Abbott Elementary",
      image: "abbott-elementary.png",
      alternatives: [],
    },
    {
      name: "Little House on the Prairie",
      image: "little-house-on-the-prairie.png",
      alternatives: [],
    },
    {
      name: "Ted Lasso",
      image: "ted-lasso.png",
      alternatives: [],
    },
    {
      name: "Lizzie McGuire",
      image: "lizzie-mcguire.png",
      alternatives: [],
    },
    {
      name: "The Mary Tyler Moore Show",
      image: "the-mary-tyler-moore-show.png",
      alternatives: ["Mary Tyler Moore Show", "Mary Tyler Moore"],
    },
    {
      name: "Seventh Heaven",
      image: "seventh-heaven.png",
      alternatives: ["7th Heaven"],
    },
    {
      name: "The Jeffersons",
      image: "the-jeffersons.png",
      alternatives: ["Jeffersons"],
    },
    {
      name: "X-Files",
      image: "x-files.png",
      alternatives: ["The X-Files", "The X Files", "X Files"],
    },
    {
      name: "The Mindy Project",
      image: "the-mindy-project.png",
      alternatives: ["Mindy Project"],
    },
    {
      name: "The Twilight Zone",
      image: "the-twilight-zone.png",
      alternatives: ["Twilight Zone"],
    },
    {
      name: "Dr Who",
      image: "dr-who.png",
      alternatives: ["Doctor Who", "Dr. Who"],
    },
    {
      name: "Veronica Mars",
      image: "veronica-mars.png",
      alternatives: [],
    },
    {
      name: "Will & Grace",
      image: "will-grace.png",
      alternatives: ["Will and Grace"],
    },
  ],
};

const GAXmasClassicToysCategory: CategoryMetadata = {
  name: "GA Christmas Classic Toys",
  folder: "ga-xmas-classic-toys",
  examples: [
    {
      name: "Etch-a-Sketch",
      image: "etch-a-sketch.png",
      alternatives: ["Etch a Sketch"],
    },
    {
      name: "Rubik’s Cube",
      image: "rubiks-cube.png",
      alternatives: ["Rubiks Cube", "Rubix Cube"],
    },
    {
      name: "Slip ‘N Slide",
      image: "slip-n-slide.png",
      alternatives: ["Slip N Slide", "Slip and Slide"],
    },
    {
      name: "Monopoly",
      image: "monopoly.png",
      alternatives: [],
    },
    {
      name: "Hot Wheels",
      image: "hot-wheels.png",
      alternatives: ["Hotwheels"],
    },
    {
      name: "Pong",
      image: "pong.png",
      alternatives: [],
    },
    {
      name: "Frisbee",
      image: "frisbee.png",
      alternatives: [],
    },
    {
      name: "Jacks",
      image: "jacks.png",
      alternatives: ["Knucklebones"],
    },
    {
      name: "G.I. Joe",
      image: "g-i-joe.png",
      alternatives: ["GI Joe"],
    },
    {
      name: "Barbie",
      image: "barbie.png",
      alternatives: ["Barbie Doll"],
    },
    {
      name: "Yo Yo",
      image: "yo-yo.png",
      alternatives: ["Yo-Yo", "Yoyo"],
    },
    {
      name: "Mousetrap",
      image: "mousetrap.png",
      alternatives: ["Mouse Trap"],
    },
    {
      name: "Scrabble",
      image: "scrabble.png",
      alternatives: [],
    },
    {
      name: "Big Wheel",
      image: "big-wheel.png",
      alternatives: [],
    },
    {
      name: "UNO",
      image: "uno.png",
      alternatives: [],
    },
    {
      name: "Boggle",
      image: "boggle.png",
      alternatives: [],
    },
    {
      name: "Table Hockey",
      image: "table-hockey.png",
      alternatives: ["Air Hockey", "Bubble Hockey", "Rod Hockey"],
    },
    {
      name: "Red Wagon",
      image: "red-wagon.png",
      alternatives: ["Radio Flyer Wagon", "Radio Flyer", "Little Red Wagon"],
    },
    {
      name: "Red Ryder BB Gun",
      image: "red-ryder-bb-gun.png",
      alternatives: ["BB Gun", "Daisy Red Ryder", "Daisy BB Gun"],
    },
    {
      name: "View-Master",
      image: "view-master.png",
      alternatives: ["View Master", "Viewmaster"],
    },
    {
      name: "Slinky",
      image: "slinky.png",
      alternatives: [],
    },
    {
      name: "Easy Bake Ovens",
      image: "easy-bake-ovens.png",
      alternatives: ["Easy-Bake Oven", "Easy Bake Oven", "Easy-Bake Ovens"],
    },
    {
      name: "Magic 8 Ball",
      image: "magic-8-ball.png",
      alternatives: ["Magic Eight Ball", "Magic 8-Ball"],
    },
    {
      name: "Wiffle Ball",
      image: "wiffle-ball.png",
      alternatives: ["Whiffle Ball"],
    },
    {
      name: "LEGOs",
      image: "legos.png",
      alternatives: ["LEGO", "Lego Bricks"],
    },
    {
      name: "Pogo Stick",
      image: "pogo-stick.png",
      alternatives: ["Pogostick"],
    },
    {
      name: "See ‘n Say",
      image: "see-n-say.png",
      alternatives: ["See n Say", "See and Say"],
    },
    {
      name: "Lite Brite",
      image: "lite-brite.png",
      alternatives: ["Lite-Brite", "Light Brite"],
    },
    {
      name: "Stretch Armstrong",
      image: "stretch-armstrong.png",
      alternatives: [],
    },
    {
      name: "Jack in the Box",
      image: "jack-in-the-box.png",
      alternatives: ["Jack-in-the-Box"],
    },
    {
      name: "Backgammon",
      image: "backgammon.png",
      alternatives: [],
    },
    {
      name: "Don’t Break the Ice",
      image: "dont-break-the-ice.png",
      alternatives: ["Dont Break the Ice"],
    },
    {
      name: "Barbie’s Dream House",
      image: "barbies-dream-house.png",
      alternatives: [
        "Barbies Dream House",
        "Barbie Dreamhouse",
        "Barbie Dream House",
      ],
    },
    {
      name: "Spirograph",
      image: "spirograph.png",
      alternatives: [],
    },
    {
      name: "Toy Soldier",
      image: "toy-soldier.png",
      alternatives: [
        "Little Green Army Men",
        "Toy Soldiers",
        "Green Army Men",
        "Army Men",
      ],
    },
    {
      name: "Sno Cone Machine",
      image: "sno-cone-machine.png",
      alternatives: [
        "Snow Cone Machine",
        "Sno-Cone Machine",
        "Snowcone Machine",
      ],
    },
    {
      name: "Fisher Price Little People",
      image: "fisher-price-little-people.png",
      alternatives: [
        "Main Street",
        "Fisher-Price Little People",
        "Little People",
      ],
    },
    {
      name: "Corn Popper",
      image: "corn-popper.png",
      alternatives: ["Fisher-Price Corn Popper", "Fisher Price Corn Popper"],
    },
    {
      name: "Weebles",
      image: "weebles.png",
      alternatives: ["Weeble"],
    },
    {
      name: "Electric Football",
      image: "electric-football.png",
      alternatives: ["Vibrating Football"],
    },
  ],
};

const GAXmasItsColdOutsideCategory: CategoryMetadata = {
  name: "GA Christmas Its Cold Outside",
  folder: "ga-xmas-its-cold-outside",
  examples: [
    {
      name: "Snow",
      image: "snow.png",
      alternatives: ["Snowflake", "Snowflakes", "Snowfall"],
    },
    {
      name: "Popcorn",
      image: "popcorn.png",
      alternatives: [],
    },
    {
      name: "Gloves",
      image: "gloves.png",
      alternatives: ["Glove", "Winter Gloves"],
    },
    {
      name: "Fireplace",
      image: "fireplace.png",
      alternatives: ["Hearth", "Fire"],
    },
    {
      name: "Snowman",
      image: "snowman.png",
      alternatives: ["Frosty", "Snowmen"],
    },
    {
      name: "Firewood",
      image: "firewood.png",
      alternatives: ["Logs", "Wood", "Fire Wood", "Kindling"],
    },
    {
      name: "Beanie",
      image: "beanie.png",
      alternatives: [
        "Hat",
        "Winter Hat",
        "Knit Hat",
        "Toque",
        "Stocking Cap",
        "Skull Cap",
      ],
    },
    {
      name: "Ice Skates",
      image: "ice-skates.png",
      alternatives: ["Skates", "Ice Skate"],
    },
    {
      name: "Icicles",
      image: "icicles.png",
      alternatives: ["Icicle"],
    },
    {
      name: "Snowball",
      image: "snowball.png",
      alternatives: ["Snow Ball", "Snowballs"],
    },
    {
      name: "Sweater",
      image: "sweater.png",
      alternatives: ["Jumper", "Pullover", "Knit Sweater", "Cardigan"],
    },
    {
      name: "Snow Angels",
      image: "snow-angels.png",
      alternatives: ["Snow Angel"],
    },
    {
      name: "Hot Tub",
      image: "hot-tub.png",
      alternatives: ["Jacuzzi", "Spa", "Whirlpool"],
    },
    {
      name: "Snow Fort",
      image: "snow-fort.png",
      alternatives: ["Igloo", "Snow Castle", "Snow Wall"],
    },
    {
      name: "Chili",
      image: "chili.png",
      alternatives: ["Chilli", "Bowl of Chili"],
    },
    {
      name: "Snow Shoes",
      image: "snow-shoes.png",
      alternatives: ["Snowshoes", "Snowshoe", "Snow Shoe"],
    },
    {
      name: "Snow Sled",
      image: "snow-sled.png",
      alternatives: ["Sled", "Toboggan", "Saucer", "Snow Tube"],
    },
    {
      name: "Electric Blanket",
      image: "electric-blanket.png",
      alternatives: ["Heated Blanket", "Blanket", "Throw Blanket"],
    },
    {
      name: "Ice Fishing",
      image: "ice-fishing.png",
      alternatives: ["Ice Fish"],
    },
    {
      name: "Ski Goggles",
      image: "ski-goggles.png",
      alternatives: ["Goggles", "Snow Goggles", "Snowboard Goggles"],
    },
    {
      name: "Boots",
      image: "boots.png",
      alternatives: ["Boot", "Winter Boots", "Snow Boots"],
    },
    {
      name: "Hoodie",
      image: "hoodie.png",
      alternatives: ["Sweatshirt", "Hooded Sweatshirt", "Pullover"],
    },
    {
      name: "Snow Mobile",
      image: "snow-mobile.png",
      alternatives: [
        "Snowmobile",
        "Machine",
        "Snow Machine",
        "Ski-Doo",
        "Sled",
      ],
    },
    {
      name: "Neck Gaiter",
      image: "neck-gaiter.png",
      alternatives: [
        "Warmer",
        "Neck Warmer",
        "Gaiter",
        "Buff",
        "Snood",
        "Scarf",
      ],
    },
    {
      name: "Matches",
      image: "matches.png",
      alternatives: [
        "Match",
        "Matchbook",
        "Matchbox",
        "Matchstick",
        "Matchsticks",
      ],
    },
    {
      name: "Earmuffs",
      image: "earmuffs.png",
      alternatives: ["Ear Muffs", "Ear Warmers"],
    },
    {
      name: "Dog Sledding",
      image: "dog-sledding.png",
      alternatives: ["Dog Sled", "Mushing", "Sled Dogs"],
    },
    {
      name: "Glacier",
      image: "glacier.png",
      alternatives: ["Iceberg", "Ice Sheet"],
    },
    {
      name: "Furnace",
      image: "furnace.png",
      alternatives: ["Heater", "Boiler", "HVAC"],
    },
    {
      name: "Hot chocolate",
      image: "hot-chocolate.png",
      alternatives: ["Hot Cocoa", "Cocoa"],
    },
    {
      name: "Thermostat",
      image: "thermostat.png",
      alternatives: ["Temperature Control"],
    },
    {
      name: "Mittens",
      image: "mittens.png",
      alternatives: ["Mitten"],
    },
    {
      name: "Northern Lights",
      image: "northern-lights.png",
      alternatives: ["Aurora Borealis", "Aurora"],
    },
    {
      name: "Snow Storm",
      image: "snow-storm.png",
      alternatives: ["Snowstorm", "Blizzard", "Whiteout"],
    },
    {
      name: "Snow Sleigh",
      image: "snow-sleigh.png",
      alternatives: ["Sleigh", "Santa Sleigh", "Horse Sleigh"],
    },
    {
      name: "Luge",
      image: "luge.png",
      alternatives: ["Bobsled", "Skeleton", "Bobsleigh"],
    },
    {
      name: "Ice Climbing",
      image: "ice-climbing.png",
      alternatives: ["Ice Climber"],
    },
    {
      name: "Sauna",
      image: "sauna.png",
      alternatives: ["Steam Room"],
    },
    {
      name: "Ice Sculpture",
      image: "ice-sculpture.png",
      alternatives: ["Ice Carving", "Ice Statue"],
    },
    {
      name: "Hot Water Heater",
      image: "hot-water-heater.png",
      alternatives: ["Water Heater", "Hot Water Tank", "Water Tank", "Boiler"],
    },
  ],
};

const GAXmasMatthewLukeCategory: CategoryMetadata = {
  name: "GA Christmas Matthew Luke",
  folder: "ga-xmas-matthew-luke",
  examples: [
    {
      name: "Jesus",
      text: "His name was called ____",
      alternatives: [],
    },
    {
      name: "God",
      text: "Shall be called the Son of _____",
      alternatives: [],
    },
    {
      name: "Ghost",
      text: "She was found with child of the Holy _____",
      alternatives: [],
    },
    {
      name: "Mary",
      text: "And the virgin’s name was _____",
      alternatives: [],
    },
    {
      name: "Men",
      text: "Good will toward _____",
      alternatives: [],
    },
    {
      name: "Virgin",
      text: "Behold, a _____ shall be with child",
      alternatives: [],
    },
    {
      name: "Clothes",
      text: "And wrapped him in swaddling _____",
      alternatives: [],
    },
    {
      name: "Bethlehem",
      text: "Now when Jesus was born in _____",
      alternatives: [],
    },
    {
      name: "Manger",
      text: "And laid him in a _____",
      alternatives: [],
    },
    {
      name: "Inn",
      text: "There was no room for them in the _____",
      alternatives: [],
    },
    {
      name: "Shepherds",
      text: "_____ abiding in the field",
      alternatives: [],
    },
    {
      name: "Flock",
      text: "Keeping watch over their _____ by night",
      alternatives: [],
    },
    {
      name: "Fear",
      text: "The angel said unto them, _____ not",
      alternatives: [],
    },
    {
      name: "Tidings",
      text: "I bring you good ____ of great joy",
      alternatives: [],
    },
    {
      name: "Glory",
      text: "_____ to God in the highest",
      alternatives: [],
    },
    {
      name: "Earth",
      text: "And on _____ peace",
      alternatives: [],
    },
    {
      name: "Christ",
      text: "Now the birth of Jesus _____",
      alternatives: [],
    },
    {
      name: "Men",
      text: "Behold there came wise _____",
      alternatives: [],
    },
    {
      name: "King",
      text: "Where is he that is born _____ of the Jews?",
      alternatives: [],
    },
    {
      name: "Myrrh",
      text: "They presented unto him gold, frankincense, and _____",
      alternatives: [],
    },
    {
      name: "Joseph",
      text: "Mary was espoused to _____",
      alternatives: [],
    },
    {
      name: "Joy",
      text: "They rejoiced with exceeding great _____",
      alternatives: [],
    },
    {
      name: "Egypt",
      text: "Take the young child and flee into _____",
      alternatives: [],
    },
    {
      name: "East",
      text: "Wise men from the _____",
      alternatives: [],
    },
    {
      name: "Saviour",
      text: "For unto you is born a _____ which is Christ the Lord",
      alternatives: [],
    },
    {
      name: "feast",
      text: "The _____ of the Passover",
      alternatives: [],
    },
    {
      name: "Eyes",
      text: "For mine _____ have seen thy salvation",
      alternatives: [],
    },
    {
      name: "Caesar",
      text: "A decree from _____ Augustus",
      alternatives: [],
    },
    {
      name: "Sins",
      text: "He shall save his people from their _____",
      alternatives: [],
    },
    {
      name: "Son",
      text: "Brought forth her firstborn _____",
      alternatives: [],
    },
    {
      name: "Heart",
      text: "Mary pondered them in her _____",
      alternatives: [],
    },
    {
      name: "Star",
      text: "We have seen his _____ in the east",
      alternatives: [],
    },
    {
      name: "Name",
      text: "They shall call his _____ Emmanuel",
      alternatives: [],
    },
    {
      name: "Together",
      text: "Before they came _____ she was found with child",
      alternatives: [],
    },
    {
      name: "Turtledoves",
      text: "A pair of _____ or two young pigeons",
      alternatives: [],
    },
    {
      name: "Tender",
      text: "Through the ____ mercy of our God",
      alternatives: [],
    },
    {
      name: "8th",
      text: "On the ____ day they came to circumcise the child",
      alternatives: [],
    },
    {
      name: "Destroy",
      text: "Herod will seek to _____ him",
      alternatives: [],
    },
    {
      name: "City",
      text: "And Joseph went unto the _____ of David",
      alternatives: [],
    },
    {
      name: "Wife",
      text: "Fear not to take unto thee Mary thy _____",
      alternatives: [],
    },
  ],
};

const GAXmasTwasTheNightCategory: CategoryMetadata = {
  name: "GA Christmas Twas the Night",
  folder: "ga-xmas-twas-the-night",
  examples: [
    {
      name: "Before",
      text: "Twas the night ____ Christmas",
      alternatives: [],
    },
    {
      name: "House",
      text: "When all through the ____",
      alternatives: [],
    },
    {
      name: "Creature",
      text: "Not a ____ was stirring",
      alternatives: [],
    },
    {
      name: "Mouse",
      text: "Not even a ____",
      alternatives: [],
    },
    {
      name: "Stockings",
      text: "The ____ were hung",
      alternatives: [],
    },
    {
      name: "Care",
      text: "By the chimney with _____",
      alternatives: [],
    },
    {
      name: "Children",
      text: "The ____ were nestled",
      alternatives: [],
    },
    {
      name: "snug",
      text: "All _____ in their beds",
      alternatives: [],
    },
    {
      name: "Danced",
      text: "Visions of sugarplums _____ in their heads",
      alternatives: [],
    },
    {
      name: "Mamma",
      text: "And ____ in her ‘kerchief",
      alternatives: [],
    },
    {
      name: "Cap",
      text: "And I in my ____",
      alternatives: [],
    },
    {
      name: "Winter’s",
      text: "Settled our brain’s for a long ______ nap",
      alternatives: ["winter"],
    },
    {
      name: "Lawn",
      text: "When out on the ____",
      alternatives: [],
    },
    {
      name: "Clatter",
      text: "There arose such a ____",
      alternatives: [],
    },
    {
      name: "Bed",
      text: "I sprang from my ____",
      alternatives: [],
    },
    {
      name: "Sleigh",
      text: "A miniature ____ and eight tiny reindeer",
      alternatives: [],
    },
    {
      name: "Nick",
      text: "He must be St. ____",
      alternatives: [],
    },
    {
      name: "Dancer",
      text: "Now Dasher! Now ____!",
      alternatives: [],
    },
    {
      name: "Cupid",
      text: "On Comet! On ____!",
      alternatives: [],
    },
    {
      name: "Away",
      text: "Now dash ____, dash ____, dash ____ all",
      alternatives: [],
    },
    {
      name: "Toys",
      text: "With a sleigh full of _____",
      alternatives: [],
    },
    {
      name: "Roof",
      text: "In a twinkling I heard on the ____",
      alternatives: [],
    },
    {
      name: "Chimney",
      text: "Down the ____ St. Nicholas came",
      alternatives: [],
    },
    {
      name: "fur",
      text: "Dressed in ___ from his head to his foot",
      alternatives: [],
    },
    {
      name: "Ashes",
      text: "Clothes tarnished with ____ and soot",
      alternatives: [],
    },
    {
      name: "Nose",
      text: "His ____ like a cherry",
      alternatives: [],
    },
    {
      name: "Beard",
      text: "____ on his chin was as white as the snow",
      alternatives: [],
    },
    {
      name: "Round",
      text: "A little ____ belly",
      alternatives: [],
    },
    {
      name: "Jolly",
      text: "A right _____ old elf",
      alternatives: [],
    },
    {
      name: "Eye",
      text: "A wink of his _____",
      alternatives: [],
    },
    {
      name: "Word",
      text: "He spoke not a _____",
      alternatives: [],
    },
    {
      name: "Work",
      text: "But went straight to his _____",
      alternatives: [],
    },
    {
      name: "Filled",
      text: "And _____ all the stockings",
      alternatives: [],
    },
    {
      name: "Finger",
      text: "And laying his _____ aside of his nose",
      alternatives: [],
    },
    {
      name: "Rose",
      text: "Up the chimney he _____",
      alternatives: [],
    },
    {
      name: "Whistle",
      text: "And to his team gave a _____",
      alternatives: [],
    },
    {
      name: "Flew",
      text: "And away they all _____",
      alternatives: [],
    },
    {
      name: "Exclaim",
      text: "But I heard him _____ ere he drove out sight",
      alternatives: [],
    },
    {
      name: "Happy",
      text: "_____ Christmas to all",
      alternatives: [],
    },
    {
      name: "Night",
      text: "And to all a good _____",
      alternatives: [],
    },
  ],
};

export const CATEGORY_METADATA: Record<Category, CategoryMetadata> = {
  "GA Christmas Albums": GAXmasAlbumsCategory,
  "GA Christmas Candies": GAXmasCandiesCategory,
  "GA Christmas Cities": GAXmasCitiesCategory,
  "GA Christmas Gifts": GAXmasGiftsCategory,
  "GA Christmas Movies": GAXmasMoviesCategory,
  "GA Christmas Song Lyrics": GAXmasSongLyricsCategory,
  "GA Christmas TV Shows": GAXmasTVShowsCategory,
  "GA Christmas Classic Toys": GAXmasClassicToysCategory,
  "GA Christmas Its Cold Outside": GAXmasItsColdOutsideCategory,
  "GA Christmas Matthew Luke": GAXmasMatthewLukeCategory,
  "GA Christmas Twas the Night": GAXmasTwasTheNightCategory,
};
