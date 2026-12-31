
import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import {
    View,
    ScrollView,
    Image,
    Pressable,
    StyleSheet,
    Alert,
    StatusBar,
    Text,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import AppText from '../src/components/common/AppText';
import AppCard from '../src/components/common/AppCard';
import BottomNavigation from '../src/components/layout/BottomNavigation';
import { colors } from '../src/theme/colors';

type GuestAction = 'decide' | 'agree' | 'profile';

type TabName = 'home' | 'decide' | 'agree' | 'explore' | 'profile';

type LandingButtonProps = {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary';
};

const exploreItems = [
    {
        title: 'DECIDE',
        description: 'Explore vehicle catalogue & options.',
        icon: 'head-lightbulb-outline',
    },
    {
        title: 'BUY / SELL',
        description: 'Browse used-car listings.',
        icon: 'car',
    },
    {
        title: 'RENT',
        description: 'Explore rentals & terms.',
        icon: 'car-key',
    },
    {
        title: 'SPECIAL SERVICES',
        description: 'Discover service providers.',
        icon: 'wrench',
    },
] as const;

const benefits = [
    'Informed Vehicle Decisions.',
    'Connected Automotive Journey.',
    'Ownership Cost Awareness.',
];


// Screen-specific button.
// Shared AppButton component is intentionally unchanged.
function LandingButton({
    title,
    onPress,
    variant = 'primary',
}: LandingButtonProps) {
    const isPrimary = variant === 'primary';

    return (
        <Pressable
            style={[
                styles.landingButton,
                isPrimary
                    ? styles.primaryButton
                    : styles.secondaryButton,
            ]}
            onPress={onPress}
            accessibilityRole="button"
            accessibilityLabel={title}
        >
            <Text
                numberOfLines={1}
                adjustsFontSizeToFit={false}
                style={[
                    styles.landingButtonText,
                    isPrimary
                        ? styles.primaryButtonText
                        : styles.secondaryButtonText,
                ]}
            >
                {title}
            </Text>
        </Pressable>
    );
}

export default function GuestLandingScreen() {
    const [showAuthPrompt, setShowAuthPrompt] = useState(false);
    const [intendedAction, setIntendedAction] =
        useState<GuestAction | null>(null);

    const showLoginPrompt = (action: GuestAction) => {
        setIntendedAction(action);
        setShowAuthPrompt(true);
    };
    const router = useRouter();
    const handleExplore = (title: string) => {
        if (title === 'DECIDE') {
            Alert.alert(
                'Vehicle Catalogue',
                'The catalogue screen will be connected here.',
            );
        } else {
            Alert.alert(
                title,
                'This section will be connected when its screen is ready.',
            );
        }
    };

    const handleGuestTab = (tab: TabName) => {
        if (tab === 'home') {
            setShowAuthPrompt(false);
            setIntendedAction(null);
        } else if (
            tab === 'decide' ||
            tab === 'agree' ||
            tab === 'profile'
        ) {
            showLoginPrompt(tab);
        } else {
            handleExplore('DECIDE');
        }
    };

    const handleLogin = () => {
        Alert.alert(
            'Login',
            `Login screen will be connected here. Requested action: ${intendedAction ?? 'none'
            }.`,
        );
    };

    const handleCreateAccount = () => {
        router.push('/account-type');
    };

    return (
        <SafeAreaView
            style={styles.screen}
            edges={['top']}
        >
            <StatusBar barStyle="light-content" />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Header */}
                <View style={styles.header}>
                    <AppText size={21} weight="bold">
                        CarNexa
                    </AppText>

                    <Pressable
                        style={styles.loginHeader}
                        onPress={handleLogin}
                        accessibilityRole="button"
                        accessibilityLabel="Login"
                    >
                        <MaterialCommunityIcons
                            name="login"
                            size={18}
                            color={colors.primary}
                        />

                        <AppText size={12} weight="semibold">
                            Login
                        </AppText>
                    </Pressable>
                </View>

                {/* Hero */}
                <AppCard style={styles.heroCard}>
                    <Image
                        source={require('../assets/images/guest-landing/guest-landing-hero.jpg')}
                        style={styles.heroImage}
                        resizeMode="cover"
                    />

                    <View style={styles.heroContent}>
                        <AppText size={24} weight="bold">
                            Your Smarter Automotive Journey Starts Here
                        </AppText>

                        <AppText
                            size={14}
                            color={colors.secondary}
                            style={styles.description}
                        >
                            Discover vehicles, explore rental options and find
                            automotive services.
                        </AppText>

                        <View style={styles.heroButtons}>
                            <View style={styles.buttonWrapper}>
                                <LandingButton
                                    title="Explore Vehicles"
                                    onPress={() => handleExplore('DECIDE')}
                                />
                            </View>

                            <View style={styles.buttonWrapper}>
                                <LandingButton
                                    title="Create Account"
                                    variant="secondary"
                                    onPress={handleCreateAccount}
                                />
                            </View>
                        </View>
                    </View>
                </AppCard>

                {/* Explore CarNexa */}
                <View style={styles.section}>
                    <AppText size={19} weight="bold">
                        Explore CarNexa
                    </AppText>

                    <View style={styles.exploreGrid}>
                        {exploreItems.map((item) => (
                            <Pressable
                                key={item.title}
                                style={styles.exploreItem}
                                onPress={() => handleExplore(item.title)}
                            >
                                <AppCard style={styles.exploreCard}>
                                    <MaterialCommunityIcons
                                        name={item.icon}
                                        size={28}
                                        color={colors.primary}
                                    />

                                    <AppText size={15} weight="bold">
                                        {item.title}
                                    </AppText>

                                    <AppText
                                        size={12}
                                        color={colors.secondary}
                                    >
                                        {item.description}
                                    </AppText>
                                </AppCard>
                            </Pressable>
                        ))}
                    </View>
                </View>

                {/* Why CarNexa */}
                <AppCard style={styles.whyCard}>
                    <AppText size={19} weight="bold">
                        Why CarNexa?
                    </AppText>

                    {benefits.map((benefit) => (
                        <View
                            key={benefit}
                            style={styles.benefitRow}
                        >
                            <MaterialCommunityIcons
                                name="check-circle"
                                size={21}
                                color={colors.primary}
                            />

                            <AppText
                                size={14}
                                color={colors.secondary}
                            >
                                {benefit}
                            </AppText>
                        </View>
                    ))}
                </AppCard>

                {/* Guest Authentication Prompt */}
                {showAuthPrompt && (
                    <AppCard style={styles.authPrompt}>
                        <View style={styles.promptHeader}>
                            <AppText size={16} weight="bold">
                                Sign in to continue
                            </AppText>

                            <Pressable
                                onPress={() => {
                                    setShowAuthPrompt(false);
                                    setIntendedAction(null);
                                }}
                                hitSlop={10}
                                accessibilityRole="button"
                                accessibilityLabel="Close sign in prompt"
                            >
                                <MaterialCommunityIcons
                                    name="close"
                                    size={22}
                                    color={colors.secondary}
                                />
                            </Pressable>
                        </View>

                        <AppText
                            size={12}
                            color={colors.secondary}
                        >
                            Personal recommendations, family rooms, saved records
                            and inquiries require a CarNexa account.
                        </AppText>

                        <View style={styles.heroButtons}>
                            <View style={styles.buttonWrapper}>
                                <LandingButton
                                    title="Login"
                                    onPress={handleLogin}
                                />
                            </View>

                            <View style={styles.buttonWrapper}>
                                <LandingButton
                                    title="Create Account"
                                    variant="secondary"
                                    onPress={handleCreateAccount}
                                />
                            </View>
                        </View>
                    </AppCard>
                )}
            </ScrollView>

            <BottomNavigation
                activeTab="home"
                onTabPress={handleGuestTab}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: colors.background,
    },

    scrollContent: {
        paddingBottom: 115,
    },

    header: {
        minHeight: 62,
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },

    loginHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: colors.surfaceHigh,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 8,
    },

    heroCard: {
        marginHorizontal: 20,
        marginTop: 16,
        padding: 0,
        overflow: 'hidden',
        backgroundColor: colors.surface,
        borderRadius: 16,
    },

    heroImage: {
        width: '100%',
        height: 200,
        backgroundColor: colors.surface,
    },

    heroContent: {
        padding: 16,
        gap: 14,
    },

    description: {
        lineHeight: 21,
    },

    heroButtons: {
        flexDirection: 'row',
        gap: 8,
    },

    buttonWrapper: {
        flex: 1,
        minWidth: 0,
    },

    landingButton: {
        height: 52,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 4,
    },

    primaryButton: {
        backgroundColor: colors.primary,
    },

    secondaryButton: {
        backgroundColor: colors.surfaceHigh,
    },

    landingButtonText: {
        fontSize: 16,
        fontWeight: '700',
        textAlign: 'center',
    },

    primaryButtonText: {
        color: colors.background,
    },

    secondaryButtonText: {
        color: colors.white,
    },

    section: {
        marginTop: 28,
        marginHorizontal: 20,
        gap: 12,
    },

    exploreGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },

    exploreItem: {
        width: '48%',
    },

    exploreCard: {
        flex: 1,
        minHeight: 142,
        justifyContent: 'space-between',
        gap: 12,
        backgroundColor: colors.surface,
        padding: 14,
    },

    whyCard: {
        marginHorizontal: 20,
        marginTop: 24,
        backgroundColor: colors.surface,
        gap: 14,
    },

    benefitRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },

    authPrompt: {
        marginHorizontal: 20,
        marginTop: 20,
        backgroundColor: colors.surfaceHigh,
        borderColor: colors.primary,
        gap: 14,
    },

    promptHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
});
