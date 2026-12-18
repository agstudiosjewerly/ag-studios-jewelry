
/*
  YOUR PRODUCT CATALOGUE
  Add one object for each piece.
  Keep each id unique.
*/
const products = [
  {
    id: "loopsearrings",
    name: "Loop Earrings",
    category: "Earrings",
    price: "$40.00",
    material: "Sterling silver",
    status: "Available",
    condition: "Vintage condition; please see photographs.",
    dimensions: "3cm long",
    description: "Sterling Silver Loop Earrings",
    images: ["assets/products/LoopsEarrings.JPG"]
  },

    {
    id: "BeadedTasselEarrings",
    name: "Beaded Tassel Drop Earrings",
    category: "Earrings",
    price: "$45.00",
    material: "Sterling silver",
    status: "Available",
    condition: "Vintage condition; please see photographs.",
    description: "Long drop earrings with cascading fine chains finished with small polished beads, on hook wires.",
    images: ["assets/products/BeadedTasselEarrings.JPG"]
  },
  {
    id: "SculptedHoopEarrings",
    name: "Sculpted Curved Hoop Earrings - SOLD",
    category: "Earrings",
    price: "$65.00",
    material: "Sterling silver",
    status: "Sold",
    condition: "Vintage condition; please see photographs.",
    description: "Bold, polished curved hoops with a fluid sculpted design and post fittings.",
    images: ["assets/products/SculptedHoopEarrings.JPG"]
  },
  {
    id: "EngravedOvalEarrings",
    name: "Engraved Oval Earrings",
    category: "Earrings",
    price: "$65.00",
    material: "Sterling silver",
    status: "Available",
    condition: "Vintage condition; please see photographs.",
    description: "Domed oval earrings decorated with engraved scrollwork.",
    images: ["assets/products/EngravedOvalEarrings.JPG"]
  },
  {
    id: "TripleCircleEarrings",
    name: "Triple Circle Drop Earrings",
    category: "Earrings",
    price: "$40.00",
    material: "Sterling silver",
    status: "Available",
    condition: "Vintage condition; please see photographs.",
    description: "Drop earrings with three linked textured circles and post backs.",
    images: ["assets/products/TripleCircleEarrings.JPG"]
  },
  {
    id: "purplependant",
    name: "Amethyst Pendant",
    category: "Pendants",
    price: "$35.00",
    material: "Sterling silver",
    status: "Available",
    condition: "Vintage condition; please see photographs.",
    dimensions: "Add chain length / measurements",
    description: "Amethyst Teardrop Pendant",
    images: ["assets/products/PurplePendant.JPG"]
  },
  {
    id: "HeartLocket",
    name: "Vintage Heart Locket - SOLD",
    category: "Pendants",
    price: "$60.00",
    material: "Sterling silver",
    status: "Sold",
    condition: "Vintage condition; please see photographs.",
    description: "Vintage Heart Locket",
    images: ["assets/products/HeartLocket.JPG"]
  },
  {
    id: "example-earrings",
    name: "Three Looped Earrings - SOLD",
    category: "Earrings",
    price: "$30.00",
    material: "Sterling silver",
    status: "Sold",
    condition: "Vintage condition; please see photographs.",
    dimensions: "Add measurements",
    description: "Add a short description of this piece, its details and character.",
    images: ["assets/products/Earrings1.JPG"]
  },
  {
    id: "SwirlShellPendant",
    name: "Swirl Shell Pendant - SOLD",
    category: "Pendants",
    price: "$45.00",
    material: "Sterling silver",
    status: "Available",
    condition: "Vintage condition; please see photographs.",
    description: "Marquise-shaped pendant with a cream shell-like inlay and silver swirl details.",
    images: ["assets/products/IMG_3950.jpg"]
  },
  {
    id: "OvalReddishBrownPendant",
    name: "Oval Reddish-Brown Stone Pendant",
    category: "Pendants",
    price: "$45.00",
    material: "Sterling silver",
    status: "Available",
    condition: "Vintage condition; please see photographs.",
    description: "Oval reddish-brown cabochon stone in a rope-textured silver-tone setting.",
    images: ["assets/products/IMG_3951.jpg"]
  },
  {
    id: "PetiteDarkBrownPendant",
    name: "Petite Dark Brown Stone Pendant",
    category: "Pendants",
    price: "$30.00",
    material: "Sterling silver",
    status: "Available",
    condition: "Vintage condition; please see photographs.",
    description: "Small oval dark brown stone with beaded accents at the top.",
    images: ["assets/products/IMG_3952.jpg"]
  },
  {
    id: "PurpleTeardropPendant",
    name: "Purple Teardrop Pendant",
    category: "Pendants",
    price: "$35.00",
    material: "Sterling silver",
    status: "Available",
    condition: "Vintage condition; please see photographs.",
    description: "Faceted purple teardrop stone in a smooth bezel setting.",
    images: ["assets/products/IMG_3953.jpg"]
  },
  {
    id: "BlueTeardropPendant",
    name: "Deep Blue Teardrop Pendant",
    category: "Pendants",
    price: "$35.00",
    material: "Sterling silver",
    status: "Available",
    condition: "Vintage condition; please see photographs.",
    description: "Faceted deep blue teardrop stone in a polished bezel setting.",
    images: ["assets/products/IMG_3954.jpg"]
  },
  {
    id: "BlackCushionPendant",
    name: "Black Cushion Stone Pendant",
    category: "Pendants",
    price: "$40.00",
    material: "Sterling silver",
    status: "Available",
    condition: "Vintage condition; please see photographs.",
    description: "Cushion-shaped black stone framed in a textured silver-tone setting.",
    images: ["assets/products/IMG_3955.jpg"]
  },
  {
    id: "LargeBlackOvalPendant",
    name: "Large Onyx Pendant",
    category: "Pendants",
    price: "$40.00",
    material: "Sterling silver",
    status: "Available",
    condition: "Vintage condition; please see photographs.",
    description: "Large polished black oval cabochon in a simple bezel setting.",
    images: ["assets/products/IMG_3956.jpg"]
  },
  {
    id: "LilacRoundPendant",
    name: "Round Amethyst Pendant",
    category: "Pendants",
    price: "$35.00",
    material: "Sterling silver",
    status: "Available",
    condition: "Vintage condition; please see photographs.",
    description: "Round faceted amethyst stone in a simple bezel setting.",
    images: ["assets/products/IMG_3957.jpg"]
  },
  {
    id: "PetiteDarkOvalPendant",
    name: "Petite Dark Oval Pendant",
    category: "Pendants",
    price: "$30.00",
    material: "Sterling silver",
    status: "Available",
    condition: "Vintage condition; please see photographs.",
    description: "Small dark oval cabochon in a textured frame with a ridged bail.",
    images: ["assets/products/IMG_3958.jpg"]
  },
  {
    id: "PurpleTwoStonePendant",
    name: "Purple Two-Stone Pendant",
    category: "Pendants",
    price: "$35.00",
    material: "Sterling silver",
    status: "Available",
    condition: "Vintage condition; please see photographs.",
    description: "Faceted purple oval stone.",
    images: ["assets/products/IMG_3959.jpg"]
  },
  {
    id: "PalePinkSquarePendant",
    name: "Pale Rose Quartz Pendant",
    category: "Pendants",
    price: "$35.00",
    material: "Sterling silver",
    status: "Available",
    condition: "Vintage condition; please see photographs.",
    description: "Soft pale pink cushion-shaped cabochon in a slim bezel setting.",
    images: ["assets/products/IMG_3960.jpg"]
  },
  {
    id: "PaleBlueRectanglePendant",
    name: "Moonstone Pendant",
    category: "Pendants",
    price: "$30.00",
    material: "Sterling silver",
    status: "Available",
    condition: "Vintage condition; please see photographs.",
    description: "Petite rectangular moonstone",
    images: ["assets/products/IMG_3961.jpg"]
  },
  {
    id: "WovenChainBracelet",
    name: "Woven Chain Bracelet",
    category: "Bracelets",
    price: "$120.00",
    material: "Sterling silver",
    status: "Available",
    condition: "Vintage condition; please see photographs.",
    description: "Woven herringbone-pattern chain with a detailed bar clasp.",
    images: ["assets/products/IMG_3962.jpg"]
  },
  {
    id: "MultiRingLinkBracelet",
    name: "Multi-Ring Link Bracelet",
    category: "Bracelets",
    price: "$85.00",
    material: "Sterling silver",
    status: "Available",
    condition: "Vintage condition; please see photographs.",
    description: "Wide bracelet made of layered interlocking round links.",
    images: ["assets/products/IMG_3963.jpg"]
  },
  {
    id: "WideMeshBracelet",
    name: "Wide Mesh Bracelet",
    category: "Bracelets",
    price: "$75.00",
    material: "Sterling silver",
    status: "Available",
    condition: "Vintage condition; please see photographs.",
    description: "Wide, flexible-looking mesh design.",
    images: ["assets/products/IMG_3964.jpg"]
  },
  {
    id: "WaveLinkBracelet",
    name: "Wave Link Bracelet - SOLD",
    category: "Bracelets",
    price: "$45.00",
    material: "Sterling silver",
    status: "Sold",
    condition: "Vintage condition; please see photographs.",
    description: "Delicate wavy bar links with small round accents and a lobster clasp.",
    images: ["assets/products/IMG_3965.jpg"]
  },
  {
    id: "FlatChainBracelet",
    name: "Flat Chain Bracelet - SOLD",
    category: "Bracelets",
    price: "$40.00",
    material: "Sterling silver",
    status: "Sold",
    condition: "Vintage condition; please see photographs.",
    description: "Slim flat chain with a spring ring clasp.",
    images: ["assets/products/IMG_3966.jpg"]
  },
  {
    id: "WavyHoopDropEarrings",
    name: "Wavy Hoop Drop Earrings",
    category: "Earrings",
    price: "Price on request",
    material: "Sterling silver",
    status: "Available",
    condition: "Vintage condition; please see photographs.",
    description: "Open circle drop earrings with flowing wire details and small bright accents.",
    images: ["assets/products/IMG_3967.jpg"]
  },
  {
    id: "LongThreaderEarrings",
    name: "Long Curved Threader Earrings",
    category: "Earrings",
    price: "Price on request",
    material: "Sterling silver",
    status: "Available",
    condition: "Vintage condition; please see photographs.",
    description: "Sleek, elongated curved earrings with a tapered design.",
    images: ["assets/products/IMG_3968.jpg"]
  },
  {
    id: "FivePetalFlowerRing",
    name: "Five-Petal Flower Ring - SOLD",
    category: "Rings",
    price: "$45.00",
    material: "Sterling silver",
    status: "Sold",
    condition: "Vintage condition; please see photographs.",
    description: "Ring with a sculpted five-petal flower and darkened detailing.",
    images: ["assets/products/IMG_3972.JPG"]
  },
  {
    id: "CoilCharmRing",
    name: "Coil Ring with Bead Charms - SOLD",
    category: "Rings",
    price: "$40.00",
    material: "Sterling silver",
    status: "Sold",
    condition: "Vintage condition; please see photographs.",
    description: "Wide coiled band with small dangling bead charms.",
    images: ["assets/products/IMG_3973.JPG"]
  },
  {
    id: "RidgedSquareRing",
    name: "Ridged Square Ring - SOLD",
    category: "Rings",
    price: "$65.00",
    material: "Sterling silver",
    status: "Sold",
    condition: "Vintage condition; please see photographs.",
    description: "Bold, wide square-shaped band with three raised ridges.",
    images: ["assets/products/IMG_3974.JPG"]
  },
  {
    id: "LayeredCrossoverRing",
    name: "Layered Crossover Ring - SOLD",
    category: "Rings",
    price: "$45.00",
    material: "Sterling silver",
    status: "Sold",
    condition: "Vintage condition; please see photographs.",
    description: "Domed band of overlapping, crisscrossing strands.",
    images: ["assets/products/IMG_3975.JPG"]
  },
  {
    id: "SculptedStarRing",
    name: "Sculpted Star Ring - SOLD",
    category: "Rings",
    price: "$40.00",
    material: "Sterling silver",
    status: "Sold",
    condition: "Vintage condition; please see photographs.",
    description: "Statement ring with a dimensional, pointed star.",
    images: ["assets/products/IMG_3976.JPG"]
  },
  {
    id: "PaleRoundStatementRing",
    name: "Mother of Pearl Ring",
    category: "Rings",
    price: "$70.00",
    material: "Sterling silver",
    status: "Available",
    condition: "Vintage condition; please see photographs.",
    description: "Large round pale cream-pink centre with a soft lustre in a smooth bezel setting.",
    images: ["assets/products/IMG_3977.JPG"]
  },
  {
    id: "BlueStoneRing",
    name: "Iodite Ring",
    category: "Rings",
    price: "$40.00",
    material: "Sterling silver",
    status: "Available",
    condition: "Vintage condition; please see photographs.",
    description: "Faceted blue oval stone with slotted detailing on the shoulders.",
    images: ["assets/products/IMG_3978.JPG"]
  },
  {
    id: "BallCharmRing",
    name: "Ball Charm Ring",
    category: "Rings",
    price: "$40.00",
    material: "Sterling silver",
    status: "Available",
    condition: "Vintage condition; please see photographs.",
    description: "Slim band with a cluster of four polished dangling balls.",
    images: ["assets/products/IMG_3979.JPG"]
  },
    {
    id: "RoseRing",
    name: "Rose Ring",
    category: "Rings",
    price: "$45.00",
    material: "Sterling silver",
    status: "Available",
    condition: "Vintage condition; please see photographs.",
    description: "Ring featuring a sculpted rose with darkened detailing.",
    images: ["assets/products/IMG_3969.jpg"]
  },
    {
    id: "ring1",
    name: "Onyx Ring",
    category: "Rings",
    price: "$40.00",
    material: "Sterling silver",
    status: "Available",
    condition: "Vintage condition; please see photographs.",
    dimensions: "Size 7.5",
    description: "Vintage onyx diamond silver ring",
    images: ["assets/products/Ring1.JPG"]
  }
  
];
