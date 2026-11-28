import { Accommodation, FAQItem, MapWaypoint, Booking } from '../types';

export const INITIAL_ACCOMMODATIONS: Accommodation[] = [
  {
    id: 'acc-1',
    name: 'Niharika Deluxe Family Suite',
    category: 'private_room',
    roomType: 'Family Room (4-Bed)',
    buildingName: 'Niharika Yatri Niwas',
    location: 'Near Katra Railway Station / Main Bus Stand',
    description: 'Spacious air-conditioned family suite with 4 comfortable beds, attached modern bathroom, 24/7 hot water, TV, and Wi-Fi. Ideal for family pilgrimages.',
    pricePerNight: 2400,
    totalCapacity: 30,
    availableCount: 12,
    ac: true,
    maxGuests: 4,
    rating: 4.8,
    reviewsCount: 1420,
    imageUrl: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=1000'
    ],
    facilities: ['AC', 'Attached Bathroom', 'Hot Water 24/7', 'LED TV', 'Free Wi-Fi', 'Power Backup', 'Room Service'],
    amenities: {
      wifi: true,
      locker: true,
      hotWater: true,
      attachedBathroom: true,
      chargingPoint: true,
      drinkingWater: true
    },
    checkInTime: '12:00 PM',
    checkOutTime: '11:00 AM'
  },
  {
    id: 'acc-2',
    name: 'Trikuta Double Bed Room',
    category: 'private_room',
    roomType: 'Double Bed Room',
    buildingName: 'Trikuta Bhawan',
    location: 'Banganga Road, Katra',
    description: 'Comfortable double bed room with scenic views of Trikuta mountains. Features attached bathroom, geyser, intercom, and devotional music channel.',
    pricePerNight: 1500,
    totalCapacity: 50,
    availableCount: 18,
    ac: true,
    maxGuests: 2,
    rating: 4.6,
    reviewsCount: 980,
    imageUrl: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=1000'
    ],
    facilities: ['Mountain View', 'AC', 'Attached Bathroom', 'Geyser', 'Intercom', 'Free Parking'],
    amenities: {
      wifi: false,
      locker: true,
      hotWater: true,
      attachedBathroom: true,
      chargingPoint: true,
      drinkingWater: true
    },
    checkInTime: '12:00 PM',
    checkOutTime: '11:00 AM'
  },
  {
    id: 'acc-3',
    name: 'Shakti Bhawan AC Dormitory Bed',
    category: 'dorm_bed',
    roomType: 'AC Dormitory',
    buildingName: 'Shakti Bhawan Complex',
    location: 'Near Bus Stand, Katra',
    description: 'Clean, secure, air-conditioned single bed in a spacious 50-bed hall. Includes locker facility, charging points, and spotless common washrooms.',
    pricePerNight: 450,
    totalCapacity: 100,
    availableCount: 42,
    ac: true,
    maxGuests: 1,
    rating: 4.5,
    reviewsCount: 2310,
    imageUrl: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&q=80&w=1000'
    ],
    facilities: ['Individual Locker', 'AC Hall', 'Clean Washrooms', 'Drinking RO Water', 'Charging Stations', 'Security Guard'],
    amenities: {
      wifi: false,
      locker: true,
      hotWater: true,
      attachedBathroom: false,
      chargingPoint: true,
      drinkingWater: true
    },
    checkInTime: '1:00 PM',
    checkOutTime: '11:00 AM'
  },
  {
    id: 'acc-4',
    name: 'Kalika General Dormitory Bed',
    category: 'dorm_bed',
    roomType: 'General Dormitory',
    buildingName: 'Kalika Dham',
    location: 'Railway Road, Katra',
    description: 'Economical and clean dormitory bed for budget pilgrims. Well-ventilated hall with common bathrooms and secure luggage storage.',
    pricePerNight: 250,
    totalCapacity: 150,
    availableCount: 65,
    ac: false,
    maxGuests: 1,
    rating: 4.3,
    reviewsCount: 1850,
    imageUrl: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=1000'
    ],
    facilities: ['Budget Friendly', 'Luggage Room', 'RO Drinking Water', 'Clean Bathrooms'],
    amenities: {
      wifi: false,
      locker: true,
      hotWater: true,
      attachedBathroom: false,
      chargingPoint: true,
      drinkingWater: true
    },
    checkInTime: '12:00 PM',
    checkOutTime: '11:00 AM'
  },
  {
    id: 'acc-5',
    name: 'Bhawan Complex Special Room',
    category: 'private_room',
    roomType: 'Single Bed Room',
    buildingName: 'Main Shrine Bhawan Complex',
    location: 'Shri Mata Vaishno Devi Bhawan (Mount Trikuta)',
    description: 'Exclusive single bed room located right at the Holy Bhawan complex. Best for devotees wanting to attend early morning Mangala Aarti.',
    pricePerNight: 1200,
    totalCapacity: 25,
    availableCount: 4,
    ac: false,
    maxGuests: 2,
    rating: 4.9,
    reviewsCount: 3100,
    imageUrl: 'https://images.unsplash.com/photo-1586611292717-f828b167408c?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      'https://images.unsplash.com/photo-1586611292717-f828b167408c?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1000'
    ],
    facilities: ['At Holy Bhawan', 'Attached Bathroom', 'Warm Blankets', 'Emergency Medical Support', 'Aarti Proximity'],
    amenities: {
      wifi: false,
      locker: false,
      hotWater: true,
      attachedBathroom: true,
      chargingPoint: true,
      drinkingWater: true
    },
    checkInTime: '12:00 PM',
    checkOutTime: '11:00 AM'
  },
  {
    id: 'acc-6',
    name: 'Adhkawari Yatri Dormitory (Female Only)',
    category: 'dormitory',
    roomType: 'Female Dormitory',
    buildingName: 'Adhkawari Complex',
    location: 'Garbhjoon Cave Route, Adhkawari',
    description: 'Exclusive female dormitory hall located mid-way at Adhkawari near the sacred Garbhjoon Cave. Safe, warm, and well-maintained.',
    pricePerNight: 300,
    totalCapacity: 60,
    availableCount: 15,
    ac: false,
    maxGuests: 1,
    rating: 4.7,
    reviewsCount: 890,
    imageUrl: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&q=80&w=1000'
    ],
    facilities: ['Female Only', 'Security Staff', 'Warm Blankets', 'Hot Water Facility', 'Near Cave'],
    amenities: {
      wifi: false,
      locker: true,
      hotWater: true,
      attachedBathroom: false,
      chargingPoint: true,
      drinkingWater: true
    },
    checkInTime: '1:00 PM',
    checkOutTime: '11:00 AM'
  },
  {
    id: 'acc-7',
    name: 'Adhkawari Yatri Dormitory (Male Only)',
    category: 'dormitory',
    roomType: 'Male Dormitory',
    buildingName: 'Adhkawari Complex',
    location: 'Garbhjoon Cave Route, Adhkawari',
    description: 'Exclusive male dormitory hall located mid-way at Adhkawari. Secure lockers, warm bedding, and clean washrooms.',
    pricePerNight: 300,
    totalCapacity: 60,
    availableCount: 22,
    ac: false,
    maxGuests: 1,
    rating: 4.6,
    reviewsCount: 920,
    imageUrl: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=1000'
    ],
    facilities: ['Male Only', 'Security Staff', 'Warm Blankets', 'Hot Water Facility'],
    amenities: {
      wifi: false,
      locker: true,
      hotWater: true,
      attachedBathroom: false,
      chargingPoint: true,
      drinkingWater: true
    },
    checkInTime: '1:00 PM',
    checkOutTime: '11:00 AM'
  },
  {
    id: 'acc-8',
    name: 'Vaishnavi Deluxe AC Suite',
    category: 'private_room',
    roomType: 'Deluxe AC Suite',
    buildingName: 'Vaishnavi Dham',
    location: 'Near Railway Station, Katra',
    description: 'Premium luxury suite with king-size bed, sofa seating, elegant interior, 24-hour room service, and top-tier hospitality.',
    pricePerNight: 3500,
    totalCapacity: 20,
    availableCount: 5,
    ac: true,
    maxGuests: 3,
    rating: 4.9,
    reviewsCount: 650,
    imageUrl: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=1000'
    ],
    facilities: ['Luxury AC Suite', 'King Bed', 'Sofa Set', 'LCD TV', '24/7 Dining', 'Free Parking', 'Wi-Fi'],
    amenities: {
      wifi: true,
      locker: true,
      hotWater: true,
      attachedBathroom: true,
      chargingPoint: true,
      drinkingWater: true
    },
    checkInTime: '12:00 PM',
    checkOutTime: '11:00 AM'
  }
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'b-101',
    bookingRef: 'VD-2026-48921',
    accommodationId: 'acc-1',
    accommodationName: 'Niharika Deluxe Family Suite',
    buildingName: 'Niharika Yatri Niwas',
    category: 'private_room',
    checkInDate: '2026-06-10',
    checkOutDate: '2026-06-12',
    nights: 2,
    guestsCount: 3,
    devotees: [
      { fullName: 'Rajesh Sharma', age: 42, gender: 'Male', idType: 'Aadhaar Card', idNumber: '**** **** 4821' },
      { fullName: 'Sunita Sharma', age: 39, gender: 'Female', idType: 'Aadhaar Card', idNumber: '**** **** 9324' },
      { fullName: 'Aarav Sharma', age: 12, gender: 'Male', idType: 'Aadhaar Card', idNumber: '**** **** 1189' }
    ],
    primaryMobile: '9876543210',
    totalAmount: 4800,
    paymentMethod: 'UPI',
    paymentStatus: 'Paid',
    bookingStatus: 'Confirmed',
    createdAt: '2026-05-15 10:30 AM'
  },
  {
    id: 'b-102',
    bookingRef: 'VD-2026-77312',
    accommodationId: 'acc-3',
    accommodationName: 'Shakti Bhawan AC Dormitory Bed',
    buildingName: 'Shakti Bhawan Complex',
    category: 'dorm_bed',
    checkInDate: '2026-06-15',
    checkOutDate: '2026-06-16',
    nights: 1,
    guestsCount: 1,
    devotees: [
      { fullName: 'Amit Kumar', age: 28, gender: 'Male', idType: 'Voter ID', idNumber: 'ABC1234567' }
    ],
    primaryMobile: '9988776655',
    totalAmount: 450,
    paymentMethod: 'Credit Card',
    paymentStatus: 'Paid',
    bookingStatus: 'Confirmed',
    createdAt: '2026-05-18 02:15 PM'
  }
];

