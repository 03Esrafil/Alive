import React, { useCallback, useEffect, useState } from 'react';
import { Dimensions, ImageBackground, StyleSheet, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Animated, {
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');
const CIRCLE_SIZE = 180;
// Scale needed for the circle to cover the entire screen
const MAX_SCALE = (Math.max(width, height) / CIRCLE_SIZE) * 2.5;

export const SplashScreen = ({ navigation }: any) => {
  const [progress, setProgress] = useState(0);

  // Animation Shared Values
  const wave1Scale = useSharedValue(1);
  const wave1Opacity = useSharedValue(0.6);

  const wave2Scale = useSharedValue(1);
  const wave2Opacity = useSharedValue(0.4);

  const contentOpacity = useSharedValue(1);
  const centerCircleScale = useSharedValue(1);

  // Helper for screen navigation
  const navigateToHome = useCallback(() => {
    navigation.replace('Home');
  }, [navigation]);

  // Final Transition sequence when reaching 100%
  const triggerFinalTransition = useCallback(() => {
    // Step A: Fade out center text & loading indicator
    contentOpacity.value = withTiming(0, { duration: 400 });

    // Step B: Expand center circle to fill screen, then navigate
    centerCircleScale.value = withTiming(
      MAX_SCALE,
      { duration: 800, easing: Easing.bezier(0.4, 0, 0.2, 1) },
      (finished) => {
        if (finished) {
          runOnJS(navigateToHome)();
        }
      },
    );
  }, [centerCircleScale, contentOpacity, navigateToHome]);

  // 1. Continuous Wave Animation during loading
  useEffect(() => {
    wave1Scale.value = withRepeat(
      withTiming(1.6, { duration: 1800, easing: Easing.out(Easing.ease) }),
      -1,
      false,
    );
    wave1Opacity.value = withRepeat(
      withTiming(0, { duration: 1800, easing: Easing.out(Easing.ease) }),
      -1,
      false,
    );

    wave2Scale.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 600 }),
        withTiming(1.9, { duration: 1800, easing: Easing.out(Easing.ease) }),
      ),
      -1,
      false,
    );
    wave2Opacity.value = withRepeat(
      withSequence(
        withTiming(0.4, { duration: 600 }),
        withTiming(0, { duration: 1800, easing: Easing.out(Easing.ease) }),
      ),
      -1,
      false,
    );
  }, [wave1Opacity, wave1Scale, wave2Opacity, wave2Scale]);

  // 2. Simulated Progress Loading Counter
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          triggerFinalTransition();
          return 100;
        }
        return prev + 2; // Speed of loading
      });
    }, 40);

    return () => clearInterval(interval);
  }, [triggerFinalTransition]);

  // Animated Styles
  const animWave1 = useAnimatedStyle(() => ({
    transform: [{ scale: wave1Scale.value }],
    opacity: wave1Opacity.value,
  }));

  const animWave2 = useAnimatedStyle(() => ({
    transform: [{ scale: wave2Scale.value }],
    opacity: wave2Opacity.value,
  }));

  const animContentOpacity = useAnimatedStyle(() => ({
    opacity: contentOpacity.value,
  }));

  const animCenterCircle = useAnimatedStyle(() => ({
    transform: [{ scale: centerCircleScale.value }],
  }));

  return (
    <ImageBackground
      source={require('../../../assets/images/splash_effect_bg.png')}
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <LinearGradient
        colors={['rgba(26, 9, 51, 0.75)', 'rgba(13, 3, 26, 0.85)', 'rgba(5, 1, 10, 0.95)']}
        style={styles.container}
      >
        {/* Sound Waves & Center Circle Container */}
        <View style={styles.centerContainer}>
          {/* Sound Wave Outer Ring 2 */}
          <Animated.View style={[styles.waveCircle, styles.wave2, animWave2]} />

          {/* Sound Wave Outer Ring 1 */}
          <Animated.View style={[styles.waveCircle, styles.wave1, animWave1]} />

          {/* Expanding Center Circle */}
          <Animated.View style={[styles.mainCircle, animCenterCircle]} />

          {/* Center Content Logo & Text */}
          <Animated.View style={[styles.logoContainer, animContentOpacity]}>
            <Text style={styles.logoText}>
              AL<Text style={styles.logoTextHighlight}>ive</Text>
            </Text>
          </Animated.View>
        </View>

        {/* Sub-tagline */}
        <Animated.View style={[styles.taglineContainer, animContentOpacity]}>
          <Text style={styles.tagline}>GO LIVE. FEEL ALIVE.</Text>
        </Animated.View>

        {/* Progress Bar & Footer Info */}
        <Animated.View style={[styles.footerContainer, animContentOpacity]}>
          <View style={styles.progressBarTrack}>
            <View style={[styles.progressBarFill, { width: `${progress}%` }]} />
          </View>
          <Text style={styles.loadingText}>Loading {progress}%</Text>

          <Text style={styles.poweredBy}>✨ Powered by ALive Studio</Text>
        </Animated.View>
      </LinearGradient>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerContainer: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    justifyContent: 'center',
    alignItems: 'center',
  },
  waveCircle: {
    position: 'absolute',
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    borderWidth: 1.5,
    borderColor: '#a855f7',
  },
  wave1: {
    backgroundColor: 'rgba(168, 85, 247, 0.15)',
  },
  wave2: {
    backgroundColor: 'rgba(168, 85, 247, 0.08)',
  },
  mainCircle: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    backgroundColor: '#4c1d95',
    position: 'absolute',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  logoContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  logoText: {
    fontSize: 42,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: 1,
  },
  logoTextHighlight: {
    color: '#c084fc',
  },
  taglineContainer: {
    position: 'absolute',
    top: height * 0.62,
  },
  tagline: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 12,
    letterSpacing: 3,
    fontWeight: '600',
  },
  footerContainer: {
    position: 'absolute',
    bottom: 50,
    width: '80%',
    alignItems: 'center',
  },
  progressBarTrack: {
    width: '100%',
    height: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#a855f7',
  },
  loadingText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 12,
    marginBottom: 24,
  },
  poweredBy: {
    color: 'rgba(255, 255, 255, 0.4)',
    fontSize: 11,
  },
});