// مقاييس الأجهزة
export const DEVICE_SPECS = {
  'iPhone 6.9': {
    width: 1320,
    height: 2868,
    screenWidth: 1220,
    screenHeight: 2768,
    cornerRadius: 55,
    displayName: 'iPhone 6.9" (1320×2868)',
    type: 'iPhone'
  },
  'iPhone 6.7': {
    width: 1290,
    height: 2796,
    screenWidth: 1190,
    screenHeight: 2696,
    cornerRadius: 55,
    displayName: 'iPhone 6.7" (1290×2796)',
    type: 'iPhone'
  },
  'iPhone 6.5': {
    width: 1284,
    height: 2778,
    screenWidth: 1179,
    screenHeight: 2556,
    cornerRadius: 55,
    displayName: 'iPhone 6.5" (1284×2778)',
    type: 'iPhone'
  },
  'iPhone 5.5': {
    width: 1242,
    height: 2208,
    screenWidth: 1125,
    screenHeight: 2001,
    cornerRadius: 0,
    displayName: 'iPhone 5.5" (1242×2208)',
    type: 'iPhone'
  },
  'iPad Pro 13': {
    width: 2064,
    height: 2752,
    screenWidth: 1966,
    screenHeight: 2654,
    cornerRadius: 40,
    displayName: 'iPad Pro 13" (2064×2752)',
    type: 'iPad'
  },
  'iPad Pro 11': {
    width: 1668,
    height: 2388,
    screenWidth: 1568,
    screenHeight: 2288,
    cornerRadius: 40,
    displayName: 'iPad Pro 11" (1668×2388)',
    type: 'iPad'
  },
  'Watch Ultra': {
    width: 410,
    height: 502,
    screenWidth: 390,
    screenHeight: 482,
    cornerRadius: 35,
    displayName: 'Apple Watch Ultra (410×502)',
    type: 'Watch'
  },
  'Watch Series 10': {
    width: 416,
    height: 496,
    screenWidth: 396,
    screenHeight: 476,
    cornerRadius: 35,
    displayName: 'Watch Series 10 (416×496)',
    type: 'Watch'
  },
  'Watch Series 9': {
    width: 396,
    height: 484,
    screenWidth: 376,
    screenHeight: 464,
    cornerRadius: 30,
    displayName: 'Watch Series 9 (396×484)',
    type: 'Watch'
  }
};

export const DEFAULT_DEVICES = {
  iPhone: 'iPhone 6.9',
  iPad: 'iPad Pro 13',
  Watch: 'Watch Ultra'
};