export const MAP_WAYPOINTS: MapWaypoint[] = [
  {
    id: 'wp-1',
    name: 'Katra Base Camp & Trikuta Bhawan',
    hindiName: 'कटरा आधार शिविर व त्रिकूट भवन',
    distanceFromStart: '0 KM',
    elevation: '750m',
    description: 'Starting point of pilgrimage. Registration counters, RFID Yatra card issuance, cloakrooms, and booking offices.',
    facilities: ['RFID Registration', 'Cloak Room', 'Bus Stand', 'Hotels & Restaurants'],
    type: 'start',
    coordinates: { x: 15, y: 85 }
  },
  {
    id: 'wp-2',
    name: 'Banganga Check Post',
    hindiName: 'बाणगंगा चेक पोस्ट',
    distanceFromStart: '1 KM',
    elevation: '780m',
    description: 'Where Goddess Mata Vaishno Devi shot an arrow into the earth to produce water. Yatra card checking point.',
    facilities: ['Security Check', 'Prashad Shops', 'Drinking Water', 'Pony Stand'],
    type: 'checkpoint',
    coordinates: { x: 30, y: 70 }
  },
  {
    id: 'wp-3',
    name: 'Charan Paduka',
    hindiName: 'चरण पादुका',
    distanceFromStart: '1.5 KM',
    elevation: '850m',
    description: 'Place where footprints of Mata Vaishno Devi are imprinted on a rock boulder.',
    facilities: ['Temple Shrine', 'Rest Benches', 'Juice Stalls'],
    type: 'checkpoint',
    coordinates: { x: 42, y: 55 }
  },
  {
    id: 'wp-4',
    name: 'Adhkawari & Garbhjoon Cave',
    hindiName: 'अर्धकुवारी गुफा मंदिर',
    distanceFromStart: '6 KM',
    elevation: '1200m',
    description: 'Midway resting point. Devotees wait to pass through the holy Garbhjoon Cave where Mata spent 9 months.',
    facilities: ['Dormitories', 'Bhojanalaya', 'Medical Clinic', 'Waiting Token Counter'],
    type: 'accommodation',
    coordinates: { x: 60, y: 40 }
  },
  {
    id: 'wp-5',
    name: 'Sanji Ji & View Point',
    hindiName: 'सांझी जी',
    distanceFromStart: '9.5 KM',
    elevation: '1550m',
    description: 'Scenic high altitude ridge offering panoramic views of the valley and helipad service.',
    facilities: ['Helipad', 'Helicopter Booking', 'Refreshments', 'Rest Rooms'],
    type: 'checkpoint',
    coordinates: { x: 75, y: 28 }
  },
  {
    id: 'wp-6',
    name: 'Shri Mata Vaishno Devi Holy Bhawan',
    hindiName: 'श्री माता वैष्णो देवी पवित्र भवन',
    distanceFromStart: '12 KM',
    elevation: '1615m',
    description: 'The sacred holy cave sanctum where the Pindies of Maha Kali, Maha Lakshmi, and Maha Saraswati reside.',
    facilities: ['Main Sanctum', 'Aarti Hall', 'Locker Rooms', 'Prashad Counters', 'Free Bhojanalaya'],
    type: 'shrine',
    coordinates: { x: 90, y: 15 }
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'Is online booking mandatory for staying in shrine board accommodations?',
    answer: 'While offline booking counters are available at Katra and Bhawan, online advance booking is highly recommended, especially during festivals like Navratri, weekends, and summer vacations to ensure confirmed stay.',
    category: 'Booking'
  },
  {
    question: 'What documents are required during check-in?',
    answer: 'Every adult devotee must present a valid original Government Photo ID (Aadhaar Card, Voter ID, PAN Card, Driving License, or Passport) matching the details entered during booking.',
    category: 'Check-in'
  },
  {
    question: 'What is the RFID Yatra Card rule?',
    answer: 'RFID Yatra access cards are mandatory for all pilgrims starting the trek from Katra. These are issued free of cost at Katra Railway Station and Yatra Registration Counter (Serli).',
    category: 'Guidelines'
  },
  {
    question: 'What is the cancellation and refund policy?',
    answer: 'Cancellations made 48 hours before the check-in date are eligible for a 90% refund. Cancellations within 48 hours are subject to standard retention charges as per Shrine Board rules.',
    category: 'Refunds'
  },
  {
    question: 'Are cloakroom and locker facilities available?',
    answer: 'Yes, free and nominal-fee cloakrooms and luggage deposit lockers are available at Katra Bus Stand, Railway Station, Banganga, Adhkawari, and Holy Bhawan.',
    category: 'Facilities'
  }
];
