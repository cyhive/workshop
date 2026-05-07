import React, { useState } from 'react';
import { 
  StyleSheet, Text, View, ImageBackground, TouchableOpacity, 
  TextInput, ScrollView, SafeAreaView, KeyboardAvoidingView, Platform, Image, Alert, Dimensions 
} from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { BottomNav } from './components/BottomNav';

const { width } = Dimensions.get('window');

// --- SUB-COMPONENT: CAR CARD ---
const CarCard = ({ name, regNo, owner, image, onCardPress }: any) => {
  const router = useRouter();
  return (
    <TouchableOpacity style={styles.carCard} onPress={onCardPress} activeOpacity={0.9}>
      <View style={styles.carInfoRow}>
        <View style={styles.carDetails}>
          <Text style={styles.carName}>{name}</Text>
          <Text style={styles.carReg}>{regNo}</Text>
          <Text style={styles.carOwner}>Owner : <Text style={{color: '#666'}}>{owner}</Text></Text>
        </View>
        <Image source={{ uri: image }} style={styles.carImage} resizeMode="contain" />
      </View>
      
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.deleteBtn}>
          <Text style={styles.deleteBtnText}>Delete</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.bookBtn} 
          onPress={() => router.push('/book-service')}
        >
          <Text style={styles.bookBtnText}>Book service</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

