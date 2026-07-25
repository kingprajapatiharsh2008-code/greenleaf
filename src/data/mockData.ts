import { MenuItem, TeamMember, Review, GalleryItem, BlogPost, FaqItem } from '../types';

export const MENU_ITEMS: MenuItem[] = [
  // COFFEE
  {
    id: 'c1',
    name: 'Espresso',
    category: 'coffee',
    description: 'Rich, bold double shot extracted from our signature dark-roasted organic Arabica beans.',
    price: 3.50,
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=800&q=80',
    tags: ['Popular', 'Organic', 'House Special'],
    calories: 10,
    isFeatured: true,
    customizableOptions: {
      sizes: [{ name: 'Single Shot', priceExtra: -0.50 }, { name: 'Double Shot (Standard)', priceExtra: 0 }, { name: 'Triple Shot', priceExtra: 0.90 }],
      temperatures: ['Hot'],
    }
  },
  {
    id: 'c2',
    name: 'Cappuccino',
    category: 'coffee',
    description: 'Equal parts espresso, steamed milk, and velvety thick microfoam with cocoa dust.',
    price: 4.50,
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80',
    tags: ['Popular', 'House Special'],
    calories: 140,
    isFeatured: true,
    customizableOptions: {
      sizes: [{ name: 'Small (8oz)', priceExtra: -0.50 }, { name: 'Medium (12oz)', priceExtra: 0 }, { name: 'Large (16oz)', priceExtra: 0.75 }],
      milks: [{ name: 'Whole Milk', priceExtra: 0 }, { name: 'Oat Milk', priceExtra: 0.75 }, { name: 'Almond Milk', priceExtra: 0.75 }, { name: 'Skim Milk', priceExtra: 0 }],
      syrups: [{ name: 'Vanilla', priceExtra: 0.50 }, { name: 'Caramel', priceExtra: 0.50 }, { name: 'Hazelnut', priceExtra: 0.50 }],
      temperatures: ['Hot', 'Iced'],
    }
  },
  {
    id: 'c3',
    name: 'Latte',
    category: 'coffee',
    description: 'Smooth espresso balanced with rich steamed milk and a delicate layer of foam art.',
    price: 5.00,
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80',
    tags: ['Popular'],
    calories: 190,
    isFeatured: true,
    customizableOptions: {
      sizes: [{ name: 'Medium (12oz)', priceExtra: 0 }, { name: 'Large (16oz)', priceExtra: 0.85 }],
      milks: [{ name: 'Whole Milk', priceExtra: 0 }, { name: 'Oat Milk', priceExtra: 0.75 }, { name: 'Almond Milk', priceExtra: 0.75 }, { name: 'Coconut Milk', priceExtra: 0.75 }],
      syrups: [{ name: 'Lavender Syrup', priceExtra: 0.60 }, { name: 'Vanilla', priceExtra: 0.50 }, { name: 'Salted Caramel', priceExtra: 0.60 }],
      temperatures: ['Hot', 'Iced'],
    }
  },
  {
    id: 'c4',
    name: 'Cold Brew',
    category: 'coffee',
    description: 'Steeped for 20 hours in cold filtered water for a naturally sweet, low-acidity refreshing taste.',
    price: 4.75,
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80',
    tags: ['Popular', 'Organic'],
    calories: 15,
    isFeatured: true,
    customizableOptions: {
      sizes: [{ name: '16oz Regular', priceExtra: 0 }, { name: '20oz Large', priceExtra: 0.90 }],
      syrups: [{ name: 'Sweet Cream', priceExtra: 0.80 }, { name: 'Vanilla Bean', priceExtra: 0.60 }],
      temperatures: ['Iced'],
    }
  },
  {
    id: 'c5',
    name: 'Nitro Coffee',
    category: 'coffee',
    description: 'Slow-steeped cold brew infused with pure nitrogen for a velvety, Guinness-like cascade and silky mouthfeel.',
    price: 5.25,
    image: 'https://images.unsplash.com/photo-1521302080334-4bebac2763a6?auto=format&fit=crop&w=800&q=80',
    tags: ['House Special'],
    calories: 20,
    customizableOptions: {
      sizes: [{ name: '16oz Draft', priceExtra: 0 }, { name: '20oz Draft', priceExtra: 1.00 }],
      temperatures: ['Chilled Draft'],
    }
  },
  {
    id: 'c6',
    name: 'Americano',
    category: 'coffee',
    description: 'Double shot of espresso diluted with hot artisanal filtered water for a clean coffee profile.',
    price: 3.85,
    image: 'https://images.unsplash.com/photo-1551030173-122aabc4489c?auto=format&fit=crop&w=800&q=80',
    tags: ['Vegan', 'Gluten-Free'],
    calories: 10,
    customizableOptions: {
      temperatures: ['Hot', 'Iced'],
    }
  },
  {
    id: 'c7',
    name: 'Flat White',
    category: 'coffee',
    description: 'Ristretto shots topped with steamed microfoam milk for a intense coffee-forward flavor.',
    price: 4.85,
    image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=800&q=80',
    tags: ['House Special'],
    calories: 150,
  },
  {
    id: 'c8',
    name: 'Caffe Mocha',
    category: 'coffee',
    description: 'Espresso combined with premium dark Dutch cocoa and silky steamed milk, topped with fresh whipped cream.',
    price: 5.25,
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80',
    tags: ['Popular'],
    calories: 290,
  },

  // BAKERY
  {
    id: 'b1',
    name: 'Blueberry Muffin',
    category: 'bakery',
    description: 'Baked fresh every morning with organic wild blueberries and topped with crispy brown sugar streusel.',
    price: 3.25,
    image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=800&q=80',
    tags: ['Popular', 'House Special'],
    calories: 340,
    isFeatured: true,
  },
  {
    id: 'b2',
    name: 'Butter Croissant',
    category: 'bakery',
    description: 'Authentic French laminated pastry baked with 82% European grass-fed butter for flaky, golden layers.',
    price: 3.75,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
    tags: ['Popular', 'House Special'],
    calories: 310,
    isFeatured: true,
  },
  {
    id: 'b3',
    name: 'Chocolate Brownie',
    category: 'bakery',
    description: 'Decadent, fudgey dark chocolate brownie with crispy crinkly tops and toasted walnuts.',
    price: 4.00,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
    tags: ['Popular'],
    calories: 420,
    isFeatured: true,
  },
  {
    id: 'b4',
    name: 'Cinnamon Roll',
    category: 'bakery',
    description: 'Warm, soft brioche dough swirled with Saigon cinnamon and smothered in cream cheese glaze.',
    price: 4.50,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
    tags: ['Popular'],
    calories: 480,
  },
  {
    id: 'b5',
    name: 'Artisan Cheesecake',
    category: 'bakery',
    description: 'New York style creamy baked cheesecake on a graham cracker crust served with fresh berry compote.',
    price: 5.50,
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80',
    tags: ['House Special'],
    calories: 410,
  },
  {
    id: 'b6',
    name: 'Gluten-Free Chocolate Chip Cookie',
    category: 'bakery',
    description: 'Soft-baked almond flour cookie packed with 70% dark Belgian chocolate chunks.',
    price: 3.50,
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80',
    tags: ['Gluten-Free', 'Organic'],
    calories: 280,
  },
  {
    id: 'b7',
    name: 'Glazed Specialty Donut',
    category: 'bakery',
    description: 'Fluffy sourdough brioche donut hand-dipped in organic vanilla bean glaze.',
    price: 3.25,
    image: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=800&q=80',
    tags: ['House Special'],
    calories: 290,
  },

  // BREAKFAST
  {
    id: 'br1',
    name: 'Avocado Toast',
    category: 'breakfast',
    description: 'Toasted artisan sourdough, smashed fresh Hass avocado, heirloom cherry tomatoes, radishes, microgreens & zaatar.',
    price: 9.99,
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80',
    tags: ['Popular', 'Vegan', 'Organic', 'House Special'],
    calories: 380,
    isFeatured: true,
    customizableOptions: {
      extras: [
        { name: 'Add Poached Egg', priceExtra: 1.50 },
        { name: 'Add Everything Bagel Seasoning', priceExtra: 0.50 },
        { name: 'Add Smoked Salmon', priceExtra: 3.50 }
      ]
    }
  },
  {
    id: 'br2',
    name: 'Fluffy Buttermilk Pancakes',
    category: 'breakfast',
    description: 'Stack of 3 golden fluffy pancakes served with whipped maple butter and pure Vermont syrup.',
    price: 11.50,
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=800&q=80',
    tags: ['Popular'],
    calories: 560,
  },
  {
    id: 'br3',
    name: 'Garden Fresh Omelet',
    category: 'breakfast',
    description: '3 organic farm eggs filled with spinach, roasted bell peppers, feta cheese, and caramelized onions with side toast.',
    price: 12.25,
    image: 'https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=800&q=80',
    tags: ['Organic', 'Gluten-Free'],
    calories: 420,
  },
  {
    id: 'br4',
    name: 'Signature Breakfast Sandwich',
    category: 'breakfast',
    description: 'Folded organic egg, Applewood smoked bacon, aged sharp cheddar, and spicy garlic aioli on a toasted croissant.',
    price: 8.95,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
    tags: ['Popular'],
    calories: 520,
  },
  {
    id: 'br5',
    name: 'Acai & Greek Yogurt Bowl',
    category: 'breakfast',
    description: 'Organic Greek yogurt layered with wild acai blend, house-made hemp seed granola, chia seeds, fresh berries, and raw honey.',
    price: 8.50,
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80',
    tags: ['Organic', 'Gluten-Free', 'Nut-Free'],
    calories: 320,
  },

  // LUNCH
  {
    id: 'l1',
    name: 'Chicken Sandwich',
    category: 'lunch',
    description: 'Herb-grilled free-range chicken breast, melted provolone, avocado, pesto mayo, and arugula on pressed ciabatta.',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1521305916504-4a1121188589?auto=format&fit=crop&w=800&q=80',
    tags: ['Popular', 'Organic'],
    calories: 610,
    isFeatured: true,
  },
  {
    id: 'l2',
    name: 'Caesar Salad',
    category: 'lunch',
    description: 'Crisp romaine heart leaves, house sourdough croutons, shaved Parmigiano-Reggiano with scratch-made lemon Caesar dressing.',
    price: 10.99,
    image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=800&q=80',
    tags: ['Popular', 'Organic'],
    calories: 340,
    isFeatured: true,
    customizableOptions: {
      extras: [
        { name: 'Add Grilled Chicken Breast', priceExtra: 3.99 },
        { name: 'Add Avocado', priceExtra: 2.00 }
      ]
    }
  },
  {
    id: 'l3',
    name: 'Tuscan Creamy Tomato Soup & Grilled Cheese',
    category: 'lunch',
    description: 'Scratch-made roasted heirloom tomato soup with basil cream paired with a sourdough sharp cheddar melt.',
    price: 11.75,
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80',
    tags: ['House Special'],
    calories: 580,
  },
  {
    id: 'l4',
    name: 'Mediterranean Veggie Wrap',
    category: 'lunch',
    description: 'Spinach tortilla wrapped with house chickpea hummus, roasted red peppers, cucumber, kalamata olives, and feta.',
    price: 10.50,
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80',
    tags: ['Vegan', 'Organic'],
    calories: 410,
  },
  {
    id: 'l5',
    name: 'Wild Mushroom Penne Pasta',
    category: 'lunch',
    description: 'Penne pasta tossed in a light garlic cream sauce with sauteed shiitake, cremini mushrooms, and fresh herbs.',
    price: 13.50,
    image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281273?auto=format&fit=crop&w=800&q=80',
    tags: ['Organic'],
    calories: 640,
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 't1',
    name: 'Emma Johnson',
    role: 'Founder & Owner',
    experience: '12 years in hospitality management',
    bio: 'Emma founded GreenLeaf in 2018 after managing top boutique cafes in San Francisco. She is passionate about ethical coffee bean sourcing and building community gathering spaces.',
    favoriteItem: 'Oat Milk Flat White & Almond Croissant',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 't2',
    name: 'Daniel Smith',
    role: 'Head Chef & Master Baker',
    experience: '10 years in artisan baking',
    bio: 'Trained in Paris and New York, Daniel brings timeless baking tradition to our kitchen every morning at 4 AM to ensure every croissant and loaf is freshly golden.',
    favoriteItem: 'Avocado Toast on Homemade Sourdough',
    imageUrl: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 't3',
    name: 'Olivia Brown',
    role: 'Lead Barista & Coffee Director',
    experience: '8 years in specialty coffee',
    bio: 'Olivia is a certified Q-Grader and regional latte art champion. She carefully tests and dials in every espresso extraction daily to guarantee peak sweetness and aroma.',
    favoriteItem: 'Single-Origin Ethiopian Nitro Cold Brew',
    imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80'
  }
];

