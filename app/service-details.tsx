import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ServiceDetailItem } from './components/ServiceDetails';

const serviceItems = [
  { title: 'Engine Oil Change', description: '5W-30 full synthetic oil replaced', price: '1,200', time: '45 min', status: 'Completed' },
  { title: 'Oil Filter Replacement', description: '5W-30 full synthetic oil replaced', price: '1,200', time: '45 min', status: 'Completed' },
  { title: 'Brake Pad Replacement (Front)', description: 'Premium Bosch brake pads', price: '1,200', time: '45 min', status: 'In progress' },
  { title: 'Air Filter Replacement', description: 'OEM filter replacement', price: '650', time: '20 min', status: 'In progress' },
  { title: 'Tyre Rotation', description: '4 wheel alignment & rotation', price: '800', time: '30 min', status: 'Pending' },
];

export default function ServiceDetailsPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('All services');

  const tabs = ['All services', 'Completed', 'In progress', 'Pending'];
  const filteredServices = serviceItems.filter((item) =>
    activeTab === 'All services' ? true : item.status === activeTab
  );

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView style={{ flex: 1 }}>
        
        {/* Blue Header Section */}
        <View style={styles.blueHeader}>
          <TouchableOpacity onPress={() => router.back()}><Ionicons name="chevron-back" size={28} color="white" /></TouchableOpacity>
          <Text style={styles.headerTitle}>Service details</Text>
          <Text style={styles.headerSub}>Toyota camry : MH 01 AB 1234</Text>

          <View style={styles.statsRow}>
            <StatBox label="Completed" value="2" color="#00B187" />
            <StatBox label="In progress" value="2" color="#617FFF" />
            <StatBox label="Pending" value="4" color="#FFA500" />
          </View>

          <View style={styles.progressContainer}>
            <View style={styles.progressLabelRow}>
              <Text style={styles.progressLabel}>Overall progress</Text>
              <Text style={styles.progressPercent}>29%</Text>
            </View>
            <View style={styles.progressBarBg}>
              <View style={[styles.progressBarFill, { width: '29%' }]} />
            </View>
          </View>
        </View>

        {/* Content Section */}
        <View style={styles.whiteSheet}>
          {/* Custom Tab Switcher */}
          <View style={styles.tabContainer}>
            {tabs.map((tab) => (
              <TouchableOpacity 
                key={tab} 
                style={[styles.tab, activeTab === tab && styles.activeTab]}
                onPress={() => setActiveTab(tab)}
              >
                <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>{tab}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
            {filteredServices.map((item) => (
              <ServiceDetailItem
                key={`${item.title}-${item.status}`}
                title={item.title}
                description={item.description}
                price={item.price}
                time={item.time}
                status={item.status}
              />
            ))}
          </ScrollView>

          {/* Bottom Total Bar (Floating) */}
          {activeTab === 'All services' && (
            <View style={styles.totalBar}>
              <View>
                <Text style={styles.totalLabel}>Estimated Total</Text>
                <Text style={styles.totalPrice}>₹ 6,800</Text>
              </View>
              <View style={styles.totalBadge}>
                <Text style={styles.totalBadgeText}>8 Services • In progress</Text>
              </View>
            </View>
          )}
        </View>
      </SafeAreaView>
    </View>
  );
}

const StatBox = ({ label, value, color }) => (
  <View style={styles.statBox}>
    <Text style={[styles.statValue, { color }]}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#617FFF' },
  blueHeader: { padding: 25 },
  headerTitle: { fontSize: 26, fontWeight: '800', color: 'white', marginTop: 10 },
  headerSub: { fontSize: 14, color: 'rgba(255,255,255,0.7)', marginBottom: 20 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  statBox: { backgroundColor: 'white', borderRadius: 15, width: '31%', padding: 15, alignItems: 'center' },
  statValue: { fontSize: 20, fontWeight: '800' },
  statLabel: { fontSize: 11, color: '#999', marginTop: 4 },
  progressContainer: { marginTop: 20 },
  progressLabelRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  progressLabel: { color: 'white', fontSize: 12, fontWeight: '600' },
  progressPercent: { color: 'white', fontSize: 12, fontWeight: '800' },
  progressBarBg: { height: 6, backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: 10 },
  progressBarFill: { height: 6, backgroundColor: '#B37FFF', borderRadius: 10 },
  whiteSheet: { flex: 1, backgroundColor: '#F8F9FB', borderTopLeftRadius: 35, borderTopRightRadius: 35, paddingHorizontal: 20 },
  tabContainer: { flexDirection: 'row', backgroundColor: 'white', padding: 5, borderRadius: 50, marginVertical: 25, justifyContent: 'space-between' },
  tab: { paddingVertical: 10, paddingHorizontal: 15, borderRadius: 25 },
  activeTab: { backgroundColor: '#000' },
  tabText: { fontSize: 13, color: '#666', fontWeight: '600' },
  activeTabText: { color: 'white' },
  totalBar: { position: 'absolute', bottom: 20, left: 15, right: 15, backgroundColor: '#000', borderRadius: 20, padding: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalLabel: { color: '#999', fontSize: 12 },
  totalPrice: { color: 'white', fontSize: 20, fontWeight: '800' },
  totalBadge: { backgroundColor: 'rgba(255,255,255,0.1)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10 },
  totalBadgeText: { color: '#B37FFF', fontSize: 11, fontWeight: '700' }
});