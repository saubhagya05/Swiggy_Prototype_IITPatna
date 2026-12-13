// All prototype data is hardcoded here. Edit names, prices and offers freely.

export const USER = { name: 'Saubhagya', phone: '+91 98XXX XXX21' }
export const CITY = 'Patna City, Patna, Bihar 800008, India'

export const CATEGORIES = [
  { id: 'noodles', label: 'Noodles', img: '/img/cat-noodles.webp', match: ['Chinese', 'Momos'] },
  { id: 'biryani', label: 'Biryani', img: '/img/cat-biryani.webp', match: ['Biryani'] },
  { id: 'chinese', label: 'Chinese', img: '/img/cat-chinese.webp', match: ['Chinese'] },
  { id: 'north-indian', label: 'North Indian', img: '/img/cat-north-indian.webp', match: ['Indian', 'Home food', 'Thalis'] },
  { id: 'pizzas', label: 'Pizzas', img: '/img/cat-pizzas.webp', match: ['Pizzas'] },
  { id: 'cakes', label: 'Cakes', img: '/img/cat-cakes.webp', match: ['Desserts'] },
  { id: 'burgers', label: 'Burgers', img: '/img/cat-burgers.webp', match: ['Burgers'] },
]

const m = (id, name, price, veg, desc, best = false) => ({ id, name, price, veg, desc, best })

