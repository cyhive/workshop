import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';

interface ServiceCardProps {
  title: string;
  imageUri: string;
  onPress?: () => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ title, imageUri, onPress }) => {
  return (
    <View style={styles.cardContainer}>
      {/* Service Image */}
      <Image 
        source={{ uri: imageUri }} 
        style={styles.serviceImage} 
        resizeMode="cover"
      />
      
      {/* Service Title */}
      <Text style={styles.serviceTitle} numberOfLines={2}>{title}</Text>
      
      {/* Book Service Button */}
      <TouchableOpacity style={styles.bookButton} onPress={onPress} activeOpacity={0.8}>
        <Text style={styles.bookButtonText}>Book Service</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 12,
    // Use percentage for equal grid spacing
    width: '48%', 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    marginBottom: 15,
    alignItems: 'center',
  },
  serviceImage: {
    width: '100%',
    height: 110,
    borderRadius: 15,
    marginBottom: 10,
  },
  serviceTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#000',
    textAlign: 'center',
    marginBottom: 12,
    height: 38, // Fixed height keeps buttons aligned regardless of title length
  },
  bookButton: {
    backgroundColor: '#617FFF',
    width: '100%',
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
  },
  bookButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
});