export default function MyCarPage() {
  const router = useRouter();
  // State 1: List, State 2: Add/Edit Car Form
  const [step, setStep] = useState(1);
  const [isEditing, setIsEditing] = useState(false);

  // Form States
  const [regNum, setRegNum] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');

  // Check if form is complete to show "Save details" button
  const isFormComplete = regNum.length > 0 && ownerName.length > 0 && brand.length > 0 && model.length > 0;

  // Helper to open form (Empty for Add, Pre-filled for Edit)
  const openCarForm = (carData?: any) => {
    if (carData) {
      setRegNum(carData.regNo);
      setOwnerName(carData.owner);
      setBrand(carData.brand || "Toyota");
      setModel(carData.name);
      setIsEditing(true);
    } else {
      setRegNum('');
      setOwnerName('');
      setBrand('');
      setModel('');
      setIsEditing(false);
    }
    setStep(2);
  };

  // --- RENDER SCREEN 2: CAR DETAILS FORM ---
  if (step === 2) {
    return (
      <SafeAreaView style={styles.container}>
        <Stack.Screen options={{ headerShown: false }} />
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => setStep(1)}>
            <Ionicons name="chevron-back" size={30} color="black" />
          </TouchableOpacity>
          <Text style={styles.pageTitleForm}>{isEditing ? "Car details" : "Add My Car"}</Text>
          {isEditing && (
            <TouchableOpacity style={styles.editIconBtn}>
               <Ionicons name="create-outline" size={20} color="#617FFF" />
               <Text style={styles.editLink}>Edit details</Text>
            </TouchableOpacity>
          )}
        </View>

        <ScrollView contentContainerStyle={styles.formPadding}>
          <Text style={styles.label}>Registration number <Text style={{color: 'red'}}>*</Text></Text>
          <TextInput 
            style={styles.formInput} 
            value={regNum}
            onChangeText={setRegNum}
          />

          <Text style={styles.label}>Owner name <Text style={{color: 'red'}}>*</Text></Text>
          <TextInput 
            style={styles.formInput} 
            value={ownerName}
            onChangeText={setOwnerName}
          />

          <Text style={styles.label}>Brand <Text style={{color: 'red'}}>*</Text></Text>
          <TextInput 
            style={styles.formInput} 
            value={brand}
            onChangeText={setBrand}
          />

          <Text style={styles.label}>Model <Text style={{color: 'red'}}>*</Text></Text>
          <TextInput 
            style={styles.formInput} 
            value={model}
            onChangeText={setModel}
          />

          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=400' }} 
            style={styles.formCarPreview} 
            resizeMode="contain" 
          />
        </ScrollView>

        {isFormComplete && (
          <View style={styles.saveActionContainer}>
            <TouchableOpacity style={styles.saveBtn} onPress={() => setStep(1)}>
              <Text style={styles.addCarBtnText}>Save details</Text>
            </TouchableOpacity>
          </View>
        )}
      </SafeAreaView>
    );
  }

  // --- RENDER SCREEN 1: CAR LIST ---
  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <View style={styles.contentPadding}>
        <Text style={styles.pageTitle}>My car</Text>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={20} color="#CCC" />
          <TextInput 
            placeholder="Search by name/ Car reg no......" 
            style={styles.searchInput}
            placeholderTextColor="#999"
          />
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 160 }}>
          <CarCard 
            name="Toyota Camry"
            regNo="MH 01 AB 1234"
            owner="Ashok Krishna"
            image="https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=400" 
            onCardPress={() => openCarForm({name: "Toyota Camry", regNo: "MH 01 AB 1234", owner: "Ashok Krishna"})}
          />
          
          <CarCard 
            name="Toyota Camry"
            regNo="MH 02 CD 5678"
            owner="Ashok Krishna"
            image="https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=400" 
            onCardPress={() => openCarForm({name: "Toyota Camry", regNo: "MH 02 CD 5678", owner: "Ashok Krishna"})}
          />
        </ScrollView>
      </View>

      {/* Floating Bottom Button */}
      <View style={styles.bottomActionContainer}>
        <TouchableOpacity style={styles.addCarBtn} onPress={() => openCarForm()}>
          <Text style={styles.addCarBtnText}>Add a new car</Text>
        </TouchableOpacity>
      </View>

      <BottomNav />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  contentPadding: { paddingHorizontal: 20, flex: 1 },
  pageTitle: { fontSize: 28, fontWeight: '800', marginTop: 20, marginBottom: 25 },
  searchContainer: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#fff', 
    borderRadius: 15, 
    paddingHorizontal: 15, 
    height: 55, 
    marginBottom: 25,
    borderWidth: 1,
    borderColor: '#F2F2F2',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
  },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 15 },
  
  // Car Card Styles
  carCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  carInfoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  carDetails: { flex: 1 },
  carName: { fontSize: 18, fontWeight: '800', color: '#000' },
  carReg: { fontSize: 14, color: '#666', marginVertical: 4 },
  carOwner: { fontSize: 12, color: '#999' },
  carImage: { width: 140, height: 80 },
  
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 15 },
  deleteBtn: { 
    flex: 1, 
    marginRight: 10, 
    borderWidth: 1, 
    borderColor: '#DDD', 
    borderRadius: 10, 
    paddingVertical: 12, 
    alignItems: 'center' 
  },
  deleteBtnText: { color: '#FF7A7A', fontWeight: '600' },
  bookBtn: { 
    flex: 1, 
    backgroundColor: '#2D62D3', 
    borderRadius: 10, 
    paddingVertical: 12, 
    alignItems: 'center' 
  },
  bookBtnText: { color: '#fff', fontWeight: '600' },

  // Bottom Floating Button
  bottomActionContainer: {
    position: 'absolute',
    bottom: 95, 
    left: 20,
    right: 20,
  },
  addCarBtn: {
    backgroundColor: '#617FFF',
    padding: 18,
    borderRadius: 15,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#617FFF',
    shadowOpacity: 0.3,
  },
  addCarBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },

  // Form Styles (Step 2)
  headerRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, marginTop: 10, justifyContent: 'space-between' },
  pageTitleForm: { fontSize: 24, fontWeight: '800', flex: 1, marginLeft: 15 },
  editIconBtn: { flexDirection: 'row', alignItems: 'center' },
  editLink: { color: '#617FFF', fontSize: 12, fontWeight: '600', marginLeft: 4 },
  formPadding: { paddingHorizontal: 25, paddingBottom: 100 },
  label: { fontSize: 14, fontWeight: '700', marginTop: 25, marginBottom: 8 },
  formInput: { borderWidth: 1, borderColor: '#eee', borderRadius: 15, padding: 15, fontSize: 16, color: '#000' },
  formCarPreview: { width: '100%', height: 200, marginTop: 30 },
  saveActionContainer: { position: 'absolute', bottom: 30, left: 20, right: 20 },
  saveBtn: {
    backgroundColor: '#617FFF',
    padding: 18,
    borderRadius: 15,
    alignItems: 'center',
  }
});