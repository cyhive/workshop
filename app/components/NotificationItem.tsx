import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface NotificationProps {
  title: string;
  description: string;
  time: string;
  iconName: any;
  iconColor: string;
  isUnread?: boolean;
  isEarlier?: boolean;
  onPress: () => void; // Added for interaction
}

export const NotificationItem: React.FC<NotificationProps> = ({
  title, description, time, iconName, iconColor, isUnread, isEarlier, onPress
}) => {
  return (
    <TouchableOpacity 
      style={[styles.card, isEarlier && styles.earlierCard]} 
      onPress={onPress} 
      activeOpacity={0.7}
    >
      <View style={styles.contentRow}>
        <View style={[styles.iconBox, { backgroundColor: iconColor }]}>
          <MaterialCommunityIcons name={iconName} size={24} color="white" />
        </View>

        <View style={styles.textContainer}>
          <View style={styles.titleRow}>
            <Text style={styles.title}>{title}</Text>
            {isUnread && <View style={styles.unreadDot} />}
          </View>
          <Text style={styles.description} numberOfLines={2}>{description}</Text>
          <Text style={styles.timeText}>{time}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  earlierCard: { backgroundColor: '#F2F2F2', elevation: 0, shadowOpacity: 0 },
  contentRow: { flexDirection: 'row', alignItems: 'flex-start' },
  iconBox: { width: 48, height: 48, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  textContainer: { flex: 1 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  title: { fontSize: 16, fontWeight: '700', color: '#000', flex: 1 },
  unreadDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#617FFF', marginLeft: 8 },
  description: { fontSize: 14, color: '#666', lineHeight: 20, marginBottom: 8 },
  timeText: { fontSize: 12, color: '#999', textAlign: 'right' },
});