export const RESTAURANTS = [
  {
    id: 'burger-king', name: 'Burger King', rating: 4.2, eta: '30-35 mins', cuisines: ['Burgers', 'American'], area: 'S2 Mall', img: '/img/burger-king.webp', costForTwo: 350,
    menu: [
      m('bk1', 'Whopper (Veg)', 189, true, 'Flame-grilled veg patty, fresh lettuce, tomato and onion.', true),
      m('bk2', 'Crispy Chicken Burger', 149, false, 'Crunchy chicken patty with creamy mayo.'),
      m('bk3', 'Peri Peri Fries (Medium)', 119, true, 'Fries tossed in peri peri spice mix.'),
      m('bk4', 'Fantastic Fizz', 89, true, 'Chilled lime fizz, the perfect partner.'),
    ],
  },
  {
    id: 'dominos', name: "Domino's Pizza", rating: 4.3, eta: '15-20 mins', cuisines: ['Pizzas', 'Italian', 'Pastas', 'Desserts'], area: 'Gujri Bazaar', img: '/img/dominos.webp', costForTwo: 400, tag: 'Free Delivery',
    menu: [
      m('dm1', 'Farmhouse Pizza (Medium)', 459, true, 'Onion, capsicum, tomato and mushroom.', true),
      m('dm2', 'Chicken Dominator (Medium)', 599, false, 'Loaded with double pepper barbecue chicken.'),
      m('dm3', 'Garlic Breadsticks', 129, true, 'Baked to perfection with garlic butter.'),
      m('dm4', 'Choco Lava Cake', 109, true, 'Molten chocolate centre.'),
    ],
  },
  {
    id: 'chinese-wok', name: 'Chinese Wok', rating: 4.2, eta: '55-65 mins', cuisines: ['Chinese', 'Asian', 'Tibetan', 'Desserts'], area: 'Bihta Chowk', img: '/img/chinese-wok.webp', costForTwo: 300,
    menu: [
      m('cw1', 'Veg Hakka Noodles', 179, true, 'Wok-tossed noodles with crunchy veggies.', true),
      m('cw2', 'Chilli Chicken Dry', 249, false, 'Classic Indo-Chinese starter.'),
      m('cw3', 'Veg Manchurian Gravy', 199, true, 'Veg balls in spicy Manchurian sauce.'),
      m('cw4', 'Chicken Fried Rice', 219, false, 'Smoky wok-fried rice.'),
    ],
  },
  {
    id: 'dabba', name: 'Dabba & Co.', rating: 4.1, eta: '40-45 mins', cuisines: ['Home food', 'Indian', 'Thalis'], area: 'Danapur', img: '/img/dabba.webp', costForTwo: 250,
    menu: [
      m('dc1', 'Rajma Chawal Dabba', 169, true, 'Home-style rajma with jeera rice.', true),
      m('dc2', 'Mutton Curry Dabba', 299, false, 'Slow-cooked mutton with rice.'),
      m('dc3', 'Mini Veg Thali', 199, true, 'Dal, sabzi, 3 rotis, rice and salad.'),
      m('dc4', 'Gulab Jamun (2 pcs)', 59, true, 'Soft and syrupy.'),
    ],
  },
  {
    id: 'kfc', name: 'KFC', rating: 4.3, eta: '30-35 mins', cuisines: ['Burgers', 'Fast Food', 'Rolls & Wraps'], area: 'Patna Sahib Railway Station', img: '/img/kfc.webp', costForTwo: 400,
    menu: [
      m('kf1', 'Chicken Bucket (6 pc)', 549, false, 'Hot & crispy chicken, perfect for the wing.', true),
      m('kf2', 'Zinger Burger', 199, false, 'Spicy fillet with lettuce and mayo.'),
      m('kf3', 'Veg Zinger', 169, true, 'Crunchy veg patty burger.'),
      m('kf4', 'Popcorn Chicken (Medium)', 179, false, 'Bite-sized and crispy.'),
    ],
  },
  {
    id: 'la-pinoz', name: "La Pino'z Pizza", rating: 4.2, eta: '20-25 mins', cuisines: ['Pizzas', 'Pastas', 'Italian', 'Desserts'], area: 'Bakshi Mohalla', img: '/img/la-pinoz.webp', costForTwo: 350,
    menu: [
      m('lp1', 'Cheese Burst Margherita', 299, true, 'Oozing cheese burst crust.', true),
      m('lp2', 'Paneer Tikka Pizza', 379, true, 'Tandoori paneer with onions.'),
      m('lp3', 'Chicken Tikka Pizza', 419, false, 'Smoky chicken tikka topping.'),
      m('lp4', 'White Sauce Pasta', 199, true, 'Creamy penne pasta.'),
    ],
  },
  {
    id: 'wow-momo', name: 'Wow! Momo', rating: 4.3, eta: '20-25 mins', cuisines: ['Momos', 'Chinese', 'Fastfood', 'Asian'], area: 'Gurhatta', img: '/img/wow-momo.webp', costForTwo: 250,
    menu: [
      m('wm1', 'Veg Steamed Momos (8 pc)', 139, true, 'Served with spicy red chutney.', true),
      m('wm2', 'Chicken Pan Fried Momos', 189, false, 'Tossed in hot garlic sauce.'),
      m('wm3', '4-in-1 Momo Box', 299, false, 'Steamed, fried, pan-fried and moburg.'),
      m('wm4', 'Momo Burger (Veg)', 119, true, 'A momo inside a burger. Yes, really.'),
    ],
  },
  {
    id: 'bikkgane', name: 'Bikkgane Biryani', rating: 4.3, eta: '25-30 mins', cuisines: ['Biryani', 'Hyderabadi', 'Andhra'], area: 'Mehdi Ganj', img: '/img/bikkgane.webp', costForTwo: 400,
    menu: [
      m('bb1', 'Chicken Dum Biryani', 299, false, 'Hyderabadi style, sealed in a handi.', true),
      m('bb2', 'Paneer Biryani', 259, true, 'Fragrant basmati with paneer tikka.'),
      m('bb3', 'Mutton Biryani', 389, false, 'Tender mutton, long-grain rice.'),
      m('bb4', 'Double Ka Meetha', 99, true, 'Hyderabadi bread pudding.'),
    ],
  },
  {
    id: 'momo-nation', name: 'Momo Nation Cafe', rating: 4.1, eta: '45-55 mins', cuisines: ['Chinese', 'Momos'], area: 'Kankarbagh', img: '/img/momo-nation.webp', costForTwo: 200,
    menu: [
      m('mn1', 'Paneer Momos (6 pc)', 129, true, 'Soft paneer filling.', true),
      m('mn2', 'Chicken Kurkure Momos', 169, false, 'Crispy coated momos.'),
      m('mn3', 'Veg Thukpa', 149, true, 'Tibetan noodle soup.'),
    ],
  },
  {
    id: 'secret-shawarma', name: 'Bihari Thaat', rating: 4.2, eta: '45-55 mins', cuisines: ['Arabian', 'Snacks', 'Beverages'], area: 'Bihta', img: '/img/secret-shawarma.webp', costForTwo: 300,
    menu: [
      m('ss1', 'Chicken Shawarma Roll', 149, false, 'Classic Arabian roll with toum.', true),
      m('ss2', 'Paneer Shawarma Roll', 139, true, 'Grilled paneer, pickled veggies.'),
      m('ss3', 'Shawarma Platter', 279, false, 'With hummus, pita and fries.'),
      m('ss4', 'Cold Coffee', 99, true, 'Thick and chilled.'),
    ],
  },
  {
    id: 'new-pal', name: 'Eat & Repeat Restro & Cafe', rating: 3.9, eta: '55-65 mins', cuisines: ['Indian', 'Chinese', 'Tandoor'], area: 'Bihta', img: '/img/new-pal.webp', costForTwo: 450,
    menu: [
      m('np1', 'Butter Chicken', 329, false, 'Rich, creamy tomato gravy.', true),
      m('np2', 'Paneer Butter Masala', 279, true, 'A North Indian favourite.'),
      m('np3', 'Butter Naan', 49, true, 'Fresh from the tandoor.'),
    ],
  },
]

