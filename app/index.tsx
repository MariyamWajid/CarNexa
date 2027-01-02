
import { useEffect, useRef } from 'react';
import { useRouter } from 'expo-router';
import { colors } from '../src/theme/colors';

import {
  Animated,
  Easing,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';

export default function SplashScreen() {
  const router = useRouter();

  const logoOpacity = useRef(new Animated.Value(1)).current;
  const logoPosition = useRef(new Animated.Value(0)).current;

  const wordmarkOpacity = useRef(new Animated.Value(0)).current;
  const wordmarkPosition = useRef(new Animated.Value(15)).current;

  const taglineOpacity = useRef(new Animated.Value(0)).current;

  const loadingOpacity = useRef(new Animated.Value(0)).current;
  const loadingPosition = useRef(new Animated.Value(0)).current;

  const loadingWidth = loadingPosition.interpolate({
    inputRange: [0, 50],
    outputRange: ['0%', '50%'],
  });

  useEffect(() => {
    const splashAnimation = Animated.sequence([


      // Stage 2: Logo slides left WITHOUT changing its size
      Animated.parallel([
        Animated.timing(logoPosition, {
          toValue: -77,
          duration: 1000,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),

        Animated.timing(wordmarkOpacity, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),

        Animated.timing(wordmarkPosition, {
          toValue: 0,
          duration: 700,
          useNativeDriver: true,
        }),
      ]),

      // Stage 3: Tagline appears
      Animated.timing(taglineOpacity, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),

      // Stage 4: Loading bar
      Animated.parallel([
        Animated.timing(loadingOpacity, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),

        Animated.timing(loadingPosition, {
          toValue: 50,
          duration: 700,
          easing: Easing.out(Easing.ease),
          useNativeDriver: false,
        }),
      ]),

      Animated.delay(600),
    ]);

    splashAnimation.start(({ finished }) => {
      if (finished) {
        router.replace('/onboarding');
      }
    });

    return () => {
      splashAnimation.stop();
    };
  }, [
    logoOpacity,
    logoPosition,
    wordmarkOpacity,
    wordmarkPosition,
    taglineOpacity,
    loadingOpacity,
    loadingPosition,
    router,
  ]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.content}>
        <View style={styles.brandRow}>
          <Animated.Image
            source={require('../assets/images/splash/carnexa-logo.png')}
            style={[
              styles.logo,
              {
                opacity: logoOpacity,
                transform: [{ translateX: logoPosition }],
              },
            ]}
            resizeMode="contain"
          />

          <Animated.Image
            source={require('../assets/images/splash/carnexa-wordmark.png')}
            style={[
              styles.wordmark,
              {
                opacity: wordmarkOpacity,
                transform: [{ translateX: wordmarkPosition }],
              },
            ]}
            resizeMode="contain"
          />
        </View>

        <Animated.Text
          style={[
            styles.tagline,
            { opacity: taglineOpacity },
          ]}
        >
          Your next drive, simplified.
        </Animated.Text>
      </View>

      <Animated.View
        style={[
          styles.loadingTrack,
          { opacity: loadingOpacity },
        ]}
      >
        <Animated.View
          style={[
            styles.loadingFill,
            { width: loadingWidth },
          ]}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },

  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  brandRow: {
    width: 226,
    height: 76,
    position: 'relative',
    justifyContent: 'center',
  },

  // Fixed dimensions throughout the animation
  logo: {
    position: 'absolute',
    left: 77,
    width: 72,
    height: 72,
  },

  wordmark: {
    position: 'absolute',
    left: 82,
    width: 144,
    height: 36,
  },

  tagline: {
    color: colors.white,
    fontSize: 13,
    marginTop: 12,
    textAlign: 'center',
  },

  loadingTrack: {
    position: 'absolute',
    bottom: 34,
    width: 100,
    height: 4,
    backgroundColor: colors.border,
    borderRadius: 10,
    overflow: 'hidden',
  },

  loadingFill: {
    height: 4,
    backgroundColor: colors.primary,
    borderRadius: 10,
  },
});
