import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

interface TimelineStepProps {
  title: string;
  subTitle: string;
  time?: string;
  icon: any;
  isCompleted: boolean;
  isActive: boolean;
  isLast?: boolean;
}

export const TimelineStep: React.FC<TimelineStepProps> = ({
  title, subTitle, time, icon, isCompleted, isActive, isLast
}) => {
  // Determine colors based on status
  const themeColor = isCompleted || isActive ? '#617FFF' : '#E0E0E0';
  const iconBg = isCompleted ? '#617FFF' : isActive ? '#617FFF' : '#F5F5F5';
  const titleColor = isCompleted || isActive ? '#333' : '#AAA';

  return (
    <View style={styles.stepContainer}>
      {/* Left Line Logic */}
      <View style={styles.leftColumn}>
        <View style={[styles.iconCircle, { backgroundColor: iconBg }, isActive && styles.activeShadow]}>
          <MaterialCommunityIcons 
            name={icon} 
            size={22} 
            color={isCompleted || isActive ? 'white' : '#CCC'} 
          />
        </View>
        {!isLast && <View style={[styles.line, { backgroundColor: isCompleted ? '#617FFF' : '#E0E0E0' }]} />}
      </View>

      {/* Right Content */}
      <View style={styles.contentColumn}>
        <View style={styles.textRow}>
          <Text style={[styles.title, { color: titleColor }, isActive && { color: '#00B187', fontWeight: '800' }]}>
            {title}
          </Text>
          {time && <Text style={styles.timeText}>{time}</Text>}
        </View>
        <Text style={styles.subTitle}>{subTitle}</Text>
        {(isCompleted || isActive) && (
          <TouchableOpacity><Text style={styles.seeMore}>See more</Text></TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  stepContainer: { flexDirection: 'row', minHeight: 80 },
  leftColumn: { alignItems: 'center', marginRight: 15 },
  iconCircle: { width: 42, height: 42, borderRadius: 21, justifyContent: 'center', alignItems: 'center', zIndex: 2 },
  activeShadow: { elevation: 8, shadowColor: '#617FFF', shadowOpacity: 0.4, shadowRadius: 5 },
  line: { width: 2, flex: 1, marginTop: -5, marginBottom: -5 },
  contentColumn: { flex: 1, paddingTop: 5 },
  textRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 16, fontWeight: '700' },
  subTitle: { fontSize: 13, color: '#999', marginVertical: 4 },
  timeText: { fontSize: 12, color: '#CCC' },
  seeMore: { color: '#617FFF', fontSize: 12, fontWeight: 'bold', marginTop: 5 }
});