
export interface ParkingListing {
  id: string;
  address: string;
  city: string;
  state: string;
  latitude: number;
  longitude: number;
  hourlyRate: number;
  vehicleCapacity: number;
  surfaceType: 'paved' | 'unpaved' | 'gravel';
  photos: string[];
  landowner: {
    name: string;
    phone: string;
  };
  available: boolean;
  rating: number;
  distance?: number;
  vehicleTypes: ('car' | 'bike' | 'truck')[];
}

const generateListings = (): ParkingListing[] => {
  const cities = [
    { name: 'Gurgaon', lat: 28.4595, lng: 77.0266 },
    { name: 'Bangalore', lat: 12.9716, lng: 77.5946 },
    { name: 'Mumbai', lat: 19.0760, lng: 72.8777 }
  ];

  const listings: ParkingListing[] = [];

  cities.forEach(city => {
    for (let i = 1; i <= 10; i++) {
      // Randomly offset lat/lng slightly to spread them around the city
      const latOffset = (Math.random() - 0.5) * 0.05;
      const lngOffset = (Math.random() - 0.5) * 0.05;
      
      const surfaceTypes: ('paved' | 'unpaved' | 'gravel')[] = ['paved', 'unpaved', 'gravel'];
      const vTypes: ('car' | 'bike' | 'truck')[] = ['car', 'bike'];
      if (Math.random() > 0.7) vTypes.push('truck');

      listings.push({
        id: `${city.name.toLowerCase()}-${i}`,
        address: `${i * 100 + 15} Main Road, Block ${String.fromCharCode(64 + i)}`,
        city: city.name,
        state: city.name === 'Mumbai' ? 'Maharashtra' : city.name === 'Bangalore' ? 'Karnataka' : 'Haryana',
        latitude: city.lat + latOffset,
        longitude: city.lng + lngOffset,
        hourlyRate: Math.floor(Math.random() * 60) + 20,
        vehicleCapacity: Math.floor(Math.random() * 30) + 5,
        surfaceType: surfaceTypes[Math.floor(Math.random() * surfaceTypes.length)],
        photos: [`https://picsum.photos/seed/park${city.name}${i}/800/600`],
        landowner: {
          name: i % 2 === 0 ? 'Rajesh Kumar' : 'Amit Shah',
          phone: '+91 9876543210'
        },
        available: Math.random() > 0.2,
        rating: parseFloat((Math.random() * 1.5 + 3.5).toFixed(1)),
        vehicleTypes: vTypes
      });
    }
  });

  return listings;
};

export const MOCK_LISTINGS = generateListings();
