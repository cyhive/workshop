import React from 'react';
import { StyleSheet, Text, View, ScrollView, SafeAreaView, TextInput, TouchableOpacity } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { HistoryCard } from './components/HistoryCard';
import { BottomNav } from './components/BottomNav';

export default function ServiceHistoryPage() {
  const router = useRouter();

  const handlePress = () => {
    // Navigate to the service details page
    router.push('/service-details'); 
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.blueHeader}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={28} color="white" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Service history</Text>
          <Text style={styles.headerSub}>Your past vehicle services</Text>
          <View style={styles.statsRow}>
            <StatBox label="Total Visits" value="4" valueColor="#617FFF" />
            <StatBox label="Vehicles" value="1" valueColor="#00B187" />
            <StatBox label="Total Spent" value="₹19.3K" valueColor="#FFA500" />
          </View>
        </View>

        <View style={styles.whiteSheet}>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
            <View style={styles.searchContainer}>
              <Ionicons name="search-outline" size={20} color="#CCC" />
              <TextInput placeholder="Search by date/ Car reg no......" style={styles.searchInput} />
            </View>

            <HistoryCard 
              vehicle="Toyota Camry"
              regNo="MH 01 AB 1234"
              date="Mar 15, 2026"
              duration="2h 30m"
              itemsCount={4}
              cost="2,450"
              assignedTo="Arjun Sharm"
              imageUri="https://images.unsplash.com/photo-1619767886558-efdc259cde1a?q=80&w=200"
              onPress={handlePress} // Passed the navigation function
            />
          </ScrollView>
        </View>
        <BottomNav />
      </SafeAreaView>
    </View>
  );
}

const StatBox = ({ label, value, valueColor }) => (
  <View style={styles.statBox}>
    <Text style={[styles.statValue, { color: valueColor }]}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#617FFF' },
  blueHeader: { padding: 20, paddingBottom: 30 },
  backBtn: { marginBottom: 10 },
  headerTitle: { fontSize: 28, fontWeight: '800', color: 'white' },
  headerSub: { fontSize: 16, color: 'rgba(255,255,255,0.7)', marginBottom: 25 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  statBox: { backgroundColor: 'white', borderRadius: 15, width: '31%', paddingVertical: 15, alignItems: 'center' },
  statValue: { fontSize: 18, fontWeight: '800' },
  statLabel: { fontSize: 11, color: '#999', marginTop: 4 },
  whiteSheet: { flex: 1, backgroundColor: 'white', borderTopLeftRadius: 35, borderTopRightRadius: 35, paddingHorizontal: 20 },
  scrollContent: { paddingTop: 25, paddingBottom: 100 },
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 15, paddingHorizontal: 15, height: 55, marginBottom: 20, borderWidth: 1, borderColor: '#F2F2F2' },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 15 }
});