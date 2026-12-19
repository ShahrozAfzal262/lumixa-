export const links = ['Product', 'Technology', 'Experience', 'Pricing']

// Everything that can go in the cart. Change names, prices and text here.
export const items = {
  core: { name: 'Lumixa Core', price: 199.99, image: '/imgs/controller.webp', note: 'Controller, USB-C cable and pouch.' },
  studio: { name: 'Lumixa Studio', price: 249.99, image: '/imgs/controller.webp', note: 'Core, plus charging dock and extra sticks.' },
  axion: { name: 'Axion Drift', price: 59.99, image: '/imgs/axion-drift.webp', note: 'Fast racing on city tracks.' },
  ember: { name: 'Ember Ridge', price: 49.99, image: '/imgs/ember-ridge.svg', note: 'Adventure in the mountains.' },
  corridor: { name: 'Null Corridor', price: 29.99, image: '/imgs/null-corridor.svg', note: 'A quick run through endless tunnels.' },
  city: { name: 'Gilded City', price: 49.99, image: '/imgs/gilded-city.svg', note: 'Explore a city at night.' },
}

const editions = ['core', 'studio']

// What opens when a picture is clicked. "buy" lists the items offered there.
export const controller = {
  title: 'Lumixa controller',
  image: '/imgs/controller.webp',
  text: 'A gaming controller that is fast, comfortable and easy to use.',
  points: ['Wireless or USB-C cable', 'Short or long trigger press', 'Saves settings for each game'],
  buy: editions,
}

export const parts = [
  { cls: 'pad', title: 'Gold D-pad', text: 'Easy to find with your thumb, without looking down.', points: ['Gold finish', 'Angled faces for each direction'], buy: editions },
  { cls: 'grip', title: 'Soft grip', text: 'Stays steady in your hands.', points: ['Textured on both handles', 'Comfortable in long games'], buy: editions },
  { cls: 'light', title: 'Side lights', text: 'A warm glow on both handles.', points: ['Amber light', 'Follows the shape of the handle'], buy: editions },
]

export const games = [
  { id: 'axion', points: ['Racing', 'Use the triggers to control your speed'] },
  { id: 'ember', points: ['Adventure', 'Use the sticks to climb and explore'] },
  { id: 'corridor', points: ['Runner', 'Use the A and B buttons to dodge'] },
  { id: 'city', points: ['Open world', 'Use the D-pad to change tools'] },
].map(({ id, points }) => ({ title: items[id].name, text: items[id].note, image: items[id].image, points, buy: [id] }))

export const money = (value) => `$${value.toFixed(2)}`
