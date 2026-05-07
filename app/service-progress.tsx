import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { TimelineStep } from './components/Timeline';

// Define the steps structure
const SERVICE_STEPS = [
  { id: 0, title: 'Vehicle received', sub: 'Drop-off at 9:00 AM, Bay 3', time: '9:00 AM', icon: 'car' },
  { id: 1, title: 'Inspection completed', sub: 'Full diagnostic & visual check', time: '9:45 AM', icon: 'magnify' },
  { id: 2, title: 'Parts replacement', sub: 'Brake pads & air filter', time: '11:00 AM', icon: 'wrench' },
  { id: 3, title: 'Oil change', sub: '5W-30 full synthetic oil', time: '11:45 AM', icon: 'oil' },
  { id: 4, title: 'Interior cleaning', sub: 'Full vacuuming & wipe-down', time: '12:15 PM', icon: 'sparkles' },
  { id: 5, title: 'Quality check', sub: 'Final road test & inspection', time: '03:00 PM', icon: 'shield-check' },
  { id: 6, title: 'Ready for delivery', sub: 'Pickup notification will be sent', time: '05:00 PM', icon: 'check-circle' },
];

export default function ServiceProgressPage() {
  const router = useRouter();
  
  // MOCK BACKEND DATA: Change this index to test progress (0 to 6)
  // 0 = Received, 6 = Ready for delivery
  const [currentStepIndex, setCurrentStepIndex] = useState(2); 

  const progressPercent = Math.round(((currentStepIndex + 1) / SERVICE_STEPS.length) * 100);
  const isReadyForDelivery = currentStepIndex === 6;

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView style={{ flex: 1 }}>
        
        {/* Blue Header */}
        <View style={styles.blueHeader}>
          <TouchableOpacity onPress={() => router.back()}><Ionicons name="chevron-back" size={28} color="white" /></TouchableOpacity>
          <Text style={styles.headerTitle}>Service progress</Text>
          <Text style={styles.headerSub}>Porsche Macan : KL-01A-9011</Text>

          {/* Status Card */}
          <View style={styles.statusCard}>
            <View style={styles.progressCircle}>
               <Text style={styles.progressText}>{progressPercent}%</Text>
               <Text style={styles.doneLabel}>Done</Text>
            </View>
            <View style={{ flex: 1, marginLeft: 20 }}>
               <View style={styles.barContainer}>
                  <View style={[styles.barFill, { width: `${progressPercent}%` }]} />
               </View>
               <Text style={styles.barInfo}>{currentStepIndex + 1} Completed        {SERVICE_STEPS.length - (currentStepIndex + 1)} Remaining</Text>
               <View style={styles.currentStatusRow}>
                  <Text style={styles.currentStatusText}>{SERVICE_STEPS[currentStepIndex].title}</Text>
                  <View style={styles.badge}><Text style={styles.badgeText}>{isReadyForDelivery ? "Completed" : "In progress"}</Text></View>
               </View>
            </View>
          </View>
        </View>

        {/* Timeline White Sheet */}
        <View style={styles.whiteSheet}>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
            
            {/* Delay Banner (Optional) */}
            {!isReadyForDelivery && (
                <View style={styles.timelineHeader}>
                    <Text style={styles.timelineTitle}>Service timeline</Text>
                    <View style={styles.delayBadge}><Text style={styles.delayText}>+40 min delay</Text></View>
                </View>
            )}

            {/* Render Steps dynamically */}
            {SERVICE_STEPS.map((step, index) => (
              <TimelineStep 
                key={step.id}
                title={step.title}
                subTitle={step.sub}
                time={index <= currentStepIndex ? step.time : undefined}
                icon={step.icon}
                isCompleted={index < currentStepIndex}
                isActive={index === currentStepIndex}
                isLast={index === SERVICE_STEPS.length - 1}
              />
            ))}
          </ScrollView>
        </View>

        {/* Dynamic Action Button */}
        {isReadyForDelivery && (
          <View style={styles.footer}>
            <TouchableOpacity style={styles.invoiceBtn}>
              <Text style={styles.invoiceBtnText}>View invoice</Text>
            </TouchableOpacity>
          </View>
        )}
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#617FFF' },
  blueHeader: { padding: 20 },
  headerTitle: { fontSize: 24, fontWeight: '800', color: 'white', marginTop: 10 },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.7)', marginBottom: 20 },
  statusCard: { backgroundColor: 'white', borderRadius: 25, padding: 20, flexDirection: 'row', alignItems: 'center' },
  progressCircle: { width: 70, height: 70, borderRadius: 35, borderWidth: 5, borderColor: '#617FFF', justifyContent: 'center', alignItems: 'center' },
  progressText: { fontSize: 16, fontWeight: '800', color: '#333' },
  doneLabel: { fontSize: 10, color: '#999' },
  barContainer: { height: 6, backgroundColor: '#EEE', borderRadius: 10, marginBottom: 8 },
  barFill: { height: 6, backgroundColor: '#617FFF', borderRadius: 10 },
  barInfo: { fontSize: 10, color: '#999', marginBottom: 15 },
  currentStatusRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  currentStatusText: { fontSize: 15, fontWeight: '800', color: '#617FFF' },
  badge: { backgroundColor: '#F5EEFF', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  badgeText: { fontSize: 10, color: '#B37FFF', fontWeight: '700' },
  whiteSheet: { flex: 1, backgroundColor: 'white', borderTopLeftRadius: 35, borderTopRightRadius: 35, paddingHorizontal: 25 },
  scrollContent: { paddingTop: 30, paddingBottom: 100 },
  timelineHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 25 },
  timelineTitle: { fontSize: 18, fontWeight: '800' },
  delayBadge: { backgroundColor: '#FFF6E7', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10 },
  delayText: { color: '#FFA500', fontSize: 12, fontWeight: '700' },
  footer: { position: 'absolute', bottom: 30, left: 25, right: 25 },
  invoiceBtn: { backgroundColor: '#617FFF', padding: 18, borderRadius: 15, alignItems: 'center', elevation: 5 },
  invoiceBtnText: { color: 'white', fontSize: 16, fontWeight: '800' }
});