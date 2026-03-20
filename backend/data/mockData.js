const items = [
  {
    "id": 1,
    "name": "Sony WH-1000XM5 Headphones",
    "category": "Electronics",
    "price": 298.65,
    "rating": 3.9,
    "stock": 11,
    "description": "Top-rated tech essential with premium build quality.",
    "createdAt": "2024-07-04T10:00:00.000Z"
  },
  {
    "id": 2,
    "name": "Apple AirPods Pro 2nd Gen",
    "category": "Electronics",
    "price": 383.41,
    "rating": 3.8,
    "stock": 124,
    "description": "Best-in-class features with sleek modern design.",
    "createdAt": "2025-02-26T10:00:00.000Z"
  },
  {
    "id": 3,
    "name": "Samsung 27\" 4K Monitor",
    "category": "Electronics",
    "price": 223.66,
    "rating": 3.3,
    "stock": 88,
    "description": "Cutting-edge technology for maximum productivity.",
    "createdAt": "2024-10-25T10:00:00.000Z"
  },
  {
    "id": 4,
    "name": "Logitech MX Master 3 Mouse",
    "category": "Electronics",
    "price": 475.56,
    "rating": 4.3,
    "stock": 168,
    "description": "High-performance device loved by professionals worldwide.",
    "createdAt": "2025-03-13T10:00:00.000Z"
  },
  {
    "id": 5,
    "name": "Razer BlackWidow Keyboard",
    "category": "Electronics",
    "price": 117.58,
    "rating": 4.7,
    "stock": 91,
    "description": "Best-in-class features with sleek modern design.",
    "createdAt": "2024-10-13T10:00:00.000Z"
  },
  {
    "id": 6,
    "name": "JBL Charge 5 Speaker",
    "category": "Electronics",
    "price": 239.24,
    "rating": 4.2,
    "stock": 15,
    "description": "Top-rated tech essential with premium build quality.",
    "createdAt": "2024-12-08T10:00:00.000Z"
  },
  {
    "id": 7,
    "name": "Anker 65W USB-C Charger",
    "category": "Electronics",
    "price": 427.84,
    "rating": 4.1,
    "stock": 130,
    "description": "High-performance device loved by professionals worldwide.",
    "createdAt": "2024-03-17T10:00:00.000Z"
  },
  {
    "id": 8,
    "name": "Logitech C920 HD Webcam",
    "category": "Electronics",
    "price": 492.82,
    "rating": 3,
    "stock": 45,
    "description": "Best-in-class features with sleek modern design.",
    "createdAt": "2024-03-20T10:00:00.000Z"
  },
  {
    "id": 9,
    "name": "Apple MacBook Air M2 Charger",
    "category": "Electronics",
    "price": 419.68,
    "rating": 3.6,
    "stock": 161,
    "description": "Cutting-edge technology for maximum productivity.",
    "createdAt": "2025-11-27T10:00:00.000Z"
  },
  {
    "id": 10,
    "name": "Samsung Galaxy Buds2 Pro",
    "category": "Electronics",
    "price": 216.96,
    "rating": 3.4,
    "stock": 155,
    "description": "Best-in-class features with sleek modern design.",
    "createdAt": "2025-07-03T10:00:00.000Z"
  },
  {
    "id": 11,
    "name": "Bose QuietComfort 45",
    "category": "Electronics",
    "price": 355.63,
    "rating": 4.7,
    "stock": 123,
    "description": "High-performance device loved by professionals worldwide.",
    "createdAt": "2024-11-19T10:00:00.000Z"
  },
  {
    "id": 12,
    "name": "Dell UltraSharp 32\" Monitor",
    "category": "Electronics",
    "price": 439.48,
    "rating": 3.2,
    "stock": 194,
    "description": "Top-rated tech essential with premium build quality.",
    "createdAt": "2025-05-12T10:00:00.000Z"
  },
  {
    "id": 13,
    "name": "Corsair K70 RGB Keyboard",
    "category": "Electronics",
    "price": 25.64,
    "rating": 4.2,
    "stock": 149,
    "description": "Top-rated tech essential with premium build quality.",
    "createdAt": "2024-07-10T10:00:00.000Z"
  },
  {
    "id": 14,
    "name": "HyperX Cloud II Headset",
    "category": "Electronics",
    "price": 123.25,
    "rating": 2.6,
    "stock": 86,
    "description": "Top-rated tech essential with premium build quality.",
    "createdAt": "2025-04-19T10:00:00.000Z"
  },
  {
    "id": 15,
    "name": "TP-Link WiFi 6 Router",
    "category": "Electronics",
    "price": 243,
    "rating": 3.6,
    "stock": 159,
    "description": "Cutting-edge technology for maximum productivity.",
    "createdAt": "2024-11-17T10:00:00.000Z"
  },
  {
    "id": 16,
    "name": "SanDisk 1TB Portable SSD",
    "category": "Electronics",
    "price": 28.2,
    "rating": 4.5,
    "stock": 159,
    "description": "Best-in-class features with sleek modern design.",
    "createdAt": "2025-11-12T10:00:00.000Z"
  },
  {
    "id": 17,
    "name": "Apple Magic Mouse",
    "category": "Electronics",
    "price": 201.3,
    "rating": 4.3,
    "stock": 23,
    "description": "Best-in-class features with sleek modern design.",
    "createdAt": "2025-01-21T10:00:00.000Z"
  },
  {
    "id": 18,
    "name": "Elgato Stream Deck MK.2",
    "category": "Electronics",
    "price": 17.95,
    "rating": 4.8,
    "stock": 73,
    "description": "Top-rated tech essential with premium build quality.",
    "createdAt": "2024-05-07T10:00:00.000Z"
  },
  {
    "id": 19,
    "name": "Sony Alpha 6400 Camera",
    "category": "Electronics",
    "price": 383.14,
    "rating": 4.5,
    "stock": 139,
    "description": "Best-in-class features with sleek modern design.",
    "createdAt": "2025-11-23T10:00:00.000Z"
  },
  {
    "id": 20,
    "name": "Kindle Paperwhite 11th Gen",
    "category": "Electronics",
    "price": 254.69,
    "rating": 2.9,
    "stock": 129,
    "description": "High-performance device loved by professionals worldwide.",
    "createdAt": "2024-12-19T10:00:00.000Z"
  },
  {
    "id": 21,
    "name": "Nintendo Switch OLED",
    "category": "Electronics",
    "price": 445.54,
    "rating": 4,
    "stock": 197,
    "description": "Best-in-class features with sleek modern design.",
    "createdAt": "2024-04-27T10:00:00.000Z"
  },
  {
    "id": 22,
    "name": "Apple iPad Air M1",
    "category": "Electronics",
    "price": 98.13,
    "rating": 4.6,
    "stock": 44,
    "description": "Top-rated tech essential with premium build quality.",
    "createdAt": "2024-07-16T10:00:00.000Z"
  },
  {
    "id": 23,
    "name": "Google Pixel Buds Pro",
    "category": "Electronics",
    "price": 140.26,
    "rating": 4.7,
    "stock": 21,
    "description": "High-performance device loved by professionals worldwide.",
    "createdAt": "2025-05-17T10:00:00.000Z"
  },
  {
    "id": 24,
    "name": "Anker PowerCore 20000mAh",
    "category": "Electronics",
    "price": 58.41,
    "rating": 3,
    "stock": 119,
    "description": "Best-in-class features with sleek modern design.",
    "createdAt": "2024-06-12T10:00:00.000Z"
  },
  {
    "id": 25,
    "name": "Belkin MagSafe Charger",
    "category": "Electronics",
    "price": 23.82,
    "rating": 4,
    "stock": 67,
    "description": "Best-in-class features with sleek modern design.",
    "createdAt": "2025-04-19T10:00:00.000Z"
  },
  {
    "id": 26,
    "name": "LG 34\" Ultrawide Monitor",
    "category": "Electronics",
    "price": 40.93,
    "rating": 2.6,
    "stock": 178,
    "description": "Best-in-class features with sleek modern design.",
    "createdAt": "2024-03-23T10:00:00.000Z"
  },
  {
    "id": 27,
    "name": "Keychron K2 Wireless Keyboard",
    "category": "Electronics",
    "price": 251.44,
    "rating": 3.8,
    "stock": 43,
    "description": "Cutting-edge technology for maximum productivity.",
    "createdAt": "2025-08-23T10:00:00.000Z"
  },
  {
    "id": 28,
    "name": "Audio-Technica ATH-M50x",
    "category": "Electronics",
    "price": 363.3,
    "rating": 3.6,
    "stock": 77,
    "description": "Cutting-edge technology for maximum productivity.",
    "createdAt": "2025-12-06T10:00:00.000Z"
  },
  {
    "id": 29,
    "name": "Raspberry Pi 5 Kit",
    "category": "Electronics",
    "price": 483.8,
    "rating": 3,
    "stock": 187,
    "description": "Cutting-edge technology for maximum productivity.",
    "createdAt": "2024-02-27T10:00:00.000Z"
  },
  {
    "id": 30,
    "name": "Steam Deck 512GB",
    "category": "Electronics",
    "price": 409.4,
    "rating": 3.1,
    "stock": 194,
    "description": "Cutting-edge technology for maximum productivity.",
    "createdAt": "2024-06-16T10:00:00.000Z"
  },
  {
    "id": 31,
    "name": "DJI Mini 3 Pro Drone",
    "category": "Electronics",
    "price": 331.51,
    "rating": 4,
    "stock": 92,
    "description": "Best-in-class features with sleek modern design.",
    "createdAt": "2025-07-15T10:00:00.000Z"
  },
  {
    "id": 32,
    "name": "Rode NT-USB Mini Microphone",
    "category": "Electronics",
    "price": 351.29,
    "rating": 3.5,
    "stock": 96,
    "description": "Top-rated tech essential with premium build quality.",
    "createdAt": "2024-07-16T10:00:00.000Z"
  },
  {
    "id": 33,
    "name": "CalDigit TS4 Thunderbolt Dock",
    "category": "Electronics",
    "price": 224.72,
    "rating": 4.9,
    "stock": 69,
    "description": "Best-in-class features with sleek modern design.",
    "createdAt": "2024-07-11T10:00:00.000Z"
  },
  {
    "id": 34,
    "name": "Synology DS220+ NAS",
    "category": "Electronics",
    "price": 424.53,
    "rating": 3.1,
    "stock": 103,
    "description": "Top-rated tech essential with premium build quality.",
    "createdAt": "2024-02-12T10:00:00.000Z"
  },
  {
    "id": 35,
    "name": "Sonos Era 100 Speaker",
    "category": "Electronics",
    "price": 46.57,
    "rating": 4.5,
    "stock": 32,
    "description": "Best-in-class features with sleek modern design.",
    "createdAt": "2024-03-14T10:00:00.000Z"
  },
  {
    "id": 36,
    "name": "Apple Watch Ultra Band",
    "category": "Electronics",
    "price": 181.52,
    "rating": 2.8,
    "stock": 138,
    "description": "High-performance device loved by professionals worldwide.",
    "createdAt": "2024-09-14T10:00:00.000Z"
  },
  {
    "id": 37,
    "name": "Atomic Habits by James Clear",
    "category": "Books",
    "price": 94.48,
    "rating": 3.7,
    "stock": 198,
    "description": "Award-winning work that transforms your understanding.",
    "createdAt": "2024-12-24T10:00:00.000Z"
  },
  {
    "id": 38,
    "name": "The Pragmatic Programmer",
    "category": "Books",
    "price": 130.22,
    "rating": 3,
    "stock": 86,
    "description": "Essential reading for personal and professional growth.",
    "createdAt": "2024-01-25T10:00:00.000Z"
  },
  {
    "id": 39,
    "name": "Clean Code by Robert Martin",
    "category": "Books",
    "price": 101.25,
    "rating": 5,
    "stock": 199,
    "description": "Award-winning work that transforms your understanding.",
    "createdAt": "2025-02-02T10:00:00.000Z"
  },
  {
    "id": 40,
    "name": "System Design Interview Vol.2",
    "category": "Books",
    "price": 31.45,
    "rating": 3.3,
    "stock": 132,
    "description": "Essential reading for personal and professional growth.",
    "createdAt": "2025-02-08T10:00:00.000Z"
  },
  {
    "id": 41,
    "name": "Deep Work by Cal Newport",
    "category": "Books",
    "price": 320.42,
    "rating": 4.5,
    "stock": 120,
    "description": "A must-read bestseller recommended by industry experts.",
    "createdAt": "2025-08-14T10:00:00.000Z"
  },
  {
    "id": 42,
    "name": "Designing Data-Intensive Apps",
    "category": "Books",
    "price": 124.58,
    "rating": 2.7,
    "stock": 63,
    "description": "Highly acclaimed guide with practical, actionable insights.",
    "createdAt": "2025-06-09T10:00:00.000Z"
  },
  {
    "id": 43,
    "name": "Cracking the Coding Interview",
    "category": "Books",
    "price": 382.8,
    "rating": 3.9,
    "stock": 194,
    "description": "Essential reading for personal and professional growth.",
    "createdAt": "2025-11-05T10:00:00.000Z"
  },
  {
    "id": 44,
    "name": "The Lean Startup by Eric Ries",
    "category": "Books",
    "price": 369.91,
    "rating": 2.8,
    "stock": 191,
    "description": "Award-winning work that transforms your understanding.",
    "createdAt": "2025-12-17T10:00:00.000Z"
  },
  {
    "id": 45,
    "name": "Think Again by Adam Grant",
    "category": "Books",
    "price": 254.37,
    "rating": 3,
    "stock": 19,
    "description": "A must-read bestseller recommended by industry experts.",
    "createdAt": "2025-01-16T10:00:00.000Z"
  },
  {
    "id": 46,
    "name": "Staff Engineer by Will Larson",
    "category": "Books",
    "price": 238.95,
    "rating": 3,
    "stock": 24,
    "description": "Essential reading for personal and professional growth.",
    "createdAt": "2024-06-07T10:00:00.000Z"
  },
  {
    "id": 47,
    "name": "Eloquent JavaScript 4th Ed",
    "category": "Books",
    "price": 233.55,
    "rating": 3.5,
    "stock": 105,
    "description": "Highly acclaimed guide with practical, actionable insights.",
    "createdAt": "2025-05-26T10:00:00.000Z"
  },
  {
    "id": 48,
    "name": "Python Crash Course 3rd Ed",
    "category": "Books",
    "price": 498.75,
    "rating": 2.6,
    "stock": 102,
    "description": "Essential reading for personal and professional growth.",
    "createdAt": "2024-06-15T10:00:00.000Z"
  },
  {
    "id": 49,
    "name": "The Art of War by Sun Tzu",
    "category": "Books",
    "price": 242.85,
    "rating": 3.3,
    "stock": 175,
    "description": "Award-winning work that transforms your understanding.",
    "createdAt": "2025-07-02T10:00:00.000Z"
  },
  {
    "id": 50,
    "name": "Sapiens by Yuval Noah Harari",
    "category": "Books",
    "price": 193.62,
    "rating": 3,
    "stock": 115,
    "description": "Essential reading for personal and professional growth.",
    "createdAt": "2025-12-04T10:00:00.000Z"
  },
  {
    "id": 51,
    "name": "Thinking Fast and Slow",
    "category": "Books",
    "price": 85.93,
    "rating": 4.1,
    "stock": 134,
    "description": "A must-read bestseller recommended by industry experts.",
    "createdAt": "2025-11-28T10:00:00.000Z"
  },
  {
    "id": 52,
    "name": "Zero to One by Peter Thiel",
    "category": "Books",
    "price": 256.34,
    "rating": 4.1,
    "stock": 162,
    "description": "Highly acclaimed guide with practical, actionable insights.",
    "createdAt": "2024-02-28T10:00:00.000Z"
  },
  {
    "id": 53,
    "name": "The Psychology of Money",
    "category": "Books",
    "price": 479.61,
    "rating": 3.8,
    "stock": 31,
    "description": "Award-winning work that transforms your understanding.",
    "createdAt": "2025-06-27T10:00:00.000Z"
  },
  {
    "id": 54,
    "name": "Range by David Epstein",
    "category": "Books",
    "price": 496.18,
    "rating": 2.6,
    "stock": 119,
    "description": "Highly acclaimed guide with practical, actionable insights.",
    "createdAt": "2024-10-22T10:00:00.000Z"
  },
  {
    "id": 55,
    "name": "Refactoring by Martin Fowler",
    "category": "Books",
    "price": 149.45,
    "rating": 4.8,
    "stock": 163,
    "description": "Highly acclaimed guide with practical, actionable insights.",
    "createdAt": "2024-06-19T10:00:00.000Z"
  },
  {
    "id": 56,
    "name": "Structure & Interpretation of Programs",
    "category": "Books",
    "price": 458.94,
    "rating": 4.7,
    "stock": 87,
    "description": "Highly acclaimed guide with practical, actionable insights.",
    "createdAt": "2024-01-20T10:00:00.000Z"
  },
  {
    "id": 57,
    "name": "Don't Make Me Think",
    "category": "Books",
    "price": 224.57,
    "rating": 3.8,
    "stock": 17,
    "description": "Essential reading for personal and professional growth.",
    "createdAt": "2024-06-26T10:00:00.000Z"
  },
  {
    "id": 58,
    "name": "The Mom Test by Rob Fitz",
    "category": "Books",
    "price": 263.21,
    "rating": 4.4,
    "stock": 54,
    "description": "Award-winning work that transforms your understanding.",
    "createdAt": "2025-02-12T10:00:00.000Z"
  },
  {
    "id": 59,
    "name": "Algorithms by Sedgewick",
    "category": "Books",
    "price": 261.06,
    "rating": 4.9,
    "stock": 94,
    "description": "Award-winning work that transforms your understanding.",
    "createdAt": "2024-11-27T10:00:00.000Z"
  },
  {
    "id": 60,
    "name": "Introduction to Algorithms CLRS",
    "category": "Books",
    "price": 137.11,
    "rating": 4.9,
    "stock": 182,
    "description": "Highly acclaimed guide with practical, actionable insights.",
    "createdAt": "2024-10-21T10:00:00.000Z"
  },
  {
    "id": 61,
    "name": "Head First Design Patterns",
    "category": "Books",
    "price": 299.69,
    "rating": 4,
    "stock": 112,
    "description": "Essential reading for personal and professional growth.",
    "createdAt": "2024-05-14T10:00:00.000Z"
  },
  {
    "id": 62,
    "name": "You Don't Know JS Yet",
    "category": "Books",
    "price": 91.25,
    "rating": 3.3,
    "stock": 131,
    "description": "Highly acclaimed guide with practical, actionable insights.",
    "createdAt": "2024-05-08T10:00:00.000Z"
  },
  {
    "id": 63,
    "name": "Learning React 2nd Edition",
    "category": "Books",
    "price": 398.91,
    "rating": 4.5,
    "stock": 71,
    "description": "Essential reading for personal and professional growth.",
    "createdAt": "2024-03-18T10:00:00.000Z"
  },
  {
    "id": 64,
    "name": "The Phoenix Project",
    "category": "Books",
    "price": 388.69,
    "rating": 2.7,
    "stock": 41,
    "description": "Highly acclaimed guide with practical, actionable insights.",
    "createdAt": "2024-02-03T10:00:00.000Z"
  },
  {
    "id": 65,
    "name": "Grokking Algorithms",
    "category": "Books",
    "price": 352.33,
    "rating": 3.4,
    "stock": 63,
    "description": "Essential reading for personal and professional growth.",
    "createdAt": "2024-07-06T10:00:00.000Z"
  },
  {
    "id": 66,
    "name": "Database Internals by Petrov",
    "category": "Books",
    "price": 452.67,
    "rating": 2.6,
    "stock": 84,
    "description": "Essential reading for personal and professional growth.",
    "createdAt": "2024-05-27T10:00:00.000Z"
  },
  {
    "id": 67,
    "name": "Rust Programming Language",
    "category": "Books",
    "price": 226.86,
    "rating": 3.5,
    "stock": 88,
    "description": "Essential reading for personal and professional growth.",
    "createdAt": "2025-03-27T10:00:00.000Z"
  },
  {
    "id": 68,
    "name": "Building Microservices 2nd Ed",
    "category": "Books",
    "price": 475.94,
    "rating": 4.6,
    "stock": 91,
    "description": "Essential reading for personal and professional growth.",
    "createdAt": "2024-09-03T10:00:00.000Z"
  },
  {
    "id": 69,
    "name": "JavaScript: The Good Parts",
    "category": "Books",
    "price": 169.52,
    "rating": 4.1,
    "stock": 14,
    "description": "Essential reading for personal and professional growth.",
    "createdAt": "2024-04-22T10:00:00.000Z"
  },
  {
    "id": 70,
    "name": "Pro Git by Scott Chacon",
    "category": "Books",
    "price": 455.24,
    "rating": 4.1,
    "stock": 179,
    "description": "Award-winning work that transforms your understanding.",
    "createdAt": "2024-09-20T10:00:00.000Z"
  },
  {
    "id": 71,
    "name": "Nike Air Force 1 Sneakers",
    "category": "Clothing",
    "price": 283.66,
    "rating": 4.1,
    "stock": 113,
    "description": "Iconic design with superior craftsmanship.",
    "createdAt": "2024-11-14T10:00:00.000Z"
  },
  {
    "id": 72,
    "name": "Levi's 511 Slim Fit Jeans",
    "category": "Clothing",
    "price": 394.64,
    "rating": 4.8,
    "stock": 148,
    "description": "Durable, stylish, and built for all-day comfort.",
    "createdAt": "2024-09-03T10:00:00.000Z"
  },
  {
    "id": 73,
    "name": "North Face Fleece Jacket",
    "category": "Clothing",
    "price": 397.04,
    "rating": 2.9,
    "stock": 115,
    "description": "Premium quality fabric with a comfortable modern fit.",
    "createdAt": "2025-03-05T10:00:00.000Z"
  },
  {
    "id": 74,
    "name": "Adidas Ultraboost 22 Running",
    "category": "Clothing",
    "price": 230.15,
    "rating": 3.7,
    "stock": 83,
    "description": "Versatile wardrobe essential designed for everyday wear.",
    "createdAt": "2024-01-28T10:00:00.000Z"
  },
  {
    "id": 75,
    "name": "Patagonia Down Sweater",
    "category": "Clothing",
    "price": 220.41,
    "rating": 3.7,
    "stock": 178,
    "description": "Iconic design with superior craftsmanship.",
    "createdAt": "2024-09-04T10:00:00.000Z"
  },
  {
    "id": 76,
    "name": "Champion Reverse Weave Hoodie",
    "category": "Clothing",
    "price": 247.09,
    "rating": 3.5,
    "stock": 75,
    "description": "Iconic design with superior craftsmanship.",
    "createdAt": "2025-06-02T10:00:00.000Z"
  },
  {
    "id": 77,
    "name": "Uniqlo Ultra Light Down",
    "category": "Clothing",
    "price": 190.37,
    "rating": 4.8,
    "stock": 196,
    "description": "Premium quality fabric with a comfortable modern fit.",
    "createdAt": "2024-04-16T10:00:00.000Z"
  },
  {
    "id": 78,
    "name": "Ray-Ban Aviator Sunglasses",
    "category": "Clothing",
    "price": 457.88,
    "rating": 4.7,
    "stock": 75,
    "description": "Iconic design with superior craftsmanship.",
    "createdAt": "2024-05-15T10:00:00.000Z"
  },
  {
    "id": 79,
    "name": "New Balance 574 Classic",
    "category": "Clothing",
    "price": 293.76,
    "rating": 2.8,
    "stock": 47,
    "description": "Premium quality fabric with a comfortable modern fit.",
    "createdAt": "2025-10-24T10:00:00.000Z"
  },
  {
    "id": 80,
    "name": "Converse Chuck Taylor High",
    "category": "Clothing",
    "price": 268.82,
    "rating": 2.8,
    "stock": 62,
    "description": "Durable, stylish, and built for all-day comfort.",
    "createdAt": "2024-04-05T10:00:00.000Z"
  },
  {
    "id": 81,
    "name": "Columbia Waterproof Jacket",
    "category": "Clothing",
    "price": 361.68,
    "rating": 3.5,
    "stock": 97,
    "description": "Versatile wardrobe essential designed for everyday wear.",
    "createdAt": "2024-01-13T10:00:00.000Z"
  },
  {
    "id": 82,
    "name": "Under Armour Tech Polo",
    "category": "Clothing",
    "price": 471.36,
    "rating": 3.5,
    "stock": 17,
    "description": "Durable, stylish, and built for all-day comfort.",
    "createdAt": "2025-04-10T10:00:00.000Z"
  },
  {
    "id": 83,
    "name": "Tommy Hilfiger Slim Chinos",
    "category": "Clothing",
    "price": 16.64,
    "rating": 3,
    "stock": 174,
    "description": "Versatile wardrobe essential designed for everyday wear.",
    "createdAt": "2024-11-13T10:00:00.000Z"
  },
  {
    "id": 84,
    "name": "Calvin Klein Cotton T-Shirt",
    "category": "Clothing",
    "price": 357.12,
    "rating": 2.7,
    "stock": 125,
    "description": "Durable, stylish, and built for all-day comfort.",
    "createdAt": "2025-06-03T10:00:00.000Z"
  },
  {
    "id": 85,
    "name": "Dr. Martens 1460 Boots",
    "category": "Clothing",
    "price": 143.02,
    "rating": 2.6,
    "stock": 70,
    "description": "Premium quality fabric with a comfortable modern fit.",
    "createdAt": "2025-03-16T10:00:00.000Z"
  },
  {
    "id": 86,
    "name": "Vans Old Skool Sneakers",
    "category": "Clothing",
    "price": 56.31,
    "rating": 3.9,
    "stock": 94,
    "description": "Durable, stylish, and built for all-day comfort.",
    "createdAt": "2024-01-09T10:00:00.000Z"
  },
  {
    "id": 87,
    "name": "Arc'teryx Beta AR Jacket",
    "category": "Clothing",
    "price": 238.32,
    "rating": 3.9,
    "stock": 144,
    "description": "Premium quality fabric with a comfortable modern fit.",
    "createdAt": "2025-12-01T10:00:00.000Z"
  },
  {
    "id": 88,
    "name": "Carhartt Beanie Watch Hat",
    "category": "Clothing",
    "price": 18.43,
    "rating": 3.3,
    "stock": 177,
    "description": "Durable, stylish, and built for all-day comfort.",
    "createdAt": "2025-09-14T10:00:00.000Z"
  },
  {
    "id": 89,
    "name": "Nike Dri-FIT Running Shorts",
    "category": "Clothing",
    "price": 301.29,
    "rating": 4.5,
    "stock": 129,
    "description": "Iconic design with superior craftsmanship.",
    "createdAt": "2024-02-11T10:00:00.000Z"
  },
  {
    "id": 90,
    "name": "Brooks Ghost 15 Shoes",
    "category": "Clothing",
    "price": 421.91,
    "rating": 4.3,
    "stock": 100,
    "description": "Iconic design with superior craftsmanship.",
    "createdAt": "2024-07-08T10:00:00.000Z"
  },
  {
    "id": 91,
    "name": "ASICS Gel-Kayano 29",
    "category": "Clothing",
    "price": 305.88,
    "rating": 4,
    "stock": 94,
    "description": "Durable, stylish, and built for all-day comfort.",
    "createdAt": "2025-07-24T10:00:00.000Z"
  },
  {
    "id": 92,
    "name": "Herschel Classic Backpack",
    "category": "Clothing",
    "price": 203.62,
    "rating": 4.7,
    "stock": 178,
    "description": "Durable, stylish, and built for all-day comfort.",
    "createdAt": "2025-05-02T10:00:00.000Z"
  },
  {
    "id": 93,
    "name": "Osprey Daylite Plus Pack",
    "category": "Clothing",
    "price": 280.88,
    "rating": 3.1,
    "stock": 190,
    "description": "Durable, stylish, and built for all-day comfort.",
    "createdAt": "2025-12-15T10:00:00.000Z"
  },
  {
    "id": 94,
    "name": "Timberland 6-Inch Boots",
    "category": "Clothing",
    "price": 174.64,
    "rating": 2.7,
    "stock": 73,
    "description": "Durable, stylish, and built for all-day comfort.",
    "createdAt": "2025-01-12T10:00:00.000Z"
  },
  {
    "id": 95,
    "name": "Columbia Silver Ridge Shirt",
    "category": "Clothing",
    "price": 287.11,
    "rating": 3.3,
    "stock": 96,
    "description": "Premium quality fabric with a comfortable modern fit.",
    "createdAt": "2024-08-25T10:00:00.000Z"
  },
  {
    "id": 96,
    "name": "Polo Ralph Lauren Cap",
    "category": "Clothing",
    "price": 312.62,
    "rating": 4.1,
    "stock": 158,
    "description": "Versatile wardrobe essential designed for everyday wear.",
    "createdAt": "2024-10-24T10:00:00.000Z"
  },
  {
    "id": 97,
    "name": "Puma RS-X Sneakers",
    "category": "Clothing",
    "price": 460.99,
    "rating": 3.9,
    "stock": 15,
    "description": "Versatile wardrobe essential designed for everyday wear.",
    "createdAt": "2025-12-03T10:00:00.000Z"
  },
  {
    "id": 98,
    "name": "Reebok Classic Leather",
    "category": "Clothing",
    "price": 107.81,
    "rating": 2.6,
    "stock": 161,
    "description": "Iconic design with superior craftsmanship.",
    "createdAt": "2025-09-03T10:00:00.000Z"
  },
  {
    "id": 99,
    "name": "Fjallraven Kanken Backpack",
    "category": "Clothing",
    "price": 267.57,
    "rating": 4,
    "stock": 90,
    "description": "Iconic design with superior craftsmanship.",
    "createdAt": "2024-07-10T10:00:00.000Z"
  },
  {
    "id": 100,
    "name": "Filson Tote Bag",
    "category": "Clothing",
    "price": 490.01,
    "rating": 2.8,
    "stock": 198,
    "description": "Durable, stylish, and built for all-day comfort.",
    "createdAt": "2025-09-17T10:00:00.000Z"
  },
  {
    "id": 101,
    "name": "Dickies 874 Work Pants",
    "category": "Clothing",
    "price": 342.18,
    "rating": 3.9,
    "stock": 119,
    "description": "Iconic design with superior craftsmanship.",
    "createdAt": "2025-01-13T10:00:00.000Z"
  },
  {
    "id": 102,
    "name": "The North Face Borealis Pack",
    "category": "Clothing",
    "price": 167.74,
    "rating": 2.5,
    "stock": 164,
    "description": "Premium quality fabric with a comfortable modern fit.",
    "createdAt": "2024-06-03T10:00:00.000Z"
  },
  {
    "id": 103,
    "name": "Adidas Stan Smith Sneakers",
    "category": "Clothing",
    "price": 196.01,
    "rating": 3.4,
    "stock": 181,
    "description": "Iconic design with superior craftsmanship.",
    "createdAt": "2024-12-27T10:00:00.000Z"
  },
  {
    "id": 104,
    "name": "Nike Pegasus 40 Running",
    "category": "Clothing",
    "price": 35.97,
    "rating": 4.8,
    "stock": 193,
    "description": "Iconic design with superior craftsmanship.",
    "createdAt": "2024-01-13T10:00:00.000Z"
  },
  {
    "id": 105,
    "name": "Instant Pot Duo 7-in-1",
    "category": "Home",
    "price": 443.85,
    "rating": 3.9,
    "stock": 200,
    "description": "Smart home essential designed for modern lifestyles.",
    "createdAt": "2024-03-17T10:00:00.000Z"
  },
  {
    "id": 106,
    "name": "Dyson V15 Detect Vacuum",
    "category": "Home",
    "price": 342.24,
    "rating": 4.1,
    "stock": 166,
    "description": "Premium kitchen and home upgrade you'll use daily.",
    "createdAt": "2025-02-03T10:00:00.000Z"
  },
  {
    "id": 107,
    "name": "IKEA KALLAX Shelf Unit",
    "category": "Home",
    "price": 36.52,
    "rating": 3.9,
    "stock": 79,
    "description": "Premium kitchen and home upgrade you'll use daily.",
    "createdAt": "2024-11-19T10:00:00.000Z"
  },
  {
    "id": 108,
    "name": "Nespresso Vertuo Next",
    "category": "Home",
    "price": 434.2,
    "rating": 2.6,
    "stock": 71,
    "description": "Elevate your living space with this top-rated product.",
    "createdAt": "2025-08-11T10:00:00.000Z"
  },
  {
    "id": 109,
    "name": "KitchenAid Stand Mixer",
    "category": "Home",
    "price": 428.27,
    "rating": 4.7,
    "stock": 101,
    "description": "Premium kitchen and home upgrade you'll use daily.",
    "createdAt": "2024-05-06T10:00:00.000Z"
  },
  {
    "id": 110,
    "name": "Roomba i7+ Robot Vacuum",
    "category": "Home",
    "price": 90.79,
    "rating": 3.1,
    "stock": 148,
    "description": "Premium kitchen and home upgrade you'll use daily.",
    "createdAt": "2024-11-03T10:00:00.000Z"
  },
  {
    "id": 111,
    "name": "Philips Hue Starter Kit",
    "category": "Home",
    "price": 314.84,
    "rating": 2.6,
    "stock": 159,
    "description": "Elevate your living space with this top-rated product.",
    "createdAt": "2025-11-03T10:00:00.000Z"
  },
  {
    "id": 112,
    "name": "Breville Barista Express",
    "category": "Home",
    "price": 39.75,
    "rating": 3,
    "stock": 32,
    "description": "Built to last with exceptional design and utility.",
    "createdAt": "2025-05-20T10:00:00.000Z"
  },
  {
    "id": 113,
    "name": "Vitamix 5200 Blender",
    "category": "Home",
    "price": 370.86,
    "rating": 2.7,
    "stock": 149,
    "description": "Built to last with exceptional design and utility.",
    "createdAt": "2024-05-23T10:00:00.000Z"
  },
  {
    "id": 114,
    "name": "Lodge Cast Iron Skillet",
    "category": "Home",
    "price": 56.06,
    "rating": 4.2,
    "stock": 3,
    "description": "Elevate your living space with this top-rated product.",
    "createdAt": "2024-04-07T10:00:00.000Z"
  },
  {
    "id": 115,
    "name": "Le Creuset Dutch Oven",
    "category": "Home",
    "price": 214.7,
    "rating": 2.9,
    "stock": 23,
    "description": "Elevate your living space with this top-rated product.",
    "createdAt": "2024-07-15T10:00:00.000Z"
  },
  {
    "id": 116,
    "name": "Yeti Rambler 20oz Tumbler",
    "category": "Home",
    "price": 233.41,
    "rating": 4.6,
    "stock": 192,
    "description": "Premium kitchen and home upgrade you'll use daily.",
    "createdAt": "2024-03-05T10:00:00.000Z"
  },
  {
    "id": 117,
    "name": "Casper Original Mattress",
    "category": "Home",
    "price": 491.78,
    "rating": 3.1,
    "stock": 195,
    "description": "Elevate your living space with this top-rated product.",
    "createdAt": "2025-06-20T10:00:00.000Z"
  },
  {
    "id": 118,
    "name": "Dyson Pure Cool Air Purifier",
    "category": "Home",
    "price": 81.5,
    "rating": 4.6,
    "stock": 70,
    "description": "Premium kitchen and home upgrade you'll use daily.",
    "createdAt": "2024-03-16T10:00:00.000Z"
  },
  {
    "id": 119,
    "name": "Amazon Echo Show 10",
    "category": "Home",
    "price": 50.99,
    "rating": 3.3,
    "stock": 36,
    "description": "Built to last with exceptional design and utility.",
    "createdAt": "2024-11-28T10:00:00.000Z"
  },
  {
    "id": 120,
    "name": "Nest Thermostat 4th Gen",
    "category": "Home",
    "price": 471.52,
    "rating": 3.7,
    "stock": 183,
    "description": "Smart home essential designed for modern lifestyles.",
    "createdAt": "2024-03-10T10:00:00.000Z"
  },
  {
    "id": 121,
    "name": "Weber Spirit II Grill",
    "category": "Home",
    "price": 307.49,
    "rating": 2.6,
    "stock": 130,
    "description": "Premium kitchen and home upgrade you'll use daily.",
    "createdAt": "2024-06-05T10:00:00.000Z"
  },
  {
    "id": 122,
    "name": "Cuisinart 14-Cup Coffee Maker",
    "category": "Home",
    "price": 409.32,
    "rating": 3.3,
    "stock": 35,
    "description": "Smart home essential designed for modern lifestyles.",
    "createdAt": "2025-05-09T10:00:00.000Z"
  },
  {
    "id": 123,
    "name": "Stanley Adventure Quencher",
    "category": "Home",
    "price": 488.74,
    "rating": 3.7,
    "stock": 153,
    "description": "Premium kitchen and home upgrade you'll use daily.",
    "createdAt": "2025-08-21T10:00:00.000Z"
  },
  {
    "id": 124,
    "name": "OXO Good Grips Set",
    "category": "Home",
    "price": 218.49,
    "rating": 3.9,
    "stock": 177,
    "description": "Premium kitchen and home upgrade you'll use daily.",
    "createdAt": "2025-01-23T10:00:00.000Z"
  },
  {
    "id": 125,
    "name": "SimpliSafe Home Security Kit",
    "category": "Home",
    "price": 310.76,
    "rating": 4.9,
    "stock": 50,
    "description": "Premium kitchen and home upgrade you'll use daily.",
    "createdAt": "2024-03-04T10:00:00.000Z"
  },
  {
    "id": 126,
    "name": "IKEA MALM Dresser",
    "category": "Home",
    "price": 178.23,
    "rating": 2.8,
    "stock": 150,
    "description": "Smart home essential designed for modern lifestyles.",
    "createdAt": "2025-12-21T10:00:00.000Z"
  },
  {
    "id": 127,
    "name": "West Elm Mid-Century Desk",
    "category": "Home",
    "price": 239.42,
    "rating": 2.5,
    "stock": 175,
    "description": "Premium kitchen and home upgrade you'll use daily.",
    "createdAt": "2024-02-25T10:00:00.000Z"
  },
  {
    "id": 128,
    "name": "Herman Miller Aeron Chair",
    "category": "Home",
    "price": 182.36,
    "rating": 3.9,
    "stock": 171,
    "description": "Smart home essential designed for modern lifestyles.",
    "createdAt": "2025-11-23T10:00:00.000Z"
  },
  {
    "id": 129,
    "name": "Crate & Barrel Table Lamp",
    "category": "Home",
    "price": 36.73,
    "rating": 2.9,
    "stock": 185,
    "description": "Smart home essential designed for modern lifestyles.",
    "createdAt": "2024-01-25T10:00:00.000Z"
  },
  {
    "id": 130,
    "name": "Pottery Barn Throw Blanket",
    "category": "Home",
    "price": 498.54,
    "rating": 3.4,
    "stock": 56,
    "description": "Elevate your living space with this top-rated product.",
    "createdAt": "2024-12-12T10:00:00.000Z"
  },
  {
    "id": 131,
    "name": "Tempur-Pedic Pillow",
    "category": "Home",
    "price": 288.68,
    "rating": 4.7,
    "stock": 36,
    "description": "Built to last with exceptional design and utility.",
    "createdAt": "2025-08-05T10:00:00.000Z"
  },
  {
    "id": 132,
    "name": "Ninja Foodi Air Fryer",
    "category": "Home",
    "price": 204.04,
    "rating": 3.2,
    "stock": 29,
    "description": "Built to last with exceptional design and utility.",
    "createdAt": "2025-05-02T10:00:00.000Z"
  },
  {
    "id": 133,
    "name": "Brita Water Filter Pitcher",
    "category": "Home",
    "price": 392.51,
    "rating": 4.9,
    "stock": 50,
    "description": "Premium kitchen and home upgrade you'll use daily.",
    "createdAt": "2024-12-19T10:00:00.000Z"
  },
  {
    "id": 134,
    "name": "Chemex Pour-Over Coffee Maker",
    "category": "Home",
    "price": 419.3,
    "rating": 3.3,
    "stock": 88,
    "description": "Premium kitchen and home upgrade you'll use daily.",
    "createdAt": "2025-03-11T10:00:00.000Z"
  },
  {
    "id": 135,
    "name": "Ring Video Doorbell 4",
    "category": "Home",
    "price": 423.14,
    "rating": 2.9,
    "stock": 49,
    "description": "Elevate your living space with this top-rated product.",
    "createdAt": "2025-08-10T10:00:00.000Z"
  },
  {
    "id": 136,
    "name": "Sonos Beam Soundbar",
    "category": "Home",
    "price": 464.23,
    "rating": 2.9,
    "stock": 61,
    "description": "Premium kitchen and home upgrade you'll use daily.",
    "createdAt": "2024-10-08T10:00:00.000Z"
  },
  {
    "id": 137,
    "name": "Hydro Flask 32oz Bottle",
    "category": "Home",
    "price": 455.48,
    "rating": 4.6,
    "stock": 93,
    "description": "Built to last with exceptional design and utility.",
    "createdAt": "2025-09-27T10:00:00.000Z"
  },
  {
    "id": 138,
    "name": "IKEA POANG Armchair",
    "category": "Home",
    "price": 285.68,
    "rating": 3.3,
    "stock": 154,
    "description": "Elevate your living space with this top-rated product.",
    "createdAt": "2025-09-24T10:00:00.000Z"
  },
  {
    "id": 139,
    "name": "Yoga Mat Premium 6mm",
    "category": "Sports",
    "price": 102.12,
    "rating": 3,
    "stock": 187,
    "description": "Professional-grade equipment for your fitness journey.",
    "createdAt": "2025-01-25T10:00:00.000Z"
  },
  {
    "id": 140,
    "name": "Resistance Bands Set of 5",
    "category": "Sports",
    "price": 174.33,
    "rating": 4.4,
    "stock": 173,
    "description": "Trusted by athletes and fitness enthusiasts worldwide.",
    "createdAt": "2024-03-01T10:00:00.000Z"
  },
  {
    "id": 141,
    "name": "Jump Rope Speed Pro",
    "category": "Sports",
    "price": 145.06,
    "rating": 3.6,
    "stock": 66,
    "description": "Trusted by athletes and fitness enthusiasts worldwide.",
    "createdAt": "2025-03-23T10:00:00.000Z"
  },
  {
    "id": 142,
    "name": "Bowflex SelectTech 552 Dumbbells",
    "category": "Sports",
    "price": 398.06,
    "rating": 2.9,
    "stock": 17,
    "description": "Professional-grade equipment for your fitness journey.",
    "createdAt": "2025-06-09T10:00:00.000Z"
  },
  {
    "id": 143,
    "name": "Garmin Forerunner 265",
    "category": "Sports",
    "price": 282.03,
    "rating": 2.8,
    "stock": 10,
    "description": "High-performance gear for athletes of all levels.",
    "createdAt": "2024-02-14T10:00:00.000Z"
  },
  {
    "id": 144,
    "name": "Fit Simplify Resistance Loop",
    "category": "Sports",
    "price": 348.37,
    "rating": 3.2,
    "stock": 112,
    "description": "Trusted by athletes and fitness enthusiasts worldwide.",
    "createdAt": "2024-08-22T10:00:00.000Z"
  },
  {
    "id": 145,
    "name": "TRX All-in-One Suspension",
    "category": "Sports",
    "price": 484.82,
    "rating": 2.7,
    "stock": 195,
    "description": "Trusted by athletes and fitness enthusiasts worldwide.",
    "createdAt": "2024-09-08T10:00:00.000Z"
  },
  {
    "id": 146,
    "name": "Manduka PRO Yoga Mat",
    "category": "Sports",
    "price": 244.11,
    "rating": 3.2,
    "stock": 98,
    "description": "Trusted by athletes and fitness enthusiasts worldwide.",
    "createdAt": "2024-02-08T10:00:00.000Z"
  },
  {
    "id": 147,
    "name": "Theragun Mini Massager",
    "category": "Sports",
    "price": 470.54,
    "rating": 3.7,
    "stock": 17,
    "description": "Professional-grade equipment for your fitness journey.",
    "createdAt": "2024-08-02T10:00:00.000Z"
  },
  {
    "id": 148,
    "name": "Nalgene 32oz Water Bottle",
    "category": "Sports",
    "price": 131.14,
    "rating": 3.8,
    "stock": 72,
    "description": "Built tough for intense workouts and outdoor adventures.",
    "createdAt": "2024-06-10T10:00:00.000Z"
  },
  {
    "id": 149,
    "name": "Nike Training Gloves",
    "category": "Sports",
    "price": 491.86,
    "rating": 2.8,
    "stock": 79,
    "description": "Professional-grade equipment for your fitness journey.",
    "createdAt": "2024-07-08T10:00:00.000Z"
  },
  {
    "id": 150,
    "name": "Peloton Bike Mat",
    "category": "Sports",
    "price": 211.3,
    "rating": 4.3,
    "stock": 121,
    "description": "High-performance gear for athletes of all levels.",
    "createdAt": "2024-10-21T10:00:00.000Z"
  },
  {
    "id": 151,
    "name": "Foam Roller High Density",
    "category": "Sports",
    "price": 103.51,
    "rating": 3.8,
    "stock": 155,
    "description": "Professional-grade equipment for your fitness journey.",
    "createdAt": "2025-01-04T10:00:00.000Z"
  },
  {
    "id": 152,
    "name": "Under Armour Gym Bag",
    "category": "Sports",
    "price": 119.92,
    "rating": 2.7,
    "stock": 58,
    "description": "Professional-grade equipment for your fitness journey.",
    "createdAt": "2024-12-27T10:00:00.000Z"
  },
  {
    "id": 153,
    "name": "PowerBlock Adjustable Dumbbells",
    "category": "Sports",
    "price": 201.74,
    "rating": 3.7,
    "stock": 148,
    "description": "Professional-grade equipment for your fitness journey.",
    "createdAt": "2024-10-26T10:00:00.000Z"
  },
  {
    "id": 154,
    "name": "Concept2 RowErg Rower",
    "category": "Sports",
    "price": 135.82,
    "rating": 4.3,
    "stock": 179,
    "description": "Trusted by athletes and fitness enthusiasts worldwide.",
    "createdAt": "2025-05-16T10:00:00.000Z"
  },
  {
    "id": 155,
    "name": "Fitbit Charge 6 Tracker",
    "category": "Sports",
    "price": 444.71,
    "rating": 3.5,
    "stock": 74,
    "description": "Trusted by athletes and fitness enthusiasts worldwide.",
    "createdAt": "2024-02-21T10:00:00.000Z"
  },
  {
    "id": 156,
    "name": "Wilson Evolution Basketball",
    "category": "Sports",
    "price": 314.74,
    "rating": 2.7,
    "stock": 105,
    "description": "Trusted by athletes and fitness enthusiasts worldwide.",
    "createdAt": "2025-01-11T10:00:00.000Z"
  },
  {
    "id": 157,
    "name": "Callaway Strata Golf Set",
    "category": "Sports",
    "price": 345.98,
    "rating": 4.3,
    "stock": 78,
    "description": "Built tough for intense workouts and outdoor adventures.",
    "createdAt": "2024-03-20T10:00:00.000Z"
  },
  {
    "id": 158,
    "name": "YETI Hopper Flip Cooler",
    "category": "Sports",
    "price": 86.48,
    "rating": 3.4,
    "stock": 25,
    "description": "Built tough for intense workouts and outdoor adventures.",
    "createdAt": "2024-06-04T10:00:00.000Z"
  },
  {
    "id": 159,
    "name": "CamelBak Hydration Pack",
    "category": "Sports",
    "price": 35.9,
    "rating": 4.3,
    "stock": 32,
    "description": "Trusted by athletes and fitness enthusiasts worldwide.",
    "createdAt": "2024-07-13T10:00:00.000Z"
  },
  {
    "id": 160,
    "name": "Spalding NBA Basketball",
    "category": "Sports",
    "price": 290.39,
    "rating": 3.4,
    "stock": 110,
    "description": "High-performance gear for athletes of all levels.",
    "createdAt": "2024-03-15T10:00:00.000Z"
  },
  {
    "id": 161,
    "name": "Titleist Pro V1 Golf Balls",
    "category": "Sports",
    "price": 96.47,
    "rating": 4.6,
    "stock": 4,
    "description": "Built tough for intense workouts and outdoor adventures.",
    "createdAt": "2024-05-07T10:00:00.000Z"
  },
  {
    "id": 162,
    "name": "Black Diamond Chalk Bag",
    "category": "Sports",
    "price": 316.32,
    "rating": 3.8,
    "stock": 134,
    "description": "High-performance gear for athletes of all levels.",
    "createdAt": "2024-05-01T10:00:00.000Z"
  },
  {
    "id": 163,
    "name": "Hydro Flask Sports Cap",
    "category": "Sports",
    "price": 32.56,
    "rating": 4.4,
    "stock": 69,
    "description": "Trusted by athletes and fitness enthusiasts worldwide.",
    "createdAt": "2025-08-06T10:00:00.000Z"
  },
  {
    "id": 164,
    "name": "La Sportiva Climbing Shoes",
    "category": "Sports",
    "price": 275.05,
    "rating": 3.6,
    "stock": 27,
    "description": "Professional-grade equipment for your fitness journey.",
    "createdAt": "2025-03-22T10:00:00.000Z"
  },
  {
    "id": 165,
    "name": "Trigger Point Grid Roller",
    "category": "Sports",
    "price": 246.89,
    "rating": 4.7,
    "stock": 85,
    "description": "High-performance gear for athletes of all levels.",
    "createdAt": "2025-12-04T10:00:00.000Z"
  },
  {
    "id": 166,
    "name": "REI Flash 55 Backpack",
    "category": "Sports",
    "price": 463.41,
    "rating": 2.9,
    "stock": 177,
    "description": "Trusted by athletes and fitness enthusiasts worldwide.",
    "createdAt": "2024-03-28T10:00:00.000Z"
  },
  {
    "id": 167,
    "name": "Salomon Speedcross 5",
    "category": "Sports",
    "price": 412.64,
    "rating": 4.3,
    "stock": 156,
    "description": "Built tough for intense workouts and outdoor adventures.",
    "createdAt": "2024-03-17T10:00:00.000Z"
  },
  {
    "id": 168,
    "name": "ASICS Wrestling Shoes",
    "category": "Sports",
    "price": 116,
    "rating": 3.4,
    "stock": 12,
    "description": "Built tough for intense workouts and outdoor adventures.",
    "createdAt": "2025-08-16T10:00:00.000Z"
  },
  {
    "id": 169,
    "name": "Everlast Boxing Gloves",
    "category": "Sports",
    "price": 173.2,
    "rating": 3.8,
    "stock": 176,
    "description": "Trusted by athletes and fitness enthusiasts worldwide.",
    "createdAt": "2025-09-14T10:00:00.000Z"
  },
  {
    "id": 170,
    "name": "Coleman Sundome Tent",
    "category": "Sports",
    "price": 334.83,
    "rating": 2.7,
    "stock": 159,
    "description": "Trusted by athletes and fitness enthusiasts worldwide.",
    "createdAt": "2025-02-20T10:00:00.000Z"
  },
  {
    "id": 171,
    "name": "Thule Bike Rack",
    "category": "Sports",
    "price": 23.88,
    "rating": 3.6,
    "stock": 13,
    "description": "Built tough for intense workouts and outdoor adventures.",
    "createdAt": "2024-12-05T10:00:00.000Z"
  },
  {
    "id": 172,
    "name": "Osprey Atmos AG 65",
    "category": "Sports",
    "price": 362.48,
    "rating": 4.4,
    "stock": 85,
    "description": "Professional-grade equipment for your fitness journey.",
    "createdAt": "2025-08-24T10:00:00.000Z"
  },
  {
    "id": 173,
    "name": "CeraVe Moisturizing Cream",
    "category": "Beauty",
    "price": 469.1,
    "rating": 3.2,
    "stock": 59,
    "description": "Luxurious skincare loved by beauty experts globally.",
    "createdAt": "2025-09-28T10:00:00.000Z"
  },
  {
    "id": 174,
    "name": "The Ordinary Niacinamide 10%",
    "category": "Beauty",
    "price": 403.33,
    "rating": 4.8,
    "stock": 61,
    "description": "Luxurious skincare loved by beauty experts globally.",
    "createdAt": "2025-01-09T10:00:00.000Z"
  },
  {
    "id": 175,
    "name": "La Roche-Posay SPF 50",
    "category": "Beauty",
    "price": 328.96,
    "rating": 4.5,
    "stock": 60,
    "description": "Dermatologist-recommended formula for visible results.",
    "createdAt": "2024-12-27T10:00:00.000Z"
  },
  {
    "id": 176,
    "name": "Neutrogena Hydro Boost Gel",
    "category": "Beauty",
    "price": 199.14,
    "rating": 4.5,
    "stock": 128,
    "description": "Dermatologist-recommended formula for visible results.",
    "createdAt": "2025-05-14T10:00:00.000Z"
  },
  {
    "id": 177,
    "name": "Paula's Choice 2% BHA Liquid",
    "category": "Beauty",
    "price": 62.81,
    "rating": 3.8,
    "stock": 157,
    "description": "Dermatologist-recommended formula for visible results.",
    "createdAt": "2025-11-18T10:00:00.000Z"
  },
  {
    "id": 178,
    "name": "Olaplex No.3 Hair Perfector",
    "category": "Beauty",
    "price": 451.54,
    "rating": 4.6,
    "stock": 16,
    "description": "Award-winning formula for radiant, healthy skin.",
    "createdAt": "2024-10-20T10:00:00.000Z"
  },
  {
    "id": 179,
    "name": "Drunk Elephant C-Firma",
    "category": "Beauty",
    "price": 49.78,
    "rating": 2.8,
    "stock": 178,
    "description": "Clean beauty essential with proven ingredients.",
    "createdAt": "2024-02-04T10:00:00.000Z"
  },
  {
    "id": 180,
    "name": "Tatcha Dewy Skin Cream",
    "category": "Beauty",
    "price": 233.25,
    "rating": 4.2,
    "stock": 22,
    "description": "Luxurious skincare loved by beauty experts globally.",
    "createdAt": "2024-06-11T10:00:00.000Z"
  },
  {
    "id": 181,
    "name": "Kiehl's Ultra Facial Cream",
    "category": "Beauty",
    "price": 70.23,
    "rating": 3.4,
    "stock": 190,
    "description": "Dermatologist-recommended formula for visible results.",
    "createdAt": "2024-07-20T10:00:00.000Z"
  },
  {
    "id": 182,
    "name": "Estée Lauder Night Repair",
    "category": "Beauty",
    "price": 31.36,
    "rating": 2.7,
    "stock": 153,
    "description": "Award-winning formula for radiant, healthy skin.",
    "createdAt": "2024-04-18T10:00:00.000Z"
  },
  {
    "id": 183,
    "name": "SK-II Facial Treatment Essence",
    "category": "Beauty",
    "price": 410.26,
    "rating": 4.6,
    "stock": 63,
    "description": "Dermatologist-recommended formula for visible results.",
    "createdAt": "2025-06-25T10:00:00.000Z"
  },
  {
    "id": 184,
    "name": "Clinique Moisture Surge",
    "category": "Beauty",
    "price": 495.5,
    "rating": 5,
    "stock": 115,
    "description": "Award-winning formula for radiant, healthy skin.",
    "createdAt": "2025-11-11T10:00:00.000Z"
  },
  {
    "id": 185,
    "name": "Maybelline Fit Me Foundation",
    "category": "Beauty",
    "price": 214.21,
    "rating": 4.7,
    "stock": 133,
    "description": "Dermatologist-recommended formula for visible results.",
    "createdAt": "2024-10-27T10:00:00.000Z"
  },
  {
    "id": 186,
    "name": "MAC Ruby Woo Lipstick",
    "category": "Beauty",
    "price": 82.33,
    "rating": 3.2,
    "stock": 135,
    "description": "Dermatologist-recommended formula for visible results.",
    "createdAt": "2025-12-01T10:00:00.000Z"
  },
  {
    "id": 187,
    "name": "Urban Decay Naked Palette",
    "category": "Beauty",
    "price": 116.19,
    "rating": 3.4,
    "stock": 42,
    "description": "Award-winning formula for radiant, healthy skin.",
    "createdAt": "2025-08-14T10:00:00.000Z"
  },
  {
    "id": 188,
    "name": "NARS Radiant Creamy Concealer",
    "category": "Beauty",
    "price": 479.28,
    "rating": 4.6,
    "stock": 12,
    "description": "Dermatologist-recommended formula for visible results.",
    "createdAt": "2025-10-28T10:00:00.000Z"
  },
  {
    "id": 189,
    "name": "Fenty Beauty Pro Filt'r",
    "category": "Beauty",
    "price": 257.39,
    "rating": 4.1,
    "stock": 13,
    "description": "Clean beauty essential with proven ingredients.",
    "createdAt": "2024-08-17T10:00:00.000Z"
  },
  {
    "id": 190,
    "name": "Charlotte Tilbury Pillow Talk",
    "category": "Beauty",
    "price": 445.73,
    "rating": 3.2,
    "stock": 3,
    "description": "Clean beauty essential with proven ingredients.",
    "createdAt": "2024-01-17T10:00:00.000Z"
  },
  {
    "id": 191,
    "name": "Glossier Boy Brow",
    "category": "Beauty",
    "price": 445.15,
    "rating": 3,
    "stock": 49,
    "description": "Award-winning formula for radiant, healthy skin.",
    "createdAt": "2025-05-03T10:00:00.000Z"
  },
  {
    "id": 192,
    "name": "Dyson Airwrap Styler",
    "category": "Beauty",
    "price": 143.75,
    "rating": 4.3,
    "stock": 56,
    "description": "Award-winning formula for radiant, healthy skin.",
    "createdAt": "2025-07-28T10:00:00.000Z"
  },
  {
    "id": 193,
    "name": "Revlon One-Step Hair Dryer",
    "category": "Beauty",
    "price": 366.4,
    "rating": 4,
    "stock": 26,
    "description": "Clean beauty essential with proven ingredients.",
    "createdAt": "2025-05-14T10:00:00.000Z"
  },
  {
    "id": 194,
    "name": "Moroccanoil Treatment Oil",
    "category": "Beauty",
    "price": 485.44,
    "rating": 4.6,
    "stock": 7,
    "description": "Luxurious skincare loved by beauty experts globally.",
    "createdAt": "2024-01-05T10:00:00.000Z"
  },
  {
    "id": 195,
    "name": "Sol de Janeiro Bum Bum Cream",
    "category": "Beauty",
    "price": 485.19,
    "rating": 4.5,
    "stock": 73,
    "description": "Clean beauty essential with proven ingredients.",
    "createdAt": "2025-01-15T10:00:00.000Z"
  },
  {
    "id": 196,
    "name": "Laneige Lip Sleeping Mask",
    "category": "Beauty",
    "price": 164.77,
    "rating": 4.1,
    "stock": 144,
    "description": "Luxurious skincare loved by beauty experts globally.",
    "createdAt": "2024-07-26T10:00:00.000Z"
  },
  {
    "id": 197,
    "name": "Supergoop Unseen Sunscreen",
    "category": "Beauty",
    "price": 159.99,
    "rating": 2.6,
    "stock": 79,
    "description": "Clean beauty essential with proven ingredients.",
    "createdAt": "2025-08-21T10:00:00.000Z"
  },
  {
    "id": 198,
    "name": "First Aid Beauty Ultra Repair",
    "category": "Beauty",
    "price": 397.37,
    "rating": 4,
    "stock": 17,
    "description": "Luxurious skincare loved by beauty experts globally.",
    "createdAt": "2024-12-10T10:00:00.000Z"
  },
  {
    "id": 199,
    "name": "Bioderma Sensibio Micellar",
    "category": "Beauty",
    "price": 343.64,
    "rating": 3,
    "stock": 196,
    "description": "Award-winning formula for radiant, healthy skin.",
    "createdAt": "2025-09-10T10:00:00.000Z"
  },
  {
    "id": 200,
    "name": "Rare Beauty Blush",
    "category": "Beauty",
    "price": 407.9,
    "rating": 4.4,
    "stock": 135,
    "description": "Award-winning formula for radiant, healthy skin.",
    "createdAt": "2024-11-07T10:00:00.000Z"
  }
];

module.exports = { items };