export const TOP_CHAINS = ['burger-king', 'momo-nation', 'new-pal', 'secret-shawarma']
export const DELIVERY_GRID = ['burger-king', 'dominos', 'chinese-wok', 'dabba', 'kfc', 'la-pinoz', 'wow-momo', 'bikkgane', 'momo-nation', 'secret-shawarma']

// ---- IIT Patna campus ----
export const CAMPUS = {
  name: 'IIT Patna',
  place: 'Bihta, Patna',
  gate: 'Gate 1 Campus Point',
  cutoff: '10:00 PM',
}

export const HOSTELS = [
  { id: 'kalam', name: 'Kalam Hostel', km: 2.0 },
  { id: 'aryabhatta', name: 'Aryabhatta Hostel', km: 1.8 },
  { id: 'cv-raman', name: 'C.V. Raman Hostel', km: 2.2 },
  { id: 'asima', name: 'Asima Hostel (Girls)', km: 1.9 },
]

// Angel pay for a stack of orders to the same hostel (from the deck, assumed rates)
export const STACK_PAY = { 1: 30, 2: 45, 3: 55 }
export const ANGEL_FEE = 30
export const RIDER_FEE = 35
export const PLATFORM_FEE = 6

// ---- Universities (IIT Patna first, then IITs, then NITs) ----
const IITS = [
  ['IIT Bombay', 'Mumbai'], ['IIT Delhi', 'New Delhi'], ['IIT Madras', 'Chennai'], ['IIT Kanpur', 'Kanpur'],
  ['IIT Kharagpur', 'Kharagpur'], ['IIT Roorkee', 'Roorkee'], ['IIT Guwahati', 'Guwahati'], ['IIT Hyderabad', 'Hyderabad'],
  ['IIT (BHU) Varanasi', 'Varanasi'], ['IIT (ISM) Dhanbad', 'Dhanbad'], ['IIT Indore', 'Indore'], ['IIT Mandi', 'Mandi'],
  ['IIT Ropar', 'Rupnagar'], ['IIT Bhubaneswar', 'Bhubaneswar'], ['IIT Gandhinagar', 'Gandhinagar'], ['IIT Jodhpur', 'Jodhpur'],
  ['IIT Tirupati', 'Tirupati'], ['IIT Palakkad', 'Palakkad'], ['IIT Jammu', 'Jammu'], ['IIT Dharwad', 'Dharwad'],
  ['IIT Bhilai', 'Bhilai'], ['IIT Goa', 'Goa'],
]
const NITS = [
  ['NIT Tiruchirappalli', 'Tiruchirappalli'], ['NIT Karnataka, Surathkal', 'Mangaluru'], ['NIT Warangal', 'Warangal'],
  ['NIT Rourkela', 'Rourkela'], ['NIT Calicut', 'Kozhikode'], ['MNNIT Allahabad', 'Prayagraj'], ['MNIT Jaipur', 'Jaipur'],
  ['MANIT Bhopal', 'Bhopal'], ['VNIT Nagpur', 'Nagpur'], ['NIT Kurukshetra', 'Kurukshetra'], ['NIT Durgapur', 'Durgapur'],
  ['NIT Jamshedpur', 'Jamshedpur'], ['NIT Silchar', 'Silchar'], ['NIT Hamirpur', 'Hamirpur'], ['NIT Jalandhar', 'Jalandhar'],
  ['SVNIT Surat', 'Surat'], ['NIT Patna', 'Patna'], ['NIT Raipur', 'Raipur'], ['NIT Agartala', 'Agartala'],
  ['NIT Srinagar', 'Srinagar'], ['NIT Delhi', 'New Delhi'], ['NIT Goa', 'Goa'], ['NIT Puducherry', 'Karaikal'],
  ['NIT Meghalaya', 'Shillong'], ['NIT Manipur', 'Imphal'], ['NIT Mizoram', 'Aizawl'], ['NIT Nagaland', 'Dimapur'],
  ['NIT Sikkim', 'Ravangla'], ['NIT Arunachal Pradesh', 'Jote'], ['NIT Uttarakhand', 'Srinagar (Garhwal)'], ['NIT Andhra Pradesh', 'Tadepalligudem'],
]
export const UNIVERSITIES = [
  { id: 'iit-patna', name: 'IIT Patna', city: 'Bihta, Patna', live: true },
  ...IITS.map(([name, city]) => ({ id: name, name, city, live: false })),
  ...NITS.map(([name, city]) => ({ id: name, name, city, live: false })),
]

