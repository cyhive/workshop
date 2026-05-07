import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

interface HistoryProps {
  vehicle: string;
  regNo: string;
  date: string;
  duration: string;
  itemsCount: number;
  cost: string;
  assignedTo: string;
  imageUri: string;
  onPress: () => void; // Added onPress prop
}

export const HistoryCard: React.FC<HistoryProps> = ({
  vehicle, regNo, date, duration, itemsCount, cost, assignedTo, imageUri, onPress
}) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.row}>
        <Image source={{ uri: imageUri }} style={styles.carImage} />
        <View style={styles.content}>
          <View style={styles.titleRow}>
            <Text style={styles.vehicleName}>{vehicle}</Text>
            <Text style={styles.costText}>₹{cost}</Text>
          </View>
          <Text style={styles.regNo}>{regNo}</Text>
          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Ionicons name="calendar-outline" size={14} color="#999" />
              <Text style={styles.infoText}>{date}</Text>
            </View>
            <View style={styles.infoItem}>
              <Ionicons name="time-outline" size={14} color="#999" />
              <Text style={styles.infoText}>{duration}</Text>
            </View>
            <View style={styles.infoItem}>
              <MaterialCommunityIcons name="wrench-outline" size={14} color="#999" />
              <Text style={styles.infoText}>{itemsCount} items</Text>
            </View>
          </View>
          <View style={styles.footerRow}>
            <Text style={styles.assignedText}>Assigned to : <Text style={{color: '#666'}}>{assignedTo}</Text></Text>
            <View style={styles.stars}>
              {[1, 2, 3, 4, 5].map((s) => (
                <Ionicons key={s} name="star" size={12} color="#FFA500" />
              ))}
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 20, padding: 12, marginBottom: 15, elevation: 3, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10 },
  row: { flexDirection: 'row' },
  carImage: { width: 80, height: 80, borderRadius: 15, backgroundColor: '#f0f0f0' },
  content: { flex: 1, marginLeft: 12 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  vehicleName: { fontSize: 16, fontWeight: '800', color: '#000' },
  costText: { fontSize: 16, fontWeight: '800', color: '#000' },
  regNo: { fontSize: 12, color: '#999', marginBottom: 8 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  infoItem: { flexDirection: 'row', alignItems: 'center' },
  infoText: { fontSize: 11, color: '#999', marginLeft: 4 },
  footerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  assignedText: { fontSize: 12, color: '#999' },
  stars: { flexDirection: 'row' }
});