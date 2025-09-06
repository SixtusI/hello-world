import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Heart, Sparkles, Star } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');

export default function HomeScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.stagger(200, [
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();

    // Continuous rotation animation for sparkles
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 3000,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  const rotateInterpolate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const handleCardPress = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.gradientContainer}>
        <View style={styles.content}>
          {/* Animated Sparkles */}
          <Animated.View
            style={[
              styles.sparkleContainer,
              {
                transform: [{ rotate: rotateInterpolate }],
              },
            ]}>
            <Sparkles size={24} color="#ffffff" strokeWidth={2} />
          </Animated.View>

          {/* Main Content */}
          <Animated.View
            style={[
              styles.mainCard,
              {
                opacity: fadeAnim,
                transform: [
                  { translateY: slideAnim },
                  { scale: scaleAnim },
                ],
              },
            ]}>
            <TouchableOpacity activeOpacity={0.8} onPress={handleCardPress}>
              <View style={styles.cardContent}>
                <Text style={styles.greeting}>Hello, World! 👋</Text>
                <Text style={styles.subtitle}>
                  Welcome back sixtus innocent
                </Text>
                
                <View style={styles.featureList}>
                  <View style={styles.featureItem}>
                    <Star size={20} color="#3B82F6" strokeWidth={2} />
                    <Text style={styles.featureText}>Smooth Animations</Text>
                  </View>
                  <View style={styles.featureItem}>
                    <Heart size={20} color="#EF4444" strokeWidth={2} />
                    <Text style={styles.featureText}>Beautiful Design</Text>
                  </View>
                  <View style={styles.featureItem}>
                    <Sparkles size={20} color="#8B5CF6" strokeWidth={2} />
                    <Text style={styles.featureText}>Modern UI</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          </Animated.View>

          {/* Secondary Cards */}
          <Animated.View
            style={[
              styles.secondaryCardsContainer,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}>
            <View style={styles.infoCard}>
              <Text style={styles.cardTitle}>React Native</Text>
              <Text style={styles.cardDescription}>
                Cross-platform mobile development with native performance
              </Text>
            </View>
            
            <View style={styles.infoCard}>
              <Text style={styles.cardTitle}>Expo Router</Text>
              <Text style={styles.cardDescription}>
                File-based routing system for seamless navigation
              </Text>
            </View>
          </Animated.View>
        </View>
      </LinearGradient>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  gradientContainer: {
    minHeight: height,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  sparkleContainer: {
    position: 'absolute',
    top: 80,
    right: 40,
    zIndex: 1,
  },
  mainCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    marginTop: 40,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  cardContent: {
    padding: 32,
    alignItems: 'center',
  },
  greeting: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 12,
    textAlign: 'center',
    lineHeight: 40,
  },
  subtitle: {
    fontSize: 18,
    color: '#64748b',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 26,
    fontWeight: '400',
  },
  featureList: {
    width: '100%',
    gap: 16,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    gap: 12,
  },
  featureText: {
    fontSize: 16,
    color: '#374151',
    fontWeight: '500',
  },
  secondaryCardsContainer: {
    marginTop: 24,
    gap: 16,
  },
  infoCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    color: '#64748b',
    lineHeight: 20,
    fontWeight: '400',
  },
});