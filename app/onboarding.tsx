
import { useState } from 'react';
import { colors } from '../src/theme/colors';
import {
    Alert,
    Image,
    ImageBackground,
    Pressable,
    StatusBar,
    StyleSheet,
    Text,
    View,
    useWindowDimensions,
} from 'react-native';

import {
    ArrowLeft,
    ArrowLeftRight,
    ArrowRight,
    CarFront,
    Waypoints,
} from 'lucide-react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

// ---------------------------------------------
// ONBOARDING CONTENT
// ---------------------------------------------

const slides = [
    {
        id: 1,
        label: 'DISCOVER',
        title: 'Find a Vehicle That Fits Your Life',
        description:
            'Explore vehicle options based on your budget, family needs and driving preferences.',
        image: require('../assets/images/onboarding/onboarding-discover.jpeg'),
    },
    {
        id: 2,
        label: 'COMPARE & TCO',
        title: 'Make Smarter Vehicle Decisions',
        description:
            'Understand vehicle suitability, compare options and explore estimated ownership costs.',
        image: require('../assets/images/onboarding/onboarding-compare-civic.jpg'),
    },
    {
        id: 3,
        label: 'CONNECTED JOURNEY',
        title: 'Everything Connected in One Journey',
        description:
            'Explore sellers, rentals and services, then manage your vehicle records and expenses.',
        image: require('../assets/images/onboarding/onboarding-connected-journey.jpg'),
    },
];

