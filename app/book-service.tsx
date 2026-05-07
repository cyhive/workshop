import React, { useState, useMemo } from 'react';
import { StyleSheet, Text, View, ScrollView, SafeAreaView, TextInput, TouchableOpacity, Switch } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

const serviceOptions = [
  { id: 'general', icon: 'wrench', label: 'General service', price: 1200, color: '#617FFF' },
  { id: 'oil', icon: 'oil', label: 'Oil change', price: 1200, color: '#FFA500' },
  { id: 'quality', icon: 'shield-check', label: 'Quality check', price: 1200, color: '#FF7A7A' },
  { id: 'battery', icon: 'battery', label: 'Battery check', price: 1200, color: '#00B187' },
  { id: 'detailing', icon: 'sparkles', label: 'Detailing', price: 1200, color: '#B37FFF' },
  { id: 'diagnostics', icon: 'magnify', label: 'Diagnostics', price: 1200, color: '#666' },
];

const brands = [
  { id: 'toyota', label: 'Toyota' },
  { id: 'honda', label: 'Honda' },
  { id: 'hyundai', label: 'Hyundai' },
  { id: 'ford', label: 'Ford' },
  { id: 'bmw', label: 'BMW' },
];

const modelOptions: Record<string, { id: string; label: string }[]> = {
  toyota: [{ id: 'camry', label: 'Camry' }, { id: 'corolla', label: 'Corolla' }, { id: 'rav4', label: 'RAV4' }],
  honda: [{ id: 'civic', label: 'Civic' }, { id: 'accord', label: 'Accord' }, { id: 'city', label: 'City' }],
  hyundai: [{ id: 'verna', label: 'Verna' }, { id: 'creta', label: 'Creta' }, { id: 'venue', label: 'Venue' }],
  ford: [{ id: 'ecosport', label: 'EcoSport' }, { id: 'endeavour', label: 'Endeavour' }, { id: 'mustang', label: 'Mustang' }],
  bmw: [{ id: '3series', label: '3 Series' }, { id: '5series', label: '5 Series' }, { id: 'x3', label: 'X3' }],
};

