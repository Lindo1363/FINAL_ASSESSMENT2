import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  TextInput,
  Platform
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { auth, db } from '../config/firebase';
import { collection, addDoc, doc, updateDoc, arrayUnion } from 'firebase/firestore';

export default function BookingScreen({ route, navigation }) {
  const { hotel } = route.params;
  const [checkIn, setCheckIn] = useState(new Date());
  const [checkOut, setCheckOut] = useState(new Date(Date.now() + 86400000)); 
  const [rooms, setRooms] = useState(1);
  const [showCheckInPicker, setShowCheckInPicker] = useState(false);
  const [showCheckOutPicker, setShowCheckOutPicker] = useState(false);
  const [loading, setLoading] = useState(false);

  const calculateDays = () => {
    const diffTime = Math.abs(checkOut - checkIn);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };

  const calculateTotal = () => {
    return calculateDays() * hotel.price * rooms;
  };

  const validateBooking = () => {
    if (checkOut <= checkIn) {
      Alert.alert('Invalid Dates', 'Check-out date must be after check-in date');
      return false;
    }

    if (rooms < 1) {
      Alert.alert('Invalid Rooms', 'Please select at least 1 room');
      return false;
    }

    return true;
  };

  const handleConfirmBooking = async () => {
    if (!validateBooking()) return;

    setLoading(true);

    try {
      const user = auth.currentUser;
      
      const bookingData = {
        userId: user.uid,
        hotelId: hotel.id,
        hotelName: hotel.name,
        hotelLocation: hotel.location,
        checkIn: checkIn.toISOString(),
        checkOut: checkOut.toISOString(),
        rooms: rooms,
        totalPrice: calculateTotal(),
        status: 'confirmed',
        createdAt: new Date().toISOString(),
      };

    
      await addDoc(collection(db, 'bookings'), bookingData);

      
      const userRef = doc(db, 'users', user.uid);
      await updateDoc(userRef, {
        bookings: arrayUnion(bookingData),
      });

      Alert.alert(
        'Booking Confirmed!',
        `Your booking at ${hotel.name} has been confirmed.`,
        [
          {
            text: 'OK',
            onPress: () => navigation.navigate('MainTabs', { screen: 'Profile' }),
          },
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to confirm booking. Please try again.');
      console.error('Booking error:', error);
    } finally {
      setLoading(false);
    }
  };

  const onCheckInChange = (event, selectedDate) => {
    setShowCheckInPicker(Platform.OS === 'ios');
    if (selectedDate) {
      setCheckIn(selectedDate);
    }
  };

  const onCheckOutChange = (event, selectedDate) => {
    setShowCheckOutPicker(Platform.OS === 'ios');
    if (selectedDate) {
      setCheckOut(selectedDate);
    }
  };

  return (
    <ScrollView style={styles.container}>
    
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Booking Details</Text>
        <View style={{ width: 50 }} />
      </View>

      <View style={styles.content}>
    
        <View style={styles.hotelSummary}>
          <Text style={styles.hotelName}>{hotel.name}</Text>
          <Text style={styles.hotelLocation}>{hotel.location}</Text>
          <Text style={styles.hotelPrice}>${hotel.price}/night</Text>
        </View>

        
        <View style={styles.section}>
          <Text style={styles.label}>Check-in Date</Text>
          <TouchableOpacity
            style={styles.dateButton}
            onPress={() => setShowCheckInPicker(true)}
          >
            <Text style={styles.dateText}>
              {checkIn.toLocaleDateString('en-US', {
                weekday: 'short',
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </Text>
          </TouchableOpacity>
          {showCheckInPicker && (
            <DateTimePicker
              value={checkIn}
              mode="date"
              display="default"
              onChange={onCheckInChange}
              minimumDate={new Date()}
            />
          )}
        </View>

       
        <View style={styles.section}>
          <Text style={styles.label}>Check-out Date</Text>
          <TouchableOpacity
            style={styles.dateButton}
            onPress={() => setShowCheckOutPicker(true)}
          >
            <Text style={styles.dateText}>
              {checkOut.toLocaleDateString('en-US', {
                weekday: 'short',
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </Text>
          </TouchableOpacity>
          {showCheckOutPicker && (
            <DateTimePicker
              value={checkOut}
              mode="date"
              display="default"
              onChange={onCheckOutChange}
              minimumDate={new Date(checkIn.getTime() + 86400000)}
            />
          )}
        </View>

    
        <View style={styles.section}>
          <Text style={styles.label}>Number of Rooms</Text>
          <View style={styles.roomSelector}>
            <TouchableOpacity
              style={styles.roomButton}
              onPress={() => setRooms(Math.max(1, rooms - 1))}
            >
              <Text style={styles.roomButtonText}>-</Text>
            </TouchableOpacity>
            <Text style={styles.roomCount}>{rooms}</Text>
            <TouchableOpacity
              style={styles.roomButton}
              onPress={() => setRooms(rooms + 1)}
            >
              <Text style={styles.roomButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

      
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Booking Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Duration:</Text>
            <Text style={styles.summaryValue}>{calculateDays()} nights</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Rooms:</Text>
            <Text style={styles.summaryValue}>{rooms}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Price per night:</Text>
            <Text style={styles.summaryValue}>${hotel.price}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Total:</Text>
            <Text style={styles.totalValue}>${calculateTotal()}</Text>
          </View>
        </View>

        
        <TouchableOpacity
          style={[styles.confirmButton, loading && styles.confirmButtonDisabled]}
          onPress={handleConfirmBooking}
          disabled={loading}
        >
          <Text style={styles.confirmButtonText}>
            {loading ? 'Processing...' : 'Confirm Booking'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f9ff',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#2563eb',
    paddingVertical: 15,
    paddingHorizontal: 20,
    elevation: 3,
  },
  backButton: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },

  content: {
    flex: 1,
    padding: 20,
  },

  hotelSummary: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
    elevation: 3,
  },
  hotelName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  hotelLocation: {
    color: '#6b7280',
    fontSize: 14,
    marginBottom: 6,
  },
  hotelPrice: {
    color: '#2563eb',
    fontSize: 16,
    fontWeight: 'bold',
  },

  section: {
    marginBottom: 20,
  },
  label: {
    fontSize: 15,
    fontWeight: '500',
    color: '#1f2937',
    marginBottom: 8,
  },
  dateButton: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  dateText: {
    fontSize: 15,
    color: '#374151',
  },

  roomSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#d1d5db',
    paddingVertical: 8,
  },
  roomButton: {
    paddingHorizontal: 20,
  },
  roomButtonText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  roomCount: {
    fontSize: 18,
    fontWeight: '500',
    marginHorizontal: 10,
  },

  summaryCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    elevation: 3,
    marginBottom: 30,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 10,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: {
    color: '#6b7280',
    fontSize: 15,
  },
  summaryValue: {
    color: '#111827',
    fontSize: 15,
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: '#e5e7eb',
    marginVertical: 10,
  },
  totalLabel: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  totalValue: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#2563eb',
  },

  confirmButton: {
    backgroundColor: '#2563eb',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  confirmButtonDisabled: {
    backgroundColor: '#93c5fd',
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