export default function OnboardingScreen() {
    const [currentSlide, setCurrentSlide] = useState(0);

    const { height } = useWindowDimensions();

    const activeSlide = slides[currentSlide];

    const isFirstSlide = currentSlide === 0;
    const isLastSlide = currentSlide === slides.length - 1;
    const isCompareSlide = currentSlide === 1;
    const isConnectedSlide = currentSlide === 2;

    // Original image sizing preserved
    const singleImageHeight = Math.min(
        310,
        Math.max(230, height * 0.32)
    );

    const compareContainerHeight = Math.min(
        255,
        Math.max(195, height * 0.27)
    );

    // Original image spacing preserved
    const imageTopSpacing = height * (
        isCompareSlide ? 0.18 : 0.15
    );

    // -----------------------------------------
    // NAVIGATION
    // -----------------------------------------

    const goNext = () => {
        if (!isLastSlide) {
            setCurrentSlide((previous) => previous + 1);
        } else {
            Alert.alert(
                'Welcome to CarNexa',
                'Your Home screen will be connected here.'
            );
        }
    };

    const goPrevious = () => {
        setCurrentSlide((previous) =>
            Math.max(previous - 1, 0)
        );
    };

    const skipOnboarding = () => {
        setCurrentSlide(slides.length - 1);
    };

    // -----------------------------------------
    // UI
    // -----------------------------------------

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" />

            {/* HEADER */}
            <View style={styles.header}>
                <Text style={styles.brand}>CarNexa</Text>

                <Pressable
                    style={styles.skipButton}
                    onPress={skipOnboarding}
                    hitSlop={8}
                    accessibilityRole="button"
                >
                    <Text style={styles.skipText}>Skip</Text>
                </Pressable>
            </View>

            {/* MAIN CONTENT */}
            <View style={styles.content}>

                {/* IMAGE AREA */}
                <View
                    style={[
                        styles.imageSection,
                        { marginTop: imageTopSpacing },
                    ]}
                >
                    {isCompareSlide ? (

                        // ---------------------------------
                        // SLIDE 2: COMPARE & TCO
                        // ---------------------------------

                        <View
                            style={[
                                styles.compareContainer,
                                { height: compareContainerHeight },
                            ]}
                        >
                            <View style={styles.vehicleRow}>

                                {/* HONDA CIVIC */}
                                <View style={styles.vehicleCard}>
                                    <View style={styles.vehicleImageArea}>
                                        <Image
                                            source={require(
                                                '../assets/images/onboarding/onboarding-compare-civic.jpg'
                                            )}
                                            style={styles.vehicleImage}
                                            resizeMode="cover"
                                        />
                                    </View>

                                    <View style={styles.vehicleInfo}>
                                        <Text
                                            style={styles.vehicleName}
                                            numberOfLines={1}
                                        >
                                            Honda Civic
                                        </Text>

                                        <Text style={styles.vehiclePrice}>
                                            PKR 86.5L (Est.)
                                        </Text>
                                    </View>
                                </View>

                                {/* TOYOTA COROLLA */}
                                <View
                                    style={[
                                        styles.vehicleCard,
                                        styles.highlightedVehicle,
                                    ]}
                                >
                                    <View style={styles.vehicleImageArea}>
                                        <Image
                                            source={require(
                                                '../assets/images/onboarding/onboarding-compare-corolla.jpg'
                                            )}
                                            style={styles.vehicleImage}
                                            resizeMode="cover"
                                        />
                                    </View>

                                    <View style={styles.vehicleInfo}>
                                        <Text
                                            style={styles.vehicleName}
                                            numberOfLines={1}
                                        >
                                            Toyota Corolla
                                        </Text>

                                        <Text style={styles.vehiclePrice}>
                                            PKR 68.0L (Est.)
                                        </Text>
                                    </View>
                                </View>
                            </View>

                            {/* COMPARISON FOOTER */}
                            <View style={styles.imageFooter}>
                                <Text style={styles.footerLabel}>
                                    02 / COMPARE & TCO
                                </Text>

                                <ArrowLeftRight
                                    size={19}
                                    color={colors.primary}
                                    strokeWidth={2.4}
                                />
                            </View>
                        </View>

                    ) : (

                        // ---------------------------------
                        // SLIDE 1 & 3: ORIGINAL IMAGE LAYOUT
                        // ---------------------------------

                        <View
                            style={[
                                styles.singleImageContainer,
                                { height: singleImageHeight },
                            ]}
                        >
                            <ImageBackground
                                key={activeSlide.id}
                                source={activeSlide.image}
                                style={styles.heroImage}
                                resizeMode="cover"
                            />

                            {/* IMAGE FOOTER - ORIGINAL POSITION */}
                            <View style={styles.imageFooter}>
                                <Text style={styles.footerLabel}>
                                    0{activeSlide.id} / {activeSlide.label}
                                </Text>

                                {isFirstSlide ? (
                                    <CarFront
                                        size={19}
                                        color={colors.primary}
                                        strokeWidth={2.4}
                                    />
                                ) : (
                                    <Waypoints
                                        size={19}
                                        color={colors.primary}
                                        strokeWidth={2.4}
                                    />
                                )}
                            </View>
                        </View>
                    )}
                </View>

                {/* HEADING */}
                <View style={styles.textContainer}>
                    <Text style={styles.title}>
                        {activeSlide.title}
                    </Text>

                    <Text style={styles.description}>
                        {activeSlide.description}
                    </Text>
                </View>

                {/* INDICATORS */}
                <View style={styles.indicators}>
                    {slides.map((slide, index) => (
                        <View
                            key={slide.id}
                            style={[
                                styles.indicator,
                                currentSlide === index &&
                                styles.activeIndicator,
                            ]}
                        />
                    ))}
                </View>

                {/* BOTTOM NAVIGATION */}
                <View style={styles.navigation}>

                    {/* PREVIOUS: SLIDES 2 AND 3 */}
                    {!isFirstSlide && (
                        <Pressable
                            style={styles.previousButton}
                            onPress={goPrevious}
                            accessibilityRole="button"
                        >
                            <ArrowLeft
                                size={17}
                                color={colors.white}
                                strokeWidth={2.4}
                            />

                            <Text style={styles.previousText}>
                                Previous
                            </Text>
                        </Pressable>
                    )}

                    {/* NEXT */}
                    <Pressable
                        style={[
                            styles.nextButton,
                            isFirstSlide
                                ? styles.fullWidthNextButton
                                : styles.halfWidthNextButton,
                        ]}
                        onPress={goNext}
                        accessibilityRole="button"
                    >
                        <Text style={styles.nextText}>
                            {isLastSlide ? 'Explore CarNexa' : 'Next'}
                        </Text>

                        <ArrowRight
                            size={19}
                            color={colors.onPrimary}
                            strokeWidth={2.5}
                        />
                    </Pressable>
                </View>
            </View>
        </SafeAreaView>
    );
}

// ---------------------------------------------
// STYLES
// ---------------------------------------------