// ---- Campus Dining Partners (Dineout) for IIT Patna ----
// kind 'restaurant' = famous places near campus, 'canteen' = on-campus canteens.
// Ratings, prices and offers are placeholders for the prototype.
export const DINING_PARTNERS = [
  {
    id: 'angeethi', kind: 'restaurant', km: 0.6, name: 'Angeethi Cafe', rating: 4.3, ratings: '1.2K', cuisines: 'Multi-cuisine · Family restaurant', cost: 600,
    area: 'Hotel Deshbandhu, near IIT Patna', open: 'Open till 11 PM', img: '/img/angeethi.webp', hero: '/img/angeethi.webp',
    offer: 'Flat 30% off for IIT Patna students', more: 3, note: 'Banquet hall for big celebrations',
    deals: [
      { title: 'Birthday Bash', text: 'Flat 35% off + free cake for groups of 6+', tag: 'Birthdays' },
      { title: 'Placement Party', text: 'Banquet hall with fixed ₹449/head menu for 20+ students', tag: 'Placements' },
      { title: 'Family Visit', text: 'Free dessert when parents visit campus', tag: 'Family' },
    ],
  },
  {
    id: 'eat-repeat', kind: 'restaurant', km: 0.4, name: 'Eat & Repeat Restro & Cafe', rating: 4.2, ratings: '850', cuisines: 'Cafe · Fast food · Chinese', cost: 500,
    area: 'Near IIT Patna, Bihta', open: 'Open till 11 PM', img: '/img/eat-repeat.webp', hero: '/img/eat-repeat.webp',
    offer: 'Flat 40% off on pre-booking for students', more: 4, note: 'Good food, good mood',
    deals: [
      { title: 'Fest Night Out', text: '40% off on the total bill for club groups', tag: 'Fests' },
      { title: 'Birthday Bash', text: 'Free dessert platter for the birthday table', tag: 'Birthdays' },
      { title: 'Study Break', text: 'Buy 2 shakes, get 1 free for groups of 4+', tag: 'Hangout' },
    ],
  },
  {
    id: 'bihari-thaat', kind: 'restaurant', km: 1.2, name: 'Bihari Thaat', rating: 4.4, ratings: '960', cuisines: 'Bihari · North Indian · Litti Chokha', cost: 450,
    area: 'Near IIT Patna, Bihta', open: 'Open till 11 PM', img: '/img/bihari-thaat.webp', hero: '/img/bihari-thaat.webp',
    offer: 'Flat 35% off + free litti platter for students', more: 3, note: 'Open-air seating, desi vibe',
    deals: [
      { title: 'Desi Feast', text: 'Unlimited Bihari thali at ₹299 for groups of 8+', tag: 'Hangout' },
      { title: 'Placement Party', text: 'Reserved courtyard for 15+ students', tag: 'Placements' },
      { title: 'Birthday Bash', text: 'Free malpua for the birthday table', tag: 'Birthdays' },
    ],
  },
  {
    id: 'bake-o-mocha', kind: 'canteen', name: 'Bake-O-Mocha Café & Bistro', rating: 4.5, ratings: '2K', cuisines: 'Bakery · Coffee · Snacks', cost: 200,
    area: 'On campus, IIT Patna', open: 'Open till 10 PM', img: '/img/bake-o-mocha.webp', hero: '/img/bake-o-mocha.webp', emoji: '🧁', tint: '#6b3e26',
    offer: 'Reserve a table + 15% off cakes for students', more: 2, note: 'Cakes for birthdays, coffee for deadlines',
    deals: [
      { title: 'Birthday Cake', text: 'Pre-order a cake and get the table decorated free', tag: 'Birthdays' },
      { title: 'Club Meetup', text: 'Reserved corner for 8–12 students', tag: 'Fests' },
    ],
  },
  {
    id: 'angeethi-night', kind: 'canteen', name: 'Angeethi Night Canteen', rating: 4.3, ratings: '1.6K', cuisines: 'Late-night snacks · Maggi · Paratha', cost: 150,
    area: 'On campus, IIT Patna', open: 'Open till 3 AM', img: null, hero: null, emoji: '🌙', tint: '#2b2d5c',
    offer: 'Skip the queue: reserve a table for your group', more: 2, note: 'The go-to after the 10 PM cutoff',
    deals: [
      { title: 'Midnight Group', text: 'Reserved table for 6+ after 11 PM', tag: 'Hangout' },
      { title: 'Exam Night Combo', text: 'Maggi + chai at ₹49 during exams', tag: 'Hangout' },
    ],
  },
]

export const OCCASIONS = ['Birthday', 'Fest / Club night', 'Placement party', 'Just hanging out']
export const TIME_SLOTS = ['7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM']

export const restaurantById = (id) => RESTAURANTS.find((r) => r.id === id)
export const hostelById = (id) => HOSTELS.find((h) => h.id === id)
