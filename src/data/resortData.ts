import { Room, Dish, GalleryItem, Testimonial } from '../types';

export const roomsData: Room[] = [
  {
    id: 'deluxe-room',
    name: 'Deluxe Room',
    category: 'deluxe',
    description: 'An elegant sanctuary blending modern sophistication with serene forest views.',
    longDescription: 'Our Deluxe Room offers a spacious haven of comfort with custom wood finishes, a plush king-size bed, and state-of-the-art climate control. Complete with an exquisite marble bathroom and private writing desk, it is the perfect space to unwind after exploring the Bani Gala hills.',
    price: 18000,
    size: '42 m²',
    capacity: '2 Adults',
    bedType: '1 King Bed',
    images: [
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: ['Mountain View', 'Free Wi-Fi', 'Smart TV', 'Mini Bar', 'Espresso Machine', 'Luxury Robes', 'Air Conditioning'],
    featured: true,
    rating: 4.8
  },
  {
    id: 'executive-suite',
    name: 'Executive Suite',
    category: 'executive',
    description: 'A masterpiece of architectural design with a separate elegant living lounge.',
    longDescription: 'The Executive Suite is designed for those who appreciate true luxury. Featuring a separate plush living area, private terrace overlooking Islamabad’s mountains, premium sound systems, and tailored butler services, this suite provides an unmatched retreat of elegance and privacy.',
    price: 32000,
    size: '68 m²',
    capacity: '2 Adults, 1 Child',
    bedType: '1 Super King Bed',
    images: [
      'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: ['Terrace Panoramic View', 'Living Room', 'Free Wi-Fi', '65" OLED TV', 'Premium Mini Bar', '24/7 Butler Service', 'Jacuzzi Bath'],
    featured: true,
    rating: 4.9
  },
  {
    id: 'family-suite',
    name: 'Family Suite',
    category: 'family',
    description: 'Generous multi-bedroom layout perfect for luxury family getaways and comfort.',
    longDescription: 'Unpack and relax with your loved ones in our signature Family Suite. Offering two inter-connected deluxe bedrooms, a spacious central dining and living lounge, a kids play desk, and fully customizable amenities, it is the premier choice for families wanting to create everlasting memories in Bani Gala.',
    price: 45000,
    size: '95 m²',
    capacity: '4 Adults, 2 Children',
    bedType: '2 King Beds',
    images: [
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: ['Double Mountain Balcony', 'Central Living Space', 'Free Wi-Fi', '2 Smart TVs', 'In-room Dining Table', 'Kids Amenities', 'Air Conditioning'],
    featured: false,
    rating: 4.7
  },
  {
    id: 'mountain-view-room',
    name: 'Mountain View Room',
    category: 'mountain',
    description: 'Breathtaking floor-to-ceiling glass windows overlooking Bani Gala & Margalla valleys.',
    longDescription: 'Witness stunning sunrises over the rolling mountains from the comfort of your bed. Designed around high-concept minimalist glass architecture, the Mountain View Room immerses you in Islamabad’s nature while providing 5-star comforts, a private fireplace, and premium seating balcony.',
    price: 25000,
    size: '50 m²',
    capacity: '2 Adults',
    bedType: '1 King Bed',
    images: [
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: ['Panoramic Mountain Vista', 'Private Balcony', 'Fireplace', 'Free Wi-Fi', 'Smart TV', 'Espresso Station', 'Plush Bathrobe'],
    featured: true,
    rating: 5.0
  }
];

export const dishesData: Dish[] = [
  {
    id: 'resort-karahi',
    name: 'Signature Bani Gala Mutton Karahi',
    category: 'pakistani',
    description: 'Tender fresh mutton slow-cooked with fresh organic tomatoes, ginger, and green chilies in a traditional iron wok.',
    price: 3200,
    image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=800&q=80',
    spicyLevel: 3,
    chefSpecial: true
  },
  {
    id: 'seekh-kebab',
    name: 'Royal Charcoal Seekh Kebab Platter',
    category: 'pakistani',
    description: 'Minced beef and mutton blended with signature mountain herbs, chargrilled to succulent perfection over glowing embers.',
    price: 2800,
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80',
    spicyLevel: 2,
    chefSpecial: false
  },
  {
    id: 'ribeye-steak',
    name: 'Prime aged Ribeye Steak',
    category: 'continental',
    description: 'Premium beef ribeye aged for 21 days, pan-seared with rosemary butter and garlic, served with truffle mash and grilled asparagus.',
    price: 5200,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    chefSpecial: true
  },
  {
    id: 'fettuccine-alfredo',
    name: 'Mountain Wild Mushroom Fettuccine',
    category: 'continental',
    description: 'Handmade fettuccine tossed in rich parmesan cream sauce with sautèed wild Bani Gala mushrooms and grilled chicken breast.',
    price: 2400,
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=800&q=80',
    chefSpecial: false
  },
  {
    id: 'lava-cake',
    name: 'Belgian Molten Chocolate Lava Cake',
    category: 'dessert',
    description: 'Warm, gooey Belgian dark chocolate center cake served with a scoop of our artisan house-made vanilla bean gelato.',
    price: 1100,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
    chefSpecial: true
  },
  {
    id: 'mint-margarita',
    name: 'Bani Gala Mint & Cucumber Cooler',
    category: 'beverage',
    description: 'Refreshing blended ice beverage with organic fresh mint leaves, cucumber juice, zesty lemon, and a touch of sparkling soda.',
    price: 650,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    chefSpecial: false
  }
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'g-room-1',
    src: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80',
    alt: 'Luxury Suite Bedroom Decoration',
    category: 'rooms'
  },
  {
    id: 'g-room-2',
    src: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=800&q=80',
    alt: 'Executive Suite Living Space',
    category: 'rooms'
  },
  {
    id: 'g-pool-1',
    src: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
    alt: 'Infinity Swimming Pool with Sun Loungers',
    category: 'pool'
  },
  {
    id: 'g-pool-2',
    src: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=800&q=80',
    alt: 'Poolside Lounge Area at Twilight',
    category: 'pool'
  },
  {
    id: 'g-rest-1',
    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80',
    alt: 'Fine Dining Table Setup with Mountain Views',
    category: 'restaurant'
  },
  {
    id: 'g-rest-2',
    src: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    alt: 'Gourmet Steak Plating',
    category: 'restaurant'
  },
  {
    id: 'g-nature-1',
    src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
    alt: 'Majestic Green Bani Gala Valleys',
    category: 'nature'
  },
  {
    id: 'g-nature-2',
    src: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80',
    alt: 'Foggy Margalla Hills Sunrise',
    category: 'nature'
  },
  {
    id: 'g-wed-1',
    src: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80',
    alt: 'Fabulous Wedding Lawn Decoration at Dusk',
    category: 'weddings'
  },
  {
    id: 'g-wed-2',
    src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80',
    alt: 'Corporate Gala Banqueting Hall',
    category: 'weddings'
  },
  {
    id: 'g-out-1',
    src: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80',
    alt: 'Premium Outdoor Fireside Seating',
    category: 'outdoor'
  },
  {
    id: 'g-out-2',
    src: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    alt: 'Sunset View Deck Overlooking Hills',
    category: 'outdoor'
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: 't-1',
    name: 'Waseem Akram',
    role: 'Executive Director',
    location: 'Lahore, Pakistan',
    comment: 'Mountain View Resort is an absolute jewel. Waking up to the fog rolling over the Bani Gala hills while breathing in the crisp air was magical. The executive suite represents the peak of Pakistani hospitality.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80'
  },
  {
    id: 't-2',
    name: 'Amina Shah',
    role: 'Travel Journalist',
    location: 'Islamabad, Pakistan',
    comment: 'The architectural detail, the infinity swimming pool, and the exquisite gourmet food make this resort rival standard 5-star spots worldwide. An incredible weekend getaway right next to the heart of the capital.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80'
  },
  {
    id: 't-3',
    name: 'Dr. Bilal Qureshi',
    role: 'Family Vacationer',
    location: 'Karachi, Pakistan',
    comment: 'We spent a wonderful 4 days here. The family garden is massive, the kids loved the shallow pool area, and the Pakistani cuisine—especially the Bani Gala mutton karahi—was extraordinary. Truly recommend!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80'
  }
];
