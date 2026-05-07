// components/Bookings.tsx
import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ProgressBarAndroid } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface BookingCardProps {
  plateNumber: string;
  carModel: string;
  serviceType: string;
  bookingID: string;
  completionTime: string;
  progressPercentage: number; // e.g., 0.29 for 29%
}

export const Bookings: React.FC<BookingCardProps> = ({
  plateNumber, carModel, serviceType, bookingID, completionTime, progressPercentage
}) => {
  return (
    <View style={styles.cardContainer}>
      {/* Plate and Details */}
      <View style={styles.cardHeader}>
        <View style={styles.plateWrapper}>
          <Text style={styles.plateText}>{plateNumber}</Text>
        </View>
        <TouchableOpacity><Ionicons name="ellipsis-vertical" size={20} color="#333" /></TouchableOpacity>
      </View>
      
      <Text style={styles.carModelText}>{carModel}</Text>
      <Text style={styles.serviceText}>{serviceType}</Text>
      <Text style={styles.detailsText}>Booking ID : {bookingID}</Text>
      
      {/* Separation Line */}
      <View style={styles.separator} />
      
      {/* Progress Section */}
      <Text style={styles.infoLabel}>Estimated Completion : <Text style={styles.infoValue}>{completionTime}</Text></Text>
      
      <View style={styles.progressRow}>
        <ProgressBarAndroid 
          styleAttr="Horizontal" 
          indeterminate={false} 
          progress={progressPercentage} 
          color="#617FFF" 
          style={{flex: 1, height: 6}}
        />
        <Text style={styles.percentText}>{Math.round(progressPercentage * 100)}%</Text>
      </View>
      
      <View style={styles.inProgressBadge}>
        <Text style={styles.inProgressText}>in progress</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 15,
    elevation: 3,
    shadowOpacity: 0.1,
    marginBottom: 15,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  plateWrapper: { backgroundColor: '#F5F5F5', paddingVertical: 5, paddingHorizontal: 12, borderRadius: 8 },
  plateText: { fontWeight: '700', fontSize: 13, color: '#444' },
  carModelText: { fontSize: 18, fontWeight: '800', color: '#000', marginVertical: 4 },
  serviceText: { fontSize: 16, fontWeight: '700', color: '#617FFF', marginBottom: 2 },
  detailsText: { fontSize: 12, color: '#888' },
  separator: { height: 1, backgroundColor: '#EEE', marginVertical: 12 },
  infoLabel: { fontSize: 12, color: '#666', marginBottom: 8 },
  infoValue: { fontWeight: '700', color: '#000' },
  progressRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  percentText: { marginLeft: 10, fontSize: 12, fontWeight: '700', color: '#617FFF' },
  inProgressBadge: { backgroundColor: '#f0f4ff', alignSelf: 'flex-start', paddingVertical: 4, paddingHorizontal: 12, borderRadius: 8 },
  inProgressText: { color: '#617FFF', fontSize: 10, fontWeight: 'bold' },
});