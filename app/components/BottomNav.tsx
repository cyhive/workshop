// components/BottomNav.tsx
import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Dimensions } from 'react-native';
import { usePathname, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

// Define valid Ionicons names for TypeScript support
type IoniconsName = React.ComponentProps<typeof Ionicons>['name'];

interface NavItemProps {
  icon: IoniconsName;
  label: string;
  isRaised?: boolean;
  onPress?: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, isRaised, onPress }) => (
  <TouchableOpacity style={styles.navItem} onPress={onPress} activeOpacity={0.7}>
    {isRaised ? (
      <View style={styles.raisedIconWrapper}>
        <Ionicons name={icon} size={28} color="white" />
      </View>
    ) : (
      <Ionicons name={icon} size={24} color="#666" />
    )}
    <Text style={[styles.navText, isRaised && styles.navTextActive]}>{label}</Text>
  </TouchableOpacity>
);

export const BottomNav: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  
  // Logic to determine which tab is active based on the current URL path
  const activeRoute = pathname === '/' ? 'home' : pathname.replace(/^\//, '');

  return (
    <View style={styles.navBar}>
      {/* Home Tab */}
      <NavItem
        icon="home"
        label="Home"
        isRaised={activeRoute === 'home'}
        onPress={() => router.push('/home')}
      />

      {/* My Car Tab */}
      <NavItem 
        icon="car-sport-outline" 
        label="My Car" 
        isRaised={activeRoute === 'my-car'}
        onPress={() => router.push('/my-car')}
      />
      
      {/* Book Service Tab (Center Raised Action) */}
      <NavItem 
        icon="add-circle-outline" 
        label="Book Service" 
        isRaised={activeRoute === 'book-service'}
        onPress={() => router.push('/book-service')}
      />

      {/* History Tab */}
      <NavItem
        icon="time-outline"
        label="History"
        isRaised={activeRoute === 'history'}
        onPress={() => router.push('/history')}
      />

      {/* Profile Tab */}
      <NavItem 
        icon="person-outline" 
        label="Profile" 
        isRaised={activeRoute === 'profile'}
        onPress={() => router.push('/profile')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    width: width,
    height: 80,
    position: 'absolute',
    bottom: 0,
    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    // Elevation for Android
    elevation: 20,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  raisedIconWrapper: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#617FFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
    marginTop: -20, // This creates the "lifted" or "floated" effect
    borderWidth: 4,
    borderColor: 'white',
    elevation: 5,
  },
  navText: {
    fontSize: 11,
    color: '#666',
    marginTop: 4,
  },
  navTextActive: {
    color: '#617FFF',
    fontWeight: '700',
  },
});