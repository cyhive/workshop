import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, SafeAreaView, TouchableOpacity, Modal, Pressable } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { NotificationItem } from './components/NotificationItem';

export default function NotificationsPage() {
  const router = useRouter();
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedNotif, setSelectedNotif] = useState<any>(null);

  const openDetails = (notif: any) => {
    setSelectedNotif(notif);
    setModalVisible(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}><Ionicons name="chevron-back" size={30} color="black" /></TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.sectionLabel}>Today</Text>
        
        <NotificationItem 
          title="Brake pad replacement started"
          description="Arjun has started working on your brake system..."
          time="2 min ago" iconName="wrench" iconColor="#617FFF" isUnread={true}
          onPress={() => openDetails({
            title: "Brake pad replacement started",
            tag: "Update", tagColor: "#B37FFF", tagBg: "#F5EEFF",
            detail: "Your assigned mechanic Arjun Sharma has begun the brake pad replacement procedure on your Toyota Camry. The old pads have been removed and new ceramic brake pads are being installed.",
            btnText: "View service progress", icon: "wrench", color: "#617FFF", time: "2 min ago"
          })}
        />

        <NotificationItem 
          title="Inspection completed ✓"
          description="Full diagnostic complete. 3 issues found, 2 resolved..."
          time="1 hr ago" iconName="check-circle" iconColor="#00B187" isUnread={true}
          onPress={() => openDetails({
            title: "Inspection completed ✓",
            tag: "Success", tagColor: "#00B187", tagBg: "#E8F9F5",
            detail: "The multi-point inspection has been completed. Issues found: (1) Worn brake pads — replacement in progress, (2) Dirty air filter — replaced, (3) Low coolant level — topped up. One additional issue requires your approval: the serpentine belt shows signs of wear and is recommended for replacement (₹2,800).",
            btnText: "View service details", icon: "check-circle", color: "#00B187", time: "1 hr ago"
          })}
        />
      </ScrollView>

      {/* --- DETAIL MODAL --- */}
      <Modal animationType="slide" transparent={true} visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
        <Pressable style={styles.modalOverlay} onPress={() => setModalVisible(false)}>
          <View style={styles.modalContent} onStartShouldSetResponder={() => true}>
            <View style={styles.modalHandle} />
            <TouchableOpacity style={styles.closeBtn} onPress={() => setModalVisible(false)}>
              <Ionicons name="close-circle" size={32} color="#E0E0E0" />
            </TouchableOpacity>

            {selectedNotif && (
              <>
                <View style={styles.modalHeaderRow}>
                  <View style={[styles.modalIcon, {backgroundColor: selectedNotif.color}]}>
                    <MaterialCommunityIcons name={selectedNotif.icon} size={28} color="white" />
                  </View>
                  <View style={[styles.tag, {backgroundColor: selectedNotif.tagBg}]}>
                    <Text style={[styles.tagText, {color: selectedNotif.tagColor}]}>{selectedNotif.tag}</Text>
                  </View>
                </View>

                <Text style={styles.modalTitle}>{selectedNotif.title}</Text>
                <Text style={styles.modalTime}><Ionicons name="time-outline" /> {selectedNotif.time}</Text>

                <View style={[styles.detailBox, {backgroundColor: selectedNotif.tagBg + '90'}]}>
                  <Text style={styles.detailText}>{selectedNotif.detail}</Text>
                </View>

                <TouchableOpacity style={styles.actionBtn}>
                  <Ionicons name="open-outline" size={20} color="white" style={{marginRight: 8}} />
                  <Text style={styles.actionBtnText}>{selectedNotif.btnText}</Text>
                  <Ionicons name="chevron-forward" size={20} color="white" style={{marginLeft: 'auto'}} />
                </TouchableOpacity>
              </>
            )}
          </View>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 15 },
  headerTitle: { fontSize: 28, fontWeight: '800', color: '#000', marginLeft: 15 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 30 },
  sectionLabel: { fontSize: 18, fontWeight: '800', color: '#333', marginVertical: 15 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: 'white', borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 25, paddingBottom: 50 },
  modalHandle: { width: 40, height: 5, backgroundColor: '#E0E0E0', borderRadius: 10, alignSelf: 'center', marginBottom: 15 },
  closeBtn: { position: 'absolute', top: 20, right: 20 },
  modalHeaderRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  modalIcon: { width: 55, height: 55, borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
  tag: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 8, marginLeft: 15 },
  tagText: { fontSize: 12, fontWeight: '700' },
  modalTitle: { fontSize: 24, fontWeight: '800', color: '#1A1A1A', marginBottom: 5 },
  modalTime: { fontSize: 14, color: '#999', marginBottom: 20 },
  detailBox: { padding: 20, borderRadius: 20, marginBottom: 25 },
  detailText: { fontSize: 15, color: '#333', lineHeight: 22 },
  actionBtn: { backgroundColor: '#617FFF', flexDirection: 'row', alignItems: 'center', padding: 18, borderRadius: 15 },
  actionBtnText: { color: 'white', fontSize: 16, fontWeight: '700' }
});