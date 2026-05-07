import React, { useState } from 'react';
import { 
  StyleSheet, Text, View, ImageBackground, TouchableOpacity, 
  TextInput, ScrollView, SafeAreaView, KeyboardAvoidingView, Platform, Image, Alert
} from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function App() {
  // Steps: 1: Welcome, 2: User Login (Mobile), 3: OTP, 4: Staff Login, 5: Reset Password
  const [step, setStep] = useState(1);
  const [role, setRole] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [mobileNumber, setMobileNumber] = useState('9876543210');
  const router = useRouter();

  // --- NAVIGATION HELPER ---
  const handleWelcomeContinue = () => {
    if (role === 'user') setStep(2);
    else if (role === 'staff') setStep(4);
  };

  // --- SCREEN 1: WELCOME (Screenshot 2026-05-05 140114.png) ---
  if (step === 1) {
    return (
      <ImageBackground source={{ uri: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1000' }} style={styles.fullBg}>
        <Stack.Screen options={{ headerShown: false }} />
        <SafeAreaView style={styles.overlay}>
          <View style={styles.header}>
            <Text style={styles.welcomeText}>Welcome to</Text>
            <Text style={styles.logoText}><Text style={{color: '#617FFF'}}>EXA</Text>SERVICE</Text>
          </View>
          <Text style={styles.instruction}>Choose any of the option and continue to <Text style={styles.linkText}>login.</Text></Text>
          
          <TouchableOpacity style={[styles.choiceCard, role === 'user' && styles.activeCard]} onPress={() => setRole('user')}>
            <View style={[styles.radio, role === 'user' && styles.radioActive]} />
            <Text style={styles.choiceLabel}>Login as User</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.choiceCard, role === 'staff' && styles.activeCard]} onPress={() => setRole('staff')}>
            <View style={[styles.radio, role === 'staff' && styles.radioActive]} />
            <Text style={styles.choiceLabel}>Login as Staff</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.mainBtn, !role && {opacity: 0.5}]} onPress={handleWelcomeContinue}>
            <Text style={styles.mainBtnText}>Continue</Text>
          </TouchableOpacity>

          <View style={styles.welcomeFooter}>
            <Text style={{color: '#666', fontSize: 12}}>Powered by</Text>
            <Text style={{fontWeight: '900', fontSize: 14}}><Text style={{color: '#617FFF'}}>EXA</Text>SPEC</Text>
          </View>
        </SafeAreaView>
      </ImageBackground>
    );
  }

  // --- SCREEN 2: USER LOGIN (Screenshot 2026-05-05 140139.png) ---
  if (step === 2) {
    return (
      <SafeAreaView style={styles.whiteBg}>
        <Stack.Screen options={{ headerShown: false }} />
        <ScrollView contentContainerStyle={{padding: 20}}>
          <View style={styles.gridPlaceholder}>
             {/* Replace these with your actual image assets later */}
             <View style={[styles.gridItem, {width: '100%', height: 120}]} />
             {[1,2,3,4,5,6].map(i => <View key={i} style={styles.gridItem} />)}
          </View>

          <Text style={styles.userLoginTitle}>
            Professional <Text style={{color: '#617FFF'}}>Car Detailing</Text> Services
          </Text>

          <Text style={styles.label}>Mobile Number</Text>
          <View style={styles.inputGroup}>
            <View style={styles.prefix}><Text style={styles.bold}>+91</Text></View>
            <TextInput 
              style={styles.input} 
              value={mobileNumber} 
              onChangeText={setMobileNumber}
              keyboardType="phone-pad" 
            />
          </View>

          <TouchableOpacity style={styles.mainBtn} onPress={() => setStep(3)}>
            <Text style={styles.mainBtnText}>Login</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setStep(1)}>
            <Text style={styles.linkTextCenter}>Back to home section</Text>
          </TouchableOpacity>

          <Text style={styles.termsText}>
            By continuing, you agree to our <Text style={styles.linkTextSmall}>Terms of Service</Text> and <Text style={styles.linkTextSmall}>Privacy Policy</Text>
          </Text>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // --- SCREEN 3: OTP SCREEN (Screenshot 2026-05-05 141424.png) ---
  if (step === 3) {
    return (
      <SafeAreaView style={styles.whiteBg}>
        <Stack.Screen options={{ headerShown: false }} />
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{flex: 1, padding: 25}}>
          <Text style={styles.otpTitle}>Enter OTP Code</Text>
          <Text style={styles.otpSub}>We've sent a 4 digit to +91 {mobileNumber}</Text>
          
          <TouchableOpacity style={styles.editBtn} onPress={() => setStep(2)}>
            <Text style={styles.linkText}>Edit Number</Text>
          </TouchableOpacity>

          <View style={styles.otpRow}>
            {[1,2,3,4].map(i => (
              <TextInput key={i} style={styles.otpBox} keyboardType="number-pad" maxLength={1} />
            ))}
          </View>

          <View style={styles.timerRow}>
            <Text style={styles.linkText}>60 seconds</Text>
            <TouchableOpacity><Text style={{color: '#999'}}>Resend OTP</Text></TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.mainBtn}
            onPress={() =>
              Alert.alert('Verification Successful', 'You are being redirected to home.', [
                {
                  text: 'OK',
                  onPress: () => router.push('/home'),
                },
              ])
            }
          >
            <Text style={styles.mainBtnText}>Verify OTP</Text>
          </TouchableOpacity>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }

  // --- SCREEN 4: STAFF LOGIN ---
  if (step === 4) {
    return (
      <SafeAreaView style={styles.whiteBg}>
        <Stack.Screen options={{ headerShown: false }} />
        <TouchableOpacity style={styles.backArrow} onPress={() => setStep(1)}>
          <Ionicons name="arrow-back" size={28} color="black" />
        </TouchableOpacity>
        
        <View style={styles.staffPadding}>
          <Text style={styles.staffTitle}>Enter Your ID & Password</Text>
          
          <Text style={styles.label}>Enter your Staff ID</Text>
          <TextInput style={styles.staffInput} placeholder="eg : EXA9876" placeholderTextColor="#999" />

          <Text style={styles.label}>Enter your Password</Text>
          <View style={styles.passwordContainer}>
            <TextInput 
              style={{flex: 1, padding: 15, fontSize: 16}} 
              secureTextEntry={!showPassword} 
              placeholder="*******"
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={{padding: 10}}>
              <Ionicons name={showPassword ? "eye" : "eye-off"} size={24} color="#666" />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.forgotBtn} onPress={() => setStep(5)}>
            <Text style={styles.forgotText}>Forgot password?</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.mainBtn} onPress={() => alert('Staff Login Attempted')}>
            <Text style={styles.mainBtnText}>Login</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // --- SCREEN 5: RESET PASSWORD ---
  if (step === 5) {
    return (
      <SafeAreaView style={styles.whiteBg}>
        <Stack.Screen options={{ headerShown: false }} />
        <TouchableOpacity style={styles.backArrow} onPress={() => setStep(4)}>
          <Ionicons name="arrow-back" size={28} color="black" />
        </TouchableOpacity>

        <View style={styles.staffPadding}>
          <Text style={styles.staffTitle}>Reset Password</Text>
          
          <Text style={styles.label}>Enter your Staff ID</Text>
          <TextInput style={styles.staffInput} placeholder="eg : EXA9876" placeholderTextColor="#999" />

          <Text style={styles.infoBoxText}>Only admin can reset the password. Click send request for password.</Text>
          
          <Text style={styles.warningText}>NB: Get password from admin after sending request</Text>

          <TouchableOpacity style={styles.mainBtn} onPress={() => alert('Request Sent to Admin')}>
            <Text style={styles.mainBtnText}>Send Request</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  fullBg: { flex: 1 },
  whiteBg: { flex: 1, backgroundColor: '#fff' },
  overlay: { flex: 1, backgroundColor: 'rgba(255,255,255,0.85)', padding: 25, justifyContent: 'center' },
  header: { alignItems: 'center', marginBottom: 40 },
  welcomeText: { fontSize: 22, fontWeight: '600' },
  logoText: { fontSize: 32, fontWeight: '900' },
  instruction: { textAlign: 'center', fontSize: 16, marginBottom: 30, lineHeight: 22 },
  linkText: { color: '#617FFF', fontWeight: '700' },
  choiceCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 20, borderRadius: 15, marginBottom: 15, borderWidth: 1, borderColor: '#eee' },
  activeCard: { borderColor: '#617FFF', backgroundColor: '#f0f4ff' },
  radio: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: '#ccc', marginRight: 15 },
  radioActive: { borderColor: '#617FFF', backgroundColor: '#617FFF' },
  choiceLabel: { fontSize: 18, fontWeight: '700' },
  mainBtn: { backgroundColor: '#617FFF', padding: 18, borderRadius: 15, alignItems: 'center', marginTop: 20 },
  mainBtnText: { color: '#fff', fontSize: 18, fontWeight: '700' },
  label: { fontSize: 16, fontWeight: '500', marginBottom: 10, color: '#333' },
  welcomeFooter: { alignItems: 'center', marginTop: 40 },
  
  // User Login Styles
  gridPlaceholder: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 20 },
  gridItem: { width: '31%', height: 80, backgroundColor: '#eee', borderRadius: 12, marginBottom: 10 },
  userLoginTitle: { fontSize: 22, fontWeight: '800', textAlign: 'center', marginVertical: 25 },
  inputGroup: { flexDirection: 'row', borderWidth: 1, borderColor: '#ddd', borderRadius: 12, overflow: 'hidden' },
  prefix: { padding: 15, backgroundColor: '#f9f9f9', borderRightWidth: 1, borderRightColor: '#ddd' },
  input: { flex: 1, padding: 15, fontSize: 18 },
  bold: { fontWeight: '700' },
  linkTextCenter: { textAlign: 'center', color: '#617FFF', marginTop: 20, fontWeight: '600' },
  termsText: { textAlign: 'center', fontSize: 11, color: '#999', marginTop: 40 },
  linkTextSmall: { color: '#617FFF', fontWeight: '600' },

  // OTP Styles
  otpTitle: { fontSize: 28, fontWeight: '800', marginTop: 50 },
  otpSub: { fontSize: 16, color: '#666', marginTop: 10 },
  editBtn: { alignSelf: 'flex-start', borderWidth: 1, borderColor: '#617FFF', borderRadius: 10, padding: 8, marginTop: 15 },
  otpRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 40 },
  otpBox: { width: '22%', height: 70, borderWidth: 1, borderColor: '#ddd', borderRadius: 15, textAlign: 'center', fontSize: 24, fontWeight: '700' },
  timerRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 30 },

  // Staff UI Specific
  backArrow: { marginTop: 20, marginLeft: 20 },
  staffPadding: { padding: 25 },
  staffTitle: { fontSize: 28, fontWeight: '800', marginBottom: 40, marginTop: 10 },
  staffInput: { borderWidth: 1, borderColor: '#ddd', borderRadius: 12, padding: 15, fontSize: 16, marginBottom: 25 },
  passwordContainer: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#ddd', borderRadius: 12, marginBottom: 10 },
  forgotBtn: { alignSelf: 'flex-end', marginBottom: 30 },
  forgotText: { color: '#FF7A7A', fontWeight: '500' },
  infoBoxText: { color: '#666', lineHeight: 20, marginBottom: 40 },
  warningText: { color: '#E5A500', fontSize: 13, fontWeight: '600', marginBottom: 40 }
});