export const TESTIMONIALS: Review[] = [
  {
    id: 'rev1',
    author: 'Sarah J.',
    role: 'Local Resident',
    date: '2 days ago',
    rating: 5,
    comment: 'The coffee is consistently excellent, and the pastries are always fresh. My favorite café in town.',
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'rev2',
    author: 'Michael R.',
    role: 'Remote Software Engineer',
    date: '1 week ago',
    rating: 5,
    comment: 'Great atmosphere for remote work. Fast Wi-Fi and friendly staff. The Nitro Cold Brew keeps me powered all morning.',
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'rev3',
    author: 'Emily W.',
    role: 'Food & Lifestyle Blogger',
    date: '2 weeks ago',
    rating: 5,
    comment: 'The avocado toast and cappuccino are amazing. Highly recommended for anyone who appreciates quality ingredients and cozy aesthetics.',
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Artisan Latte Art',
    category: 'Coffee Drinks',
    description: 'Precision poured swan latte art with specialty Ethiopian espresso.',
    imageUrl: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g2',
    title: 'Morning Pastry Display',
    category: 'Fresh Bakery',
    description: 'Freshly baked croissants, muffins, and cinnamon rolls straight from the oven.',
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g3',
    title: 'Signature Avocado Toast & Eggs',
    category: 'Breakfast',
    description: 'Artisan sourdough topped with fresh avocado smash, radishes, and poached egg.',
    imageUrl: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g4',
    title: 'Cozy Interior Seating',
    category: 'Interior',
    description: 'Warm oak wood tables, natural ambient light, and comfortable leather seating.',
    imageUrl: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g5',
    title: 'Sunny Pet-Friendly Patio',
    category: 'Outdoor Seating',
    description: 'Outdoor garden terrace surrounded by leafy greenery and fresh air.',
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g6',
    title: 'Happy Morning Gathering',
    category: 'Customers',
    description: 'Friends sharing smiles over warm cups of coffee and fresh pastries.',
    imageUrl: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g7',
    title: 'Coffee Cupping & Tasting Event',
    category: 'Events',
    description: 'Monthly coffee workshop introducing customers to single-origin roast notes.',
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g8',
    title: 'Draft Nitro Cold Brew Tap',
    category: 'Coffee Drinks',
    description: 'Refreshing nitrogen infused cold brew poured on tap.',
    imageUrl: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'bp1',
    title: 'The Art of Slow Cold Brew: Why 20 Hours Makes All the Difference',
    excerpt: 'Discover how patience and cold extraction bring out hidden chocolate and floral notes in single-origin beans.',
    content: [
      'Cold brew coffee isn\'t just regular coffee served over ice — it\'s a completely different chemical extraction process. By steeping coarsely ground beans in cold filtered water for 20 hours, we prevent harsh tannic acids from dissolving.',
      'The result is a smooth, naturally sweet beverage with up to 60% less acidity than traditional hot-brewed coffee. At GreenLeaf, we use single-origin beans from Huehuetenango, Guatemala, yielding rich notes of dark cocoa, roasted hazelnut, and subtle plum sweetness.',
      'Try it straight over ice or ask your barista for a splash of our house-made oat milk for the ultimate summer refreshment.'
    ],
    author: 'Olivia Brown',
    authorRole: 'Lead Barista',
    date: 'July 18, 2026',
    readTime: '4 min read',
    category: 'Coffee Guides',
    imageUrl: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80',
    tags: ['Cold Brew', 'Specialty Beans', 'Barista Secrets']
  },
  {
    id: 'bp2',
    title: 'Sourdough Secrets: How We Ferment Our Bread for 36 Hours',
    excerpt: 'Behind the scenes with Head Chef Daniel Smith on crafting the perfect golden sourdough crust and wild yeast culture.',
    content: [
      'Every loaf of bread baked at GreenLeaf Café starts with "Blossom" — our 6-year-old wild sourdough mother culture fed daily with organic rye and unbleached stone-ground wheat.',
      'Our 36-hour cold fermentation process allows beneficial lactobacilli to break down complex gluten structures, making the bread far easier on digestion while imparting that iconic tangy flavor profile.',
      'Whether served beneath our signature Avocado Toast or toasted alongside our Tuscan Tomato Soup, every bite reflects timeless artisanal dedication.'
    ],
    author: 'Daniel Smith',
    authorRole: 'Head Chef',
    date: 'July 10, 2026',
    readTime: '5 min read',
    category: 'Baking Corner',
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
    tags: ['Sourdough', 'Artisan Bread', 'Bakery']
  },
  {
    id: 'bp3',
    title: '5 Perfect Coffee & Pastry Pairings Selected by Our Baristas',
    excerpt: 'Elevate your morning routine with flavor harmonies that complement bean acidity and pastry richness.',
    content: [
      '1. Espresso + Dark Chocolate Brownie: The sharp bitterness of our double shot cuts straight through rich cocoa fudge.',
      '2. Cappuccino + Butter Croissant: Flaky butter layers melted by velvety microfoam milk.',
      '3. Lavender Latte + Blueberry Muffin: Subtle herbal floral notes pairing seamlessly with sweet wild blueberry bursts.',
      '4. Cold Brew + Avocado Toast: Crisp, refreshing coffee balancing creamy avocado fat and savory zaatar spice.',
      '5. Flat White + Cinnamon Roll: Warm Saigon cinnamon spiced sweetness cushioned by silky ristretto milk.'
    ],
    author: 'Emma Johnson',
    authorRole: 'Founder & Owner',
    date: 'June 28, 2026',
    readTime: '3 min read',
    category: 'Pairing Tips',
    imageUrl: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80',
    tags: ['Pairings', 'Food & Drink', 'Tips']
  }
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq1',
    question: 'Do you offer free Wi-Fi?',
    answer: 'Yes! Complimentary high-speed Wi-Fi is available for all guests. The network name is "GreenLeaf-Guest" and no password is required. Power outlets are located near most indoor tables.',
    category: 'General'
  },
  {
    id: 'faq2',
    question: 'Do you accept online orders?',
    answer: 'Yes, online ordering for immediate or scheduled pickup is available directly through our website. You can select your pickup time and customize drinks with your preferred milk or flavor syrups.',
    category: 'Ordering'
  },
  {
    id: 'faq3',
    question: 'Are there vegan and gluten-free options?',
    answer: 'Absolutely! We offer organic oat, almond, and coconut milk for all coffee drinks. For food, we serve Vegan Avocado Toast, Gluten-Free Chocolate Chip Cookies, Mediterranean Wraps, and Acai Bowls.',
    category: 'Dietary'
  },
  {
    id: 'faq4',
    question: 'Do you cater events and office meetings?',
    answer: 'Yes, we provide full catering services including coffee carafe boxes, breakfast pastry platters, sandwich trays, and dessert boxes for corporate meetings, birthdays, and private events.',
    category: 'Catering'
  },
  {
    id: 'faq5',
    question: 'Is your patio dog-friendly?',
    answer: 'Yes! Our outdoor garden terrace is 100% pet-friendly. We even offer complimentary house-made "Pup Cups" (whipped cream with a dog biscuit) for your furry friends!',
    category: 'General'
  },
  {
    id: 'faq6',
    question: 'How does the GreenLeaf Rewards program work?',
    answer: 'You earn 10 points for every $1 spent! Points can be redeemed for free coffee drinks, freshly baked pastries, or discount vouchers.',
    category: 'Loyalty'
  }
];

export const STATS = [
  { label: 'Happy Customers', value: '20,000+' },
  { label: 'Experienced Staff', value: '15' },
  { label: 'Menu Items', value: '50+' },
  { label: 'Customer Rating', value: '4.9★' },
  { label: 'Years in Business', value: '6 Years' }
];
