// components/PromoCard.tsx
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ImageBackground,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';

const carouselImages = [
  'https://img.freepik.com/free-photo/young-mechanic-inspecting-car-during-auto-repair_1098-18876.jpg',
  'https://img.freepik.com/free-photo/mechanic-repairing-car-during-mechanical-service_53876-177740.jpg',
  'https://img.freepik.com/free-photo/close-up-car-detailing-cleaning-brush_1098-16352.jpg',
];
const CARD_WIDTH = Dimensions.get('window').width - 40;
const CARD_HEIGHT = 220;

export const PromoCard: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / CARD_WIDTH);
    setActiveIndex(index);
  };

  return (
    <View style={styles.promoContainer}>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        contentContainerStyle={styles.carouselContent}
      >
        {carouselImages.map((uri, index) => (
          <ImageBackground
            key={uri}
            source={{ uri }}
            style={[styles.bannerImage, { width: CARD_WIDTH, height: CARD_HEIGHT }]}
            imageStyle={styles.imageBackground}
          >
            <View style={styles.overlay}>
              <View style={styles.badgeRow}>
                <View style={styles.specialOfferBadge}>
                  <Text style={styles.specialOfferText}>Special Offer</Text>
                </View>
              </View>
              <Text style={styles.promoBrand}>EXA<Text style={styles.brandBold}>SPEC</Text></Text>
              <Text style={styles.promoTitle}>Water wash &{"\n"}General check-up</Text>
              <Text style={styles.priceText}>@ ₹399/-</Text>
              <TouchableOpacity style={styles.bookNowBtn}>
                <Text style={styles.bookNowText}>Book service</Text>
              </TouchableOpacity>
            </View>
          </ImageBackground>
        ))}
      </ScrollView>

      <View style={styles.pagination}>
        {carouselImages.map((_, index) => (
          <View
            key={index}
            style={[styles.dot, index === activeIndex && styles.dotActive]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  promoContainer: {
    width: '100%',
    height: CARD_HEIGHT,
    marginBottom: 20,
  },
  carouselContent: {
    alignItems: 'center',
  },
  bannerImage: {
    marginRight: 12,
    borderRadius: 24,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  imageBackground: {
    borderRadius: 24,
  },
  overlay: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  badgeRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  specialOfferBadge: {
    backgroundColor: 'rgba(97,127,255,0.95)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    alignSelf: 'flex-start',
  },
  specialOfferText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
  promoBrand: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
    marginTop: 10,
  },
  brandBold: {
    color: '#fff',
    fontWeight: '900',
  },
  promoTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '800',
    lineHeight: 28,
    marginTop: 10,
  },
  priceText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 8,
  },
  bookNowBtn: {
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 14,
    alignSelf: 'flex-start',
    marginTop: 10,
  },
  bookNowText: {
    color: '#617FFF',
    fontWeight: '700',
    fontSize: 14,
  },
  pagination: {
    position: 'absolute',
    bottom: 10,
    left: 20,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.6)',
    marginHorizontal: 4,
  },
  dotActive: {
    width: 14,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#fff',
    marginHorizontal: 4,
  },
});