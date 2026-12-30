
import React from 'react';

import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    StatusBar,
    Pressable,
    Image,
    Alert,
    Platform,
} from 'react-native';

import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';

// COLORS
// COLORS
const C = {
    background: '#060606',
    surface: '#121212',
    navBackground: '#0E0E0E',
    border: '#303030',

    gold: '#B8860B',

    white: '#F5F5F5',
    grey: '#A6A6A6',
};

// FONT
const condensedFont =
    Platform.select({
        android: 'sans-serif-condensed',
        ios: 'Arial Narrow',
        default: 'sans-serif-condensed',
    }) ?? 'sans-serif-condensed';

// ICON COMPONENT
type IconProps = {
    name: React.ComponentProps<typeof MaterialCommunityIcons>['name'];
    size?: number;
    color?: string;
};

function Icon({
    name,
    size = 24,
    color = C.gold,
}: IconProps) {
    return (
        <MaterialCommunityIcons
            name={name}
            size={size}
            color={color}
        />
    );
}

// MAIN SCREEN
export default function DecideDashboard() {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    const showComingSoon = (feature: string) => {
        Alert.alert(
            feature,
            'This feature will be available when its screen is implemented.'
        );
    };

    return (
        <View
            style={[
                styles.container,
                { paddingTop: insets.top },
            ]}
        >
            <StatusBar
                barStyle="light-content"
            />

            {/* MAIN SCROLL CONTENT */}
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* HEADER */}
                <View style={styles.header}>
                    <Pressable
                        style={styles.backButton}
                        onPress={() => router.replace('/')}
                    >
                        <Icon
                            name="arrow-left"
                            size={23}
                            color={C.white}
                        />
                    </Pressable>

                    <Text style={styles.headerTitle}>
                        Decide
                    </Text>
                </View>

                {/* INTRODUCTION */}
                <View style={styles.introSection}>
                    <Text style={styles.mainHeading}>
                        Make a Smarter Vehicle Decision
                    </Text>

                    <Text style={styles.description}>
                        CarNexa evaluates your budget, family size,
                        and driving habits to find and compare
                        suitable vehicles.
                    </Text>
                </View>

                {/* HERO CARD */}
                <View style={styles.heroCard}>
                    <View style={styles.imageContainer}>
                        <Image
                            source={require('../../assets/images/decide-car.png')}
                            style={styles.heroImage}
                            resizeMode="contain"
                        />
                    </View>

                    <View style={styles.heroContent}>
                        <Text style={styles.heroTitle}>
                            Find My Suitable Car
                        </Text>

                        <Text style={styles.heroDescription}>
                            Answer 4 quick steps for transparent,
                            explainable Top 5 matches.
                        </Text>

                        <Pressable
                            style={styles.primaryButton}
                            onPress={() =>
                                showComingSoon('Vehicle Questionnaire')
                            }
                        >
                            <Icon
                                name="tune-variant"
                                size={21}
                                color={C.background}
                            />

                            <Text style={styles.buttonText}>
                                Start Questionnaire
                            </Text>
                        </Pressable>
                    </View>
                </View>

                {/* QUICK ACCESS CARDS */}
                <View style={styles.shortcutRow}>
                    <Pressable
                        style={styles.shortcutCard}
                        onPress={() => router.push('/decide/catalogue')}
                    >
                        <Icon name="car" size={30} />

                        <Text style={styles.shortcutTitle}>
                            Explore Vehicle Catalogue
                        </Text>

                        <Text style={styles.shortcutDescription}>
                            Browse PKR specs
                        </Text>
                    </Pressable>

                    <Pressable
                        style={styles.shortcutCard}
                        onPress={() =>
                            showComingSoon('Decision Passport')
                        }
                    >
                        <Icon
                            name="card-account-details-outline"
                            size={30}
                        />

                        <Text style={styles.shortcutTitle}>
                            Decision Passport
                        </Text>

                        <Text style={styles.shortcutDescription}>
                            Saved journey
                        </Text>
                    </Pressable>
                </View>

                {/* RECENT COMPARISONS */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>
                        Recent Recommendations & Comparisons
                    </Text>

                    <Pressable
                        style={styles.recentCard}
                        onPress={() =>
                            showComingSoon('Saved Comparison')
                        }
                    >
                        <View style={styles.recentText}>
                            <Text style={styles.recentTitle}>
                                Corolla Altis 1.6 vs Honda City 1.2L
                            </Text>

                            <Text style={styles.recentDescription}>
                                Saved comparison • 3-year TCO included
                            </Text>
                        </View>

                        <Icon
                            name="chevron-right"
                            size={27}
                        />
                    </Pressable>
                </View>

                {/* DECISION TOOLS */}
                <View style={styles.section}>
                    <View style={styles.toolsCard}>
                        <Text style={styles.toolsHeading}>
                            Included Decision Tools
                        </Text>

                        <View style={styles.toolsGrid}>
                            <Pressable
                                style={styles.toolItem}
                                onPress={() =>
                                    showComingSoon('3/5-Year TCO')
                                }
                            >
                                <Icon
                                    name="calculator-variant-outline"
                                    size={21}
                                />
                                <Text style={styles.toolText}>
                                    3/5-Yr TCO
                                </Text>
                            </Pressable>

                            <Pressable
                                style={styles.toolItem}
                                onPress={() =>
                                    showComingSoon('EMI Calculator')
                                }
                            >
                                <Icon
                                    name="cash-multiple"
                                    size={21}
                                />
                                <Text style={styles.toolText}>
                                    EMI Calculator
                                </Text>
                            </Pressable>

                            <Pressable
                                style={styles.toolItem}
                                onPress={() =>
                                    showComingSoon('Quote Analysis')
                                }
                            >
                                <Icon
                                    name="receipt-text-outline"
                                    size={21}
                                />
                                <Text style={styles.toolText}>
                                    Quote Analysis
                                </Text>
                            </Pressable>

                            <Pressable
                                style={styles.toolItem}
                                onPress={() =>
                                    showComingSoon('Buy / Rent / Keep')
                                }
                            >
                                <Icon
                                    name="scale-balance"
                                    size={21}
                                />
                                <Text style={styles.toolText}>
                                    Buy / Rent / Keep
                                </Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            </ScrollView>

            {/* FIXED BOTTOM NAVIGATION */}
            <View
                style={[
                    styles.bottomBar,
                    {
                        paddingBottom: Math.max(insets.bottom, 10),
                    },
                ]}
            >
                <Pressable
                    style={styles.tab}
                    onPress={() => router.replace('/')}
                >
                    <Icon
                        name="home-variant-outline"
                        color={C.grey}
                        size={22}
                    />

                    <Text style={styles.inactiveTabText}>
                        Home
                    </Text>
                </Pressable>

                <Pressable style={styles.tab}>
                    <Icon
                        name="cog"
                        color={C.gold}
                        size={22}
                    />

                    <Text style={styles.activeTabText}>
                        Decide
                    </Text>
                </Pressable>

                <Pressable
                    style={styles.tab}
                    onPress={() => showComingSoon('Agree')}
                >
                    <Icon
                        name="account-group"
                        color={C.grey}
                        size={22}
                    />

                    <Text style={styles.inactiveTabText}>
                        Agree
                    </Text>
                </Pressable>

                <Pressable
                    style={styles.tab}
                    onPress={() => showComingSoon('Explore')}
                >
                    <Icon
                        name="compass-outline"
                        color={C.grey}
                        size={22}
                    />

                    <Text style={styles.inactiveTabText}>
                        Explore
                    </Text>
                </Pressable>

                <Pressable
                    style={styles.tab}
                    onPress={() => showComingSoon('Profile')}
                >
                    <Icon
                        name="account-outline"
                        color={C.grey}
                        size={22}
                    />

                    <Text style={styles.inactiveTabText}>
                        Profile
                    </Text>
                </Pressable>
            </View>
        </View>
    );
}

