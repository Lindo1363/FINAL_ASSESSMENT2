import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions
} from 'react-native';

const { width } = Dimensions.get('window');

const HOTELS_DATA = [
  {
    id: '1',
    name: 'Grand Plaza Hotel',
    location: 'New York, USA',
    rating: 4.5,
    price: 250,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400',
    description: 'Luxury hotel in the heart of Manhattan with stunning city views.',
    amenities: ['WiFi', 'Pool', 'Spa', 'Restaurant'],
  },
  {
    id: '2',
    name: 'Seaside Resort',
    location: 'Miami, USA',
    rating: 4.8,
    price: 350,
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400',
    description: 'Beachfront paradise with private beach access and ocean views.',
    amenities: ['Beach Access', 'Pool', 'Bar', 'WiFi'],
  },
  {
    id: '3',
    name: 'Mountain Lodge',
    location: 'Aspen, USA',
    rating: 4.3,
    price: 200,
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400',
    description: 'Cozy mountain retreat with ski-in/ski-out access.',
    amenities: ['Ski Access', 'Fireplace', 'Restaurant', 'WiFi'],
  },
];

export default function ExploreScreen({ navigation }) {
  const [sortBy, setSortBy] = useState('rating');
  const [hotels] = useState(HOTELS_DATA);

  const sortedHotels = [...hotels].sort((a, b) => {
    if (sortBy === 'price') {
      return a.price - b.price;
    } else if (sortBy === 'rating') {
      return b.rating - a.rating;
    }
    return 0;
  });

  const renderHotelCard = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('HotelDetails', { hotel: item })}
    >
      <Image source={{ uri: item.image }} style={styles.cardImage} />
      <View style={styles.cardContent}>
        <Text style={styles.hotelName}>{item.name}</Text>
        <View style={styles.locationRow}>
          <Text style={styles.locationIcon}>📍</Text>
          <Text style={styles.locationText}>{item.location}</Text>
        </View>
        <View style={styles.ratingRow}>
          <Text style={styles.starIcon}>⭐</Text>
          <Text style={styles.ratingText}>{item.rating}</Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.price}>${item.price}</Text>
          <Text style={styles.perNight}>/night</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
     
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Explore Hotels</Text>
      </View>

      <View style={styles.sortContainer}>
        <TouchableOpacity
          style={[styles.sortButton, sortBy === 'rating' && styles.sortButtonActive]}
          onPress={() => setSortBy('rating')}
        >
          <Text style={[styles.sortText, sortBy === 'rating' && styles.sortTextActive]}>
            Sort by Rating
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.sortButton, sortBy === 'price' && styles.sortButtonActive]}
          onPress={() => setSortBy('price')}
        >
          <Text style={[styles.sortText, sortBy === 'price' && styles.sortTextActive]}>
            Sort by Price
          </Text>
        </TouchableOpacity>
      </View>

     
      <FlatList
        data={sortedHotels}
        renderItem={renderHotelCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F9F9',
  },

  
  header: {
    backgroundColor: '#2C3E50',
    paddingVertical: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 5,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },

 
  sortContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 15,
    gap: 10,
  },
  sortButton: {
    backgroundColor: '#E0E0E0',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 15,
  },
  sortButtonActive: {
    backgroundColor: '#3498DB',
  },
  sortText: {
    color: '#333',
    fontSize: 14,
    fontWeight: '500',
  },
  sortTextActive: {
    color: '#fff',
    fontWeight: 'bold',
  },


  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    marginHorizontal: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    height: width * 0.5,
  },
  cardContent: {
    padding: 15,
  },

 
  hotelName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 5,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  locationIcon: {
    fontSize: 14,
    marginRight: 4,
  },
  locationText: {
    fontSize: 14,
    color: '#555',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  starIcon: {
    fontSize: 14,
    color: '#FFD700',
    marginRight: 4,
  },
  ratingText: {
    fontSize: 14,
    color: '#555',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 8,
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3498DB',
  },
  perNight: {
    fontSize: 14,
    color: '#555',
    marginLeft: 5,
  },

 
  listContent: {
    paddingBottom: 20,
  },
});