export default function BookServicePage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [doorstep, setDoorstep] = useState(false);
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);
  const [selectedBrand, setSelectedBrand] = useState<string>('');
  const [selectedModel, setSelectedModel] = useState<string>('');
  const [brandOpen, setBrandOpen] = useState(false);
  const [modelOpen, setModelOpen] = useState(false);
  const [isOtherSelected, setIsOtherSelected] = useState(false);

  // --- NEW STATES FOR SCHEDULING ---
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  // Generate 30 days starting from today
  const dates = useMemo(() => {
    const arr = [];
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    for (let i = 0; i < 30; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      arr.push({
        id: date.toISOString().split('T')[0],
        day: days[date.getDay()],
        num: date.getDate(),
        month: months[date.getMonth()]
      });
    }
    return arr;
  }, []);

  const toggleService = (id: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(id) ? prev.filter((serviceId) => serviceId !== id) : [...prev, id]
    );
  };

  const totalServicePrice = selectedServiceIds.reduce((sum, id) => {
    const item = serviceOptions.find((option) => option.id === id);
    return sum + (item?.price ?? 0);
  }, 0);

  const estimatedTotal = totalServicePrice + (doorstep ? 300 : 0);

  const ServiceOption = ({ id, icon, label, price, color }: any) => {
    const selected = selectedServiceIds.includes(id);
    return (
      <TouchableOpacity
        activeOpacity={0.7}
        style={[styles.serviceItem, selected && { backgroundColor: '#D9E2FF', borderColor: color, borderWidth: 1 }]}
        onPress={() => toggleService(id)}
      >
        <View style={[styles.serviceIcon, { backgroundColor: color + '15' }]}>
          <MaterialCommunityIcons name={icon} size={24} color={selected ? '#000' : color} />
        </View>
        <Text style={[styles.serviceLabel, selected && { color: '#000' }]}>{label}</Text>
        <Text style={styles.servicePrice}>₹ {price}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => step === 1 ? router.back() : setStep(1)}>
          <Ionicons name="chevron-back" size={30} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Book service</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {step === 1 ? (
          <>
            <Text style={styles.label}>Registration number <Text style={{color:'red'}}>*</Text></Text>
            <TextInput style={styles.input} placeholder="Enter registration number" placeholderTextColor="#999" />

            <Text style={styles.label}>Brand <Text style={{color:'red'}}>*</Text></Text>
            <TouchableOpacity style={styles.dropdown} onPress={() => { setBrandOpen(!brandOpen); setModelOpen(false); }}>
              <Text style={[styles.dropText, selectedBrand && { color: '#000' }]}>
                {selectedBrand ? brands.find((b) => b.id === selectedBrand)?.label : 'Select or search'}
              </Text>
              <Ionicons name={brandOpen ? 'chevron-up' : 'chevron-down'} size={20} color="#999" />
            </TouchableOpacity>
            {brandOpen && (
              <View style={styles.dropdownList}>
                {brands.map((brand) => (
                  <TouchableOpacity key={brand.id} style={styles.dropdownItem} onPress={() => { setSelectedBrand(brand.id); setSelectedModel(''); setBrandOpen(false); }}>
                    <Text style={styles.dropdownItemText}>{brand.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            <Text style={styles.label}>Model <Text style={{color:'red'}}>*</Text></Text>
            <TouchableOpacity style={styles.dropdown} onPress={() => { if (!selectedBrand) return; setModelOpen(!modelOpen); setBrandOpen(false); }}>
              <Text style={[styles.dropText, selectedModel && { color: '#000' }]}>
                {selectedModel ? modelOptions[selectedBrand]?.find((m) => m.id === selectedModel)?.label : selectedBrand ? 'Select a model' : 'Choose brand first'}
              </Text>
              <Ionicons name={modelOpen ? 'chevron-up' : 'chevron-down'} size={20} color="#999" />
            </TouchableOpacity>
            {modelOpen && selectedBrand && (
              <View style={styles.dropdownList}>
                {modelOptions[selectedBrand].map((model) => (
                  <TouchableOpacity key={model.id} style={styles.dropdownItem} onPress={() => { setSelectedModel(model.id); setModelOpen(false); }}>
                    <Text style={styles.dropdownItemText}>{model.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            <View style={styles.sectionRow}>
              <Text style={styles.sectionTitle}>Services</Text>
              <Text style={styles.tapTip}>Tap to select multiple</Text>
            </View>

            <View style={styles.servicesGrid}>
              {serviceOptions.map((option) => (
                <ServiceOption key={option.id} {...option} />
              ))}
            </View>

            <TouchableOpacity style={styles.otherOptionContainer} onPress={() => setIsOtherSelected(!isOtherSelected)} activeOpacity={0.7}>
              <View style={[styles.radioButton, isOtherSelected && styles.radioButtonActive]}>
                {isOtherSelected && <View style={styles.radioButtonInner} />}
              </View>
              <Text style={styles.otherText}>Other</Text>
            </TouchableOpacity>

            <TextInput style={styles.textArea} placeholder="Any specific issues or preferences..." multiline />
          </>
        ) : (
          <>
            <Text style={styles.sectionTitle}>Pick a date</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dateScroll}>
              {dates.map((item) => (
                <TouchableOpacity key={item.id} onPress={() => setSelectedDate(item.id)}>
                   <DateCard day={item.day} num={item.num} month={item.month} active={selectedDate === item.id} />
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Text style={[styles.sectionTitle, { marginTop: 30 }]}>Time slot</Text>
            <View style={styles.timeGrid}>
              {['08:00 AM', '09:00 AM', '10:30 AM', '12:00 PM', '02:30 PM', '04:00 PM'].map((t) => (
                <TouchableOpacity 
                  key={t} 
                  style={[styles.timeSlot, selectedTime === t && styles.activeSlot]}
                  onPress={() => setSelectedTime(t)}
                >
                  <Text style={[styles.timeText, selectedTime === t && styles.activeTimeText]}>{t}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.doorstepCard}>
              <View style={styles.doorstepIcon}><Ionicons name="location" size={24} color="#00B187" /></View>
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.doorstepTitle}>Doorstep Pickup</Text>
                <Text style={styles.doorstepSub}>Add ₹300 • We'll pick up your vehicle</Text>
              </View>
              <Switch value={doorstep} onValueChange={setDoorstep} trackColor={{ false: '#eee', true: '#617FFF' }} />
            </View>

            {doorstep && (
              <View style={{ marginTop: 20 }}>
                <Text style={styles.label}>Address</Text>
                <TextInput style={styles.input} placeholder="Enter your address" />
                <Text style={[styles.label, { marginTop: 15 }]}>Landmark</Text>
                <TextInput style={styles.input} placeholder="Enter a landmark" />
                <Text style={[styles.label, { marginTop: 15 }]}>Mobile number</Text>
                <TextInput style={styles.input} placeholder="Enter your mobile number" keyboardType="phone-pad" />
              </View>
            )}
          </>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.footerRow}>
          {selectedServiceIds.length > 0 && (
            <View style={styles.footerInfo}>
              <Text style={styles.footerTotalLabel}>Estimated total</Text>
              <Text style={styles.footerPrice}>₹{estimatedTotal}</Text>
            </View>
          )}
          <Text style={styles.footerCarName}>{selectedModel ? brands.find(b => b.id === selectedBrand)?.label + " " + modelOptions[selectedBrand]?.find(m => m.id === selectedModel)?.label : ""}</Text>
        </View>
        <TouchableOpacity 
          style={[styles.nextBtn, (step === 2 && (!selectedDate || !selectedTime)) && { opacity: 0.5 }]} 
          onPress={() => step === 1 ? setStep(2) : alert('Booking Confirmed!')}
          disabled={step === 2 && (!selectedDate || !selectedTime)}
        >
          <Text style={styles.nextBtnText}>{step === 1 ? 'Next' : 'Confirm booking'}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const DateCard = ({ day, num, month, active }: any) => (
  <View style={[styles.dateCard, active && styles.activeDate]}>
    <Text style={[styles.dateDay, active && styles.activeDateText]}>{day}</Text>
    <Text style={[styles.dateNum, active && styles.activeDateText]}>{num}</Text>
    <Text style={[styles.dateMonth, active && styles.activeDateText]}>{month}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', padding: 20 },
  headerTitle: { fontSize: 24, fontWeight: '800', marginLeft: 15 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 180 },
  label: { fontSize: 14, fontWeight: '700', marginTop: 20, marginBottom: 10 },
  input: { borderWidth: 1, borderColor: '#eee', borderRadius: 12, padding: 15, fontSize: 16 },
  dropdown: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: '#eee', borderRadius: 12, padding: 15 },
  dropText: { color: '#999', fontSize: 16 },
  dropdownList: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#eee', borderRadius: 12, marginTop: 8, marginBottom: 10, overflow: 'hidden' },
  dropdownItem: { paddingVertical: 14, paddingHorizontal: 15, borderBottomWidth: 1, borderBottomColor: '#eee' },
  dropdownItemText: { fontSize: 16, color: '#333' },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 30, marginBottom: 15 },
  sectionTitle: { fontSize: 18, fontWeight: '800' },
  tapTip: { fontSize: 12, color: '#999' },
  servicesGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  serviceItem: { width: '31%', backgroundColor: '#fff', padding: 12, borderRadius: 20, alignItems: 'center', marginBottom: 12, elevation: 2, shadowOpacity: 0.05 },
  serviceIcon: { width: 50, height: 50, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  serviceLabel: { fontSize: 11, fontWeight: '700', textAlign: 'center' },
  servicePrice: { fontSize: 10, color: '#999', marginTop: 4 },
  otherOptionContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 15, borderRadius: 15, borderWidth: 1, borderColor: '#eee', marginTop: 10, marginBottom: 10 },
  radioButton: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: '#CCC', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  radioButtonActive: { borderColor: '#617FFF' },
  radioButtonInner: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#617FFF' },
  otherText: { fontSize: 16, fontWeight: '600', color: '#666' },
  textArea: { borderWidth: 1, borderColor: '#eee', borderRadius: 15, padding: 15, height: 100, marginTop: 10, textAlignVertical: 'top' },
  dateScroll: { flexDirection: 'row', marginTop: 15 },
  dateCard: { width: 65, height: 90, borderRadius: 15, backgroundColor: '#f5f5f5', alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  activeDate: { backgroundColor: '#617FFF', elevation: 5, shadowColor: '#617FFF', shadowOpacity: 0.3 },
  dateDay: { fontSize: 12, color: '#999' },
  dateNum: { fontSize: 20, fontWeight: '800', marginVertical: 2 },
  dateMonth: { fontSize: 12, color: '#999' },
  activeDateText: { color: '#fff' },
  timeGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 15 },
  timeSlot: { width: '31%', paddingVertical: 12, borderRadius: 10, borderWidth: 1, borderColor: '#eee', alignItems: 'center', marginBottom: 12 },
  activeSlot: { backgroundColor: '#000', borderColor: '#000' },
  timeText: { fontSize: 13, fontWeight: '600', color: '#000' },
  activeTimeText: { color: '#fff' },
  doorstepCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 15, borderRadius: 20, marginTop: 25, elevation: 3, shadowOpacity: 0.1 },
  doorstepIcon: { width: 45, height: 45, borderRadius: 12, backgroundColor: '#E8F9F5', justifyContent: 'center', alignItems: 'center' },
  doorstepTitle: { fontSize: 15, fontWeight: '800' },
  doorstepSub: { fontSize: 11, color: '#999' },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, paddingBottom: 30, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#f5f5f5' },
  footerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  footerInfo: { flex: 1 },
  footerTotalLabel: { fontSize: 12, color: '#999' },
  footerPrice: { fontSize: 22, fontWeight: '900', color: '#1A1A1A' },
  footerCarName: { fontSize: 14, fontWeight: '700', color: '#333' },
  nextBtn: { backgroundColor: '#617FFF', padding: 18, borderRadius: 15, alignItems: 'center' },
  nextBtnText: { color: '#fff', fontSize: 18, fontWeight: '700' }
});