// STYLES
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: C.background,
    },

    scrollContent: {
        paddingBottom: 20,
    },

    // HEADER
    header: {
        height: 64,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        gap: 13,
        borderBottomWidth: 1,
        borderBottomColor: C.border,
    },

    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#1F1F1F',
        borderWidth: 1,
        borderColor: '#333333',
        alignItems: 'center',
        justifyContent: 'center',
    },

    headerTitle: {
        color: C.gold,
        fontSize: 19,
        fontWeight: '600',
        fontFamily: condensedFont,
    },

    // INTRODUCTION
    introSection: {
        paddingHorizontal: 16,
        paddingTop: 25,
        paddingBottom: 20,
        gap: 10,
    },

    mainHeading: {
        color: C.white,
        fontSize: 28,
        fontWeight: '800',
        fontFamily: condensedFont,
        lineHeight: 34,
    },

    description: {
        color: C.grey,
        fontSize: 14,
        lineHeight: 21,
    },

    // HERO CARD
    heroCard: {
        marginHorizontal: 16,
        borderWidth: 1,
        borderColor: C.gold,
        borderRadius: 16,
        overflow: 'hidden',
        backgroundColor: C.surface,
    },

    imageContainer: {
        width: '100%',
        aspectRatio: 1.8,
        maxHeight: 220,
        backgroundColor: C.surface,
        overflow: 'hidden',
    },

    heroImage: {
        width: '100%',
        height: '100%',
    },

    heroContent: {
        padding: 16,
        gap: 10,
    },

    heroTitle: {
        color: C.white,
        fontSize: 23,
        fontWeight: '700',
        fontFamily: condensedFont,
    },

    heroDescription: {
        color: C.grey,
        fontSize: 14,
        lineHeight: 21,
    },

    primaryButton: {
        minHeight: 50,
        backgroundColor: C.gold,
        borderRadius: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        marginTop: 5,
    },

    buttonText: {
        color: C.background,
        fontSize: 16,
        fontWeight: '700',
    },

    // QUICK ACCESS CARDS
    shortcutRow: {
        flexDirection: 'row',
        marginHorizontal: 16,
        marginTop: 20,
        gap: 12,
    },

    shortcutCard: {
        flex: 1,
        minHeight: 145,
        padding: 14,
        backgroundColor: C.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: C.border,
        justifyContent: 'space-between',
    },

    shortcutTitle: {
        color: C.white,
        fontSize: 16,
        fontWeight: '600',
        fontFamily: condensedFont,
        lineHeight: 21,
    },

    shortcutDescription: {
        color: C.grey,
        fontSize: 13,
    },

    // SECTIONS
    section: {
        marginHorizontal: 16,
        marginTop: 27,
    },

    sectionTitle: {
        color: C.white,
        fontSize: 18,
        fontWeight: '700',
        fontFamily: condensedFont,
        marginBottom: 13,
        lineHeight: 25,
    },

    // RECENT COMPARISON
    recentCard: {
        minHeight: 82,
        backgroundColor: C.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: C.border,
        padding: 15,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },

    recentText: {
        flex: 1,
        gap: 7,
    },

    recentTitle: {
        color: C.white,
        fontSize: 15,
        fontWeight: '600',
    },

    recentDescription: {
        color: C.grey,
        fontSize: 12,
        lineHeight: 18,
    },

    // DECISION TOOLS
    toolsCard: {
        backgroundColor: C.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: C.border,
        padding: 16,
    },

    toolsHeading: {
        color: C.white,
        fontSize: 17,
        fontWeight: '700',
        fontFamily: condensedFont,
        marginBottom: 20,
    },

    toolsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        rowGap: 20,
    },

    toolItem: {
        width: '50%',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingRight: 5,
    },

    toolText: {
        color: C.grey,
        fontSize: 13,
        flexShrink: 1,
    },

    // BOTTOM NAVIGATION
    bottomBar: {
        backgroundColor: C.navBackground,
        borderTopWidth: 1,
        borderTopColor: C.border,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        paddingTop: 9,
    },

    tab: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
        minHeight: 45,
    },

    activeTabText: {
        color: C.gold,
        fontSize: 11,
        fontWeight: '700',
    },

    inactiveTabText: {
        color: C.grey,
        fontSize: 11,
        fontWeight: '500',
    },
});
