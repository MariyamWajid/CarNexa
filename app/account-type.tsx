
import React, { useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    StatusBar,
    Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import BackButton from '../src/components/common/BackButton';
import { colors } from '../src/theme/colors';

type AccountType = 'customer' | 'business';

type Capability =
    | 'Seller / Dealer'
    | 'Rental Provider'
    | 'Special Services Provider';

const capabilities: {
    title: Capability;
    description: string;
    icon: keyof typeof MaterialCommunityIcons.glyphMap;
}[] = [
        {
            title: 'Seller / Dealer',
            description:
                'Publish used-car listings, receive purchase inquiries and respond to potential buyers.',
            icon: 'car',
        },
        {
            title: 'Rental Provider',
            description:
                'Publish rental vehicle listings, receive rental inquiries and respond with availability, prices and rental conditions.',
            icon: 'key-variant',
        },
        {
            title: 'Special Services Provider',
            description:
                'Offer automotive services, receive customer inquiries and respond with service details and quotations.',
            icon: 'wrench',
        },
    ];

export default function AccountTypeScreen() {
    const [accountType, setAccountType] = useState<AccountType | null>(null);
    const [selectedCapabilities, setSelectedCapabilities] = useState<Capability[]>([]);
    const [error, setError] = useState('');

    const isContinueDisabled =
        !accountType ||
        (accountType === 'business' && selectedCapabilities.length === 0);

    const selectAccount = (type: AccountType) => {
        setAccountType(type);
        setError('');

        if (type === 'customer') {
            setSelectedCapabilities([]);
        }
    };

    const toggleCapability = (capability: Capability) => {
        setError('');

        if (selectedCapabilities.includes(capability)) {
            setSelectedCapabilities(
                selectedCapabilities.filter(item => item !== capability),
            );
        } else {
            setSelectedCapabilities([...selectedCapabilities, capability]);
        }
    };

    const handleContinue = () => {
        if (!accountType) {
            setError('Please select an account type to continue.');
            return;
        }

        if (accountType === 'business' && selectedCapabilities.length === 0) {
            setError('Please select at least one business capability.');
            return;
        }

        Alert.alert(
            'Selection Complete',
            accountType === 'customer'
                ? 'You selected Customer account.'
                : `You selected Business account.\n\nCapabilities:\n${selectedCapabilities.join('\n')}`,
        );
    };

    const handleLogin = () => {
        Alert.alert('Login', 'Login screen will be connected here.');
    };

    return (
        <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
            <StatusBar barStyle="light-content" />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Header */}
                <View style={styles.header}>
                    <BackButton fallbackRoute="/guest-landing" />
                    <Text style={styles.logo}>CarNexa</Text>
                </View>

                {/* Introduction */}
                <View style={styles.intro}>
                    <Text style={styles.welcome}>Welcome to CarNexa</Text>

                    <Text style={styles.heading}>
                        How would you like to join?
                    </Text>

                    <Text style={styles.description}>
                        Choose the account type that best describes how you want to use
                        CarNexa.
                    </Text>
                </View>

                {/* Validation */}
                {error !== '' && (
                    <View style={styles.errorBox}>
                        <MaterialCommunityIcons
                            name="alert-circle-outline"
                            size={20}
                            color={colors.error}
                        />
                        <Text style={styles.errorText}>{error}</Text>
                    </View>
                )}

                {/* Customer Card */}
                <TouchableOpacity
                    activeOpacity={0.85}
                    onPress={() => selectAccount('customer')}
                    style={[
                        styles.accountCard,
                        accountType === 'customer' && styles.selectedCard,
                    ]}
                >
                    <View style={styles.accountHeader}>
                        <View style={styles.iconBox}>
                            <MaterialCommunityIcons
                                name="account-outline"
                                size={26}
                                color={colors.primary}
                            />
                        </View>

                        <Text style={styles.cardTitle}>
                            Continue as Customer
                        </Text>

                        <MaterialCommunityIcons
                            name={
                                accountType === 'customer'
                                    ? 'check-circle'
                                    : 'radiobox-blank'
                            }
                            size={23}
                            color={
                                accountType === 'customer'
                                    ? colors.primary
                                    : colors.secondary
                            }
                        />
                    </View>

                    <Text style={styles.cardDescription}>
                        Discover vehicles, compare your options, explore rentals,
                        connect with automotive service providers and manage your
                        vehicle ownership.
                    </Text>

                    <View style={styles.chipsContainer}>
                        {[
                            'Vehicle Recommendations',
                            'Buy & Rent',
                            'Family Decisions',
                            'My Garage',
                        ].map(item => (
                            <View key={item} style={styles.chip}>
                                <Text style={styles.chipText}>{item}</Text>
                            </View>
                        ))}
                    </View>
                </TouchableOpacity>

                {/* Business Card */}
                <TouchableOpacity
                    activeOpacity={0.85}
                    onPress={() => selectAccount('business')}
                    style={[
                        styles.accountCard,
                        accountType === 'business' && styles.selectedCard,
                    ]}
                >
                    <View style={styles.accountHeader}>
                        <View style={styles.iconBox}>
                            <MaterialCommunityIcons
                                name="briefcase-outline"
                                size={26}
                                color={colors.primary}
                            />
                        </View>

                        <Text style={styles.cardTitle}>
                            Continue as Business
                        </Text>

                        <MaterialCommunityIcons
                            name={
                                accountType === 'business'
                                    ? 'check-circle'
                                    : 'radiobox-blank'
                            }
                            size={23}
                            color={
                                accountType === 'business'
                                    ? colors.primary
                                    : colors.secondary
                            }
                        />
                    </View>

                    <Text style={styles.cardDescription}>
                        Register your automotive business to publish eligible
                        listings, receive customer inquiries and manage your
                        business activities.
                    </Text>
                </TouchableOpacity>

                {/* Business Capabilities */}
                {accountType === 'business' && (
                    <View style={styles.capabilitiesSection}>
                        <Text style={styles.sectionTitle}>
                            Select Business Capabilities
                        </Text>

                        <Text style={styles.sectionDescription}>
                            Select one or more capabilities. Each capability is reviewed
                            and approved separately by CarNexa Admin.
                        </Text>

                        {capabilities.map(item => {
                            const selected = selectedCapabilities.includes(item.title);

                            return (
                                <TouchableOpacity
                                    key={item.title}
                                    activeOpacity={0.85}
                                    onPress={() => toggleCapability(item.title)}
                                    style={[
                                        styles.capabilityCard,
                                        selected && styles.selectedCard,
                                    ]}
                                >
                                    <View style={styles.capabilityContent}>
                                        <View style={styles.iconBox}>
                                            <MaterialCommunityIcons
                                                name={item.icon}
                                                size={25}
                                                color={colors.primary}
                                            />
                                        </View>

                                        <View style={styles.capabilityText}>
                                            <Text style={styles.capabilityTitle}>
                                                {item.title}
                                            </Text>

                                            <Text style={styles.cardDescription}>
                                                {item.description}
                                            </Text>
                                        </View>

                                        <MaterialCommunityIcons
                                            name={
                                                selected
                                                    ? 'checkbox-marked'
                                                    : 'checkbox-blank-outline'
                                            }
                                            size={23}
                                            color={
                                                selected
                                                    ? colors.primary
                                                    : colors.secondary
                                            }
                                        />
                                    </View>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                )}

                {/* Continue Button */}
                <TouchableOpacity
                    activeOpacity={0.85}
                    disabled={isContinueDisabled}
                    onPress={handleContinue}
                    style={[
                        styles.continueButton,
                        isContinueDisabled && styles.disabledButton,
                    ]}
                >
                    <Text
                        style={[
                            styles.continueText,
                            isContinueDisabled && styles.disabledText,
                        ]}
                    >
                        Continue
                    </Text>

                    <MaterialCommunityIcons
                        name="arrow-right"
                        size={20}
                        color={
                            isContinueDisabled
                                ? colors.secondary
                                : colors.background
                        }
                    />
                </TouchableOpacity>

                {/* Login */}
                <View style={styles.loginContainer}>
                    <Text style={styles.loginText}>
                        Already have an account?{' '}
                    </Text>

                    <TouchableOpacity onPress={handleLogin}>
                        <Text style={styles.loginLink}>Login</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 20,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        marginBottom: 26,
    },
    logo: {
        color: colors.white,
        fontSize: 21,
        fontWeight: '700',
    },
    intro: {
        marginBottom: 22,
    },
    welcome: {
        color: colors.primary,
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 9,
    },
    heading: {
        color: colors.white,
        fontSize: 25,
        fontWeight: '700',
        marginBottom: 9,
    },
    description: {
        color: colors.secondary,
        fontSize: 14,
        lineHeight: 21,
    },
    errorBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.error,
        borderRadius: 10,
        padding: 12,
        gap: 9,
        marginBottom: 16,
    },
    errorText: {
        color: colors.error,
        fontSize: 13,
        flex: 1,
    },
    accountCard: {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 14,
        padding: 15,
        marginBottom: 15,
    },
    selectedCard: {
        borderColor: colors.primary,
        borderWidth: 1.5,
    },
    accountHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    iconBox: {
        width: 43,
        height: 43,
        borderRadius: 10,
        backgroundColor: colors.surfaceHigh,
        alignItems: 'center',
        justifyContent: 'center',
    },
    cardTitle: {
        color: colors.white,
        fontSize: 16,
        fontWeight: '700',
        flex: 1,
    },
    cardDescription: {
        color: colors.secondary,
        fontSize: 13,
        lineHeight: 20,
        marginTop: 12,
    },
    chipsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginTop: 15,
    },
    chip: {
        backgroundColor: colors.surfaceHigh,
        borderRadius: 20,
        paddingHorizontal: 11,
        paddingVertical: 7,
    },
    chipText: {
        color: colors.secondary,
        fontSize: 11,
    },
    capabilitiesSection: {
        marginTop: 10,
        marginBottom: 8,
    },
    sectionTitle: {
        color: colors.white,
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 8,
    },
    sectionDescription: {
        color: colors.secondary,
        fontSize: 13,
        lineHeight: 20,
        marginBottom: 15,
    },
    capabilityCard: {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 12,
        padding: 14,
        marginBottom: 12,
    },
    capabilityContent: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 11,
    },
    capabilityText: {
        flex: 1,
    },
    capabilityTitle: {
        color: colors.white,
        fontSize: 15,
        fontWeight: '700',
        marginBottom: 6,
    },
    continueButton: {
        height: 52,
        backgroundColor: colors.primary,
        borderRadius: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 9,
        marginTop: 12,
    },
    disabledButton: {
        backgroundColor: colors.surfaceHigh,
        borderWidth: 1,
        borderColor: colors.border,
    },
    continueText: {
        color: colors.background,
        fontSize: 16,
        fontWeight: '700',
    },
    disabledText: {
        color: colors.secondary,
    },
    loginContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 19,
    },
    loginText: {
        color: colors.secondary,
        fontSize: 13,
    },
    loginLink: {
        color: colors.primary,
        fontSize: 13,
        fontWeight: '700',
    },
});
