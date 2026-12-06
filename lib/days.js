// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to change the doors.
//  It lives on the server: nothing here reaches her browser
//  until that door's date has arrived (midnight Pacific).
// ─────────────────────────────────────────────────────────────

export const settings = {
  year: 2026, // the December the calendar runs in
  dateYear: 2027, // the year the dates happen
  title: 'The Advent of Us',
  subtitle: 'Twelve doors. Twelve months. A whole year of us.',
  monogram: 'L', // letter pressed into the wax seal on each card
  signoff: 'All my love',
  footer: 'Made by hand, for you.',
};

// Door N (1–12) opens at midnight PT on December unlockDays[N - 1].
export const unlockDays = [1, 2, 3, 4, 5, 6, 6, 8, 9, 10, 11, 12]; // July opens early, on Dec 6

// One date per month, in order. Door 1 = January … door 12 = December.
export const months = [
  {
    month: 'January',
    title: 'A Snowy Escape',
    body: 'Cozy cabin getaway in Shaver Lake with snow, board games and a fireplace.',
    image: '/images/jan.jpg',
  },
  {
    month: 'February',
    title: 'You, Me & a Little Mess',
    body: 'Couples pottery class followed by a romantic dinner in Fresno.',
    image: '/images/feb.jpg',
  },
  {
    month: 'March',
    title: 'The Great Sushi Date',
    body: 'Homemade sushi, gyoza and a Japanese-themed dinner together.',
    image: '/images/mar.jpg',
  },
  {
    month: 'April',
    title: 'Sip, Sip, Hooray',
    body: 'Wine tasting, charcuterie and vineyard views at Toca Madera Winery.',
    image: '/images/apr.jpg',
  },
  {
    month: 'May',
    title: 'Chasing Waterfalls',
    body: 'Yosemite day trip with waterfall hikes, sightseeing and a picnic.',
    image: '/images/may.jpg',
  },
  {
    month: 'June',
    title: 'Better Together on the Water',
    body: 'Paddleboarding in Morro Bay, waterfront lunch and a beach sunset.',
    image: '/images/jun.jpg',
  },
  {
    month: 'July',
    title: 'Stick Figure, Live',
    body: 'Stick Figure in concert in Wheatland, CA on Thursday, July 15. A summer night under the stars with you.\n\nThe tickets are already bought, so this one’s set in stone, and you get extra points if you convince our girls to come with us.',
    image: '/images/jul-stickfigure.png',
    fixed: true, // tickets bought: no alternate offered, and it never enters the pool
  },
  {
    month: 'August',
    title: 'A Little Coastal Romance',
    body: 'Monterey and Carmel weekend getaway with the aquarium, shopping and beach sunsets.',
    image: '/images/aug.jpg',
  },
  {
    month: 'September',
    title: 'A Thousand Little Lights',
    body: 'Dinner in Paso Robles and an evening exploring Sensorio.',
    image: '/images/sep.jpg',
  },
  {
    month: 'October',
    title: 'You’re the Apple of My Eye',
    body: 'Apple Hill orchards, hot cider, apple doughnuts, pumpkin picking and fall festivities.',
    image: '/images/oct.jpg',
  },
  {
    month: 'November',
    title: 'That’s Amore',
    body: 'Homemade pasta from scratch, focaccia, wine and tiramisu.',
    image: '/images/nov.jpg',
  },
  {
    month: 'December',
    title: 'Christmas With My Favorite Person',
    body: 'Cambria Christmas Market, Christmas lights, hot chocolate and an overnight coastal stay.',
    image: '/images/dec.jpg',
  },
];

// The alternate pool. On any month she can reveal one at random and swap.
// If she swaps, that month's original date joins this pool.
export const alternates = {
  rug: {
    title: 'Rugs & Romance',
    body: 'Create custom rugs together at a rug-tufting workshop in Fresno, followed by dinner and drinks.',
    image: '/images/alt-rug.jpg',
  },
  pizza: {
    title: 'A Pizza My Heart',
    body: 'Make homemade pizza dough, choose our favorite toppings, make cocktails and homemade ice cream.',
    image: '/images/alt-pizza.jpg',
  },
  candle: {
    title: 'You Light Up My Life',
    body: 'Candle-making workshop where we create custom scented candles for each other, followed by dinner.',
    image: '/images/alt-candle.jpg',
  },
  thrift: {
    title: 'The $50 Date Challenge',
    body: 'Explore Old Town Clovis thrift stores, secretly pick outfits for each other and wear them to dinner.',
    image: '/images/alt-thrift.jpg',
  },
  tourist: {
    title: 'Tourists in Our Own Town',
    body: 'Explore Forestiere Underground Gardens, discover a new coffee shop, visit bookstores, try a new restaurant and finish with Ampersand ice cream.',
    image: '/images/alt-tourist.jpg',
  },
};
