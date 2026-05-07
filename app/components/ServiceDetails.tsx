import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface ServiceDetailItemProps {
  title: string;
  description: string;
  price: string;
  time: string;
  status: 'Completed' | 'In progress' | 'Pending';
}

export const ServiceDetailItem: React.FC<ServiceDetailItemProps> = ({
  title, description, price, time, status
}) => {
  const statusStyles = {
    Completed: { bg: '#E8F9F5', text: '#00B187' },
    'In progress': { bg: '#F5EEFF', text: '#B37FFF' },
    Pending: { bg: '#FFF9E7', text: '#FFA500' },
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.desc}>{description}</Text>
      <View style={styles.footer}>
        <View style={styles.meta}>
          <Text style={styles.price}>•  ₹ {price}</Text>
          <Text style={styles.time}>🕒 {time}</Text>
        </View>
        <View style={[styles.badge, { backgroundColor: statusStyles[status].bg }]}>
          <Text style={[styles.badgeText, { color: statusStyles[status].text }]}>{status}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 20, padding: 18, marginBottom: 15, elevation: 2, shadowOpacity: 0.05 },
  title: { fontSize: 17, fontWeight: '800', color: '#1A1A1A' },
  desc: { fontSize: 13, color: '#999', marginVertical: 6 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  meta: { flexDirection: 'row', alignItems: 'center' },
  price: { fontSize: 14, fontWeight: '700', color: '#666', marginRight: 15 },
  time: { fontSize: 14, color: '#999' },
  badge: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: 8 },
  badgeText: { fontSize: 11, fontWeight: '700' }
});