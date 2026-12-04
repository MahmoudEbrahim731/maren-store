/**
 * data.js — 64-piece Men's Clothing Catalog across 8 dedicated sections
 * (8 products per section: 4 Plain/Solid + 4 Graphic Print),
 * with grouped same-model colorways and multi-angle galleries.
 */
(function (global) {
  'use strict';

  var CATEGORIES = [
    "Sweatshirts",
    "Jackets",
    "Sneakers",
    "Sportswear",
    "Jeans",
    "Sweatpants",
    "T-Shirts",
    "Caps"
];

  var products = [
  {
    "id": "mrn-sw-01",
    "sku": "MRN-SW-01",
    "name": "MAREN Hazey Cloud Hoodies",
    "category": "Sweatshirts",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 66,
    "fabric": "450gsm Heavyweight Loopback Cotton",
    "fit": "Relaxed drop-shoulder boxy cut",
    "care": "Machine wash cold inside out, dry flat",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sweatshirts/mrn-sw-01-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/sweatshirts/mrn-sw-01-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sweatshirts/mrn-sw-01-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/sweatshirts/mrn-sw-01-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c4-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sweatshirts/mrn-sw-01-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/sweatshirts/mrn-sw-01-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sweatshirts/mrn-sw-01-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/sweatshirts/mrn-sw-01-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c4-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sweatshirts/mrn-sw-01-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/sweatshirts/mrn-sw-01-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sweatshirts/mrn-sw-01-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/sweatshirts/mrn-sw-01-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-01-c4-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/sweatshirts/mrn-sw-01-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/sweatshirts/mrn-sw-01-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/sweatshirts/mrn-sw-01-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/sweatshirts/mrn-sw-01-c1-a3.jpg",
    "images": [
      "assets/images/products/sweatshirts/mrn-sw-01-c1.jpg"
    ],
    "description": "MAREN Hazey Cloud Hoodies in Obsidian. Crafted in 450gsm heavyweight loopback cotton with a relaxed drop-shoulder boxy cut (plain / solid).",
    "specs": [
      "450gsm Heavyweight Loopback Cotton",
      "Colorways: Obsidian, Slate, Stone, Signal Crimson",
      "Finish: Plain / Solid \u00b7 Relaxed drop-shoulder boxy cut"
    ]
  },
  {
    "id": "mrn-sw-02",
    "sku": "MRN-SW-02",
    "name": "MAREN Lounge Collection",
    "category": "Sweatshirts",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 58,
    "fabric": "450gsm Heavyweight Loopback Cotton",
    "fit": "Relaxed drop-shoulder boxy cut",
    "care": "Machine wash cold inside out, dry flat",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sweatshirts/mrn-sw-02-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/sweatshirts/mrn-sw-02-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sweatshirts/mrn-sw-02-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/sweatshirts/mrn-sw-02-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c4-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sweatshirts/mrn-sw-02-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/sweatshirts/mrn-sw-02-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sweatshirts/mrn-sw-02-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/sweatshirts/mrn-sw-02-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c4-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sweatshirts/mrn-sw-02-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/sweatshirts/mrn-sw-02-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sweatshirts/mrn-sw-02-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/sweatshirts/mrn-sw-02-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-02-c4-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/sweatshirts/mrn-sw-02-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/sweatshirts/mrn-sw-02-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/sweatshirts/mrn-sw-02-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/sweatshirts/mrn-sw-02-c1-a3.jpg",
    "images": [
      "assets/images/products/sweatshirts/mrn-sw-02-c1.jpg"
    ],
    "description": "MAREN Lounge Collection in Obsidian. Crafted in 450gsm heavyweight loopback cotton with a relaxed drop-shoulder boxy cut (plain / solid).",
    "specs": [
      "450gsm Heavyweight Loopback Cotton",
      "Colorways: Obsidian, Espresso, Stone, Midnight Navy",
      "Finish: Plain / Solid \u00b7 Relaxed drop-shoulder boxy cut"
    ]
  },
  {
    "id": "mrn-sw-03",
    "sku": "MRN-SW-03",
    "name": "MAREN Y2k Collection",
    "category": "Sweatshirts",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 48,
    "fabric": "450gsm Heavyweight Loopback Cotton",
    "fit": "Relaxed drop-shoulder boxy cut",
    "care": "Machine wash cold inside out, dry flat",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sweatshirts/mrn-sw-03-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/sweatshirts/mrn-sw-03-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/sweatshirts/mrn-sw-03-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/sweatshirts/mrn-sw-03-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c4-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sweatshirts/mrn-sw-03-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/sweatshirts/mrn-sw-03-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/sweatshirts/mrn-sw-03-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/sweatshirts/mrn-sw-03-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c4-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sweatshirts/mrn-sw-03-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/sweatshirts/mrn-sw-03-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/sweatshirts/mrn-sw-03-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/sweatshirts/mrn-sw-03-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-03-c4-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/sweatshirts/mrn-sw-03-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/sweatshirts/mrn-sw-03-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/sweatshirts/mrn-sw-03-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/sweatshirts/mrn-sw-03-c1-a3.jpg",
    "images": [
      "assets/images/products/sweatshirts/mrn-sw-03-c1.jpg"
    ],
    "description": "MAREN Y2k Collection in Obsidian. Crafted in 450gsm heavyweight loopback cotton with a relaxed drop-shoulder boxy cut (plain / solid).",
    "specs": [
      "450gsm Heavyweight Loopback Cotton",
      "Colorways: Obsidian, Espresso, Washed Charcoal, Signal Crimson",
      "Finish: Plain / Solid \u00b7 Relaxed drop-shoulder boxy cut"
    ]
  },
  {
    "id": "mrn-sw-04",
    "sku": "MRN-SW-04",
    "name": "MAREN Monarch Zip up Hoodie",
    "category": "Sweatshirts",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 50,
    "fabric": "450gsm Heavyweight Loopback Cotton",
    "fit": "Relaxed drop-shoulder boxy cut",
    "care": "Machine wash cold inside out, dry flat",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sweatshirts/mrn-sw-04-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/sweatshirts/mrn-sw-04-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/sweatshirts/mrn-sw-04-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/sweatshirts/mrn-sw-04-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c4-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sweatshirts/mrn-sw-04-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/sweatshirts/mrn-sw-04-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/sweatshirts/mrn-sw-04-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/sweatshirts/mrn-sw-04-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c4-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sweatshirts/mrn-sw-04-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/sweatshirts/mrn-sw-04-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/sweatshirts/mrn-sw-04-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/sweatshirts/mrn-sw-04-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-04-c4-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/sweatshirts/mrn-sw-04-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/sweatshirts/mrn-sw-04-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/sweatshirts/mrn-sw-04-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/sweatshirts/mrn-sw-04-c1-a3.jpg",
    "images": [
      "assets/images/products/sweatshirts/mrn-sw-04-c1.jpg"
    ],
    "description": "MAREN Monarch Zip up Hoodie in Obsidian. Crafted in 450gsm heavyweight loopback cotton with a relaxed drop-shoulder boxy cut (plain / solid).",
    "specs": [
      "450gsm Heavyweight Loopback Cotton",
      "Colorways: Obsidian, Bone, Forest Olive, Midnight Navy",
      "Finish: Plain / Solid \u00b7 Relaxed drop-shoulder boxy cut"
    ]
  },
  {
    "id": "mrn-sw-05",
    "sku": "MRN-SW-05",
    "name": "MAREN Saint Hoodies",
    "category": "Sweatshirts",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 65,
    "fabric": "450gsm Heavyweight Loopback Cotton",
    "fit": "Relaxed drop-shoulder boxy cut",
    "care": "Machine wash cold inside out, dry flat",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sweatshirts/mrn-sw-05-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/sweatshirts/mrn-sw-05-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sweatshirts/mrn-sw-05-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/sweatshirts/mrn-sw-05-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c4-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sweatshirts/mrn-sw-05-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/sweatshirts/mrn-sw-05-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sweatshirts/mrn-sw-05-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/sweatshirts/mrn-sw-05-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c4-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sweatshirts/mrn-sw-05-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/sweatshirts/mrn-sw-05-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sweatshirts/mrn-sw-05-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/sweatshirts/mrn-sw-05-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-05-c4-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/sweatshirts/mrn-sw-05-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/sweatshirts/mrn-sw-05-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/sweatshirts/mrn-sw-05-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/sweatshirts/mrn-sw-05-c1-a3.jpg",
    "images": [
      "assets/images/products/sweatshirts/mrn-sw-05-c1.jpg"
    ],
    "description": "MAREN Saint Hoodies in Obsidian. Crafted in 450gsm heavyweight loopback cotton with a relaxed drop-shoulder boxy cut (graphic print).",
    "specs": [
      "450gsm Heavyweight Loopback Cotton",
      "Colorways: Obsidian, Slate, Stone, Bone",
      "Finish: Graphic Print \u00b7 Relaxed drop-shoulder boxy cut"
    ]
  },
  {
    "id": "mrn-sw-06",
    "sku": "MRN-SW-06",
    "name": "MAREN Saint Zip Ups",
    "category": "Sweatshirts",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 72,
    "fabric": "450gsm Heavyweight Loopback Cotton",
    "fit": "Relaxed drop-shoulder boxy cut",
    "care": "Machine wash cold inside out, dry flat",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sweatshirts/mrn-sw-06-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/sweatshirts/mrn-sw-06-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sweatshirts/mrn-sw-06-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/sweatshirts/mrn-sw-06-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c4-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sweatshirts/mrn-sw-06-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/sweatshirts/mrn-sw-06-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sweatshirts/mrn-sw-06-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/sweatshirts/mrn-sw-06-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c4-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sweatshirts/mrn-sw-06-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/sweatshirts/mrn-sw-06-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sweatshirts/mrn-sw-06-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/sweatshirts/mrn-sw-06-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-06-c4-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/sweatshirts/mrn-sw-06-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/sweatshirts/mrn-sw-06-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/sweatshirts/mrn-sw-06-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/sweatshirts/mrn-sw-06-c1-a3.jpg",
    "images": [
      "assets/images/products/sweatshirts/mrn-sw-06-c1.jpg"
    ],
    "description": "MAREN Saint Zip Ups in Obsidian. Crafted in 450gsm heavyweight loopback cotton with a relaxed drop-shoulder boxy cut (graphic print).",
    "specs": [
      "450gsm Heavyweight Loopback Cotton",
      "Colorways: Obsidian, Slate, Stone, Bone",
      "Finish: Graphic Print \u00b7 Relaxed drop-shoulder boxy cut"
    ]
  },
  {
    "id": "mrn-sw-07",
    "sku": "MRN-SW-07",
    "name": "MAREN Heavy Basic Crewneck Sweater",
    "category": "Sweatshirts",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 38,
    "fabric": "450gsm Heavyweight Loopback Cotton",
    "fit": "Relaxed drop-shoulder boxy cut",
    "care": "Machine wash cold inside out, dry flat",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/sweatshirts/mrn-sw-07-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-07-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-07-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-07-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sweatshirts/mrn-sw-07-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-07-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-07-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-07-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sweatshirts/mrn-sw-07-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-07-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-07-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-07-c3-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/sweatshirts/mrn-sw-07-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-07-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-07-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-07-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sweatshirts/mrn-sw-07-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-07-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-07-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-07-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sweatshirts/mrn-sw-07-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-07-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-07-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-07-c3-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/sweatshirts/mrn-sw-07-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-07-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-07-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-07-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sweatshirts/mrn-sw-07-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-07-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-07-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-07-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sweatshirts/mrn-sw-07-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-07-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-07-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-07-c3-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/sweatshirts/mrn-sw-07-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/sweatshirts/mrn-sw-07-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/sweatshirts/mrn-sw-07-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/sweatshirts/mrn-sw-07-c1-a3.jpg",
    "images": [
      "assets/images/products/sweatshirts/mrn-sw-07-c1.jpg"
    ],
    "description": "MAREN Heavy Basic Crewneck Sweater in Washed Charcoal. Crafted in 450gsm heavyweight loopback cotton with a relaxed drop-shoulder boxy cut (graphic print).",
    "specs": [
      "450gsm Heavyweight Loopback Cotton",
      "Colorways: Washed Charcoal, Stone, Obsidian",
      "Finish: Graphic Print \u00b7 Relaxed drop-shoulder boxy cut"
    ]
  },
  {
    "id": "mrn-sw-08",
    "sku": "MRN-SW-08",
    "name": "MAREN The Immortal Club Zip Ups",
    "category": "Sweatshirts",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 60,
    "fabric": "450gsm Heavyweight Loopback Cotton",
    "fit": "Relaxed drop-shoulder boxy cut",
    "care": "Machine wash cold inside out, dry flat",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sweatshirts/mrn-sw-08-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-08-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-08-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-08-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sweatshirts/mrn-sw-08-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-08-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-08-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-08-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/sweatshirts/mrn-sw-08-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-08-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-08-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-08-c3-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sweatshirts/mrn-sw-08-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-08-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-08-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-08-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sweatshirts/mrn-sw-08-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-08-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-08-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-08-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/sweatshirts/mrn-sw-08-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-08-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-08-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-08-c3-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sweatshirts/mrn-sw-08-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-08-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-08-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-08-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sweatshirts/mrn-sw-08-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-08-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-08-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-08-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/sweatshirts/mrn-sw-08-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatshirts/mrn-sw-08-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatshirts/mrn-sw-08-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatshirts/mrn-sw-08-c3-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/sweatshirts/mrn-sw-08-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/sweatshirts/mrn-sw-08-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/sweatshirts/mrn-sw-08-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/sweatshirts/mrn-sw-08-c1-a3.jpg",
    "images": [
      "assets/images/products/sweatshirts/mrn-sw-08-c1.jpg"
    ],
    "description": "MAREN The Immortal Club Zip Ups in Obsidian. Crafted in 450gsm heavyweight loopback cotton with a relaxed drop-shoulder boxy cut (graphic print).",
    "specs": [
      "450gsm Heavyweight Loopback Cotton",
      "Colorways: Obsidian, Stone, Midnight Navy",
      "Finish: Graphic Print \u00b7 Relaxed drop-shoulder boxy cut"
    ]
  },
  {
    "id": "mrn-jk-01",
    "sku": "MRN-JK-01",
    "name": "MAREN Venom Track Jackets",
    "category": "Jackets",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 62,
    "fabric": "14oz Heavyweight Cotton Canvas & Technical Nylon",
    "fit": "Structured relaxed outerwear block",
    "care": "Dry clean or spot clean cold",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/jackets/mrn-jk-01-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-01-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-01-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-01-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/jackets/mrn-jk-01-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-01-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-01-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-01-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/jackets/mrn-jk-01-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-01-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-01-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-01-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/jackets/mrn-jk-01-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-01-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-01-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-01-c4-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/jackets/mrn-jk-01-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-01-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-01-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-01-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/jackets/mrn-jk-01-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-01-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-01-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-01-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/jackets/mrn-jk-01-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-01-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-01-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-01-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/jackets/mrn-jk-01-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-01-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-01-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-01-c4-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/jackets/mrn-jk-01-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-01-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-01-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-01-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/jackets/mrn-jk-01-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-01-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-01-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-01-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/jackets/mrn-jk-01-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-01-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-01-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-01-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/jackets/mrn-jk-01-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-01-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-01-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-01-c4-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/jackets/mrn-jk-01-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/jackets/mrn-jk-01-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/jackets/mrn-jk-01-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/jackets/mrn-jk-01-c1-a3.jpg",
    "images": [
      "assets/images/products/jackets/mrn-jk-01-c1.jpg"
    ],
    "description": "MAREN Venom Track Jackets in Obsidian. Crafted in 14oz heavyweight cotton canvas & technical nylon with a structured relaxed outerwear block (plain / solid).",
    "specs": [
      "14oz Heavyweight Cotton Canvas & Technical Nylon",
      "Colorways: Obsidian, Slate, Stone, Signal Crimson",
      "Finish: Plain / Solid \u00b7 Structured relaxed outerwear block"
    ]
  },
  {
    "id": "mrn-jk-02",
    "sku": "MRN-JK-02",
    "name": "MAREN Euro Street Puffer Jackets",
    "category": "Jackets",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 100,
    "fabric": "14oz Heavyweight Cotton Canvas & Technical Nylon",
    "fit": "Structured relaxed outerwear block",
    "care": "Dry clean or spot clean cold",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/jackets/mrn-jk-02-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-02-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-02-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-02-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/jackets/mrn-jk-02-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-02-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-02-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-02-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/jackets/mrn-jk-02-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-02-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-02-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-02-c3-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/jackets/mrn-jk-02-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-02-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-02-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-02-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/jackets/mrn-jk-02-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-02-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-02-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-02-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/jackets/mrn-jk-02-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-02-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-02-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-02-c3-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/jackets/mrn-jk-02-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-02-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-02-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-02-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/jackets/mrn-jk-02-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-02-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-02-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-02-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/jackets/mrn-jk-02-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-02-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-02-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-02-c3-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/jackets/mrn-jk-02-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/jackets/mrn-jk-02-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/jackets/mrn-jk-02-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/jackets/mrn-jk-02-c1-a3.jpg",
    "images": [
      "assets/images/products/jackets/mrn-jk-02-c1.jpg"
    ],
    "description": "MAREN Euro Street Puffer Jackets in Obsidian. Crafted in 14oz heavyweight cotton canvas & technical nylon with a structured relaxed outerwear block (plain / solid).",
    "specs": [
      "14oz Heavyweight Cotton Canvas & Technical Nylon",
      "Colorways: Obsidian, Forest Olive, Signal Crimson",
      "Finish: Plain / Solid \u00b7 Structured relaxed outerwear block"
    ]
  },
  {
    "id": "mrn-jk-03",
    "sku": "MRN-JK-03",
    "name": "MAREN Hooded Work Jacket",
    "category": "Jackets",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 116,
    "fabric": "14oz Heavyweight Cotton Canvas & Technical Nylon",
    "fit": "Structured relaxed outerwear block",
    "care": "Dry clean or spot clean cold",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/jackets/mrn-jk-03-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-03-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-03-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-03-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/jackets/mrn-jk-03-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-03-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-03-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-03-c2-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/jackets/mrn-jk-03-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-03-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-03-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-03-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/jackets/mrn-jk-03-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-03-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-03-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-03-c2-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/jackets/mrn-jk-03-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-03-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-03-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-03-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/jackets/mrn-jk-03-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-03-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-03-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-03-c2-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/jackets/mrn-jk-03-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/jackets/mrn-jk-03-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/jackets/mrn-jk-03-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/jackets/mrn-jk-03-c1-a3.jpg",
    "images": [
      "assets/images/products/jackets/mrn-jk-03-c1.jpg"
    ],
    "description": "MAREN Hooded Work Jacket in Forest Olive. Crafted in 14oz heavyweight cotton canvas & technical nylon with a structured relaxed outerwear block (plain / solid).",
    "specs": [
      "14oz Heavyweight Cotton Canvas & Technical Nylon",
      "Colorways: Forest Olive, Bone",
      "Finish: Plain / Solid \u00b7 Structured relaxed outerwear block"
    ]
  },
  {
    "id": "mrn-jk-04",
    "sku": "MRN-JK-04",
    "name": "MAREN Leather Oversized Bomber Jacket",
    "category": "Jackets",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 108,
    "fabric": "14oz Heavyweight Cotton Canvas & Technical Nylon",
    "fit": "Structured relaxed outerwear block",
    "care": "Dry clean or spot clean cold",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/jackets/mrn-jk-04-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-04-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-04-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-04-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/jackets/mrn-jk-04-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-04-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-04-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-04-c2-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/jackets/mrn-jk-04-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-04-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-04-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-04-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/jackets/mrn-jk-04-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-04-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-04-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-04-c2-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/jackets/mrn-jk-04-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-04-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-04-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-04-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/jackets/mrn-jk-04-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-04-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-04-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-04-c2-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/jackets/mrn-jk-04-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/jackets/mrn-jk-04-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/jackets/mrn-jk-04-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/jackets/mrn-jk-04-c1-a3.jpg",
    "images": [
      "assets/images/products/jackets/mrn-jk-04-c1.jpg"
    ],
    "description": "MAREN Leather Oversized Bomber Jacket in Espresso. Crafted in 14oz heavyweight cotton canvas & technical nylon with a structured relaxed outerwear block (plain / solid).",
    "specs": [
      "14oz Heavyweight Cotton Canvas & Technical Nylon",
      "Colorways: Espresso, Obsidian",
      "Finish: Plain / Solid \u00b7 Structured relaxed outerwear block"
    ]
  },
  {
    "id": "mrn-jk-05",
    "sku": "MRN-JK-05",
    "name": "MAREN Plaid Hooded Zip Up Jacket",
    "category": "Jackets",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 88,
    "fabric": "14oz Heavyweight Cotton Canvas & Technical Nylon",
    "fit": "Structured relaxed outerwear block",
    "care": "Dry clean or spot clean cold",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/jackets/mrn-jk-05-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-05-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-05-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-05-c1-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/jackets/mrn-jk-05-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-05-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-05-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-05-c1-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/jackets/mrn-jk-05-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-05-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-05-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-05-c1-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/jackets/mrn-jk-05-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/jackets/mrn-jk-05-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/jackets/mrn-jk-05-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/jackets/mrn-jk-05-c1-a3.jpg",
    "images": [
      "assets/images/products/jackets/mrn-jk-05-c1.jpg"
    ],
    "description": "MAREN Plaid Hooded Zip Up Jacket in Espresso. Crafted in 14oz heavyweight cotton canvas & technical nylon with a structured relaxed outerwear block (graphic print).",
    "specs": [
      "14oz Heavyweight Cotton Canvas & Technical Nylon",
      "Colorways: Espresso",
      "Finish: Graphic Print \u00b7 Structured relaxed outerwear block"
    ]
  },
  {
    "id": "mrn-jk-06",
    "sku": "MRN-JK-06",
    "name": "MAREN Flocked Hooded Zip Up Work Jacket",
    "category": "Jackets",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 128,
    "fabric": "14oz Heavyweight Cotton Canvas & Technical Nylon",
    "fit": "Structured relaxed outerwear block",
    "care": "Dry clean or spot clean cold",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/jackets/mrn-jk-06-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-06-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-06-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-06-c1-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/jackets/mrn-jk-06-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-06-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-06-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-06-c1-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/jackets/mrn-jk-06-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-06-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-06-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-06-c1-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/jackets/mrn-jk-06-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/jackets/mrn-jk-06-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/jackets/mrn-jk-06-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/jackets/mrn-jk-06-c1-a3.jpg",
    "images": [
      "assets/images/products/jackets/mrn-jk-06-c1.jpg"
    ],
    "description": "MAREN Flocked Hooded Zip Up Work Jacket in Forest Olive. Crafted in 14oz heavyweight cotton canvas & technical nylon with a structured relaxed outerwear block (graphic print).",
    "specs": [
      "14oz Heavyweight Cotton Canvas & Technical Nylon",
      "Colorways: Forest Olive",
      "Finish: Graphic Print \u00b7 Structured relaxed outerwear block"
    ]
  },
  {
    "id": "mrn-jk-07",
    "sku": "MRN-JK-07",
    "name": "MAREN Flocked M65 Jacket",
    "category": "Jackets",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 108,
    "fabric": "14oz Heavyweight Cotton Canvas & Technical Nylon",
    "fit": "Structured relaxed outerwear block",
    "care": "Dry clean or spot clean cold",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Sand",
        "hex": "#C8B9A6",
        "image": "assets/images/products/jackets/mrn-jk-07-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-07-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-07-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-07-c1-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Sand",
        "hex": "#C8B9A6",
        "image": "assets/images/products/jackets/mrn-jk-07-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-07-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-07-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-07-c1-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Sand",
        "hex": "#C8B9A6",
        "image": "assets/images/products/jackets/mrn-jk-07-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-07-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-07-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-07-c1-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/jackets/mrn-jk-07-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/jackets/mrn-jk-07-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/jackets/mrn-jk-07-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/jackets/mrn-jk-07-c1-a3.jpg",
    "images": [
      "assets/images/products/jackets/mrn-jk-07-c1.jpg"
    ],
    "description": "MAREN Flocked M65 Jacket in Sand. Crafted in 14oz heavyweight cotton canvas & technical nylon with a structured relaxed outerwear block (graphic print).",
    "specs": [
      "14oz Heavyweight Cotton Canvas & Technical Nylon",
      "Colorways: Sand",
      "Finish: Graphic Print \u00b7 Structured relaxed outerwear block"
    ]
  },
  {
    "id": "mrn-jk-08",
    "sku": "MRN-JK-08",
    "name": "MAREN Skeleton Bomber Jacket",
    "category": "Jackets",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 138,
    "fabric": "14oz Heavyweight Cotton Canvas & Technical Nylon",
    "fit": "Structured relaxed outerwear block",
    "care": "Dry clean or spot clean cold",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/jackets/mrn-jk-08-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-08-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-08-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-08-c1-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/jackets/mrn-jk-08-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-08-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-08-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-08-c1-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/jackets/mrn-jk-08-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jackets/mrn-jk-08-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jackets/mrn-jk-08-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jackets/mrn-jk-08-c1-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/jackets/mrn-jk-08-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/jackets/mrn-jk-08-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/jackets/mrn-jk-08-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/jackets/mrn-jk-08-c1-a3.jpg",
    "images": [
      "assets/images/products/jackets/mrn-jk-08-c1.jpg"
    ],
    "description": "MAREN Skeleton Bomber Jacket in Obsidian. Crafted in 14oz heavyweight cotton canvas & technical nylon with a structured relaxed outerwear block (graphic print).",
    "specs": [
      "14oz Heavyweight Cotton Canvas & Technical Nylon",
      "Colorways: Obsidian",
      "Finish: Graphic Print \u00b7 Structured relaxed outerwear block"
    ]
  },
  {
    "id": "mrn-sn-01",
    "sku": "MRN-SN-01",
    "name": "MAREN The Royale 2.0",
    "category": "Sneakers",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 199,
    "fabric": "Full-Grain Nubuck, Suede & Vulcanized Rubber",
    "fit": "True-to-size European last",
    "care": "Brush suede gently, wipe sole with damp cloth",
    "sizes": [
      "40",
      "41",
      "42",
      "43",
      "44",
      "45"
    ],
    "variants": [
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/sneakers/mrn-sn-01-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-01-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-01-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-01-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Sand",
        "hex": "#C8B9A6",
        "image": "assets/images/products/sneakers/mrn-sn-01-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-01-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-01-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-01-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sneakers/mrn-sn-01-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-01-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-01-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-01-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/sneakers/mrn-sn-01-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-01-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-01-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-01-c4-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/sneakers/mrn-sn-01-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-01-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-01-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-01-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Sand",
        "hex": "#C8B9A6",
        "image": "assets/images/products/sneakers/mrn-sn-01-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-01-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-01-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-01-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sneakers/mrn-sn-01-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-01-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-01-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-01-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/sneakers/mrn-sn-01-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-01-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-01-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-01-c4-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/sneakers/mrn-sn-01-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-01-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-01-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-01-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Sand",
        "hex": "#C8B9A6",
        "image": "assets/images/products/sneakers/mrn-sn-01-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-01-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-01-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-01-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sneakers/mrn-sn-01-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-01-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-01-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-01-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/sneakers/mrn-sn-01-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-01-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-01-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-01-c4-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/sneakers/mrn-sn-01-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/sneakers/mrn-sn-01-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/sneakers/mrn-sn-01-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/sneakers/mrn-sn-01-c1-a3.jpg",
    "images": [
      "assets/images/products/sneakers/mrn-sn-01-c1.jpg"
    ],
    "description": "MAREN The Royale 2.0 in Bone. Crafted in full-grain nubuck, suede & vulcanized rubber with a true-to-size european last (plain / solid).",
    "specs": [
      "Full-Grain Nubuck, Suede & Vulcanized Rubber",
      "Colorways: Bone, Sand, Obsidian, Espresso",
      "Finish: Plain / Solid \u00b7 True-to-size European last"
    ]
  },
  {
    "id": "mrn-sn-02",
    "sku": "MRN-SN-02",
    "name": "MAREN The Kingston",
    "category": "Sneakers",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 199,
    "fabric": "Full-Grain Nubuck, Suede & Vulcanized Rubber",
    "fit": "True-to-size European last",
    "care": "Brush suede gently, wipe sole with damp cloth",
    "sizes": [
      "40",
      "41",
      "42",
      "43",
      "44",
      "45"
    ],
    "variants": [
      {
        "name": "Sand",
        "hex": "#C8B9A6",
        "image": "assets/images/products/sneakers/mrn-sn-02-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-02-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-02-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-02-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/sneakers/mrn-sn-02-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-02-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-02-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-02-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/sneakers/mrn-sn-02-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-02-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-02-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-02-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sneakers/mrn-sn-02-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-02-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-02-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-02-c4-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Sand",
        "hex": "#C8B9A6",
        "image": "assets/images/products/sneakers/mrn-sn-02-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-02-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-02-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-02-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/sneakers/mrn-sn-02-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-02-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-02-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-02-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/sneakers/mrn-sn-02-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-02-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-02-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-02-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sneakers/mrn-sn-02-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-02-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-02-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-02-c4-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Sand",
        "hex": "#C8B9A6",
        "image": "assets/images/products/sneakers/mrn-sn-02-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-02-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-02-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-02-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/sneakers/mrn-sn-02-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-02-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-02-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-02-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/sneakers/mrn-sn-02-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-02-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-02-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-02-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sneakers/mrn-sn-02-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-02-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-02-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-02-c4-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/sneakers/mrn-sn-02-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/sneakers/mrn-sn-02-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/sneakers/mrn-sn-02-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/sneakers/mrn-sn-02-c1-a3.jpg",
    "images": [
      "assets/images/products/sneakers/mrn-sn-02-c1.jpg"
    ],
    "description": "MAREN The Kingston in Sand. Crafted in full-grain nubuck, suede & vulcanized rubber with a true-to-size european last (plain / solid).",
    "specs": [
      "Full-Grain Nubuck, Suede & Vulcanized Rubber",
      "Colorways: Sand, Midnight Navy, Bone, Stone",
      "Finish: Plain / Solid \u00b7 True-to-size European last"
    ]
  },
  {
    "id": "mrn-sn-03",
    "sku": "MRN-SN-03",
    "name": "MAREN Men's Tree Runner NZ",
    "category": "Sneakers",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 120,
    "fabric": "Full-Grain Nubuck, Suede & Vulcanized Rubber",
    "fit": "True-to-size European last",
    "care": "Brush suede gently, wipe sole with damp cloth",
    "sizes": [
      "40",
      "41",
      "42",
      "43",
      "44",
      "45"
    ],
    "variants": [
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/sneakers/mrn-sn-03-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-03-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-03-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-03-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sneakers/mrn-sn-03-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-03-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-03-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-03-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/sneakers/mrn-sn-03-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-03-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-03-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-03-c3-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/sneakers/mrn-sn-03-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-03-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-03-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-03-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sneakers/mrn-sn-03-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-03-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-03-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-03-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/sneakers/mrn-sn-03-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-03-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-03-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-03-c3-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/sneakers/mrn-sn-03-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-03-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-03-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-03-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sneakers/mrn-sn-03-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-03-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-03-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-03-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/sneakers/mrn-sn-03-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-03-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-03-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-03-c3-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/sneakers/mrn-sn-03-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/sneakers/mrn-sn-03-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/sneakers/mrn-sn-03-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/sneakers/mrn-sn-03-c1-a3.jpg",
    "images": [
      "assets/images/products/sneakers/mrn-sn-03-c1.jpg"
    ],
    "description": "MAREN Men's Tree Runner NZ in Bone. Crafted in full-grain nubuck, suede & vulcanized rubber with a true-to-size european last (plain / solid).",
    "specs": [
      "Full-Grain Nubuck, Suede & Vulcanized Rubber",
      "Colorways: Bone, Obsidian, Forest Olive",
      "Finish: Plain / Solid \u00b7 True-to-size European last"
    ]
  },
  {
    "id": "mrn-sn-04",
    "sku": "MRN-SN-04",
    "name": "MAREN Men's Cruiser",
    "category": "Sneakers",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 120,
    "fabric": "Full-Grain Nubuck, Suede & Vulcanized Rubber",
    "fit": "True-to-size European last",
    "care": "Brush suede gently, wipe sole with damp cloth",
    "sizes": [
      "40",
      "41",
      "42",
      "43",
      "44",
      "45"
    ],
    "variants": [
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/sneakers/mrn-sn-04-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-04-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-04-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-04-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Sand",
        "hex": "#C8B9A6",
        "image": "assets/images/products/sneakers/mrn-sn-04-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-04-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-04-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-04-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/sneakers/mrn-sn-04-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-04-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-04-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-04-c3-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/sneakers/mrn-sn-04-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-04-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-04-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-04-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Sand",
        "hex": "#C8B9A6",
        "image": "assets/images/products/sneakers/mrn-sn-04-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-04-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-04-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-04-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/sneakers/mrn-sn-04-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-04-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-04-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-04-c3-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/sneakers/mrn-sn-04-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-04-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-04-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-04-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Sand",
        "hex": "#C8B9A6",
        "image": "assets/images/products/sneakers/mrn-sn-04-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-04-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-04-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-04-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/sneakers/mrn-sn-04-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-04-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-04-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-04-c3-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/sneakers/mrn-sn-04-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/sneakers/mrn-sn-04-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/sneakers/mrn-sn-04-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/sneakers/mrn-sn-04-c1-a3.jpg",
    "images": [
      "assets/images/products/sneakers/mrn-sn-04-c1.jpg"
    ],
    "description": "MAREN Men's Cruiser in Bone. Crafted in full-grain nubuck, suede & vulcanized rubber with a true-to-size european last (plain / solid).",
    "specs": [
      "Full-Grain Nubuck, Suede & Vulcanized Rubber",
      "Colorways: Bone, Sand, Forest Olive",
      "Finish: Plain / Solid \u00b7 True-to-size European last"
    ]
  },
  {
    "id": "mrn-sn-05",
    "sku": "MRN-SN-05",
    "name": "MAREN Men's Varsity",
    "category": "Sneakers",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 72,
    "fabric": "Full-Grain Nubuck, Suede & Vulcanized Rubber",
    "fit": "True-to-size European last",
    "care": "Brush suede gently, wipe sole with damp cloth",
    "sizes": [
      "40",
      "41",
      "42",
      "43",
      "44",
      "45"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sneakers/mrn-sn-05-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-05-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-05-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-05-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/sneakers/mrn-sn-05-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-05-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-05-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-05-c2-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sneakers/mrn-sn-05-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-05-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-05-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-05-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/sneakers/mrn-sn-05-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-05-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-05-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-05-c2-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sneakers/mrn-sn-05-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-05-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-05-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-05-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/sneakers/mrn-sn-05-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-05-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-05-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-05-c2-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/sneakers/mrn-sn-05-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/sneakers/mrn-sn-05-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/sneakers/mrn-sn-05-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/sneakers/mrn-sn-05-c1-a3.jpg",
    "images": [
      "assets/images/products/sneakers/mrn-sn-05-c1.jpg"
    ],
    "description": "MAREN Men's Varsity in Obsidian. Crafted in full-grain nubuck, suede & vulcanized rubber with a true-to-size european last (graphic print).",
    "specs": [
      "Full-Grain Nubuck, Suede & Vulcanized Rubber",
      "Colorways: Obsidian, Bone",
      "Finish: Graphic Print \u00b7 True-to-size European last"
    ]
  },
  {
    "id": "mrn-sn-06",
    "sku": "MRN-SN-06",
    "name": "MAREN Men's Varsity Cruiser",
    "category": "Sneakers",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 115,
    "fabric": "Full-Grain Nubuck, Suede & Vulcanized Rubber",
    "fit": "True-to-size European last",
    "care": "Brush suede gently, wipe sole with damp cloth",
    "sizes": [
      "40",
      "41",
      "42",
      "43",
      "44",
      "45"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sneakers/mrn-sn-06-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-06-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-06-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-06-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/sneakers/mrn-sn-06-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-06-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-06-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-06-c2-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sneakers/mrn-sn-06-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-06-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-06-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-06-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/sneakers/mrn-sn-06-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-06-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-06-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-06-c2-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sneakers/mrn-sn-06-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-06-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-06-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-06-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/sneakers/mrn-sn-06-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-06-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-06-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-06-c2-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/sneakers/mrn-sn-06-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/sneakers/mrn-sn-06-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/sneakers/mrn-sn-06-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/sneakers/mrn-sn-06-c1-a3.jpg",
    "images": [
      "assets/images/products/sneakers/mrn-sn-06-c1.jpg"
    ],
    "description": "MAREN Men's Varsity Cruiser in Obsidian. Crafted in full-grain nubuck, suede & vulcanized rubber with a true-to-size european last (graphic print).",
    "specs": [
      "Full-Grain Nubuck, Suede & Vulcanized Rubber",
      "Colorways: Obsidian, Forest Olive",
      "Finish: Graphic Print \u00b7 True-to-size European last"
    ]
  },
  {
    "id": "mrn-sn-07",
    "sku": "MRN-SN-07",
    "name": "MAREN The Charlie Distressed",
    "category": "Sneakers",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 215,
    "fabric": "Full-Grain Nubuck, Suede & Vulcanized Rubber",
    "fit": "True-to-size European last",
    "care": "Brush suede gently, wipe sole with damp cloth",
    "sizes": [
      "40",
      "41",
      "42",
      "43",
      "44",
      "45"
    ],
    "variants": [
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sneakers/mrn-sn-07-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-07-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-07-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-07-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sneakers/mrn-sn-07-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-07-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-07-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-07-c2-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sneakers/mrn-sn-07-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-07-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-07-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-07-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sneakers/mrn-sn-07-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-07-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-07-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-07-c2-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sneakers/mrn-sn-07-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-07-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-07-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-07-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sneakers/mrn-sn-07-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-07-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-07-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-07-c2-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/sneakers/mrn-sn-07-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/sneakers/mrn-sn-07-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/sneakers/mrn-sn-07-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/sneakers/mrn-sn-07-c1-a3.jpg",
    "images": [
      "assets/images/products/sneakers/mrn-sn-07-c1.jpg"
    ],
    "description": "MAREN The Charlie Distressed in Stone. Crafted in full-grain nubuck, suede & vulcanized rubber with a true-to-size european last (graphic print).",
    "specs": [
      "Full-Grain Nubuck, Suede & Vulcanized Rubber",
      "Colorways: Stone, Obsidian",
      "Finish: Graphic Print \u00b7 True-to-size European last"
    ]
  },
  {
    "id": "mrn-sn-08",
    "sku": "MRN-SN-08",
    "name": "MAREN Men's Cruiser Canvas Slip On",
    "category": "Sneakers",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 110,
    "fabric": "Full-Grain Nubuck, Suede & Vulcanized Rubber",
    "fit": "True-to-size European last",
    "care": "Brush suede gently, wipe sole with damp cloth",
    "sizes": [
      "40",
      "41",
      "42",
      "43",
      "44",
      "45"
    ],
    "variants": [
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/sneakers/mrn-sn-08-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-08-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-08-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-08-c1-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/sneakers/mrn-sn-08-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-08-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-08-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-08-c1-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/sneakers/mrn-sn-08-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sneakers/mrn-sn-08-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sneakers/mrn-sn-08-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sneakers/mrn-sn-08-c1-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/sneakers/mrn-sn-08-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/sneakers/mrn-sn-08-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/sneakers/mrn-sn-08-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/sneakers/mrn-sn-08-c1-a3.jpg",
    "images": [
      "assets/images/products/sneakers/mrn-sn-08-c1.jpg"
    ],
    "description": "MAREN Men's Cruiser Canvas Slip On in Bone. Crafted in full-grain nubuck, suede & vulcanized rubber with a true-to-size european last (graphic print).",
    "specs": [
      "Full-Grain Nubuck, Suede & Vulcanized Rubber",
      "Colorways: Bone",
      "Finish: Graphic Print \u00b7 True-to-size European last"
    ]
  },
  {
    "id": "mrn-sp-01",
    "sku": "MRN-SP-01",
    "name": "MAREN Rocket Rib Tanks",
    "category": "Sportswear",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 30,
    "fabric": "280gsm Four-Way Stretch Technical Interlock",
    "fit": "Athletic tapered articulated fit",
    "care": "Machine wash cold, hang dry",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sportswear/mrn-sp-01-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-01-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-01-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-01-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/sportswear/mrn-sp-01-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-01-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-01-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-01-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/sportswear/mrn-sp-01-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-01-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-01-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-01-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/sportswear/mrn-sp-01-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-01-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-01-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-01-c4-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sportswear/mrn-sp-01-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-01-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-01-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-01-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/sportswear/mrn-sp-01-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-01-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-01-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-01-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/sportswear/mrn-sp-01-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-01-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-01-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-01-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/sportswear/mrn-sp-01-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-01-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-01-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-01-c4-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sportswear/mrn-sp-01-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-01-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-01-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-01-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/sportswear/mrn-sp-01-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-01-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-01-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-01-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/sportswear/mrn-sp-01-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-01-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-01-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-01-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/sportswear/mrn-sp-01-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-01-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-01-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-01-c4-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/sportswear/mrn-sp-01-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/sportswear/mrn-sp-01-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/sportswear/mrn-sp-01-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/sportswear/mrn-sp-01-c1-a3.jpg",
    "images": [
      "assets/images/products/sportswear/mrn-sp-01-c1.jpg"
    ],
    "description": "MAREN Rocket Rib Tanks in Obsidian. Crafted in 280gsm four-way stretch technical interlock with a athletic tapered articulated fit (plain / solid).",
    "specs": [
      "280gsm Four-Way Stretch Technical Interlock",
      "Colorways: Obsidian, Forest Olive, Midnight Navy, Signal Crimson",
      "Finish: Plain / Solid \u00b7 Athletic tapered articulated fit"
    ]
  },
  {
    "id": "mrn-sp-02",
    "sku": "MRN-SP-02",
    "name": "MAREN Foundation Track Pants",
    "category": "Sportswear",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 54,
    "fabric": "280gsm Four-Way Stretch Technical Interlock",
    "fit": "Athletic tapered articulated fit",
    "care": "Machine wash cold, hang dry",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sportswear/mrn-sp-02-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-02-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-02-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-02-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/sportswear/mrn-sp-02-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-02-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-02-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-02-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/sportswear/mrn-sp-02-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-02-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-02-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-02-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/sportswear/mrn-sp-02-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-02-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-02-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-02-c4-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sportswear/mrn-sp-02-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-02-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-02-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-02-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/sportswear/mrn-sp-02-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-02-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-02-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-02-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/sportswear/mrn-sp-02-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-02-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-02-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-02-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/sportswear/mrn-sp-02-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-02-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-02-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-02-c4-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sportswear/mrn-sp-02-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-02-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-02-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-02-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/sportswear/mrn-sp-02-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-02-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-02-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-02-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/sportswear/mrn-sp-02-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-02-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-02-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-02-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/sportswear/mrn-sp-02-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-02-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-02-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-02-c4-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/sportswear/mrn-sp-02-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/sportswear/mrn-sp-02-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/sportswear/mrn-sp-02-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/sportswear/mrn-sp-02-c1-a3.jpg",
    "images": [
      "assets/images/products/sportswear/mrn-sp-02-c1.jpg"
    ],
    "description": "MAREN Foundation Track Pants in Obsidian. Crafted in 280gsm four-way stretch technical interlock with a athletic tapered articulated fit (plain / solid).",
    "specs": [
      "280gsm Four-Way Stretch Technical Interlock",
      "Colorways: Obsidian, Washed Charcoal, Forest Olive, Midnight Navy",
      "Finish: Plain / Solid \u00b7 Athletic tapered articulated fit"
    ]
  },
  {
    "id": "mrn-sp-03",
    "sku": "MRN-SP-03",
    "name": "MAREN Golds Gym Ringer Tees",
    "category": "Sportswear",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 42,
    "fabric": "280gsm Four-Way Stretch Technical Interlock",
    "fit": "Athletic tapered articulated fit",
    "care": "Machine wash cold, hang dry",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sportswear/mrn-sp-03-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-03-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-03-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-03-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/sportswear/mrn-sp-03-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-03-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-03-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-03-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sportswear/mrn-sp-03-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-03-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-03-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-03-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/sportswear/mrn-sp-03-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-03-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-03-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-03-c4-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sportswear/mrn-sp-03-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-03-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-03-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-03-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/sportswear/mrn-sp-03-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-03-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-03-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-03-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sportswear/mrn-sp-03-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-03-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-03-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-03-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/sportswear/mrn-sp-03-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-03-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-03-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-03-c4-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sportswear/mrn-sp-03-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-03-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-03-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-03-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/sportswear/mrn-sp-03-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-03-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-03-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-03-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sportswear/mrn-sp-03-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-03-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-03-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-03-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/sportswear/mrn-sp-03-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-03-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-03-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-03-c4-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/sportswear/mrn-sp-03-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/sportswear/mrn-sp-03-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/sportswear/mrn-sp-03-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/sportswear/mrn-sp-03-c1-a3.jpg",
    "images": [
      "assets/images/products/sportswear/mrn-sp-03-c1.jpg"
    ],
    "description": "MAREN Golds Gym Ringer Tees in Obsidian. Crafted in 280gsm four-way stretch technical interlock with a athletic tapered articulated fit (plain / solid).",
    "specs": [
      "280gsm Four-Way Stretch Technical Interlock",
      "Colorways: Obsidian, Signal Crimson, Stone, Bone",
      "Finish: Plain / Solid \u00b7 Athletic tapered articulated fit"
    ]
  },
  {
    "id": "mrn-sp-04",
    "sku": "MRN-SP-04",
    "name": "MAREN Golds Gym Classic Stringers",
    "category": "Sportswear",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 38,
    "fabric": "280gsm Four-Way Stretch Technical Interlock",
    "fit": "Athletic tapered articulated fit",
    "care": "Machine wash cold, hang dry",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sportswear/mrn-sp-04-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-04-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-04-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-04-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/sportswear/mrn-sp-04-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-04-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-04-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-04-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/sportswear/mrn-sp-04-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-04-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-04-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-04-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/sportswear/mrn-sp-04-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-04-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-04-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-04-c4-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sportswear/mrn-sp-04-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-04-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-04-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-04-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/sportswear/mrn-sp-04-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-04-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-04-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-04-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/sportswear/mrn-sp-04-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-04-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-04-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-04-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/sportswear/mrn-sp-04-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-04-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-04-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-04-c4-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sportswear/mrn-sp-04-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-04-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-04-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-04-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/sportswear/mrn-sp-04-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-04-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-04-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-04-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/sportswear/mrn-sp-04-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-04-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-04-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-04-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/sportswear/mrn-sp-04-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-04-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-04-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-04-c4-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/sportswear/mrn-sp-04-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/sportswear/mrn-sp-04-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/sportswear/mrn-sp-04-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/sportswear/mrn-sp-04-c1-a3.jpg",
    "images": [
      "assets/images/products/sportswear/mrn-sp-04-c1.jpg"
    ],
    "description": "MAREN Golds Gym Classic Stringers in Obsidian. Crafted in 280gsm four-way stretch technical interlock with a athletic tapered articulated fit (plain / solid).",
    "specs": [
      "280gsm Four-Way Stretch Technical Interlock",
      "Colorways: Obsidian, Slate, Signal Crimson, Bone",
      "Finish: Plain / Solid \u00b7 Athletic tapered articulated fit"
    ]
  },
  {
    "id": "mrn-sp-05",
    "sku": "MRN-SP-05",
    "name": "MAREN Immortal Killer Joggers",
    "category": "Sportswear",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 50,
    "fabric": "280gsm Four-Way Stretch Technical Interlock",
    "fit": "Athletic tapered articulated fit",
    "care": "Machine wash cold, hang dry",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sportswear/mrn-sp-05-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-05-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-05-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-05-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/sportswear/mrn-sp-05-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-05-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-05-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-05-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/sportswear/mrn-sp-05-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-05-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-05-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-05-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sportswear/mrn-sp-05-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-05-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-05-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-05-c4-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sportswear/mrn-sp-05-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-05-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-05-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-05-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/sportswear/mrn-sp-05-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-05-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-05-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-05-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/sportswear/mrn-sp-05-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-05-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-05-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-05-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sportswear/mrn-sp-05-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-05-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-05-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-05-c4-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sportswear/mrn-sp-05-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-05-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-05-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-05-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/sportswear/mrn-sp-05-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-05-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-05-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-05-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/sportswear/mrn-sp-05-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-05-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-05-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-05-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sportswear/mrn-sp-05-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-05-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-05-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-05-c4-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/sportswear/mrn-sp-05-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/sportswear/mrn-sp-05-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/sportswear/mrn-sp-05-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/sportswear/mrn-sp-05-c1-a3.jpg",
    "images": [
      "assets/images/products/sportswear/mrn-sp-05-c1.jpg"
    ],
    "description": "MAREN Immortal Killer Joggers in Obsidian. Crafted in 280gsm four-way stretch technical interlock with a athletic tapered articulated fit (graphic print).",
    "specs": [
      "280gsm Four-Way Stretch Technical Interlock",
      "Colorways: Obsidian, Forest Olive, Signal Crimson, Stone",
      "Finish: Graphic Print \u00b7 Athletic tapered articulated fit"
    ]
  },
  {
    "id": "mrn-sp-06",
    "sku": "MRN-SP-06",
    "name": "MAREN The Immortal Club Joggers",
    "category": "Sportswear",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 52,
    "fabric": "280gsm Four-Way Stretch Technical Interlock",
    "fit": "Athletic tapered articulated fit",
    "care": "Machine wash cold, hang dry",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sportswear/mrn-sp-06-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-06-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-06-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-06-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sportswear/mrn-sp-06-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-06-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-06-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-06-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/sportswear/mrn-sp-06-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-06-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-06-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-06-c3-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sportswear/mrn-sp-06-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-06-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-06-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-06-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sportswear/mrn-sp-06-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-06-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-06-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-06-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/sportswear/mrn-sp-06-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-06-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-06-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-06-c3-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sportswear/mrn-sp-06-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-06-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-06-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-06-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sportswear/mrn-sp-06-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-06-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-06-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-06-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/sportswear/mrn-sp-06-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-06-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-06-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-06-c3-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/sportswear/mrn-sp-06-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/sportswear/mrn-sp-06-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/sportswear/mrn-sp-06-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/sportswear/mrn-sp-06-c1-a3.jpg",
    "images": [
      "assets/images/products/sportswear/mrn-sp-06-c1.jpg"
    ],
    "description": "MAREN The Immortal Club Joggers in Obsidian. Crafted in 280gsm four-way stretch technical interlock with a athletic tapered articulated fit (graphic print).",
    "specs": [
      "280gsm Four-Way Stretch Technical Interlock",
      "Colorways: Obsidian, Stone, Midnight Navy",
      "Finish: Graphic Print \u00b7 Athletic tapered articulated fit"
    ]
  },
  {
    "id": "mrn-sp-07",
    "sku": "MRN-SP-07",
    "name": "MAREN Retro Cuffed Joggers",
    "category": "Sportswear",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 50,
    "fabric": "280gsm Four-Way Stretch Technical Interlock",
    "fit": "Athletic tapered articulated fit",
    "care": "Machine wash cold, hang dry",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sportswear/mrn-sp-07-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-07-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-07-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-07-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/sportswear/mrn-sp-07-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-07-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-07-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-07-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/sportswear/mrn-sp-07-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-07-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-07-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-07-c3-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sportswear/mrn-sp-07-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-07-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-07-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-07-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/sportswear/mrn-sp-07-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-07-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-07-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-07-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/sportswear/mrn-sp-07-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-07-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-07-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-07-c3-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sportswear/mrn-sp-07-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-07-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-07-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-07-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/sportswear/mrn-sp-07-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-07-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-07-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-07-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/sportswear/mrn-sp-07-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-07-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-07-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-07-c3-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/sportswear/mrn-sp-07-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/sportswear/mrn-sp-07-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/sportswear/mrn-sp-07-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/sportswear/mrn-sp-07-c1-a3.jpg",
    "images": [
      "assets/images/products/sportswear/mrn-sp-07-c1.jpg"
    ],
    "description": "MAREN Retro Cuffed Joggers in Obsidian. Crafted in 280gsm four-way stretch technical interlock with a athletic tapered articulated fit (graphic print).",
    "specs": [
      "280gsm Four-Way Stretch Technical Interlock",
      "Colorways: Obsidian, Signal Crimson, Washed Charcoal",
      "Finish: Graphic Print \u00b7 Athletic tapered articulated fit"
    ]
  },
  {
    "id": "mrn-sp-08",
    "sku": "MRN-SP-08",
    "name": "MAREN Side Snap Striped Track Pants",
    "category": "Sportswear",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 42,
    "fabric": "280gsm Four-Way Stretch Technical Interlock",
    "fit": "Athletic tapered articulated fit",
    "care": "Machine wash cold, hang dry",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/sportswear/mrn-sp-08-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-08-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-08-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-08-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sportswear/mrn-sp-08-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-08-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-08-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-08-c2-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/sportswear/mrn-sp-08-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-08-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-08-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-08-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sportswear/mrn-sp-08-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-08-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-08-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-08-c2-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/sportswear/mrn-sp-08-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-08-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-08-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-08-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sportswear/mrn-sp-08-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sportswear/mrn-sp-08-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sportswear/mrn-sp-08-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sportswear/mrn-sp-08-c2-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/sportswear/mrn-sp-08-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/sportswear/mrn-sp-08-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/sportswear/mrn-sp-08-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/sportswear/mrn-sp-08-c1-a3.jpg",
    "images": [
      "assets/images/products/sportswear/mrn-sp-08-c1.jpg"
    ],
    "description": "MAREN Side Snap Striped Track Pants in Signal Crimson. Crafted in 280gsm four-way stretch technical interlock with a athletic tapered articulated fit (graphic print).",
    "specs": [
      "280gsm Four-Way Stretch Technical Interlock",
      "Colorways: Signal Crimson, Obsidian",
      "Finish: Graphic Print \u00b7 Athletic tapered articulated fit"
    ]
  },
  {
    "id": "mrn-jn-01",
    "sku": "MRN-JN-01",
    "name": "MAREN Loose Essential Jeans",
    "category": "Jeans",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 65,
    "fabric": "14.5oz Japanese Selvedge & Ring-Spun Denim",
    "fit": "Relaxed straight / stacked leg block",
    "care": "Machine wash cold inside out, hang dry",
    "sizes": [
      "28",
      "30",
      "32",
      "34",
      "36"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/jeans/mrn-jn-01-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-01-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-01-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-01-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/jeans/mrn-jn-01-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-01-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-01-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-01-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/jeans/mrn-jn-01-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-01-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-01-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-01-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/jeans/mrn-jn-01-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-01-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-01-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-01-c4-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/jeans/mrn-jn-01-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-01-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-01-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-01-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/jeans/mrn-jn-01-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-01-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-01-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-01-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/jeans/mrn-jn-01-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-01-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-01-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-01-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/jeans/mrn-jn-01-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-01-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-01-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-01-c4-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/jeans/mrn-jn-01-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-01-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-01-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-01-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/jeans/mrn-jn-01-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-01-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-01-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-01-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/jeans/mrn-jn-01-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-01-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-01-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-01-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/jeans/mrn-jn-01-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-01-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-01-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-01-c4-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/jeans/mrn-jn-01-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/jeans/mrn-jn-01-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/jeans/mrn-jn-01-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/jeans/mrn-jn-01-c1-a3.jpg",
    "images": [
      "assets/images/products/jeans/mrn-jn-01-c1.jpg"
    ],
    "description": "MAREN Loose Essential Jeans in Obsidian. Crafted in 14.5oz japanese selvedge & ring-spun denim with a relaxed straight / stacked leg block (plain / solid).",
    "specs": [
      "14.5oz Japanese Selvedge & Ring-Spun Denim",
      "Colorways: Obsidian, Slate, Midnight Navy, Bone",
      "Finish: Plain / Solid \u00b7 Relaxed straight / stacked leg block"
    ]
  },
  {
    "id": "mrn-jn-02",
    "sku": "MRN-JN-02",
    "name": "MAREN Baggy Ass Jeans",
    "category": "Jeans",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 72,
    "fabric": "14.5oz Japanese Selvedge & Ring-Spun Denim",
    "fit": "Relaxed straight / stacked leg block",
    "care": "Machine wash cold inside out, hang dry",
    "sizes": [
      "28",
      "30",
      "32",
      "34",
      "36"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/jeans/mrn-jn-02-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-02-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-02-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-02-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/jeans/mrn-jn-02-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-02-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-02-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-02-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/jeans/mrn-jn-02-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-02-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-02-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-02-c3-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/jeans/mrn-jn-02-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-02-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-02-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-02-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/jeans/mrn-jn-02-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-02-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-02-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-02-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/jeans/mrn-jn-02-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-02-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-02-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-02-c3-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/jeans/mrn-jn-02-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-02-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-02-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-02-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/jeans/mrn-jn-02-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-02-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-02-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-02-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/jeans/mrn-jn-02-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-02-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-02-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-02-c3-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/jeans/mrn-jn-02-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/jeans/mrn-jn-02-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/jeans/mrn-jn-02-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/jeans/mrn-jn-02-c1-a3.jpg",
    "images": [
      "assets/images/products/jeans/mrn-jn-02-c1.jpg"
    ],
    "description": "MAREN Baggy Ass Jeans in Obsidian. Crafted in 14.5oz japanese selvedge & ring-spun denim with a relaxed straight / stacked leg block (plain / solid).",
    "specs": [
      "14.5oz Japanese Selvedge & Ring-Spun Denim",
      "Colorways: Obsidian, Midnight Navy, Slate",
      "Finish: Plain / Solid \u00b7 Relaxed straight / stacked leg block"
    ]
  },
  {
    "id": "mrn-jn-03",
    "sku": "MRN-JN-03",
    "name": "MAREN Backstreet Baggy Jeans",
    "category": "Jeans",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 70,
    "fabric": "14.5oz Japanese Selvedge & Ring-Spun Denim",
    "fit": "Relaxed straight / stacked leg block",
    "care": "Machine wash cold inside out, hang dry",
    "sizes": [
      "28",
      "30",
      "32",
      "34",
      "36"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/jeans/mrn-jn-03-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-03-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-03-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-03-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/jeans/mrn-jn-03-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-03-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-03-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-03-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/jeans/mrn-jn-03-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-03-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-03-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-03-c3-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/jeans/mrn-jn-03-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-03-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-03-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-03-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/jeans/mrn-jn-03-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-03-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-03-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-03-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/jeans/mrn-jn-03-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-03-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-03-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-03-c3-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/jeans/mrn-jn-03-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-03-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-03-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-03-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/jeans/mrn-jn-03-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-03-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-03-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-03-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/jeans/mrn-jn-03-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-03-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-03-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-03-c3-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/jeans/mrn-jn-03-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/jeans/mrn-jn-03-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/jeans/mrn-jn-03-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/jeans/mrn-jn-03-c1-a3.jpg",
    "images": [
      "assets/images/products/jeans/mrn-jn-03-c1.jpg"
    ],
    "description": "MAREN Backstreet Baggy Jeans in Obsidian. Crafted in 14.5oz japanese selvedge & ring-spun denim with a relaxed straight / stacked leg block (plain / solid).",
    "specs": [
      "14.5oz Japanese Selvedge & Ring-Spun Denim",
      "Colorways: Obsidian, Slate, Midnight Navy",
      "Finish: Plain / Solid \u00b7 Relaxed straight / stacked leg block"
    ]
  },
  {
    "id": "mrn-jn-04",
    "sku": "MRN-JN-04",
    "name": "MAREN Perfect Straight Cut Jeans",
    "category": "Jeans",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 40,
    "fabric": "14.5oz Japanese Selvedge & Ring-Spun Denim",
    "fit": "Relaxed straight / stacked leg block",
    "care": "Machine wash cold inside out, hang dry",
    "sizes": [
      "28",
      "30",
      "32",
      "34",
      "36"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/jeans/mrn-jn-04-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-04-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-04-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-04-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/jeans/mrn-jn-04-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-04-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-04-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-04-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/jeans/mrn-jn-04-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-04-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-04-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-04-c3-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/jeans/mrn-jn-04-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-04-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-04-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-04-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/jeans/mrn-jn-04-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-04-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-04-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-04-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/jeans/mrn-jn-04-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-04-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-04-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-04-c3-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/jeans/mrn-jn-04-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-04-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-04-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-04-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/jeans/mrn-jn-04-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-04-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-04-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-04-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/jeans/mrn-jn-04-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-04-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-04-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-04-c3-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/jeans/mrn-jn-04-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/jeans/mrn-jn-04-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/jeans/mrn-jn-04-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/jeans/mrn-jn-04-c1-a3.jpg",
    "images": [
      "assets/images/products/jeans/mrn-jn-04-c1.jpg"
    ],
    "description": "MAREN Perfect Straight Cut Jeans in Obsidian. Crafted in 14.5oz japanese selvedge & ring-spun denim with a relaxed straight / stacked leg block (plain / solid).",
    "specs": [
      "14.5oz Japanese Selvedge & Ring-Spun Denim",
      "Colorways: Obsidian, Slate, Midnight Navy",
      "Finish: Plain / Solid \u00b7 Relaxed straight / stacked leg block"
    ]
  },
  {
    "id": "mrn-jn-05",
    "sku": "MRN-JN-05",
    "name": "MAREN Baggy Denim",
    "category": "Jeans",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 28,
    "fabric": "14.5oz Japanese Selvedge & Ring-Spun Denim",
    "fit": "Relaxed straight / stacked leg block",
    "care": "Machine wash cold inside out, hang dry",
    "sizes": [
      "28",
      "30",
      "32",
      "34",
      "36"
    ],
    "variants": [
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/jeans/mrn-jn-05-c1-a3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-05-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/jeans/mrn-jn-05-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-05-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-05-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Sand",
        "hex": "#C8B9A6",
        "image": "assets/images/products/jeans/mrn-jn-05-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-05-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-05-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/jeans/mrn-jn-05-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-05-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-05-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-05-c4-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/jeans/mrn-jn-05-c1-a3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-05-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/jeans/mrn-jn-05-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-05-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-05-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Sand",
        "hex": "#C8B9A6",
        "image": "assets/images/products/jeans/mrn-jn-05-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-05-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-05-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/jeans/mrn-jn-05-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-05-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-05-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-05-c4-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/jeans/mrn-jn-05-c1-a3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-05-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/jeans/mrn-jn-05-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-05-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-05-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Sand",
        "hex": "#C8B9A6",
        "image": "assets/images/products/jeans/mrn-jn-05-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-05-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-05-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/jeans/mrn-jn-05-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-05-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-05-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-05-c4-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/jeans/mrn-jn-05-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/jeans/mrn-jn-05-c1-a3.jpg",
    "images": [
      "assets/images/products/jeans/mrn-jn-05-c1-a3.jpg"
    ],
    "description": "MAREN Baggy Denim in Slate. Crafted in 14.5oz japanese selvedge & ring-spun denim with a relaxed straight / stacked leg block (graphic print).",
    "specs": [
      "14.5oz Japanese Selvedge & Ring-Spun Denim",
      "Colorways: Slate, Espresso, Sand, Obsidian",
      "Finish: Graphic Print \u00b7 Relaxed straight / stacked leg block"
    ]
  },
  {
    "id": "mrn-jn-06",
    "sku": "MRN-JN-06",
    "name": "MAREN Bootcut Denim",
    "category": "Jeans",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 32,
    "fabric": "14.5oz Japanese Selvedge & Ring-Spun Denim",
    "fit": "Relaxed straight / stacked leg block",
    "care": "Machine wash cold inside out, hang dry",
    "sizes": [
      "28",
      "30",
      "32",
      "34",
      "36"
    ],
    "variants": [
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/jeans/mrn-jn-06-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-06-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-06-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-06-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/jeans/mrn-jn-06-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-06-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-06-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-06-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Sand",
        "hex": "#C8B9A6",
        "image": "assets/images/products/jeans/mrn-jn-06-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-06-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-06-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-06-c3-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/jeans/mrn-jn-06-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-06-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-06-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-06-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/jeans/mrn-jn-06-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-06-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-06-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-06-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Sand",
        "hex": "#C8B9A6",
        "image": "assets/images/products/jeans/mrn-jn-06-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-06-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-06-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-06-c3-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/jeans/mrn-jn-06-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-06-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-06-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-06-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/jeans/mrn-jn-06-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-06-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-06-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-06-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Sand",
        "hex": "#C8B9A6",
        "image": "assets/images/products/jeans/mrn-jn-06-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-06-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-06-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/jeans/mrn-jn-06-c3-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/jeans/mrn-jn-06-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/jeans/mrn-jn-06-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/jeans/mrn-jn-06-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/jeans/mrn-jn-06-c1-a3.jpg",
    "images": [
      "assets/images/products/jeans/mrn-jn-06-c1.jpg"
    ],
    "description": "MAREN Bootcut Denim in Slate. Crafted in 14.5oz japanese selvedge & ring-spun denim with a relaxed straight / stacked leg block (graphic print).",
    "specs": [
      "14.5oz Japanese Selvedge & Ring-Spun Denim",
      "Colorways: Slate, Espresso, Sand",
      "Finish: Graphic Print \u00b7 Relaxed straight / stacked leg block"
    ]
  },
  {
    "id": "mrn-jn-07",
    "sku": "MRN-JN-07",
    "name": "MAREN Ultra Baggy Pocketeer Denim",
    "category": "Jeans",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 40,
    "fabric": "14.5oz Japanese Selvedge & Ring-Spun Denim",
    "fit": "Relaxed straight / stacked leg block",
    "care": "Machine wash cold inside out, hang dry",
    "sizes": [
      "28",
      "30",
      "32",
      "34",
      "36"
    ],
    "variants": [
      {
        "name": "Sand",
        "hex": "#C8B9A6",
        "image": "assets/images/products/jeans/mrn-jn-07-c2-a2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-07-c2-a2.jpg"
          }
        ]
      },
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/jeans/mrn-jn-07-c3-a2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-07-c3-a2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-07-c3-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Sand",
        "hex": "#C8B9A6",
        "image": "assets/images/products/jeans/mrn-jn-07-c2-a2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-07-c2-a2.jpg"
          }
        ]
      },
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/jeans/mrn-jn-07-c3-a2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-07-c3-a2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-07-c3-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Sand",
        "hex": "#C8B9A6",
        "image": "assets/images/products/jeans/mrn-jn-07-c2-a2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-07-c2-a2.jpg"
          }
        ]
      },
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/jeans/mrn-jn-07-c3-a2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-07-c3-a2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/jeans/mrn-jn-07-c3-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/jeans/mrn-jn-07-c2-a2.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/jeans/mrn-jn-07-c2-a2.jpg",
    "images": [
      "assets/images/products/jeans/mrn-jn-07-c2-a2.jpg"
    ],
    "description": "MAREN Ultra Baggy Pocketeer Denim in Sand. Crafted in 14.5oz japanese selvedge & ring-spun denim with a relaxed straight / stacked leg block (graphic print).",
    "specs": [
      "14.5oz Japanese Selvedge & Ring-Spun Denim",
      "Colorways: Sand, Washed Charcoal",
      "Finish: Graphic Print \u00b7 Relaxed straight / stacked leg block"
    ]
  },
  {
    "id": "mrn-jn-08",
    "sku": "MRN-JN-08",
    "name": "MAREN Destroyed Skinny Denim",
    "category": "Jeans",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 88,
    "fabric": "14.5oz Japanese Selvedge & Ring-Spun Denim",
    "fit": "Relaxed straight / stacked leg block",
    "care": "Machine wash cold inside out, hang dry",
    "sizes": [
      "28",
      "30",
      "32",
      "34",
      "36"
    ],
    "variants": [
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/jeans/mrn-jn-08-c1-a2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-08-c1-a2.jpg"
          }
        ]
      },
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/jeans/mrn-jn-08-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-08-c2.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/jeans/mrn-jn-08-c1-a2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-08-c1-a2.jpg"
          }
        ]
      },
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/jeans/mrn-jn-08-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-08-c2.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/jeans/mrn-jn-08-c1-a2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-08-c1-a2.jpg"
          }
        ]
      },
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/jeans/mrn-jn-08-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/jeans/mrn-jn-08-c2.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/jeans/mrn-jn-08-c1-a2.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/jeans/mrn-jn-08-c1-a2.jpg",
    "images": [
      "assets/images/products/jeans/mrn-jn-08-c1-a2.jpg"
    ],
    "description": "MAREN Destroyed Skinny Denim in Slate. Crafted in 14.5oz japanese selvedge & ring-spun denim with a relaxed straight / stacked leg block (graphic print).",
    "specs": [
      "14.5oz Japanese Selvedge & Ring-Spun Denim",
      "Colorways: Slate, Obsidian",
      "Finish: Graphic Print \u00b7 Relaxed straight / stacked leg block"
    ]
  },
  {
    "id": "mrn-pt-01",
    "sku": "MRN-PT-01",
    "name": "MAREN Cinched Baggy Sweatpants",
    "category": "Sweatpants",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 78,
    "fabric": "440gsm Brushed Fleece Cotton",
    "fit": "Relaxed wide-leg / cuffed silhouette",
    "care": "Machine wash cold inside out, dry flat",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/sweatpants/mrn-pt-01-c1-a2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-01-c1-a2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-01-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/sweatpants/mrn-pt-01-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-01-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-01-c2-a2.jpg"
          }
        ]
      },
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/sweatpants/mrn-pt-01-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-01-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-01-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatpants/mrn-pt-01-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sweatpants/mrn-pt-01-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-01-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-01-c4-a2.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/sweatpants/mrn-pt-01-c1-a2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-01-c1-a2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-01-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/sweatpants/mrn-pt-01-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-01-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-01-c2-a2.jpg"
          }
        ]
      },
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/sweatpants/mrn-pt-01-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-01-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-01-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatpants/mrn-pt-01-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sweatpants/mrn-pt-01-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-01-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-01-c4-a2.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/sweatpants/mrn-pt-01-c1-a2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-01-c1-a2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-01-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/sweatpants/mrn-pt-01-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-01-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-01-c2-a2.jpg"
          }
        ]
      },
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/sweatpants/mrn-pt-01-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-01-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-01-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatpants/mrn-pt-01-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sweatpants/mrn-pt-01-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-01-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-01-c4-a2.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/sweatpants/mrn-pt-01-c1-a2.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/sweatpants/mrn-pt-01-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/sweatpants/mrn-pt-01-c1-a3.jpg",
    "images": [
      "assets/images/products/sweatpants/mrn-pt-01-c1-a2.jpg"
    ],
    "description": "MAREN Cinched Baggy Sweatpants in Washed Charcoal. Crafted in 440gsm brushed fleece cotton with a relaxed wide-leg / cuffed silhouette (plain / solid).",
    "specs": [
      "440gsm Brushed Fleece Cotton",
      "Colorways: Washed Charcoal, Forest Olive, Espresso, Stone",
      "Finish: Plain / Solid \u00b7 Relaxed wide-leg / cuffed silhouette"
    ]
  },
  {
    "id": "mrn-pt-02",
    "sku": "MRN-PT-02",
    "name": "MAREN Contrast Bootcut Sweatpants",
    "category": "Sweatpants",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 38,
    "fabric": "440gsm Brushed Fleece Cotton",
    "fit": "Relaxed wide-leg / cuffed silhouette",
    "care": "Machine wash cold inside out, dry flat",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sweatpants/mrn-pt-02-c1-a2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-02-c1-a2.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sweatpants/mrn-pt-02-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-02-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-02-c2-a2.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sweatpants/mrn-pt-02-c1-a2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-02-c1-a2.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sweatpants/mrn-pt-02-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-02-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-02-c2-a2.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sweatpants/mrn-pt-02-c1-a2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-02-c1-a2.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/sweatpants/mrn-pt-02-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-02-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-02-c2-a2.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/sweatpants/mrn-pt-02-c1-a2.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/sweatpants/mrn-pt-02-c1-a2.jpg",
    "images": [
      "assets/images/products/sweatpants/mrn-pt-02-c1-a2.jpg"
    ],
    "description": "MAREN Contrast Bootcut Sweatpants in Obsidian. Crafted in 440gsm brushed fleece cotton with a relaxed wide-leg / cuffed silhouette (plain / solid).",
    "specs": [
      "440gsm Brushed Fleece Cotton",
      "Colorways: Obsidian, Stone",
      "Finish: Plain / Solid \u00b7 Relaxed wide-leg / cuffed silhouette"
    ]
  },
  {
    "id": "mrn-pt-03",
    "sku": "MRN-PT-03",
    "name": "MAREN Cross Seamed Sweatpants",
    "category": "Sweatpants",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 38,
    "fabric": "440gsm Brushed Fleece Cotton",
    "fit": "Relaxed wide-leg / cuffed silhouette",
    "care": "Machine wash cold inside out, dry flat",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/sweatpants/mrn-pt-03-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-03-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-03-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/sweatpants/mrn-pt-03-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-03-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-03-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatpants/mrn-pt-03-c2-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/sweatpants/mrn-pt-03-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-03-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-03-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/sweatpants/mrn-pt-03-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-03-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-03-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatpants/mrn-pt-03-c2-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/sweatpants/mrn-pt-03-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-03-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-03-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/sweatpants/mrn-pt-03-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-03-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-03-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatpants/mrn-pt-03-c2-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/sweatpants/mrn-pt-03-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/sweatpants/mrn-pt-03-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/sweatpants/mrn-pt-03-c1-a3.jpg",
    "images": [
      "assets/images/products/sweatpants/mrn-pt-03-c1.jpg"
    ],
    "description": "MAREN Cross Seamed Sweatpants in Washed Charcoal. Crafted in 440gsm brushed fleece cotton with a relaxed wide-leg / cuffed silhouette (plain / solid).",
    "specs": [
      "440gsm Brushed Fleece Cotton",
      "Colorways: Washed Charcoal, Espresso",
      "Finish: Plain / Solid \u00b7 Relaxed wide-leg / cuffed silhouette"
    ]
  },
  {
    "id": "mrn-pt-04",
    "sku": "MRN-PT-04",
    "name": "MAREN Heavy Basic Sweatpants",
    "category": "Sweatpants",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 124,
    "fabric": "440gsm Brushed Fleece Cotton",
    "fit": "Relaxed wide-leg / cuffed silhouette",
    "care": "Machine wash cold inside out, dry flat",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sweatpants/mrn-pt-04-c1-a2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-04-c1-a2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-04-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/sweatpants/mrn-pt-04-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-04-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-04-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatpants/mrn-pt-04-c2-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sweatpants/mrn-pt-04-c1-a2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-04-c1-a2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-04-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/sweatpants/mrn-pt-04-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-04-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-04-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatpants/mrn-pt-04-c2-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/sweatpants/mrn-pt-04-c1-a2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-04-c1-a2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-04-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/sweatpants/mrn-pt-04-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-04-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-04-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatpants/mrn-pt-04-c2-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/sweatpants/mrn-pt-04-c1-a2.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/sweatpants/mrn-pt-04-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/sweatpants/mrn-pt-04-c1-a3.jpg",
    "images": [
      "assets/images/products/sweatpants/mrn-pt-04-c1-a2.jpg"
    ],
    "description": "MAREN Heavy Basic Sweatpants in Obsidian. Crafted in 440gsm brushed fleece cotton with a relaxed wide-leg / cuffed silhouette (plain / solid).",
    "specs": [
      "440gsm Brushed Fleece Cotton",
      "Colorways: Obsidian, Washed Charcoal",
      "Finish: Plain / Solid \u00b7 Relaxed wide-leg / cuffed silhouette"
    ]
  },
  {
    "id": "mrn-pt-05",
    "sku": "MRN-PT-05",
    "name": "MAREN Ultra Baggy Skeleton Sweatpants",
    "category": "Sweatpants",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 88,
    "fabric": "440gsm Brushed Fleece Cotton",
    "fit": "Relaxed wide-leg / cuffed silhouette",
    "care": "Machine wash cold inside out, dry flat",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/sweatpants/mrn-pt-05-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-05-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-05-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatpants/mrn-pt-05-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/sweatpants/mrn-pt-05-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-05-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-05-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatpants/mrn-pt-05-c2-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/sweatpants/mrn-pt-05-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-05-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-05-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatpants/mrn-pt-05-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/sweatpants/mrn-pt-05-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-05-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-05-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatpants/mrn-pt-05-c2-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/sweatpants/mrn-pt-05-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-05-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-05-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatpants/mrn-pt-05-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/sweatpants/mrn-pt-05-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-05-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-05-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatpants/mrn-pt-05-c2-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/sweatpants/mrn-pt-05-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/sweatpants/mrn-pt-05-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/sweatpants/mrn-pt-05-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/sweatpants/mrn-pt-05-c1-a3.jpg",
    "images": [
      "assets/images/products/sweatpants/mrn-pt-05-c1.jpg"
    ],
    "description": "MAREN Ultra Baggy Skeleton Sweatpants in Washed Charcoal. Crafted in 440gsm brushed fleece cotton with a relaxed wide-leg / cuffed silhouette (graphic print).",
    "specs": [
      "440gsm Brushed Fleece Cotton",
      "Colorways: Washed Charcoal, Signal Crimson",
      "Finish: Graphic Print \u00b7 Relaxed wide-leg / cuffed silhouette"
    ]
  },
  {
    "id": "mrn-pt-06",
    "sku": "MRN-PT-06",
    "name": "MAREN Ultra Baggy Thermal Lined Terror Sweatpants",
    "category": "Sweatpants",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 68,
    "fabric": "440gsm Brushed Fleece Cotton",
    "fit": "Relaxed wide-leg / cuffed silhouette",
    "care": "Machine wash cold inside out, dry flat",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/sweatpants/mrn-pt-06-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-06-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-06-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatpants/mrn-pt-06-c1-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/sweatpants/mrn-pt-06-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-06-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-06-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatpants/mrn-pt-06-c1-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/sweatpants/mrn-pt-06-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-06-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-06-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatpants/mrn-pt-06-c1-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/sweatpants/mrn-pt-06-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/sweatpants/mrn-pt-06-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/sweatpants/mrn-pt-06-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/sweatpants/mrn-pt-06-c1-a3.jpg",
    "images": [
      "assets/images/products/sweatpants/mrn-pt-06-c1.jpg"
    ],
    "description": "MAREN Ultra Baggy Thermal Lined Terror Sweatpants in Forest Olive. Crafted in 440gsm brushed fleece cotton with a relaxed wide-leg / cuffed silhouette (graphic print).",
    "specs": [
      "440gsm Brushed Fleece Cotton",
      "Colorways: Forest Olive",
      "Finish: Graphic Print \u00b7 Relaxed wide-leg / cuffed silhouette"
    ]
  },
  {
    "id": "mrn-pt-07",
    "sku": "MRN-PT-07",
    "name": "MAREN Rivet Zipper Flare Sweatpants",
    "category": "Sweatpants",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 78,
    "fabric": "440gsm Brushed Fleece Cotton",
    "fit": "Relaxed wide-leg / cuffed silhouette",
    "care": "Machine wash cold inside out, dry flat",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/sweatpants/mrn-pt-07-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-07-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-07-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/sweatpants/mrn-pt-07-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-07-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-07-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatpants/mrn-pt-07-c2-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/sweatpants/mrn-pt-07-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-07-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-07-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/sweatpants/mrn-pt-07-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-07-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-07-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatpants/mrn-pt-07-c2-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/sweatpants/mrn-pt-07-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-07-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-07-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/sweatpants/mrn-pt-07-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-07-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-07-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatpants/mrn-pt-07-c2-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/sweatpants/mrn-pt-07-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/sweatpants/mrn-pt-07-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/sweatpants/mrn-pt-07-c1-a3.jpg",
    "images": [
      "assets/images/products/sweatpants/mrn-pt-07-c1.jpg"
    ],
    "description": "MAREN Rivet Zipper Flare Sweatpants in Signal Crimson. Crafted in 440gsm brushed fleece cotton with a relaxed wide-leg / cuffed silhouette (graphic print).",
    "specs": [
      "440gsm Brushed Fleece Cotton",
      "Colorways: Signal Crimson, Washed Charcoal",
      "Finish: Graphic Print \u00b7 Relaxed wide-leg / cuffed silhouette"
    ]
  },
  {
    "id": "mrn-pt-08",
    "sku": "MRN-PT-08",
    "name": "MAREN Ultra Baggy Thermall Lined Sweatpants",
    "category": "Sweatpants",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 78,
    "fabric": "440gsm Brushed Fleece Cotton",
    "fit": "Relaxed wide-leg / cuffed silhouette",
    "care": "Machine wash cold inside out, dry flat",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/sweatpants/mrn-pt-08-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-08-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-08-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatpants/mrn-pt-08-c1-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/sweatpants/mrn-pt-08-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-08-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-08-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatpants/mrn-pt-08-c1-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/sweatpants/mrn-pt-08-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/sweatpants/mrn-pt-08-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/sweatpants/mrn-pt-08-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/sweatpants/mrn-pt-08-c1-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/sweatpants/mrn-pt-08-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/sweatpants/mrn-pt-08-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/sweatpants/mrn-pt-08-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/sweatpants/mrn-pt-08-c1-a3.jpg",
    "images": [
      "assets/images/products/sweatpants/mrn-pt-08-c1.jpg"
    ],
    "description": "MAREN Ultra Baggy Thermall Lined Sweatpants in Washed Charcoal. Crafted in 440gsm brushed fleece cotton with a relaxed wide-leg / cuffed silhouette (graphic print).",
    "specs": [
      "440gsm Brushed Fleece Cotton",
      "Colorways: Washed Charcoal",
      "Finish: Graphic Print \u00b7 Relaxed wide-leg / cuffed silhouette"
    ]
  },
  {
    "id": "mrn-ts-01",
    "sku": "MRN-TS-01",
    "name": "MAREN Gothic Tees",
    "category": "T-Shirts",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 38,
    "fabric": "290gsm Combed Heavyweight Jersey",
    "fit": "Boxy dropped-shoulder block",
    "care": "Machine wash cold, tumble dry low",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/tshirts/mrn-ts-01-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-01-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-01-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-01-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/tshirts/mrn-ts-01-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-01-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-01-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-01-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/tshirts/mrn-ts-01-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-01-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-01-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-01-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/tshirts/mrn-ts-01-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-01-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-01-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-01-c4-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/tshirts/mrn-ts-01-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-01-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-01-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-01-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/tshirts/mrn-ts-01-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-01-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-01-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-01-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/tshirts/mrn-ts-01-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-01-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-01-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-01-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/tshirts/mrn-ts-01-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-01-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-01-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-01-c4-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/tshirts/mrn-ts-01-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-01-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-01-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-01-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/tshirts/mrn-ts-01-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-01-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-01-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-01-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/tshirts/mrn-ts-01-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-01-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-01-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-01-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/tshirts/mrn-ts-01-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-01-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-01-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-01-c4-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/tshirts/mrn-ts-01-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/tshirts/mrn-ts-01-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/tshirts/mrn-ts-01-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/tshirts/mrn-ts-01-c1-a3.jpg",
    "images": [
      "assets/images/products/tshirts/mrn-ts-01-c1.jpg"
    ],
    "description": "MAREN Gothic Tees in Obsidian. Crafted in 290gsm combed heavyweight jersey with a boxy dropped-shoulder block (plain / solid).",
    "specs": [
      "290gsm Combed Heavyweight Jersey",
      "Colorways: Obsidian, Espresso, Stone, Bone",
      "Finish: Plain / Solid \u00b7 Boxy dropped-shoulder block"
    ]
  },
  {
    "id": "mrn-ts-02",
    "sku": "MRN-TS-02",
    "name": "MAREN Soft AF Tees",
    "category": "T-Shirts",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 40,
    "fabric": "290gsm Combed Heavyweight Jersey",
    "fit": "Boxy dropped-shoulder block",
    "care": "Machine wash cold, tumble dry low",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/tshirts/mrn-ts-02-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-02-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-02-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-02-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/tshirts/mrn-ts-02-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-02-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-02-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-02-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/tshirts/mrn-ts-02-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-02-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-02-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-02-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/tshirts/mrn-ts-02-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-02-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-02-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-02-c4-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/tshirts/mrn-ts-02-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-02-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-02-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-02-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/tshirts/mrn-ts-02-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-02-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-02-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-02-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/tshirts/mrn-ts-02-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-02-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-02-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-02-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/tshirts/mrn-ts-02-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-02-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-02-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-02-c4-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/tshirts/mrn-ts-02-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-02-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-02-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-02-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/tshirts/mrn-ts-02-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-02-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-02-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-02-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/tshirts/mrn-ts-02-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-02-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-02-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-02-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/tshirts/mrn-ts-02-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-02-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-02-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-02-c4-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/tshirts/mrn-ts-02-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/tshirts/mrn-ts-02-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/tshirts/mrn-ts-02-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/tshirts/mrn-ts-02-c1-a3.jpg",
    "images": [
      "assets/images/products/tshirts/mrn-ts-02-c1.jpg"
    ],
    "description": "MAREN Soft AF Tees in Obsidian. Crafted in 290gsm combed heavyweight jersey with a boxy dropped-shoulder block (plain / solid).",
    "specs": [
      "290gsm Combed Heavyweight Jersey",
      "Colorways: Obsidian, Washed Charcoal, Stone, Bone",
      "Finish: Plain / Solid \u00b7 Boxy dropped-shoulder block"
    ]
  },
  {
    "id": "mrn-ts-03",
    "sku": "MRN-TS-03",
    "name": "MAREN Core Relaxed Tees",
    "category": "T-Shirts",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 40,
    "fabric": "290gsm Combed Heavyweight Jersey",
    "fit": "Boxy dropped-shoulder block",
    "care": "Machine wash cold, tumble dry low",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/tshirts/mrn-ts-03-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-03-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-03-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-03-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/tshirts/mrn-ts-03-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-03-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-03-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-03-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/tshirts/mrn-ts-03-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-03-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-03-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-03-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/tshirts/mrn-ts-03-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-03-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-03-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-03-c4-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/tshirts/mrn-ts-03-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-03-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-03-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-03-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/tshirts/mrn-ts-03-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-03-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-03-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-03-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/tshirts/mrn-ts-03-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-03-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-03-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-03-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/tshirts/mrn-ts-03-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-03-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-03-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-03-c4-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/tshirts/mrn-ts-03-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-03-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-03-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-03-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/tshirts/mrn-ts-03-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-03-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-03-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-03-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/tshirts/mrn-ts-03-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-03-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-03-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-03-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/tshirts/mrn-ts-03-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-03-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-03-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-03-c4-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/tshirts/mrn-ts-03-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/tshirts/mrn-ts-03-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/tshirts/mrn-ts-03-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/tshirts/mrn-ts-03-c1-a3.jpg",
    "images": [
      "assets/images/products/tshirts/mrn-ts-03-c1.jpg"
    ],
    "description": "MAREN Core Relaxed Tees in Obsidian. Crafted in 290gsm combed heavyweight jersey with a boxy dropped-shoulder block (plain / solid).",
    "specs": [
      "290gsm Combed Heavyweight Jersey",
      "Colorways: Obsidian, Washed Charcoal, Forest Olive, Bone",
      "Finish: Plain / Solid \u00b7 Boxy dropped-shoulder block"
    ]
  },
  {
    "id": "mrn-ts-04",
    "sku": "MRN-TS-04",
    "name": "MAREN Washed Tailored Tees",
    "category": "T-Shirts",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 40,
    "fabric": "290gsm Combed Heavyweight Jersey",
    "fit": "Boxy dropped-shoulder block",
    "care": "Machine wash cold, tumble dry low",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/tshirts/mrn-ts-04-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-04-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-04-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-04-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/tshirts/mrn-ts-04-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-04-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-04-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-04-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/tshirts/mrn-ts-04-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-04-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-04-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-04-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/tshirts/mrn-ts-04-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-04-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-04-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-04-c4-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/tshirts/mrn-ts-04-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-04-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-04-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-04-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/tshirts/mrn-ts-04-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-04-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-04-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-04-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/tshirts/mrn-ts-04-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-04-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-04-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-04-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/tshirts/mrn-ts-04-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-04-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-04-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-04-c4-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/tshirts/mrn-ts-04-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-04-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-04-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-04-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Washed Charcoal",
        "hex": "#36393F",
        "image": "assets/images/products/tshirts/mrn-ts-04-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-04-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-04-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-04-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/tshirts/mrn-ts-04-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-04-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-04-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-04-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/tshirts/mrn-ts-04-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-04-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-04-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-04-c4-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/tshirts/mrn-ts-04-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/tshirts/mrn-ts-04-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/tshirts/mrn-ts-04-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/tshirts/mrn-ts-04-c1-a3.jpg",
    "images": [
      "assets/images/products/tshirts/mrn-ts-04-c1.jpg"
    ],
    "description": "MAREN Washed Tailored Tees in Obsidian. Crafted in 290gsm combed heavyweight jersey with a boxy dropped-shoulder block (plain / solid).",
    "specs": [
      "290gsm Combed Heavyweight Jersey",
      "Colorways: Obsidian, Washed Charcoal, Midnight Navy, Bone",
      "Finish: Plain / Solid \u00b7 Boxy dropped-shoulder block"
    ]
  },
  {
    "id": "mrn-ts-05",
    "sku": "MRN-TS-05",
    "name": "MAREN Saint Tees",
    "category": "T-Shirts",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 42,
    "fabric": "290gsm Combed Heavyweight Jersey",
    "fit": "Boxy dropped-shoulder block",
    "care": "Machine wash cold, tumble dry low",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/tshirts/mrn-ts-05-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-05-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-05-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-05-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/tshirts/mrn-ts-05-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-05-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-05-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-05-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/tshirts/mrn-ts-05-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-05-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-05-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-05-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/tshirts/mrn-ts-05-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-05-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-05-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-05-c4-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/tshirts/mrn-ts-05-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-05-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-05-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-05-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/tshirts/mrn-ts-05-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-05-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-05-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-05-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/tshirts/mrn-ts-05-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-05-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-05-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-05-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/tshirts/mrn-ts-05-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-05-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-05-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-05-c4-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/tshirts/mrn-ts-05-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-05-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-05-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-05-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/tshirts/mrn-ts-05-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-05-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-05-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-05-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/tshirts/mrn-ts-05-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-05-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-05-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-05-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/tshirts/mrn-ts-05-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-05-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-05-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-05-c4-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/tshirts/mrn-ts-05-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/tshirts/mrn-ts-05-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/tshirts/mrn-ts-05-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/tshirts/mrn-ts-05-c1-a3.jpg",
    "images": [
      "assets/images/products/tshirts/mrn-ts-05-c1.jpg"
    ],
    "description": "MAREN Saint Tees in Obsidian. Crafted in 290gsm combed heavyweight jersey with a boxy dropped-shoulder block (graphic print).",
    "specs": [
      "290gsm Combed Heavyweight Jersey",
      "Colorways: Obsidian, Slate, Stone, Bone",
      "Finish: Graphic Print \u00b7 Boxy dropped-shoulder block"
    ]
  },
  {
    "id": "mrn-ts-06",
    "sku": "MRN-TS-06",
    "name": "MAREN Floral Skull Tees",
    "category": "T-Shirts",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 36,
    "fabric": "290gsm Combed Heavyweight Jersey",
    "fit": "Boxy dropped-shoulder block",
    "care": "Machine wash cold, tumble dry low",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/tshirts/mrn-ts-06-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-06-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-06-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-06-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/tshirts/mrn-ts-06-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-06-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-06-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-06-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/tshirts/mrn-ts-06-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-06-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-06-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-06-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/tshirts/mrn-ts-06-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-06-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-06-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-06-c4-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/tshirts/mrn-ts-06-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-06-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-06-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-06-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/tshirts/mrn-ts-06-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-06-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-06-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-06-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/tshirts/mrn-ts-06-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-06-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-06-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-06-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/tshirts/mrn-ts-06-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-06-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-06-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-06-c4-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/tshirts/mrn-ts-06-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-06-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-06-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-06-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/tshirts/mrn-ts-06-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-06-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-06-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-06-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/tshirts/mrn-ts-06-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-06-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-06-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-06-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/tshirts/mrn-ts-06-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-06-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-06-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-06-c4-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/tshirts/mrn-ts-06-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/tshirts/mrn-ts-06-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/tshirts/mrn-ts-06-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/tshirts/mrn-ts-06-c1-a3.jpg",
    "images": [
      "assets/images/products/tshirts/mrn-ts-06-c1.jpg"
    ],
    "description": "MAREN Floral Skull Tees in Obsidian. Crafted in 290gsm combed heavyweight jersey with a boxy dropped-shoulder block (graphic print).",
    "specs": [
      "290gsm Combed Heavyweight Jersey",
      "Colorways: Obsidian, Signal Crimson, Forest Olive, Stone",
      "Finish: Graphic Print \u00b7 Boxy dropped-shoulder block"
    ]
  },
  {
    "id": "mrn-ts-07",
    "sku": "MRN-TS-07",
    "name": "MAREN One Piece",
    "category": "T-Shirts",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 48,
    "fabric": "290gsm Combed Heavyweight Jersey",
    "fit": "Boxy dropped-shoulder block",
    "care": "Machine wash cold, tumble dry low",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/tshirts/mrn-ts-07-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-07-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-07-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-07-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/tshirts/mrn-ts-07-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-07-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-07-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-07-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/tshirts/mrn-ts-07-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-07-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-07-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-07-c3-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/tshirts/mrn-ts-07-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-07-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-07-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-07-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/tshirts/mrn-ts-07-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-07-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-07-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-07-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/tshirts/mrn-ts-07-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-07-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-07-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-07-c3-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/tshirts/mrn-ts-07-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-07-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-07-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-07-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/tshirts/mrn-ts-07-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-07-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-07-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-07-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/tshirts/mrn-ts-07-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-07-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-07-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-07-c3-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/tshirts/mrn-ts-07-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/tshirts/mrn-ts-07-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/tshirts/mrn-ts-07-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/tshirts/mrn-ts-07-c1-a3.jpg",
    "images": [
      "assets/images/products/tshirts/mrn-ts-07-c1.jpg"
    ],
    "description": "MAREN One Piece in Obsidian. Crafted in 290gsm combed heavyweight jersey with a boxy dropped-shoulder block (graphic print).",
    "specs": [
      "290gsm Combed Heavyweight Jersey",
      "Colorways: Obsidian, Signal Crimson, Forest Olive",
      "Finish: Graphic Print \u00b7 Boxy dropped-shoulder block"
    ]
  },
  {
    "id": "mrn-ts-08",
    "sku": "MRN-TS-08",
    "name": "MAREN The Immortal Club Tees",
    "category": "T-Shirts",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 36,
    "fabric": "290gsm Combed Heavyweight Jersey",
    "fit": "Boxy dropped-shoulder block",
    "care": "Machine wash cold, tumble dry low",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/tshirts/mrn-ts-08-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-08-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-08-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-08-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/tshirts/mrn-ts-08-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-08-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-08-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-08-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/tshirts/mrn-ts-08-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-08-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-08-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-08-c3-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/tshirts/mrn-ts-08-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-08-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-08-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-08-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/tshirts/mrn-ts-08-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-08-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-08-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-08-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/tshirts/mrn-ts-08-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-08-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-08-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-08-c3-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/tshirts/mrn-ts-08-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-08-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-08-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-08-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/tshirts/mrn-ts-08-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-08-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-08-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-08-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/tshirts/mrn-ts-08-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/tshirts/mrn-ts-08-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/tshirts/mrn-ts-08-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/tshirts/mrn-ts-08-c3-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/tshirts/mrn-ts-08-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/tshirts/mrn-ts-08-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/tshirts/mrn-ts-08-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/tshirts/mrn-ts-08-c1-a3.jpg",
    "images": [
      "assets/images/products/tshirts/mrn-ts-08-c1.jpg"
    ],
    "description": "MAREN The Immortal Club Tees in Obsidian. Crafted in 290gsm combed heavyweight jersey with a boxy dropped-shoulder block (graphic print).",
    "specs": [
      "290gsm Combed Heavyweight Jersey",
      "Colorways: Obsidian, Stone, Midnight Navy",
      "Finish: Graphic Print \u00b7 Boxy dropped-shoulder block"
    ]
  },
  {
    "id": "mrn-cp-01",
    "sku": "MRN-CP-01",
    "name": "MAREN LA Fitted Hats",
    "category": "Caps",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 40,
    "fabric": "10oz Brushed Organic Cotton Twill",
    "fit": "Adjustable 6-panel crown (55\u201361cm)",
    "care": "Spot clean with cool water",
    "sizes": [
      "One Size",
      "S/M",
      "L/XL"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/caps/mrn-cp-01-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-01-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-01-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-01-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/caps/mrn-cp-01-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-01-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-01-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-01-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/caps/mrn-cp-01-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-01-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-01-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-01-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/caps/mrn-cp-01-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-01-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-01-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-01-c4-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/caps/mrn-cp-01-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-01-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-01-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-01-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/caps/mrn-cp-01-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-01-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-01-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-01-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/caps/mrn-cp-01-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-01-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-01-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-01-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/caps/mrn-cp-01-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-01-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-01-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-01-c4-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/caps/mrn-cp-01-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-01-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-01-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-01-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/caps/mrn-cp-01-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-01-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-01-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-01-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/caps/mrn-cp-01-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-01-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-01-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-01-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/caps/mrn-cp-01-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-01-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-01-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-01-c4-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/caps/mrn-cp-01-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/caps/mrn-cp-01-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/caps/mrn-cp-01-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/caps/mrn-cp-01-c1-a3.jpg",
    "images": [
      "assets/images/products/caps/mrn-cp-01-c1.jpg"
    ],
    "description": "MAREN LA Fitted Hats in Obsidian. Crafted in 10oz brushed organic cotton twill with a adjustable 6-panel crown (55\u201361cm) (plain / solid).",
    "specs": [
      "10oz Brushed Organic Cotton Twill",
      "Colorways: Obsidian, Stone, Midnight Navy, Signal Crimson",
      "Finish: Plain / Solid \u00b7 Adjustable 6-panel crown (55\u201361cm)"
    ]
  },
  {
    "id": "mrn-cp-02",
    "sku": "MRN-CP-02",
    "name": "MAREN Fitted Hats",
    "category": "Caps",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 42,
    "fabric": "10oz Brushed Organic Cotton Twill",
    "fit": "Adjustable 6-panel crown (55\u201361cm)",
    "care": "Spot clean with cool water",
    "sizes": [
      "One Size",
      "S/M",
      "L/XL"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/caps/mrn-cp-02-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-02-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-02-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-02-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/caps/mrn-cp-02-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-02-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-02-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-02-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/caps/mrn-cp-02-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-02-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-02-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-02-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/caps/mrn-cp-02-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-02-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-02-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-02-c4-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/caps/mrn-cp-02-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-02-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-02-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-02-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/caps/mrn-cp-02-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-02-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-02-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-02-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/caps/mrn-cp-02-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-02-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-02-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-02-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/caps/mrn-cp-02-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-02-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-02-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-02-c4-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/caps/mrn-cp-02-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-02-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-02-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-02-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/caps/mrn-cp-02-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-02-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-02-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-02-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/caps/mrn-cp-02-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-02-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-02-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-02-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/caps/mrn-cp-02-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-02-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-02-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-02-c4-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/caps/mrn-cp-02-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/caps/mrn-cp-02-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/caps/mrn-cp-02-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/caps/mrn-cp-02-c1-a3.jpg",
    "images": [
      "assets/images/products/caps/mrn-cp-02-c1.jpg"
    ],
    "description": "MAREN Fitted Hats in Obsidian. Crafted in 10oz brushed organic cotton twill with a adjustable 6-panel crown (55\u201361cm) (plain / solid).",
    "specs": [
      "10oz Brushed Organic Cotton Twill",
      "Colorways: Obsidian, Stone, Slate, Signal Crimson",
      "Finish: Plain / Solid \u00b7 Adjustable 6-panel crown (55\u201361cm)"
    ]
  },
  {
    "id": "mrn-cp-03",
    "sku": "MRN-CP-03",
    "name": "MAREN Drip Hats",
    "category": "Caps",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 30,
    "fabric": "10oz Brushed Organic Cotton Twill",
    "fit": "Adjustable 6-panel crown (55\u201361cm)",
    "care": "Spot clean with cool water",
    "sizes": [
      "One Size",
      "S/M",
      "L/XL"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/caps/mrn-cp-03-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-03-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-03-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-03-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/caps/mrn-cp-03-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-03-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-03-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-03-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/caps/mrn-cp-03-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-03-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-03-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-03-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/caps/mrn-cp-03-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-03-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-03-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-03-c4-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/caps/mrn-cp-03-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-03-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-03-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-03-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/caps/mrn-cp-03-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-03-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-03-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-03-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/caps/mrn-cp-03-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-03-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-03-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-03-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/caps/mrn-cp-03-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-03-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-03-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-03-c4-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/caps/mrn-cp-03-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-03-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-03-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-03-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/caps/mrn-cp-03-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-03-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-03-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-03-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Signal Crimson",
        "hex": "#8B2635",
        "image": "assets/images/products/caps/mrn-cp-03-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-03-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-03-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-03-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/caps/mrn-cp-03-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-03-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-03-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-03-c4-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/caps/mrn-cp-03-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/caps/mrn-cp-03-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/caps/mrn-cp-03-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/caps/mrn-cp-03-c1-a3.jpg",
    "images": [
      "assets/images/products/caps/mrn-cp-03-c1.jpg"
    ],
    "description": "MAREN Drip Hats in Obsidian. Crafted in 10oz brushed organic cotton twill with a adjustable 6-panel crown (55\u201361cm) (plain / solid).",
    "specs": [
      "10oz Brushed Organic Cotton Twill",
      "Colorways: Obsidian, Espresso, Signal Crimson, Slate",
      "Finish: Plain / Solid \u00b7 Adjustable 6-panel crown (55\u201361cm)"
    ]
  },
  {
    "id": "mrn-cp-04",
    "sku": "MRN-CP-04",
    "name": "MAREN A Frame LA Snapback Hat 2.0",
    "category": "Caps",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 35,
    "fabric": "10oz Brushed Organic Cotton Twill",
    "fit": "Adjustable 6-panel crown (55\u201361cm)",
    "care": "Spot clean with cool water",
    "sizes": [
      "One Size",
      "S/M",
      "L/XL"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/caps/mrn-cp-04-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-04-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-04-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-04-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/caps/mrn-cp-04-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-04-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-04-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-04-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/caps/mrn-cp-04-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-04-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-04-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-04-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/caps/mrn-cp-04-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-04-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-04-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-04-c4-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/caps/mrn-cp-04-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-04-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-04-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-04-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/caps/mrn-cp-04-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-04-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-04-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-04-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/caps/mrn-cp-04-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-04-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-04-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-04-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/caps/mrn-cp-04-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-04-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-04-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-04-c4-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/caps/mrn-cp-04-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-04-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-04-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-04-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/caps/mrn-cp-04-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-04-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-04-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-04-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/caps/mrn-cp-04-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-04-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-04-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-04-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/caps/mrn-cp-04-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-04-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-04-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-04-c4-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/caps/mrn-cp-04-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/caps/mrn-cp-04-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/caps/mrn-cp-04-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/caps/mrn-cp-04-c1-a3.jpg",
    "images": [
      "assets/images/products/caps/mrn-cp-04-c1.jpg"
    ],
    "description": "MAREN A Frame LA Snapback Hat 2.0 in Obsidian. Crafted in 10oz brushed organic cotton twill with a adjustable 6-panel crown (55\u201361cm) (plain / solid).",
    "specs": [
      "10oz Brushed Organic Cotton Twill",
      "Colorways: Obsidian, Forest Olive, Stone, Midnight Navy",
      "Finish: Plain / Solid \u00b7 Adjustable 6-panel crown (55\u201361cm)"
    ]
  },
  {
    "id": "mrn-cp-05",
    "sku": "MRN-CP-05",
    "name": "MAREN The Immortal Club Hats",
    "category": "Caps",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 32,
    "fabric": "10oz Brushed Organic Cotton Twill",
    "fit": "Adjustable 6-panel crown (55\u201361cm)",
    "care": "Spot clean with cool water",
    "sizes": [
      "One Size",
      "S/M",
      "L/XL"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/caps/mrn-cp-05-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-05-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-05-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-05-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/caps/mrn-cp-05-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-05-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-05-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-05-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/caps/mrn-cp-05-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-05-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-05-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-05-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/caps/mrn-cp-05-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-05-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-05-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-05-c4-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/caps/mrn-cp-05-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-05-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-05-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-05-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/caps/mrn-cp-05-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-05-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-05-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-05-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/caps/mrn-cp-05-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-05-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-05-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-05-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/caps/mrn-cp-05-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-05-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-05-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-05-c4-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/caps/mrn-cp-05-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-05-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-05-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-05-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/caps/mrn-cp-05-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-05-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-05-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-05-c2-a3.jpg"
          }
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1D293B",
        "image": "assets/images/products/caps/mrn-cp-05-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-05-c3.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-05-c3-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-05-c3-a3.jpg"
          }
        ]
      },
      {
        "name": "Slate",
        "hex": "#64748B",
        "image": "assets/images/products/caps/mrn-cp-05-c4.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-05-c4.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-05-c4-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-05-c4-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/caps/mrn-cp-05-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/caps/mrn-cp-05-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/caps/mrn-cp-05-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/caps/mrn-cp-05-c1-a3.jpg",
    "images": [
      "assets/images/products/caps/mrn-cp-05-c1.jpg"
    ],
    "description": "MAREN The Immortal Club Hats in Obsidian. Crafted in 10oz brushed organic cotton twill with a adjustable 6-panel crown (55\u201361cm) (graphic print).",
    "specs": [
      "10oz Brushed Organic Cotton Twill",
      "Colorways: Obsidian, Stone, Midnight Navy, Slate",
      "Finish: Graphic Print \u00b7 Adjustable 6-panel crown (55\u201361cm)"
    ]
  },
  {
    "id": "mrn-cp-06",
    "sku": "MRN-CP-06",
    "name": "MAREN 5 Panel Skull Hat",
    "category": "Caps",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 35,
    "fabric": "10oz Brushed Organic Cotton Twill",
    "fit": "Adjustable 6-panel crown (55\u201361cm)",
    "care": "Spot clean with cool water",
    "sizes": [
      "One Size",
      "S/M",
      "L/XL"
    ],
    "variants": [
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/caps/mrn-cp-06-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-06-c1.jpg"
          }
        ]
      },
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/caps/mrn-cp-06-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-06-c2.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/caps/mrn-cp-06-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-06-c3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/caps/mrn-cp-06-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-06-c1.jpg"
          }
        ]
      },
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/caps/mrn-cp-06-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-06-c2.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/caps/mrn-cp-06-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-06-c3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Forest Olive",
        "hex": "#3B4D3B",
        "image": "assets/images/products/caps/mrn-cp-06-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-06-c1.jpg"
          }
        ]
      },
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/caps/mrn-cp-06-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-06-c2.jpg"
          }
        ]
      },
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/caps/mrn-cp-06-c3.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-06-c3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/caps/mrn-cp-06-c1.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/caps/mrn-cp-06-c1.jpg",
    "images": [
      "assets/images/products/caps/mrn-cp-06-c1.jpg"
    ],
    "description": "MAREN 5 Panel Skull Hat in Forest Olive. Crafted in 10oz brushed organic cotton twill with a adjustable 6-panel crown (55\u201361cm) (graphic print).",
    "specs": [
      "10oz Brushed Organic Cotton Twill",
      "Colorways: Forest Olive, Obsidian, Bone",
      "Finish: Graphic Print \u00b7 Adjustable 6-panel crown (55\u201361cm)"
    ]
  },
  {
    "id": "mrn-cp-07",
    "sku": "MRN-CP-07",
    "name": "MAREN Skull Beanies",
    "category": "Caps",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 78,
    "fabric": "10oz Brushed Organic Cotton Twill",
    "fit": "Adjustable 6-panel crown (55\u201361cm)",
    "care": "Spot clean with cool water",
    "sizes": [
      "One Size",
      "S/M",
      "L/XL"
    ],
    "variants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/caps/mrn-cp-07-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-07-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-07-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-07-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/caps/mrn-cp-07-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-07-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-07-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-07-c2-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/caps/mrn-cp-07-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-07-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-07-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-07-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/caps/mrn-cp-07-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-07-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-07-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-07-c2-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1C1E22",
        "image": "assets/images/products/caps/mrn-cp-07-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-07-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-07-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-07-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Stone",
        "hex": "#B8B3A8",
        "image": "assets/images/products/caps/mrn-cp-07-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-07-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-07-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-07-c2-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/caps/mrn-cp-07-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/caps/mrn-cp-07-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/caps/mrn-cp-07-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/caps/mrn-cp-07-c1-a3.jpg",
    "images": [
      "assets/images/products/caps/mrn-cp-07-c1.jpg"
    ],
    "description": "MAREN Skull Beanies in Obsidian. Crafted in 10oz brushed organic cotton twill with a adjustable 6-panel crown (55\u201361cm) (graphic print).",
    "specs": [
      "10oz Brushed Organic Cotton Twill",
      "Colorways: Obsidian, Stone",
      "Finish: Graphic Print \u00b7 Adjustable 6-panel crown (55\u201361cm)"
    ]
  },
  {
    "id": "mrn-cp-08",
    "sku": "MRN-CP-08",
    "name": "MAREN 5 Panel Initial Hat",
    "category": "Caps",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 40,
    "fabric": "10oz Brushed Organic Cotton Twill",
    "fit": "Adjustable 6-panel crown (55\u201361cm)",
    "care": "Spot clean with cool water",
    "sizes": [
      "One Size",
      "S/M",
      "L/XL"
    ],
    "variants": [
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/caps/mrn-cp-08-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-08-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-08-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-08-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/caps/mrn-cp-08-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-08-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-08-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-08-c2-a3.jpg"
          }
        ]
      }
    ],
    "colorVariants": [
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/caps/mrn-cp-08-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-08-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-08-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-08-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/caps/mrn-cp-08-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-08-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-08-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-08-c2-a3.jpg"
          }
        ]
      }
    ],
    "colors": [
      {
        "name": "Bone",
        "hex": "#EAE4D7",
        "image": "assets/images/products/caps/mrn-cp-08-c1.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-08-c1.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-08-c1-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-08-c1-a3.jpg"
          }
        ]
      },
      {
        "name": "Espresso",
        "hex": "#5C4033",
        "image": "assets/images/products/caps/mrn-cp-08-c2.jpg",
        "gallery": [
          {
            "angle": "Front View",
            "src": "assets/images/products/caps/mrn-cp-08-c2.jpg"
          },
          {
            "angle": "Angle 2",
            "src": "assets/images/products/caps/mrn-cp-08-c2-a2.jpg"
          },
          {
            "angle": "Angle 3",
            "src": "assets/images/products/caps/mrn-cp-08-c2-a3.jpg"
          }
        ]
      }
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/caps/mrn-cp-08-c1.jpg"
      },
      {
        "angle": "Angle 2",
        "src": "assets/images/products/caps/mrn-cp-08-c1-a2.jpg"
      },
      {
        "angle": "Angle 3",
        "src": "assets/images/products/caps/mrn-cp-08-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/caps/mrn-cp-08-c1-a3.jpg",
    "images": [
      "assets/images/products/caps/mrn-cp-08-c1.jpg"
    ],
    "description": "MAREN 5 Panel Initial Hat in Bone. Crafted in 10oz brushed organic cotton twill with a adjustable 6-panel crown (55\u201361cm) (graphic print).",
    "specs": [
      "10oz Brushed Organic Cotton Twill",
      "Colorways: Bone, Espresso",
      "Finish: Graphic Print \u00b7 Adjustable 6-panel crown (55\u201361cm)"
    ]
  }
];

  global.MAREN_DATA = {
    categories: CATEGORIES,
    products: products,
    promos: {
      WEB: 0.20,
      PROJECT: 0.25,
      WEB50: 0.10,
      FIT15: 0.15,
      MAREN10: 0.10
    },
    reviews: [
      {
        name: 'Stephen',
        role: 'Verified Buyer',
        count: '27 reviews',
        date: '6 months ago',
        avatar: 'assets/images/avatar-1.jpg',
        quote: 'The 450gsm plain hoodie weight is unreal, the stitching held cleanly after ten washes, and the boxy cut sits just right.'
      },
      {
        name: 'Robert',
        role: 'Style Member',
        count: '27 reviews',
        date: '6 months ago',
        avatar: 'assets/images/avatar-2.jpg',
        quote: 'Ordered the sportswear training kit and structured jacket—breathable on morning runs and sharp enough for evening dinners.'
      },
      {
        name: 'Tariq',
        role: 'Verified Buyer',
        count: '19 reviews',
        date: '3 months ago',
        avatar: 'assets/images/avatar-3.jpg',
        quote: 'Love being able to pick between clean plain staples and bold graphic prints in the same fit across jeans, tees, caps, and sweatpants.'
      },
      {
        name: 'Daniel',
        role: 'Atelier Client',
        count: '34 reviews',
        date: '1 month ago',
        avatar: 'assets/images/avatar-4.jpg',
        quote: 'Complimentary trouser hemming turned my washed straight jeans and fleece joggers into my daily uniform within forty-eight hours.'
      }
    ],
    boutiques: [
      {
        city: 'Alexandria',
        mainImage: 'assets/images/boutique-main.jpg',
        leftImage: 'assets/images/boutique-side-2.jpg',
        rightImage: 'assets/images/boutique-side-1.jpg',
        indicatorOffset: 304
      },
      {
        city: 'Smouha',
        mainImage: 'assets/images/boutique-side-1.jpg',
        leftImage: 'assets/images/boutique-main.jpg',
        rightImage: 'assets/images/boutique-side-2.jpg',
        indicatorOffset: 560
      },
      {
        city: 'San Stefano',
        mainImage: 'assets/images/boutique-side-2.jpg',
        leftImage: 'assets/images/boutique-side-1.jpg',
        rightImage: 'assets/images/boutique-main.jpg',
        indicatorOffset: 816
      }
    ]
  };
})(window);
