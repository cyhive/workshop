import React from 'react';
import { 
  StyleSheet, Text, View, ScrollView, SafeAreaView, TextInput, TouchableOpacity 
} from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

// Import your custom components
import { PromoCard } from './components/PromoCard';
import { ServiceCard } from './components/ServiceCard';
import { BottomNav } from './components/BottomNav';

export default function HomePage() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <SafeAreaView style={{ flex: 1 }}>
        {/* Custom Blue Header */}
        <View style={styles.blueHeader}>
          <View style={styles.headerTop}>
            <Ionicons name="person-circle-outline" size={32} color="white" />
            <TouchableOpacity onPress={() => router.push('/notifications')}>
              <Ionicons name="notifications-outline" size={28} color="white" />
            </TouchableOpacity>
          </View>
          <Text style={styles.welcomeLabel}>Welcome back,</Text>
          <Text style={styles.profileName}>Ashok Krishna</Text>
        </View>

        {/* Main Content */}
        <View style={styles.whiteSheet}>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
            
            {/* Search Bar */}
            <View style={styles.searchContainer}>
              <Ionicons name="search-outline" size={20} color="#999" />
              <TextInput 
                placeholder="Search for services.." 
                style={styles.searchInput}
              />
            </View>

            <PromoCard />

            {/* Mechanical Section - Uses horizontal spacing */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Mechanical & ECU Service</Text>
              <Text style={styles.seeMore}>See more</Text>
            </View>
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false} 
              style={styles.horizontalScroll}
              contentContainerStyle={styles.horizontalScrollContent}
            >
              <ServiceCard 
                title="Engine performance & Repair" 
                imageUri="https://images.unsplash.com/photo-1486006920555-c77dcf18193c?q=80" 
              />
              <View style={{width: 15}} /> 
              <ServiceCard 
                title="Fuel system & Injectors" 
                imageUri="https://images.unsplash.com/photo-1487754180451-c456f719c141?q=80" 
              />
            </ScrollView>

            {/* Detailing Section - Uses Grid Layout */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Detailing Services</Text>
              <Text style={styles.seeMore}>See more</Text>
            </View>
            <View style={styles.gridRow}>
              <ServiceCard 
                title="Exterior Car Detailing" 
                imageUri="https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?q=80" 
              />
              <ServiceCard 
                title="Interior Deep Cleaning" 
                imageUri="https://images.unsplash.com/photo-1607860108855-64acf2078ed9?q=80" 
              />
            </View>

          </ScrollView>
        </View>

        <BottomNav />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#617FFF' },
  blueHeader: { padding: 25, paddingBottom: 35 },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  welcomeLabel: { color: 'rgba(255,255,255,0.8)', fontSize: 18 },
  profileName: { color: 'white', fontSize: 26, fontWeight: '800' },
  whiteSheet: { 
    flex: 1, 
    backgroundColor: 'white', 
    borderTopLeftRadius: 35, 
    borderTopRightRadius: 35, 
    paddingHorizontal: 20 
  },
  scrollContent: { paddingTop: 20, paddingBottom: 100 },
  searchContainer: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#fff', 
    borderRadius: 15, 
    paddingHorizontal: 15, 
    height: 50, 
    marginBottom: 20,
    elevation: 4,
    shadowOpacity: 0.1,
    shadowRadius: 10
  },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 16 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 15 },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: '#333' },
  seeMore: { color: '#617FFF', fontSize: 12, fontWeight: '600' },
  horizontalScroll: { marginBottom: 10 },
  horizontalScrollContent: { paddingRight: 20 },
  gridRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', // Pushes cards to edges creating equal middle gap
    flexWrap: 'wrap' 
  }
});