// Seed data extracted from Phase 1 MAREN catalog (64 products across 8 categories)
const CATEGORIES = [
  "Sweatshirts",
  "Jackets",
  "Sneakers",
  "Sportswear",
  "Jeans",
  "Sweatpants",
  "T-Shirts",
  "Caps"
];

const PROMOS = {
  "WEB": 0.2,
  "PROJECT": 0.25,
  "WEB50": 0.1,
  "FIT15": 0.15,
  "MAREN10": 0.1
};

const products = [
  {
    "sku": "MRN-SW-01",
    "name": "MAREN Hazey Cloud Hoodies",
    "category": "Sweatshirts",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 66,
    "description": "MAREN Hazey Cloud Hoodies in Obsidian. Crafted in 450gsm heavyweight loopback cotton with a relaxed drop-shoulder boxy cut (plain / solid).",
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
    "images": [
      "assets/images/products/sweatshirts/mrn-sw-01-c1.jpg"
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
    "specs": [
      "450gsm Heavyweight Loopback Cotton",
      "Colorways: Obsidian, Slate, Stone, Signal Crimson",
      "Finish: Plain / Solid \u00b7 Relaxed drop-shoulder boxy cut"
    ],
    "stock": 25,
    "featured": true
  },
  {
    "sku": "MRN-SW-02",
    "name": "MAREN Lounge Collection",
    "category": "Sweatshirts",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 58,
    "description": "MAREN Lounge Collection in Obsidian. Crafted in 450gsm heavyweight loopback cotton with a relaxed drop-shoulder boxy cut (plain / solid).",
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
    "images": [
      "assets/images/products/sweatshirts/mrn-sw-02-c1.jpg"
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
    "specs": [
      "450gsm Heavyweight Loopback Cotton",
      "Colorways: Obsidian, Espresso, Stone, Midnight Navy",
      "Finish: Plain / Solid \u00b7 Relaxed drop-shoulder boxy cut"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-SW-03",
    "name": "MAREN Y2k Collection",
    "category": "Sweatshirts",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 48,
    "description": "MAREN Y2k Collection in Obsidian. Crafted in 450gsm heavyweight loopback cotton with a relaxed drop-shoulder boxy cut (plain / solid).",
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
    "images": [
      "assets/images/products/sweatshirts/mrn-sw-03-c1.jpg"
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
    "specs": [
      "450gsm Heavyweight Loopback Cotton",
      "Colorways: Obsidian, Espresso, Washed Charcoal, Signal Crimson",
      "Finish: Plain / Solid \u00b7 Relaxed drop-shoulder boxy cut"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-SW-04",
    "name": "MAREN Monarch Zip up Hoodie",
    "category": "Sweatshirts",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 50,
    "description": "MAREN Monarch Zip up Hoodie in Obsidian. Crafted in 450gsm heavyweight loopback cotton with a relaxed drop-shoulder boxy cut (plain / solid).",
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
    "images": [
      "assets/images/products/sweatshirts/mrn-sw-04-c1.jpg"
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
    "specs": [
      "450gsm Heavyweight Loopback Cotton",
      "Colorways: Obsidian, Bone, Forest Olive, Midnight Navy",
      "Finish: Plain / Solid \u00b7 Relaxed drop-shoulder boxy cut"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-SW-05",
    "name": "MAREN Saint Hoodies",
    "category": "Sweatshirts",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 65,
    "description": "MAREN Saint Hoodies in Obsidian. Crafted in 450gsm heavyweight loopback cotton with a relaxed drop-shoulder boxy cut (graphic print).",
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
    "images": [
      "assets/images/products/sweatshirts/mrn-sw-05-c1.jpg"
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
    "specs": [
      "450gsm Heavyweight Loopback Cotton",
      "Colorways: Obsidian, Slate, Stone, Bone",
      "Finish: Graphic Print \u00b7 Relaxed drop-shoulder boxy cut"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-SW-06",
    "name": "MAREN Saint Zip Ups",
    "category": "Sweatshirts",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 72,
    "description": "MAREN Saint Zip Ups in Obsidian. Crafted in 450gsm heavyweight loopback cotton with a relaxed drop-shoulder boxy cut (graphic print).",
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
    "images": [
      "assets/images/products/sweatshirts/mrn-sw-06-c1.jpg"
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
    "specs": [
      "450gsm Heavyweight Loopback Cotton",
      "Colorways: Obsidian, Slate, Stone, Bone",
      "Finish: Graphic Print \u00b7 Relaxed drop-shoulder boxy cut"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-SW-07",
    "name": "MAREN Heavy Basic Crewneck Sweater",
    "category": "Sweatshirts",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 38,
    "description": "MAREN Heavy Basic Crewneck Sweater in Washed Charcoal. Crafted in 450gsm heavyweight loopback cotton with a relaxed drop-shoulder boxy cut (graphic print).",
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
    "images": [
      "assets/images/products/sweatshirts/mrn-sw-07-c1.jpg"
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
    "specs": [
      "450gsm Heavyweight Loopback Cotton",
      "Colorways: Washed Charcoal, Stone, Obsidian",
      "Finish: Graphic Print \u00b7 Relaxed drop-shoulder boxy cut"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-SW-08",
    "name": "MAREN The Immortal Club Zip Ups",
    "category": "Sweatshirts",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 60,
    "description": "MAREN The Immortal Club Zip Ups in Obsidian. Crafted in 450gsm heavyweight loopback cotton with a relaxed drop-shoulder boxy cut (graphic print).",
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
    "images": [
      "assets/images/products/sweatshirts/mrn-sw-08-c1.jpg"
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
    "specs": [
      "450gsm Heavyweight Loopback Cotton",
      "Colorways: Obsidian, Stone, Midnight Navy",
      "Finish: Graphic Print \u00b7 Relaxed drop-shoulder boxy cut"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-JK-01",
    "name": "MAREN Venom Track Jackets",
    "category": "Jackets",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 62,
    "description": "MAREN Venom Track Jackets in Obsidian. Crafted in 14oz heavyweight cotton canvas & technical nylon with a structured relaxed outerwear block (plain / solid).",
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
    "images": [
      "assets/images/products/jackets/mrn-jk-01-c1.jpg"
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
    "specs": [
      "14oz Heavyweight Cotton Canvas & Technical Nylon",
      "Colorways: Obsidian, Slate, Stone, Signal Crimson",
      "Finish: Plain / Solid \u00b7 Structured relaxed outerwear block"
    ],
    "stock": 25,
    "featured": true
  },
  {
    "sku": "MRN-JK-02",
    "name": "MAREN Euro Street Puffer Jackets",
    "category": "Jackets",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 100,
    "description": "MAREN Euro Street Puffer Jackets in Obsidian. Crafted in 14oz heavyweight cotton canvas & technical nylon with a structured relaxed outerwear block (plain / solid).",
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
    "images": [
      "assets/images/products/jackets/mrn-jk-02-c1.jpg"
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
    "specs": [
      "14oz Heavyweight Cotton Canvas & Technical Nylon",
      "Colorways: Obsidian, Forest Olive, Signal Crimson",
      "Finish: Plain / Solid \u00b7 Structured relaxed outerwear block"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-JK-03",
    "name": "MAREN Hooded Work Jacket",
    "category": "Jackets",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 116,
    "description": "MAREN Hooded Work Jacket in Forest Olive. Crafted in 14oz heavyweight cotton canvas & technical nylon with a structured relaxed outerwear block (plain / solid).",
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
    "images": [
      "assets/images/products/jackets/mrn-jk-03-c1.jpg"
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
    "specs": [
      "14oz Heavyweight Cotton Canvas & Technical Nylon",
      "Colorways: Forest Olive, Bone",
      "Finish: Plain / Solid \u00b7 Structured relaxed outerwear block"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-JK-04",
    "name": "MAREN Leather Oversized Bomber Jacket",
    "category": "Jackets",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 108,
    "description": "MAREN Leather Oversized Bomber Jacket in Espresso. Crafted in 14oz heavyweight cotton canvas & technical nylon with a structured relaxed outerwear block (plain / solid).",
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
    "images": [
      "assets/images/products/jackets/mrn-jk-04-c1.jpg"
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
    "specs": [
      "14oz Heavyweight Cotton Canvas & Technical Nylon",
      "Colorways: Espresso, Obsidian",
      "Finish: Plain / Solid \u00b7 Structured relaxed outerwear block"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-JK-05",
    "name": "MAREN Plaid Hooded Zip Up Jacket",
    "category": "Jackets",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 88,
    "description": "MAREN Plaid Hooded Zip Up Jacket in Espresso. Crafted in 14oz heavyweight cotton canvas & technical nylon with a structured relaxed outerwear block (graphic print).",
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
    "images": [
      "assets/images/products/jackets/mrn-jk-05-c1.jpg"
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
    "specs": [
      "14oz Heavyweight Cotton Canvas & Technical Nylon",
      "Colorways: Espresso",
      "Finish: Graphic Print \u00b7 Structured relaxed outerwear block"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-JK-06",
    "name": "MAREN Flocked Hooded Zip Up Work Jacket",
    "category": "Jackets",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 128,
    "description": "MAREN Flocked Hooded Zip Up Work Jacket in Forest Olive. Crafted in 14oz heavyweight cotton canvas & technical nylon with a structured relaxed outerwear block (graphic print).",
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
    "images": [
      "assets/images/products/jackets/mrn-jk-06-c1.jpg"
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
    "specs": [
      "14oz Heavyweight Cotton Canvas & Technical Nylon",
      "Colorways: Forest Olive",
      "Finish: Graphic Print \u00b7 Structured relaxed outerwear block"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-JK-07",
    "name": "MAREN Flocked M65 Jacket",
    "category": "Jackets",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 108,
    "description": "MAREN Flocked M65 Jacket in Sand. Crafted in 14oz heavyweight cotton canvas & technical nylon with a structured relaxed outerwear block (graphic print).",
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
    "images": [
      "assets/images/products/jackets/mrn-jk-07-c1.jpg"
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
    "specs": [
      "14oz Heavyweight Cotton Canvas & Technical Nylon",
      "Colorways: Sand",
      "Finish: Graphic Print \u00b7 Structured relaxed outerwear block"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-JK-08",
    "name": "MAREN Skeleton Bomber Jacket",
    "category": "Jackets",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 138,
    "description": "MAREN Skeleton Bomber Jacket in Obsidian. Crafted in 14oz heavyweight cotton canvas & technical nylon with a structured relaxed outerwear block (graphic print).",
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
    "images": [
      "assets/images/products/jackets/mrn-jk-08-c1.jpg"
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
    "specs": [
      "14oz Heavyweight Cotton Canvas & Technical Nylon",
      "Colorways: Obsidian",
      "Finish: Graphic Print \u00b7 Structured relaxed outerwear block"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-SN-01",
    "name": "MAREN The Royale 2.0",
    "category": "Sneakers",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 199,
    "description": "MAREN The Royale 2.0 in Bone. Crafted in full-grain nubuck, suede & vulcanized rubber with a true-to-size european last (plain / solid).",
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
    "images": [
      "assets/images/products/sneakers/mrn-sn-01-c1.jpg"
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
    "specs": [
      "Full-Grain Nubuck, Suede & Vulcanized Rubber",
      "Colorways: Bone, Sand, Obsidian, Espresso",
      "Finish: Plain / Solid \u00b7 True-to-size European last"
    ],
    "stock": 25,
    "featured": true
  },
  {
    "sku": "MRN-SN-02",
    "name": "MAREN The Kingston",
    "category": "Sneakers",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 199,
    "description": "MAREN The Kingston in Sand. Crafted in full-grain nubuck, suede & vulcanized rubber with a true-to-size european last (plain / solid).",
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
    "images": [
      "assets/images/products/sneakers/mrn-sn-02-c1.jpg"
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
    "specs": [
      "Full-Grain Nubuck, Suede & Vulcanized Rubber",
      "Colorways: Sand, Midnight Navy, Bone, Stone",
      "Finish: Plain / Solid \u00b7 True-to-size European last"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-SN-03",
    "name": "MAREN Men's Tree Runner NZ",
    "category": "Sneakers",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 120,
    "description": "MAREN Men's Tree Runner NZ in Bone. Crafted in full-grain nubuck, suede & vulcanized rubber with a true-to-size european last (plain / solid).",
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
    "images": [
      "assets/images/products/sneakers/mrn-sn-03-c1.jpg"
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
    "specs": [
      "Full-Grain Nubuck, Suede & Vulcanized Rubber",
      "Colorways: Bone, Obsidian, Forest Olive",
      "Finish: Plain / Solid \u00b7 True-to-size European last"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-SN-04",
    "name": "MAREN Men's Cruiser",
    "category": "Sneakers",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 120,
    "description": "MAREN Men's Cruiser in Bone. Crafted in full-grain nubuck, suede & vulcanized rubber with a true-to-size european last (plain / solid).",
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
    "images": [
      "assets/images/products/sneakers/mrn-sn-04-c1.jpg"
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
    "specs": [
      "Full-Grain Nubuck, Suede & Vulcanized Rubber",
      "Colorways: Bone, Sand, Forest Olive",
      "Finish: Plain / Solid \u00b7 True-to-size European last"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-SN-05",
    "name": "MAREN Men's Varsity",
    "category": "Sneakers",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 72,
    "description": "MAREN Men's Varsity in Obsidian. Crafted in full-grain nubuck, suede & vulcanized rubber with a true-to-size european last (graphic print).",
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
    "images": [
      "assets/images/products/sneakers/mrn-sn-05-c1.jpg"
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
    "specs": [
      "Full-Grain Nubuck, Suede & Vulcanized Rubber",
      "Colorways: Obsidian, Bone",
      "Finish: Graphic Print \u00b7 True-to-size European last"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-SN-06",
    "name": "MAREN Men's Varsity Cruiser",
    "category": "Sneakers",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 115,
    "description": "MAREN Men's Varsity Cruiser in Obsidian. Crafted in full-grain nubuck, suede & vulcanized rubber with a true-to-size european last (graphic print).",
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
    "images": [
      "assets/images/products/sneakers/mrn-sn-06-c1.jpg"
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
    "specs": [
      "Full-Grain Nubuck, Suede & Vulcanized Rubber",
      "Colorways: Obsidian, Forest Olive",
      "Finish: Graphic Print \u00b7 True-to-size European last"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-SN-07",
    "name": "MAREN The Charlie Distressed",
    "category": "Sneakers",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 215,
    "description": "MAREN The Charlie Distressed in Stone. Crafted in full-grain nubuck, suede & vulcanized rubber with a true-to-size european last (graphic print).",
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
    "images": [
      "assets/images/products/sneakers/mrn-sn-07-c1.jpg"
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
    "specs": [
      "Full-Grain Nubuck, Suede & Vulcanized Rubber",
      "Colorways: Stone, Obsidian",
      "Finish: Graphic Print \u00b7 True-to-size European last"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-SN-08",
    "name": "MAREN Men's Cruiser Canvas Slip On",
    "category": "Sneakers",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 110,
    "description": "MAREN Men's Cruiser Canvas Slip On in Bone. Crafted in full-grain nubuck, suede & vulcanized rubber with a true-to-size european last (graphic print).",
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
    "images": [
      "assets/images/products/sneakers/mrn-sn-08-c1.jpg"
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
    "specs": [
      "Full-Grain Nubuck, Suede & Vulcanized Rubber",
      "Colorways: Bone",
      "Finish: Graphic Print \u00b7 True-to-size European last"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-SP-01",
    "name": "MAREN Rocket Rib Tanks",
    "category": "Sportswear",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 30,
    "description": "MAREN Rocket Rib Tanks in Obsidian. Crafted in 280gsm four-way stretch technical interlock with a athletic tapered articulated fit (plain / solid).",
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
    "images": [
      "assets/images/products/sportswear/mrn-sp-01-c1.jpg"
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
    "specs": [
      "280gsm Four-Way Stretch Technical Interlock",
      "Colorways: Obsidian, Forest Olive, Midnight Navy, Signal Crimson",
      "Finish: Plain / Solid \u00b7 Athletic tapered articulated fit"
    ],
    "stock": 25,
    "featured": true
  },
  {
    "sku": "MRN-SP-02",
    "name": "MAREN Foundation Track Pants",
    "category": "Sportswear",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 54,
    "description": "MAREN Foundation Track Pants in Obsidian. Crafted in 280gsm four-way stretch technical interlock with a athletic tapered articulated fit (plain / solid).",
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
    "images": [
      "assets/images/products/sportswear/mrn-sp-02-c1.jpg"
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
    "specs": [
      "280gsm Four-Way Stretch Technical Interlock",
      "Colorways: Obsidian, Washed Charcoal, Forest Olive, Midnight Navy",
      "Finish: Plain / Solid \u00b7 Athletic tapered articulated fit"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-SP-03",
    "name": "MAREN Golds Gym Ringer Tees",
    "category": "Sportswear",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 42,
    "description": "MAREN Golds Gym Ringer Tees in Obsidian. Crafted in 280gsm four-way stretch technical interlock with a athletic tapered articulated fit (plain / solid).",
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
    "images": [
      "assets/images/products/sportswear/mrn-sp-03-c1.jpg"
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
    "specs": [
      "280gsm Four-Way Stretch Technical Interlock",
      "Colorways: Obsidian, Signal Crimson, Stone, Bone",
      "Finish: Plain / Solid \u00b7 Athletic tapered articulated fit"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-SP-04",
    "name": "MAREN Golds Gym Classic Stringers",
    "category": "Sportswear",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 38,
    "description": "MAREN Golds Gym Classic Stringers in Obsidian. Crafted in 280gsm four-way stretch technical interlock with a athletic tapered articulated fit (plain / solid).",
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
    "images": [
      "assets/images/products/sportswear/mrn-sp-04-c1.jpg"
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
    "specs": [
      "280gsm Four-Way Stretch Technical Interlock",
      "Colorways: Obsidian, Slate, Signal Crimson, Bone",
      "Finish: Plain / Solid \u00b7 Athletic tapered articulated fit"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-SP-05",
    "name": "MAREN Immortal Killer Joggers",
    "category": "Sportswear",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 50,
    "description": "MAREN Immortal Killer Joggers in Obsidian. Crafted in 280gsm four-way stretch technical interlock with a athletic tapered articulated fit (graphic print).",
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
    "images": [
      "assets/images/products/sportswear/mrn-sp-05-c1.jpg"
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
    "specs": [
      "280gsm Four-Way Stretch Technical Interlock",
      "Colorways: Obsidian, Forest Olive, Signal Crimson, Stone",
      "Finish: Graphic Print \u00b7 Athletic tapered articulated fit"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-SP-06",
    "name": "MAREN The Immortal Club Joggers",
    "category": "Sportswear",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 52,
    "description": "MAREN The Immortal Club Joggers in Obsidian. Crafted in 280gsm four-way stretch technical interlock with a athletic tapered articulated fit (graphic print).",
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
    "images": [
      "assets/images/products/sportswear/mrn-sp-06-c1.jpg"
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
    "specs": [
      "280gsm Four-Way Stretch Technical Interlock",
      "Colorways: Obsidian, Stone, Midnight Navy",
      "Finish: Graphic Print \u00b7 Athletic tapered articulated fit"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-SP-07",
    "name": "MAREN Retro Cuffed Joggers",
    "category": "Sportswear",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 50,
    "description": "MAREN Retro Cuffed Joggers in Obsidian. Crafted in 280gsm four-way stretch technical interlock with a athletic tapered articulated fit (graphic print).",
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
    "images": [
      "assets/images/products/sportswear/mrn-sp-07-c1.jpg"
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
    "specs": [
      "280gsm Four-Way Stretch Technical Interlock",
      "Colorways: Obsidian, Signal Crimson, Washed Charcoal",
      "Finish: Graphic Print \u00b7 Athletic tapered articulated fit"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-SP-08",
    "name": "MAREN Side Snap Striped Track Pants",
    "category": "Sportswear",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 42,
    "description": "MAREN Side Snap Striped Track Pants in Signal Crimson. Crafted in 280gsm four-way stretch technical interlock with a athletic tapered articulated fit (graphic print).",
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
    "images": [
      "assets/images/products/sportswear/mrn-sp-08-c1.jpg"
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
    "specs": [
      "280gsm Four-Way Stretch Technical Interlock",
      "Colorways: Signal Crimson, Obsidian",
      "Finish: Graphic Print \u00b7 Athletic tapered articulated fit"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-JN-01",
    "name": "MAREN Loose Essential Jeans",
    "category": "Jeans",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 65,
    "description": "MAREN Loose Essential Jeans in Obsidian. Crafted in 14.5oz japanese selvedge & ring-spun denim with a relaxed straight / stacked leg block (plain / solid).",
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
    "images": [
      "assets/images/products/jeans/mrn-jn-01-c1.jpg"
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
    "specs": [
      "14.5oz Japanese Selvedge & Ring-Spun Denim",
      "Colorways: Obsidian, Slate, Midnight Navy, Bone",
      "Finish: Plain / Solid \u00b7 Relaxed straight / stacked leg block"
    ],
    "stock": 25,
    "featured": true
  },
  {
    "sku": "MRN-JN-02",
    "name": "MAREN Baggy Ass Jeans",
    "category": "Jeans",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 72,
    "description": "MAREN Baggy Ass Jeans in Obsidian. Crafted in 14.5oz japanese selvedge & ring-spun denim with a relaxed straight / stacked leg block (plain / solid).",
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
    "images": [
      "assets/images/products/jeans/mrn-jn-02-c1.jpg"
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
    "specs": [
      "14.5oz Japanese Selvedge & Ring-Spun Denim",
      "Colorways: Obsidian, Midnight Navy, Slate",
      "Finish: Plain / Solid \u00b7 Relaxed straight / stacked leg block"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-JN-03",
    "name": "MAREN Backstreet Baggy Jeans",
    "category": "Jeans",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 70,
    "description": "MAREN Backstreet Baggy Jeans in Obsidian. Crafted in 14.5oz japanese selvedge & ring-spun denim with a relaxed straight / stacked leg block (plain / solid).",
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
    "images": [
      "assets/images/products/jeans/mrn-jn-03-c1.jpg"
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
    "specs": [
      "14.5oz Japanese Selvedge & Ring-Spun Denim",
      "Colorways: Obsidian, Slate, Midnight Navy",
      "Finish: Plain / Solid \u00b7 Relaxed straight / stacked leg block"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-JN-04",
    "name": "MAREN Perfect Straight Cut Jeans",
    "category": "Jeans",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 40,
    "description": "MAREN Perfect Straight Cut Jeans in Obsidian. Crafted in 14.5oz japanese selvedge & ring-spun denim with a relaxed straight / stacked leg block (plain / solid).",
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
    "images": [
      "assets/images/products/jeans/mrn-jn-04-c1.jpg"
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
    "specs": [
      "14.5oz Japanese Selvedge & Ring-Spun Denim",
      "Colorways: Obsidian, Slate, Midnight Navy",
      "Finish: Plain / Solid \u00b7 Relaxed straight / stacked leg block"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-JN-05",
    "name": "MAREN Baggy Denim",
    "category": "Jeans",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 28,
    "description": "MAREN Baggy Denim in Slate. Crafted in 14.5oz japanese selvedge & ring-spun denim with a relaxed straight / stacked leg block (graphic print).",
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
    "images": [
      "assets/images/products/jeans/mrn-jn-05-c1-a3.jpg"
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/jeans/mrn-jn-05-c1-a3.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/jeans/mrn-jn-05-c1-a3.jpg",
    "specs": [
      "14.5oz Japanese Selvedge & Ring-Spun Denim",
      "Colorways: Slate, Espresso, Sand, Obsidian",
      "Finish: Graphic Print \u00b7 Relaxed straight / stacked leg block"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-JN-06",
    "name": "MAREN Bootcut Denim",
    "category": "Jeans",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 32,
    "description": "MAREN Bootcut Denim in Slate. Crafted in 14.5oz japanese selvedge & ring-spun denim with a relaxed straight / stacked leg block (graphic print).",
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
    "images": [
      "assets/images/products/jeans/mrn-jn-06-c1.jpg"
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
    "specs": [
      "14.5oz Japanese Selvedge & Ring-Spun Denim",
      "Colorways: Slate, Espresso, Sand",
      "Finish: Graphic Print \u00b7 Relaxed straight / stacked leg block"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-JN-07",
    "name": "MAREN Ultra Baggy Pocketeer Denim",
    "category": "Jeans",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 40,
    "description": "MAREN Ultra Baggy Pocketeer Denim in Sand. Crafted in 14.5oz japanese selvedge & ring-spun denim with a relaxed straight / stacked leg block (graphic print).",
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
    "images": [
      "assets/images/products/jeans/mrn-jn-07-c2-a2.jpg"
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/jeans/mrn-jn-07-c2-a2.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/jeans/mrn-jn-07-c2-a2.jpg",
    "specs": [
      "14.5oz Japanese Selvedge & Ring-Spun Denim",
      "Colorways: Sand, Washed Charcoal",
      "Finish: Graphic Print \u00b7 Relaxed straight / stacked leg block"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-JN-08",
    "name": "MAREN Destroyed Skinny Denim",
    "category": "Jeans",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 88,
    "description": "MAREN Destroyed Skinny Denim in Slate. Crafted in 14.5oz japanese selvedge & ring-spun denim with a relaxed straight / stacked leg block (graphic print).",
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
    "images": [
      "assets/images/products/jeans/mrn-jn-08-c1-a2.jpg"
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/jeans/mrn-jn-08-c1-a2.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/jeans/mrn-jn-08-c1-a2.jpg",
    "specs": [
      "14.5oz Japanese Selvedge & Ring-Spun Denim",
      "Colorways: Slate, Obsidian",
      "Finish: Graphic Print \u00b7 Relaxed straight / stacked leg block"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-PT-01",
    "name": "MAREN Cinched Baggy Sweatpants",
    "category": "Sweatpants",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 78,
    "description": "MAREN Cinched Baggy Sweatpants in Washed Charcoal. Crafted in 440gsm brushed fleece cotton with a relaxed wide-leg / cuffed silhouette (plain / solid).",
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
    "images": [
      "assets/images/products/sweatpants/mrn-pt-01-c1-a2.jpg"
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
    "specs": [
      "440gsm Brushed Fleece Cotton",
      "Colorways: Washed Charcoal, Forest Olive, Espresso, Stone",
      "Finish: Plain / Solid \u00b7 Relaxed wide-leg / cuffed silhouette"
    ],
    "stock": 25,
    "featured": true
  },
  {
    "sku": "MRN-PT-02",
    "name": "MAREN Contrast Bootcut Sweatpants",
    "category": "Sweatpants",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 38,
    "description": "MAREN Contrast Bootcut Sweatpants in Obsidian. Crafted in 440gsm brushed fleece cotton with a relaxed wide-leg / cuffed silhouette (plain / solid).",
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
    "images": [
      "assets/images/products/sweatpants/mrn-pt-02-c1-a2.jpg"
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/sweatpants/mrn-pt-02-c1-a2.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/sweatpants/mrn-pt-02-c1-a2.jpg",
    "specs": [
      "440gsm Brushed Fleece Cotton",
      "Colorways: Obsidian, Stone",
      "Finish: Plain / Solid \u00b7 Relaxed wide-leg / cuffed silhouette"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-PT-03",
    "name": "MAREN Cross Seamed Sweatpants",
    "category": "Sweatpants",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 38,
    "description": "MAREN Cross Seamed Sweatpants in Washed Charcoal. Crafted in 440gsm brushed fleece cotton with a relaxed wide-leg / cuffed silhouette (plain / solid).",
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
    "images": [
      "assets/images/products/sweatpants/mrn-pt-03-c1.jpg"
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
    "specs": [
      "440gsm Brushed Fleece Cotton",
      "Colorways: Washed Charcoal, Espresso",
      "Finish: Plain / Solid \u00b7 Relaxed wide-leg / cuffed silhouette"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-PT-04",
    "name": "MAREN Heavy Basic Sweatpants",
    "category": "Sweatpants",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 124,
    "description": "MAREN Heavy Basic Sweatpants in Obsidian. Crafted in 440gsm brushed fleece cotton with a relaxed wide-leg / cuffed silhouette (plain / solid).",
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
    "images": [
      "assets/images/products/sweatpants/mrn-pt-04-c1-a2.jpg"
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
    "specs": [
      "440gsm Brushed Fleece Cotton",
      "Colorways: Obsidian, Washed Charcoal",
      "Finish: Plain / Solid \u00b7 Relaxed wide-leg / cuffed silhouette"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-PT-05",
    "name": "MAREN Ultra Baggy Skeleton Sweatpants",
    "category": "Sweatpants",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 88,
    "description": "MAREN Ultra Baggy Skeleton Sweatpants in Washed Charcoal. Crafted in 440gsm brushed fleece cotton with a relaxed wide-leg / cuffed silhouette (graphic print).",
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
    "images": [
      "assets/images/products/sweatpants/mrn-pt-05-c1.jpg"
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
    "specs": [
      "440gsm Brushed Fleece Cotton",
      "Colorways: Washed Charcoal, Signal Crimson",
      "Finish: Graphic Print \u00b7 Relaxed wide-leg / cuffed silhouette"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-PT-06",
    "name": "MAREN Ultra Baggy Thermal Lined Terror Sweatpants",
    "category": "Sweatpants",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 68,
    "description": "MAREN Ultra Baggy Thermal Lined Terror Sweatpants in Forest Olive. Crafted in 440gsm brushed fleece cotton with a relaxed wide-leg / cuffed silhouette (graphic print).",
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
    "images": [
      "assets/images/products/sweatpants/mrn-pt-06-c1.jpg"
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
    "specs": [
      "440gsm Brushed Fleece Cotton",
      "Colorways: Forest Olive",
      "Finish: Graphic Print \u00b7 Relaxed wide-leg / cuffed silhouette"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-PT-07",
    "name": "MAREN Rivet Zipper Flare Sweatpants",
    "category": "Sweatpants",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 78,
    "description": "MAREN Rivet Zipper Flare Sweatpants in Signal Crimson. Crafted in 440gsm brushed fleece cotton with a relaxed wide-leg / cuffed silhouette (graphic print).",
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
    "images": [
      "assets/images/products/sweatpants/mrn-pt-07-c1.jpg"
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
    "specs": [
      "440gsm Brushed Fleece Cotton",
      "Colorways: Signal Crimson, Washed Charcoal",
      "Finish: Graphic Print \u00b7 Relaxed wide-leg / cuffed silhouette"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-PT-08",
    "name": "MAREN Ultra Baggy Thermall Lined Sweatpants",
    "category": "Sweatpants",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 78,
    "description": "MAREN Ultra Baggy Thermall Lined Sweatpants in Washed Charcoal. Crafted in 440gsm brushed fleece cotton with a relaxed wide-leg / cuffed silhouette (graphic print).",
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
    "images": [
      "assets/images/products/sweatpants/mrn-pt-08-c1.jpg"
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
    "specs": [
      "440gsm Brushed Fleece Cotton",
      "Colorways: Washed Charcoal",
      "Finish: Graphic Print \u00b7 Relaxed wide-leg / cuffed silhouette"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-TS-01",
    "name": "MAREN Gothic Tees",
    "category": "T-Shirts",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 38,
    "description": "MAREN Gothic Tees in Obsidian. Crafted in 290gsm combed heavyweight jersey with a boxy dropped-shoulder block (plain / solid).",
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
    "images": [
      "assets/images/products/tshirts/mrn-ts-01-c1.jpg"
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
    "specs": [
      "290gsm Combed Heavyweight Jersey",
      "Colorways: Obsidian, Espresso, Stone, Bone",
      "Finish: Plain / Solid \u00b7 Boxy dropped-shoulder block"
    ],
    "stock": 25,
    "featured": true
  },
  {
    "sku": "MRN-TS-02",
    "name": "MAREN Soft AF Tees",
    "category": "T-Shirts",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 40,
    "description": "MAREN Soft AF Tees in Obsidian. Crafted in 290gsm combed heavyweight jersey with a boxy dropped-shoulder block (plain / solid).",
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
    "images": [
      "assets/images/products/tshirts/mrn-ts-02-c1.jpg"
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
    "specs": [
      "290gsm Combed Heavyweight Jersey",
      "Colorways: Obsidian, Washed Charcoal, Stone, Bone",
      "Finish: Plain / Solid \u00b7 Boxy dropped-shoulder block"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-TS-03",
    "name": "MAREN Core Relaxed Tees",
    "category": "T-Shirts",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 40,
    "description": "MAREN Core Relaxed Tees in Obsidian. Crafted in 290gsm combed heavyweight jersey with a boxy dropped-shoulder block (plain / solid).",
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
    "images": [
      "assets/images/products/tshirts/mrn-ts-03-c1.jpg"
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
    "specs": [
      "290gsm Combed Heavyweight Jersey",
      "Colorways: Obsidian, Washed Charcoal, Forest Olive, Bone",
      "Finish: Plain / Solid \u00b7 Boxy dropped-shoulder block"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-TS-04",
    "name": "MAREN Washed Tailored Tees",
    "category": "T-Shirts",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 40,
    "description": "MAREN Washed Tailored Tees in Obsidian. Crafted in 290gsm combed heavyweight jersey with a boxy dropped-shoulder block (plain / solid).",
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
    "images": [
      "assets/images/products/tshirts/mrn-ts-04-c1.jpg"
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
    "specs": [
      "290gsm Combed Heavyweight Jersey",
      "Colorways: Obsidian, Washed Charcoal, Midnight Navy, Bone",
      "Finish: Plain / Solid \u00b7 Boxy dropped-shoulder block"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-TS-05",
    "name": "MAREN Saint Tees",
    "category": "T-Shirts",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 42,
    "description": "MAREN Saint Tees in Obsidian. Crafted in 290gsm combed heavyweight jersey with a boxy dropped-shoulder block (graphic print).",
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
    "images": [
      "assets/images/products/tshirts/mrn-ts-05-c1.jpg"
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
    "specs": [
      "290gsm Combed Heavyweight Jersey",
      "Colorways: Obsidian, Slate, Stone, Bone",
      "Finish: Graphic Print \u00b7 Boxy dropped-shoulder block"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-TS-06",
    "name": "MAREN Floral Skull Tees",
    "category": "T-Shirts",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 36,
    "description": "MAREN Floral Skull Tees in Obsidian. Crafted in 290gsm combed heavyweight jersey with a boxy dropped-shoulder block (graphic print).",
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
    "images": [
      "assets/images/products/tshirts/mrn-ts-06-c1.jpg"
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
    "specs": [
      "290gsm Combed Heavyweight Jersey",
      "Colorways: Obsidian, Signal Crimson, Forest Olive, Stone",
      "Finish: Graphic Print \u00b7 Boxy dropped-shoulder block"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-TS-07",
    "name": "MAREN One Piece",
    "category": "T-Shirts",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 48,
    "description": "MAREN One Piece in Obsidian. Crafted in 290gsm combed heavyweight jersey with a boxy dropped-shoulder block (graphic print).",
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
    "images": [
      "assets/images/products/tshirts/mrn-ts-07-c1.jpg"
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
    "specs": [
      "290gsm Combed Heavyweight Jersey",
      "Colorways: Obsidian, Signal Crimson, Forest Olive",
      "Finish: Graphic Print \u00b7 Boxy dropped-shoulder block"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-TS-08",
    "name": "MAREN The Immortal Club Tees",
    "category": "T-Shirts",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 36,
    "description": "MAREN The Immortal Club Tees in Obsidian. Crafted in 290gsm combed heavyweight jersey with a boxy dropped-shoulder block (graphic print).",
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
    "images": [
      "assets/images/products/tshirts/mrn-ts-08-c1.jpg"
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
    "specs": [
      "290gsm Combed Heavyweight Jersey",
      "Colorways: Obsidian, Stone, Midnight Navy",
      "Finish: Graphic Print \u00b7 Boxy dropped-shoulder block"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-CP-01",
    "name": "MAREN LA Fitted Hats",
    "category": "Caps",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 40,
    "description": "MAREN LA Fitted Hats in Obsidian. Crafted in 10oz brushed organic cotton twill with a adjustable 6-panel crown (55\u201361cm) (plain / solid).",
    "fabric": "10oz Brushed Organic Cotton Twill",
    "fit": "Adjustable 6-panel crown (55\u201361cm)",
    "care": "Spot clean with cool water",
    "sizes": [
      "One Size",
      "S/M",
      "L/XL"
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
    "images": [
      "assets/images/products/caps/mrn-cp-01-c1.jpg"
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
    "specs": [
      "10oz Brushed Organic Cotton Twill",
      "Colorways: Obsidian, Stone, Midnight Navy, Signal Crimson",
      "Finish: Plain / Solid \u00b7 Adjustable 6-panel crown (55\u201361cm)"
    ],
    "stock": 25,
    "featured": true
  },
  {
    "sku": "MRN-CP-02",
    "name": "MAREN Fitted Hats",
    "category": "Caps",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 42,
    "description": "MAREN Fitted Hats in Obsidian. Crafted in 10oz brushed organic cotton twill with a adjustable 6-panel crown (55\u201361cm) (plain / solid).",
    "fabric": "10oz Brushed Organic Cotton Twill",
    "fit": "Adjustable 6-panel crown (55\u201361cm)",
    "care": "Spot clean with cool water",
    "sizes": [
      "One Size",
      "S/M",
      "L/XL"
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
    "images": [
      "assets/images/products/caps/mrn-cp-02-c1.jpg"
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
    "specs": [
      "10oz Brushed Organic Cotton Twill",
      "Colorways: Obsidian, Stone, Slate, Signal Crimson",
      "Finish: Plain / Solid \u00b7 Adjustable 6-panel crown (55\u201361cm)"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-CP-03",
    "name": "MAREN Drip Hats",
    "category": "Caps",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 30,
    "description": "MAREN Drip Hats in Obsidian. Crafted in 10oz brushed organic cotton twill with a adjustable 6-panel crown (55\u201361cm) (plain / solid).",
    "fabric": "10oz Brushed Organic Cotton Twill",
    "fit": "Adjustable 6-panel crown (55\u201361cm)",
    "care": "Spot clean with cool water",
    "sizes": [
      "One Size",
      "S/M",
      "L/XL"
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
    "images": [
      "assets/images/products/caps/mrn-cp-03-c1.jpg"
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
    "specs": [
      "10oz Brushed Organic Cotton Twill",
      "Colorways: Obsidian, Espresso, Signal Crimson, Slate",
      "Finish: Plain / Solid \u00b7 Adjustable 6-panel crown (55\u201361cm)"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-CP-04",
    "name": "MAREN A Frame LA Snapback Hat 2.0",
    "category": "Caps",
    "styleType": "plain",
    "badge": "Plain / Solid",
    "price": 35,
    "description": "MAREN A Frame LA Snapback Hat 2.0 in Obsidian. Crafted in 10oz brushed organic cotton twill with a adjustable 6-panel crown (55\u201361cm) (plain / solid).",
    "fabric": "10oz Brushed Organic Cotton Twill",
    "fit": "Adjustable 6-panel crown (55\u201361cm)",
    "care": "Spot clean with cool water",
    "sizes": [
      "One Size",
      "S/M",
      "L/XL"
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
    "images": [
      "assets/images/products/caps/mrn-cp-04-c1.jpg"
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
    "specs": [
      "10oz Brushed Organic Cotton Twill",
      "Colorways: Obsidian, Forest Olive, Stone, Midnight Navy",
      "Finish: Plain / Solid \u00b7 Adjustable 6-panel crown (55\u201361cm)"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-CP-05",
    "name": "MAREN The Immortal Club Hats",
    "category": "Caps",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 32,
    "description": "MAREN The Immortal Club Hats in Obsidian. Crafted in 10oz brushed organic cotton twill with a adjustable 6-panel crown (55\u201361cm) (graphic print).",
    "fabric": "10oz Brushed Organic Cotton Twill",
    "fit": "Adjustable 6-panel crown (55\u201361cm)",
    "care": "Spot clean with cool water",
    "sizes": [
      "One Size",
      "S/M",
      "L/XL"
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
    "images": [
      "assets/images/products/caps/mrn-cp-05-c1.jpg"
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
    "specs": [
      "10oz Brushed Organic Cotton Twill",
      "Colorways: Obsidian, Stone, Midnight Navy, Slate",
      "Finish: Graphic Print \u00b7 Adjustable 6-panel crown (55\u201361cm)"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-CP-06",
    "name": "MAREN 5 Panel Skull Hat",
    "category": "Caps",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 35,
    "description": "MAREN 5 Panel Skull Hat in Forest Olive. Crafted in 10oz brushed organic cotton twill with a adjustable 6-panel crown (55\u201361cm) (graphic print).",
    "fabric": "10oz Brushed Organic Cotton Twill",
    "fit": "Adjustable 6-panel crown (55\u201361cm)",
    "care": "Spot clean with cool water",
    "sizes": [
      "One Size",
      "S/M",
      "L/XL"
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
    "images": [
      "assets/images/products/caps/mrn-cp-06-c1.jpg"
    ],
    "gallery": [
      {
        "angle": "Front View",
        "src": "assets/images/products/caps/mrn-cp-06-c1.jpg"
      }
    ],
    "lookbookImage": "assets/images/products/caps/mrn-cp-06-c1.jpg",
    "specs": [
      "10oz Brushed Organic Cotton Twill",
      "Colorways: Forest Olive, Obsidian, Bone",
      "Finish: Graphic Print \u00b7 Adjustable 6-panel crown (55\u201361cm)"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-CP-07",
    "name": "MAREN Skull Beanies",
    "category": "Caps",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 78,
    "description": "MAREN Skull Beanies in Obsidian. Crafted in 10oz brushed organic cotton twill with a adjustable 6-panel crown (55\u201361cm) (graphic print).",
    "fabric": "10oz Brushed Organic Cotton Twill",
    "fit": "Adjustable 6-panel crown (55\u201361cm)",
    "care": "Spot clean with cool water",
    "sizes": [
      "One Size",
      "S/M",
      "L/XL"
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
    "images": [
      "assets/images/products/caps/mrn-cp-07-c1.jpg"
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
    "specs": [
      "10oz Brushed Organic Cotton Twill",
      "Colorways: Obsidian, Stone",
      "Finish: Graphic Print \u00b7 Adjustable 6-panel crown (55\u201361cm)"
    ],
    "stock": 25,
    "featured": false
  },
  {
    "sku": "MRN-CP-08",
    "name": "MAREN 5 Panel Initial Hat",
    "category": "Caps",
    "styleType": "printed",
    "badge": "Graphic Print",
    "price": 40,
    "description": "MAREN 5 Panel Initial Hat in Bone. Crafted in 10oz brushed organic cotton twill with a adjustable 6-panel crown (55\u201361cm) (graphic print).",
    "fabric": "10oz Brushed Organic Cotton Twill",
    "fit": "Adjustable 6-panel crown (55\u201361cm)",
    "care": "Spot clean with cool water",
    "sizes": [
      "One Size",
      "S/M",
      "L/XL"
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
    "images": [
      "assets/images/products/caps/mrn-cp-08-c1.jpg"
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
    "specs": [
      "10oz Brushed Organic Cotton Twill",
      "Colorways: Bone, Espresso",
      "Finish: Graphic Print \u00b7 Adjustable 6-panel crown (55\u201361cm)"
    ],
    "stock": 25,
    "featured": false
  }
];

module.exports = { CATEGORIES, PROMOS, products };