const styles = StyleSheet.create({

    // MAIN SCREEN
    container: {
        flex: 1,
        backgroundColor: colors.onPrimary,
    },

    // HEADER
    header: {
        height: 58,
        width: '94%',
        alignSelf: 'center',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },

    brand: {
        color: colors.white,
        fontSize: 21,
        fontWeight: '700',
        letterSpacing: 0.5,
    },

    skipButton: {
        minWidth: 44,
        minHeight: 44,
        alignItems: 'center',
        justifyContent: 'center',
    },

    skipText: {
        color: colors.secondary,
        fontSize: 14,
        fontWeight: '600',
    },

    // MAIN CONTENT
    content: {
        flex: 1,
        width: '94%',
        maxWidth: 520,
        alignSelf: 'center',
        paddingBottom: 16,
    },

    // IMAGE SECTION
    imageSection: {
        width: '100%',
    },

    // SINGLE IMAGE CONTAINER
    singleImageContainer: {
        width: '100%',
        borderRadius: 20,
        borderWidth: 0.5,
        borderColor: '#242424',
        backgroundColor: colors.surface,
        overflow: 'hidden',
    },

    // ORIGINAL IMAGE STYLE RESTORED
    heroImage: {
        flex: 1,
        width: '100%',
        backgroundColor: colors.surface,
    },





    // SHARED FOOTER
    imageFooter: {
        height: 37,
        paddingHorizontal: 15,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderTopWidth: 0.5,
        borderTopColor: '#292929',
        backgroundColor: colors.surface,
    },

    footerLabel: {
        color: colors.primary,
        fontSize: 11,
        fontWeight: '700',
        letterSpacing: 0.6,
    },

    // COMPARISON CONTAINER
    compareContainer: {
        width: '100%',
        borderRadius: 20,
        borderWidth: 0.5,
        borderColor: '#242424',
        backgroundColor: colors.surface,
        overflow: 'hidden',
    },

    vehicleRow: {
        flex: 1,
        flexDirection: 'row',
        gap: 12,
        paddingHorizontal: 11,
        paddingTop: 11,
        paddingBottom: 7,
    },

    // VEHICLE CARDS
    vehicleCard: {
        flex: 1,
        minWidth: 0,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surfaceHigh,
        overflow: 'hidden',
    },

    highlightedVehicle: {
        borderColor: colors.primary,
        borderWidth: 1.5,
    },

    // VEHICLE IMAGES
    vehicleImageArea: {
        flex: 1,
        minHeight: 0,
        width: '100%',
        backgroundColor: colors.surfaceHigh,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },

    vehicleImage: {
        width: '100%',
        height: '100%',
    },

    // VEHICLE DETAILS
    vehicleInfo: {
        paddingHorizontal: 9,
        paddingVertical: 7,
        backgroundColor: colors.surfaceHigh,
    },

    vehicleName: {
        color: colors.white,
        fontSize: 11,
        fontWeight: '700',
    },

    vehiclePrice: {
        color: colors.primary,
        fontSize: 11,
        fontWeight: '600',
        marginTop: 2,
    },

    // TEXT SECTION
    textContainer: {
        marginTop: 25,
        paddingHorizontal: 3,
        alignItems: 'center',
    },

    title: {
        color: colors.white,
        fontSize: 27,
        lineHeight: 35,
        fontWeight: '700',
        letterSpacing: -0.5,
        textAlign: 'center',
    },

    description: {
        color: colors.secondary,
        fontSize: 14,
        lineHeight: 22,
        marginTop: 10,
        textAlign: 'center',
    },

    // SLIDE INDICATORS
    indicators: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        marginTop: 24,
    },

    indicator: {
        width: 7,
        height: 7,
        borderRadius: 10,
        backgroundColor: colors.border,
    },

    activeIndicator: {
        width: 25,
        backgroundColor: colors.primary,
    },

    // NAVIGATION
    navigation: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginTop: 'auto',
        paddingTop: 24,
    },

    previousButton: {
        flex: 1,
        minWidth: 0,
        height: 50,
        borderRadius: 11,
        backgroundColor: '#1F1F1F',
        borderWidth: 1,
        borderColor: colors.border,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 7,
    },

    previousText: {
        color: colors.white,
        fontSize: 14,
        fontWeight: '700',
    },

    nextButton: {
        height: 50,
        borderRadius: 11,
        backgroundColor: colors.primary,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },

    fullWidthNextButton: {
        flex: 1,
    },

    halfWidthNextButton: {
        flex: 1,
        minWidth: 0,
    },

    nextText: {
        color: colors.onPrimary,
        fontSize: 14,
        fontWeight: '700',
    },
});
