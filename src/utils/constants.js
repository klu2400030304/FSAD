export const API_BASE_URL = import.meta.env.REACT_APP_API_URL || 'http://localhost:3001/api';

export const USER_ROLES = {
  CUSTOMER: 'customer',
  ARTISAN: 'artisan',
  ADMIN: 'admin',
  CONSULTANT: 'consultant'
};

export const PRODUCT_CATEGORIES = [
  'basketry',
  'pottery',
  'textiles',
  'woodwork',
  'jewelry'
];

export const ORDER_STATUSES = [
  'pending',
  'confirmed',
  'shipped',
  'delivered',
  'cancelled'
];

export const MOCK_PRODUCTS = [
  {
    id: 1,
    name: 'Handwoven Basket',
    price: 45,
    category: 'basketry',
    image: '/images/products/handloombasket1.jpg',
    images: [
      '/images/products/handloombasket1.jpg',
      '/images/products/handloombasket2.jpg',
      '/images/products/handloombasket3.jpg',
      '/images/products/handloombasket4.jpg'
    ],
    description: 'Traditional handwoven basket from tribal artisans.',
    fullDescription: 'This beautiful handwoven basket is crafted by skilled tribal artisans using traditional techniques passed down through generations. Made from natural fibers, it features intricate patterns that tell stories of tribal heritage and culture.',
    artisan: 'Maria Santos',
    location: 'Amazon Rainforest, Brazil',
    materials: 'Natural fibers, dyes from local plants'
  },
  {
    id: 2,
    name: 'Ceramic Pot',
    price: 30,
    category: 'pottery',
    image: '/images/products/claypot1.jpg',
    images: [
      '/images/products/claypot1.jpg',
      '/images/products/claypot2.jpg',
      '/images/products/claypot3.jpg',
      '/images/products/claypot4.jpg'
    ],
    description: 'Beautiful ceramic pot with tribal patterns.',
    fullDescription: 'This exquisite ceramic pot is handcrafted by master potters using age-old firing techniques. The tribal patterns etched into the clay represent ancient symbols and stories from the artisan\'s culture.',
    artisan: 'Ahmed Khan',
    location: 'Rajasthan Desert, India',
    materials: 'Clay, natural pigments'
  },
  {
    id: 3,
    name: 'Wooden Mask',
    price: 60,
    category: 'woodwork',
    image: '/images/products/woodenmask1.jpg',
    images: [
      '/images/products/woodenmask1.jpg',
      '/images/products/woodenmask2.jpg',
      '/images/products/woodenmask3.jpg',
      '/images/products/woodenmask4.jpg'
    ],
    description: 'Intricately carved wooden mask representing tribal heritage.',
    fullDescription: 'This intricately carved wooden mask is a masterpiece of tribal craftsmanship. Each mask tells a unique story and is used in traditional ceremonies to honor ancestors and spirits.',
    artisan: 'Kofi Mensah',
    location: 'Ashanti Region, Ghana',
    materials: 'Mahogany wood, natural oils'
  },
  {
    id: 4,
    name: 'Tribal Necklace',
    price: 25,
    category: 'jewelry',
    image: '/images/products/tribalnecklace1.jpg',
    images: [
      '/images/products/tribalnecklace1.jpg',
      '/images/products/tribalnecklace2.jpg',
      '/images/products/tribalnecklace3.jpg',
      '/images/products/tribalnecklace4.jpg'
    ],
    description: 'Authentic tribal necklace with traditional beads.',
    fullDescription: 'This authentic tribal necklace features hand-strung beads made from natural materials collected from the artisan\'s ancestral lands. Each bead carries symbolic meaning in tribal tradition.',
    artisan: 'Lila Thompson',
    location: 'Navajo Nation, USA',
    materials: 'Turquoise, silver, leather'
  },
  {
    id: 5,
    name: 'Handloom Textile',
    price: 80,
    category: 'textiles',
    image: '/images/products/handloom1.jpg',
    images: [
      '/images/products/handloom1.jpg',
      '/images/products/handloom2.jpg',
      '/images/products/handloom3.jpg',
      '/images/products/handloom4.jpg'
    ],
    description: 'Beautiful handwoven textile with cultural patterns.',
    fullDescription: 'This stunning handloom textile is woven on traditional looms using techniques passed down for centuries. The intricate patterns represent cultural motifs and stories from the weaver\'s heritage.',
    artisan: 'Priya Sharma',
    location: 'Kerala Backwaters, India',
    materials: 'Cotton, natural dyes'
  },

  /* Basketry products */
  {
    id: 6,
    name: 'Round Seagrass Basket',
    price: 35,
    category: 'basketry',
    image: '/images/products/basket1.jpg',
    images: [
      '/images/products/basket1.jpg',
      '/images/products/basket2.avif',
      '/images/products/basket3.webp',
      '/images/products/basket4.webp',
      '/images/products/basket5.webp',
      '/images/products/basket6.jpg'
    ],
    description: 'Handcrafted seagrass basket ideal for storage.',
    fullDescription: 'Woven by local artisans using sustainable seagrass; perfect for home storage and decor.',
    artisan: 'Asha Devi',
    location: 'Kerala, India',
    materials: 'Seagrass, natural fiber'
  },
  {
    id: 7,
    name: 'Hand-Carved Palm Basket',
    price: 28,
    category: 'basketry',
    image: '/images/products/basket2.avif',
    images: [
      '/images/products/basket2.avif',
      '/images/products/basket1.jpg',
      '/images/products/basket3.webp'
    ],
    description: 'Durable palm basket for everyday use.',
    fullDescription: 'Lightweight and durable basket made from locally sourced palm leaves.',
    artisan: 'Ravi Kumar',
    location: 'Goa, India',
    materials: 'Palm leaves'
  },
  {
    id: 8,
    name: 'Traditional Woven Laundry Basket',
    price: 40,
    category: 'basketry',
    image: '/images/products/basket3.webp',
    images: [
      '/images/products/basket3.webp',
      '/images/products/basket4.webp'
    ],
    description: 'Spacious laundry basket with traditional patterns.',
    fullDescription: 'Large capacity basket woven with traditional motifs; ideal for laundry or storage.',
    artisan: 'Nalini Rao',
    location: 'Bihar, India',
    materials: 'Natural fiber'
  },
  {
    id: 9,
    name: 'Decorative Market Basket',
    price: 22,
    category: 'basketry',
    image: '/images/products/basket4.webp',
    images: [
      '/images/products/basket4.webp',
      '/images/products/basket5.webp'
    ],
    description: 'Colorful market basket perfect for shopping.',
    fullDescription: 'Sturdy market basket woven in vibrant colors, used commonly by local artisans to carry produce.',
    artisan: 'Sita Rao',
    location: 'Punjab, India',
    materials: 'Jute, cotton'
  },
  {
    id: 10,
    name: 'Small Trinket Basket',
    price: 12,
    category: 'basketry',
    image: '/images/products/basket5.webp',
    images: [
      '/images/products/basket5.webp',
      '/images/products/basket6.jpg'
    ],
    description: 'Compact basket for jewelry or small items.',
    fullDescription: 'Hand-sized basket perfect for organizing small household items or as table decor.',
    artisan: 'Maya Singh',
    location: 'Uttar Pradesh, India',
    materials: 'Bamboo, natural dyes'
  },
  {
    id: 11,
    name: 'Large Storage Basket',
    price: 55,
    category: 'basketry',
    image: '/images/products/basket6.jpg',
    images: [
      '/images/products/basket6.jpg',
      '/images/products/basket5.webp'
    ],
    description: 'Large woven basket for home storage.',
    fullDescription: 'A large capacity storage basket handwoven to store blankets, toys, or household goods.',
    artisan: 'Deepak Patel',
    location: 'Gujarat, India',
    materials: 'Seagrass, cotton'
  },

  /* Pottery products */
  {
    id: 12,
    name: 'Earthenware Pot',
    price: 34,
    category: 'pottery',
    image: '/images/products/pot1.webp',
    images: [
      '/images/products/pot1.webp',
      '/images/products/pot2.jpg',
      '/images/products/pot3.jpg'
    ],
    description: 'Hand-thrown earthenware pot.',
    fullDescription: 'Beautifully fired pot with natural glaze, suitable for plants or decor.',
    artisan: 'Suresh Patel',
    location: 'Rajasthan, India',
    materials: 'Clay'
  },
  {
    id: 13,
    name: 'Decorative Ceramic Vase',
    price: 48,
    category: 'pottery',
    image: '/images/products/pot2.jpg',
    images: [
      '/images/products/pot2.jpg',
      '/images/products/pot3.jpg',
      '/images/products/pot4.jpg'
    ],
    description: 'Hand-painted ceramic vase.',
    fullDescription: 'Hand-painted vase featuring traditional motifs and glazing techniques.',
    artisan: 'Anita Sharma',
    location: 'Jaipur, India',
    materials: 'Clay, glazes'
  },
  {
    id: 14,
    name: 'Clay Water Jar',
    price: 29,
    category: 'pottery',
    image: '/images/products/pot3.jpg',
    images: [
      '/images/products/pot3.jpg',
      '/images/products/pot1.webp'
    ],
    description: 'Traditional clay jar for storing water.',
    fullDescription: 'Keeps water cool naturally; crafted by experienced potters.',
    artisan: 'Ramesh Chauhan',
    location: 'Kutch, India',
    materials: 'Terracotta'
  },
  {
    id: 15,
    name: 'Small Planter Pot',
    price: 18,
    category: 'pottery',
    image: '/images/products/pot4.jpg',
    images: [
      '/images/products/pot4.jpg',
      '/images/products/pot5.png'
    ],
    description: 'Compact planter for indoor plants.',
    fullDescription: 'Handcrafted planter with a natural finish ideal for succulents and small houseplants.',
    artisan: 'Meera Joshi',
    location: 'Mysore, India',
    materials: 'Clay'
  },
  {
    id: 16,
    name: 'Glazed Serving Bowl',
    price: 22,
    category: 'pottery',
    image: '/images/products/pot5.png',
    images: [
      '/images/products/pot5.png',
      '/images/products/pot6.jpg'
    ],
    description: 'Glazed serving bowl for tabletop use.',
    fullDescription: 'Elegant serving bowl with traditional patterns and glossy glaze.',
    artisan: 'Leela Narayan',
    location: 'Karnataka, India',
    materials: 'Clay, glaze'
  },
  {
    id: 17,
    name: 'Set of Small Pots',
    price: 42,
    category: 'pottery',
    image: '/images/products/pot6.jpg',
    images: [
      '/images/products/pot6.jpg',
      '/images/products/pot1.webp'
    ],
    description: 'Assorted set of small handcrafted pots.',
    fullDescription: 'Perfect for gifting, this set showcases the potter\'s range of styles and glazes.',
    artisan: 'Ibrahim Khan',
    location: 'Lucknow, India',
    materials: 'Clay'
  },

  /* Textiles products */
  {
    id: 18,
    name: 'Handloom Saree - Floral',
    price: 120,
    category: 'textiles',
    image: '/images/products/saree1.webp',
    images: [
      '/images/products/saree1.webp',
      '/images/products/saree2.webp'
    ],
    description: 'Handloom saree with floral motifs.',
    fullDescription: 'Soft cotton saree woven with traditional floral patterns.',
    artisan: 'Radha Kumari',
    location: 'West Bengal, India',
    materials: 'Cotton'
  },
  {
    id: 19,
    name: 'Silk Saree - Geometric',
    price: 220,
    category: 'textiles',
    image: '/images/products/saree2.webp',
    images: [
      '/images/products/saree2.webp',
      '/images/products/saree3.jpg'
    ],
    description: 'Handwoven silk saree with geometric designs.',
    fullDescription: 'Luxurious silk saree woven on traditional looms with intricate geometric patterns.',
    artisan: 'Priyanka Desai',
    location: 'Banaras, India',
    materials: 'Silk'
  },
  {
    id: 20,
    name: 'Cotton Block Print Saree',
    price: 75,
    category: 'textiles',
    image: '/images/products/saree3.jpg',
    images: [
      '/images/products/saree3.jpg',
      '/images/products/saree4.jpg'
    ],
    description: 'Block-printed cotton saree.',
    fullDescription: 'Hand-block printed saree using natural dyes and traditional techniques.',
    artisan: 'Geeta Patel',
    location: 'Rajasthan, India',
    materials: 'Cotton, natural dyes'
  },
  {
    id: 21,
    name: 'Woven Shawl',
    price: 95,
    category: 'textiles',
    image: '/images/products/saree4.jpg',
    images: [
      '/images/products/saree4.jpg',
      '/images/products/saree5.jpg'
    ],
    description: 'Warm woven shawl with traditional motifs.',
    fullDescription: 'Handloom shawl made for cooler climates, combining comfort with traditional patterns.',
    artisan: 'Sonal Gupta',
    location: 'Himachal Pradesh, India',
    materials: 'Wool'
  },
  {
    id: 22,
    name: 'Handblock Cotton Scarf',
    price: 25,
    category: 'textiles',
    image: '/images/products/saree5.jpg',
    images: [
      '/images/products/saree5.jpg',
      '/images/products/saree6.jpg'
    ],
    description: 'Light cotton scarf with handblock print.',
    fullDescription: 'Versatile scarf for everyday wear, hand-printed by skilled artisans.',
    artisan: 'Anju Verma',
    location: 'Gujarat, India',
    materials: 'Cotton'
  },
  {
    id: 23,
    name: 'Silk Blend Saree',
    price: 160,
    category: 'textiles',
    image: '/images/products/saree6.jpg',
    images: [
      '/images/products/saree6.jpg',
      '/images/products/saree1.webp'
    ],
    description: 'Elegant silk blend saree.',
    fullDescription: 'A refined silk-blend saree suitable for celebrations and special occasions.',
    artisan: 'Ritika Shah',
    location: 'Kolkata, India',
    materials: 'Silk blend'
  },

  /* Woodwork products */
  {
    id: 24,
    name: 'Hand-Carved Mask 1',
    price: 65,
    category: 'woodwork',
    image: '/images/products/mask1.webp',
    images: [
      '/images/products/mask1.webp',
      '/images/products/mask2.jpg'
    ],
    description: 'Carved wooden mask with traditional motifs.',
    fullDescription: 'Intricate carving representing local folklore and ceremonial use.',
    artisan: 'Kumar Rao',
    location: 'Kerala, India',
    materials: 'Teak wood'
  },
  {
    id: 25,
    name: 'Decorative Mask 2',
    price: 58,
    category: 'woodwork',
    image: '/images/products/mask2.jpg',
    images: [
      '/images/products/mask2.jpg',
      '/images/products/mask4.jpg'
    ],
    description: 'Stylized wooden mask for decor.',
    fullDescription: 'A decorative piece carved and polished by hand.',
    artisan: 'Siddharth',
    location: 'Goa, India',
    materials: 'Rosewood'
  },
  {
    id: 26,
    name: 'Ceremonial Mask 3',
    price: 72,
    category: 'woodwork',
    image: '/images/products/mask4.jpg',
    images: [
      '/images/products/mask4.jpg',
      '/images/products/mask5.jpg'
    ],
    description: 'Mask used in traditional ceremonies.',
    fullDescription: 'Handcrafted ceremonial mask with symbolic carvings.',
    artisan: 'Bala Murugan',
    location: 'Tamil Nadu, India',
    materials: 'Sandalwood'
  },
  {
    id: 27,
    name: 'Wall Hanging Mask',
    price: 48,
    category: 'woodwork',
    image: '/images/products/mask4.jpg',
    images: [
      '/images/products/mask4.jpg',
      '/images/products/mask5.jpg'
    ],
    description: 'Decorative wall mask for interiors.',
    fullDescription: 'Perfect for accent walls and cultural displays.',
    artisan: 'Divya Nair',
    location: 'Kerala, India',
    materials: 'Teak wood'
  },
  {
    id: 28,
    name: 'Miniature Mask Set',
    price: 30,
    category: 'woodwork',
    image: '/images/products/mask5.jpg',
    images: [
      '/images/products/mask5.jpg',
      '/images/products/mask6.jpg'
    ],
    description: 'Set of small carved masks.',
    fullDescription: 'A charming set of miniature masks showcasing carving skills.',
    artisan: 'Hari',
    location: 'Odisha, India',
    materials: 'Bamboo and wood'
  },
  {
    id: 29,
    name: 'Antique Finish Mask',
    price: 85,
    category: 'woodwork',
    image: '/images/products/mask6.jpg',
    images: [
      '/images/products/mask6.jpg',
      '/images/products/mask1.webp'
    ],
    description: 'Mask with antique finish for collectors.',
    fullDescription: 'Premium mask finished to look antique; suitable for collectors and enthusiasts.',
    artisan: 'Rajan',
    location: 'Karnataka, India',
    materials: 'Sheesham wood'
  },

  /* Jewelry products */
  {
    id: 30,
    name: 'Beaded Necklace 1',
    price: 35,
    category: 'jewelry',
    image: '/images/products/necklace1.webp',
    images: [
      '/images/products/necklace1.webp',
      '/images/products/necklace2.jpg'
    ],
    description: 'Hand-strung beaded necklace.',
    fullDescription: 'Colorful beaded necklace made using traditional techniques.',
    artisan: 'Nina',
    location: 'Manipur, India',
    materials: 'Glass beads, thread'
  },
  {
    id: 31,
    name: 'Silver Pendant Necklace',
    price: 75,
    category: 'jewelry',
    image: '/images/products/necklace2.jpg',
    images: [
      '/images/products/necklace2.jpg',
      '/images/products/necklace3.webp'
    ],
    description: 'Pendant necklace with silver accents.',
    fullDescription: 'Elegant pendant set in silver, handcrafted by local jewelers.',
    artisan: 'Ankita',
    location: 'Jaipur, India',
    materials: 'Silver, semi-precious stones'
  },
  {
    id: 32,
    name: 'Oxidized Necklace',
    price: 40,
    category: 'jewelry',
    image: '/images/products/necklace3.webp',
    images: [
      '/images/products/necklace3.webp',
      '/images/products/necklace4.webp'
    ],
    description: 'Stylish oxidized metal necklace.',
    fullDescription: 'Trendy oxidized finish necklace suitable for both casual and ethnic wear.',
    artisan: 'Ritu',
    location: 'Kolkata, India',
    materials: 'Oxidized metal'
  },
  {
    id: 33,
    name: 'Traditional Tribal Necklace',
    price: 55,
    category: 'jewelry',
    image: '/images/products/necklace4.webp',
    images: [
      '/images/products/necklace4.webp',
      '/images/products/necklace5.avif'
    ],
    description: 'Necklace featuring tribal motifs.',
    fullDescription: 'Handcrafted necklace with beads and traditional pendants.',
    artisan: 'Megha',
    location: 'Nagaland, India',
    materials: 'Beads, brass'
  },
  {
    id: 34,
    name: 'Pearl Accent Necklace',
    price: 90,
    category: 'jewelry',
    image: '/images/products/necklace5.avif',
    images: [
      '/images/products/necklace5.avif',
      '/images/products/necklace6.webp'
    ],
    description: 'Necklace with pearl accents.',
    fullDescription: 'Delicate necklace combining traditional craftsmanship with elegant pearls.',
    artisan: 'Shanti',
    location: 'Tamil Nadu, India',
    materials: 'Pearls, silver'
  },
  {
    id: 35,
    name: 'Statement Chunky Necklace',
    price: 110,
    category: 'jewelry',
    image: '/images/products/necklace6.webp',
    images: [
      '/images/products/necklace6.webp',
      '/images/products/necklace1.webp'
    ],
    description: 'Bold statement necklace for special occasions.',
    fullDescription: 'A chunky necklace designed to be the centerpiece of your outfit.',
    artisan: 'Priya',
    location: 'Mumbai, India',
    materials: 'Alloy, beads'
  }
];