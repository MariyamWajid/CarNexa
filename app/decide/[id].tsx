
import React, { useState } from 'react';
import {
    View,
    Text,
    Image,
    ScrollView,
    Pressable,
    StyleSheet,
    Alert,
    StatusBar,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import BackButton from '../../src/components/common/BackButton';
import BottomNavigation from '../../src/components/layout/BottomNavigation';
import { catalogueVehicles } from '../../src/data/catalogueVehicles';

export default function VehicleDetailsScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();

    const [isBookmarked, setIsBookmarked] = useState(false);

    const vehicle = catalogueVehicles.find(
        (item) => item.id === id
    );

    // Handle an invalid vehicle ID
    if (!vehicle) {
        return (
            <View style={styles.notFoundContainer}>
                <StatusBar barStyle="light-content" />
                <BackButton fallbackRoute="/decide/catalogue" />

                <Text style={styles.notFoundText}>
                    Vehicle details not found.
                </Text>
            </View>
        );
    }

    const formattedPrice = `Rs. ${vehicle.price.toLocaleString('en-PK')}`;

    const specifications = [
        {
            icon: 'calendar-outline' as const,
            label: 'Model Year',
            value: String(vehicle.year),
        },
        {
            icon: 'car-outline' as const,
            label: 'Body Type',
            value: vehicle.body,
        },
        {
            icon: 'water-outline' as const,
            label: 'Fuel Type',
            value: vehicle.fuel,
        },
        {
            icon: 'settings-outline' as const,
            label: 'Transmission',
            value: vehicle.transmission,
        },
    ];

    const handleCompare = () => {
        Alert.alert(
            'Compare Vehicle',
            'Vehicle comparison will be available when the comparison feature is connected.'
        );
    };

    const handleSuitability = () => {
        Alert.alert(
            'Check Suitability',
            'Vehicle suitability will be available when the recommendation feature is connected.'
        );
    };

    return (
        <View style={styles.screen}>
            <StatusBar barStyle="light-content" />
            {/* Header */}
            <View style={styles.header}>
                <BackButton fallbackRoute="/decide/catalogue" />
                <Text style={styles.headerTitle}>
                    Vehicle Details
                </Text>

                <View style={styles.headerSpacer} />
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Vehicle Image */}
                <View style={styles.imageContainer}>
                    <Image
                        source={vehicle.image}
                        style={styles.vehicleImage}
                        resizeMode="contain"
                    />
                </View>

                {/* Vehicle Name */}
                <View style={styles.vehicleHeading}>
                    <View style={styles.vehicleTitleContainer}>
                        <Text style={styles.vehicleName}>
                            {vehicle.name}
                        </Text>

                        <Text style={styles.vehicleSubtitle}>
                            {vehicle.year} Model  •  {vehicle.body}
                        </Text>
                    </View>

                    <Pressable
                        style={styles.bookmarkButton}
                        onPress={() => setIsBookmarked(!isBookmarked)}
                        accessibilityRole="button"
                        accessibilityLabel={
                            isBookmarked ? 'Remove bookmark' : 'Bookmark vehicle'
                        }
                    >
                        <Ionicons
                            name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
                            size={23}
                            color="#DEAC29"
                        />
                    </Pressable>
                </View>

                {/* Price Card */}
                <View style={styles.priceCard}>
                    <View>
                        <Text style={styles.priceLabel}>
                            Estimated Price
                        </Text>

                        <Text style={styles.priceValue}>
                            {formattedPrice}
                        </Text>
                    </View>

                    <View style={styles.estimatedBadge}>
                        <Text style={styles.estimatedText}>
                            Estimated
                        </Text>
                    </View>
                </View>

                {/* Specifications */}
                <Text style={styles.sectionTitle}>
                    Vehicle Specifications
                </Text>

                <View style={styles.specificationsGrid}>
                    {specifications.map((specification) => (
                        <View
                            key={specification.label}
                            style={styles.specificationCard}
                        >
                            <View style={styles.specificationIcon}>
                                <Ionicons
                                    name={specification.icon}
                                    size={21}
                                    color="#DEAC29"
                                />
                            </View>

                            <Text style={styles.specificationLabel}>
                                {specification.label}
                            </Text>

                            <Text style={styles.specificationValue}>
                                {specification.value}
                            </Text>
                        </View>
                    ))}
                </View>

                {/* Overview */}
                <View style={styles.overviewCard}>
                    <Text style={styles.sectionTitle}>
                        Overview
                    </Text>

                    <Text style={styles.overviewText}>
                        {vehicle.name} is a {vehicle.year} model
                        {' '}{vehicle.body.toLowerCase()} featuring
                        {' '}{vehicle.fuel.toLowerCase()} fuel and
                        {' '}{vehicle.transmission.toLowerCase()} transmission.
                        Its estimated catalogue price is {formattedPrice}.
                    </Text>
                </View>

                {/* Optional Vehicle Note */}
                {vehicle.note ? (
                    <View style={styles.noteCard}>
                        <Ionicons
                            name="information-circle-outline"
                            size={21}
                            color="#DEAC29"
                        />

                        <View style={styles.noteContent}>
                            <Text style={styles.noteTitle}>
                                Additional Information
                            </Text>

                            <Text style={styles.noteText}>
                                {vehicle.note}
                            </Text>
                        </View>
                    </View>
                ) : null}

                {/* Action Buttons */}
                <View style={styles.actionButtons}>
                    <Pressable
                        style={styles.compareButton}
                        onPress={handleCompare}
                    >
                        <Ionicons
                            name="git-compare-outline"
                            size={19}
                            color="#060606"
                        />

                        <Text style={styles.compareButtonText}>
                            Compare Vehicle
                        </Text>
                    </Pressable>

                    <Pressable
                        style={styles.suitabilityButton}
                        onPress={handleSuitability}
                    >
                        <Text style={styles.suitabilityButtonText}>
                            Check Suitability
                        </Text>

                        <Ionicons
                            name="arrow-forward"
                            size={18}
                            color="#F5F5F5"
                        />
                    </Pressable>
                </View>

            </ScrollView>

            {/* Bottom Navigation */}
            <BottomNavigation activeTab="decide" />
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#060606',
    },

    header: {
        height: 62,
        paddingHorizontal: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#060606',
    },

    headerTitle: {
        color: '#F5F5F5',
        fontSize: 18,
        fontWeight: '600',
    },

    headerSpacer: {
        width: 40,
    },

    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 125,
    },

    imageContainer: {
        width: '100%',
        height: 215,
        borderRadius: 18,
        backgroundColor: '#121212',
        borderWidth: 1,
        borderColor: '#303030',
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
    },

    vehicleImage: {
        width: '100%',
        height: '100%',
    },

    vehicleHeading: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 20,
        marginBottom: 18,
    },

    vehicleTitleContainer: {
        flex: 1,
        paddingRight: 10,
    },

    vehicleName: {
        color: '#F5F5F5',
        fontSize: 20,
        fontWeight: '700',
    },

    vehicleSubtitle: {
        color: '#A6A6A6',
        fontSize: 13,
        marginTop: 7,
    },

    bookmarkButton: {
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: '#1A1A1A',
        borderWidth: 1,
        borderColor: '#303030',
        alignItems: 'center',
        justifyContent: 'center',
    },

    priceCard: {
        backgroundColor: '#171717',
        borderRadius: 14,
        borderWidth: 1,
        borderColor: '#303030',
        padding: 17,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 25,
    },

    priceLabel: {
        color: '#A6A6A6',
        fontSize: 13,
    },

    priceValue: {
        color: '#DEAC29',
        fontSize: 21,
        fontWeight: '700',
        marginTop: 7,
    },

    estimatedBadge: {
        backgroundColor: '#332A16',
        paddingHorizontal: 11,
        paddingVertical: 7,
        borderRadius: 20,
    },

    estimatedText: {
        color: '#DEAC29',
        fontSize: 11,
        fontWeight: '600',
    },

    sectionTitle: {
        color: '#F5F5F5',
        fontSize: 17,
        fontWeight: '700',
        marginBottom: 14,
    },

    specificationsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: 25,
    },

    specificationCard: {
        width: '48%',
        minHeight: 115,
        backgroundColor: '#121212',
        borderRadius: 13,
        borderWidth: 1,
        borderColor: '#303030',
        padding: 13,
        marginBottom: 12,
        justifyContent: 'center',
    },

    specificationIcon: {
        width: 35,
        height: 35,
        borderRadius: 10,
        backgroundColor: '#252015',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 9,
    },

    specificationLabel: {
        color: '#A6A6A6',
        fontSize: 12,
    },

    specificationValue: {
        color: '#F5F5F5',
        fontSize: 15,
        fontWeight: '600',
        marginTop: 5,
    },

    overviewCard: {
        backgroundColor: '#121212',
        borderRadius: 14,
        borderWidth: 1,
        borderColor: '#303030',
        padding: 16,
        marginBottom: 15,
    },

    overviewText: {
        color: '#A6A6A6',
        fontSize: 13,
        lineHeight: 21,
    },

    noteCard: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        backgroundColor: '#171717',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#44391F',
        padding: 14,
        marginBottom: 20,
    },

    noteContent: {
        flex: 1,
        marginLeft: 10,
    },

    noteTitle: {
        color: '#F5F5F5',
        fontSize: 13,
        fontWeight: '600',
    },

    noteText: {
        color: '#A6A6A6',
        fontSize: 12,
        marginTop: 5,
    },

    actionButtons: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginTop: 8,
    },

    compareButton: {
        flex: 1,
        minHeight: 48,
        borderRadius: 10,
        backgroundColor: '#DEAC29',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        paddingHorizontal: 8,
    },

    compareButtonText: {
        color: '#060606',
        fontSize: 12,
        fontWeight: '700',
    },

    suitabilityButton: {
        flex: 1,
        minHeight: 48,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#555555',
        backgroundColor: '#171717',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 5,
        paddingHorizontal: 7,
    },

    suitabilityButtonText: {
        color: '#F5F5F5',
        fontSize: 12,
        fontWeight: '600',
    },

    notFoundContainer: {
        flex: 1,
        backgroundColor: '#060606',
        padding: 20,
        justifyContent: 'center',
    },

    notFoundText: {
        color: '#F5F5F5',
        fontSize: 16,
        marginTop: 20,
    },
});
