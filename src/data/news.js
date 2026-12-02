export const newsArticles = [
  {
    id: 'latest-vehicle-collection',
    title: 'Discover Our Latest Vehicle Collection',
    category: 'New Arrivals',
    date: '2026-11-25',
    image: '/TIYARA/assets/images/news/new-arrivals.webp',
    description:
      'Explore premium vehicles and discover your next perfect car.',
    content: [
      'Explore a range of vehicle styles, from luxury SUVs to modern sedans.',
      'Consider performance, comfort, fuel efficiency and your everyday driving requirements.',
      'Contact TIYARA Motors to confirm current vehicle availability and specifications.'
    ]
  },
  {
    id: 'land-rover-defender',
    title: 'Experience the Power of the Defender',
    category: 'Automotive',
    date: '2026-11-22',
    image: '/TIYARA/assets/images/news/defender-news.webp',
    description:
      'Discover bold design, modern technology and off-road capability.',
    content: [
      'The Land Rover Defender combines distinctive styling with off-road capability.',
      'Its modern interior and available technologies make it an interesting option for SUV enthusiasts.',
      'Contact our team for vehicle enquiries.'
    ]
  },
  {
    id: 'vehicle-buying-guide',
    title: 'Your Guide to Buying Your Next Car',
    category: 'Buying Guides',
    date: '2026-11-20',
    image: '/TIYARA/assets/images/news/buying-guide.webp',
    description:
      'Important things to consider before purchasing your next vehicle.',
    content: [
      'Start by identifying your budget and daily transportation requirements.',
      'Check vehicle condition, service history, ownership documents and running costs.',
      'Compare suitable vehicles before making your final decision.'
    ]
  },
  {
    id: 'vehicle-trade-in',
    title: 'Explore Vehicle Trade-In Options',
    category: 'Company News',
    date: '2026-11-18',
    image: '/TIYARA/assets/images/news/trade-in.webp',
    description:
      'Planning an upgrade? Enquire about trading in your existing vehicle.',
    content: [
      'A trade-in may help simplify the process of upgrading your vehicle.',
      'Prepare your vehicle information, mileage and ownership documents.',
      'Contact TIYARA Motors to discuss available options.'
    ]
  },
  {
    id: 'vehicle-maintenance',
    title: 'Essential Vehicle Maintenance Tips',
    category: 'Automotive',
    date: '2026-11-15',
    image: '/TIYARA/assets/images/news/maintenance.webp',
    description:
      'Keep your vehicle in good condition with regular maintenance.',
    content: [
      'Follow the maintenance schedule recommended by your vehicle manufacturer.',
      'Regularly inspect tyre pressure, fluid levels and warning lights.',
      'Arrange professional servicing when required.'
    ]
  },
  {
    id: 'showroom-visit',
    title: 'Plan Your Next Showroom Visit',
    category: 'Company News',
    date: '2026-11-12',
    image: '/TIYARA/assets/images/news/showroom-news.webp',
    description:
      'Explore vehicle options and discuss your requirements with our team.',
    content: [
      'Prepare a shortlist of vehicles that match your requirements.',
      'Contact our team before visiting to confirm availability and opening hours.'
    ]
  }
];

export const newsCategories = [
  'All News',
  'New Arrivals',
  'Company News',
  'Automotive',
  'Events',
  'Buying Guides'
];

export const latestNews = [...newsArticles].sort(
  (a, b) => new Date(b.date) - new Date(a.date)
);

export function formatNewsDate(date) {
  return new Date(date + 'T00:00:00').toLocaleDateString(
    'en-GB',
    {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }
  );
}