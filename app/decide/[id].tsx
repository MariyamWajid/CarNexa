
import React, { useState } from 'react';
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  View,
  Pressable,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

import AppText from '../../src/components/common/AppText';
import AppCard from '../../src/components/common/AppCard';
import BackButton from '../../src/components/common/BackButton';
import BookmarkButton from '../../src/components/common/BookmarkButton';
import BottomNavigation from '../../src/components/layout/BottomNavigation';
import VehicleSpecCard from '../../src/features/decide/VehicleSpecCard';

import { catalogueVehicles } from '../../src/data/catalogueVehicles';
import { vehicleDetails } from '../../src/data/vehicleDetails';
import { colors } from '../../src/theme/colors';

export default function VehicleDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const vehicle = catalogueVehicles.find(
    item => item.id === id
  );

  const [isBookmarked, setIsBookmarked] = useState(false);
  const [showFeatures, setShowFeatures] = useState(false);

  if (!vehicle) {
    return (
      <View style={styles.notFound}>
        <BackButton fallbackRoute="/decide/catalogue" />
        <AppText size={18} weight="semibold">
          Vehicle not found
        </AppText>
      </View>
    );
  }

  // Vehicle-specific information
  const details = vehicleDetails[vehicle.id];

  // Dynamic vehicle specifications
  const specifications = [
    {
      icon: 'calendar-outline' as const,
      label: 'Model Year & Engine',
      value: `${vehicle.year} | ${details?.engine || 'Not available'}`,
    },
    {
      icon: 'car-outline' as const,
      label: 'Body Type & Seating',
      value: `${vehicle.body} | ${details?.seating || 'Not available'}`,
    },
    {
      icon: 'water-outline' as const,
      label: 'Fuel Type & Economy',
      value: `${vehicle.fuel} | ${details?.fuelEconomy || 'Not available'}`,
    },
    {
      icon: 'settings-outline' as const,
      label: 'Transmission',
      value: vehicle.transmission || 'Not available',
    },
  ];

  const overview = `${vehicle.name} is a ${vehicle.year} model ${vehicle.body.toLowerCase()} featuring ${vehicle.fuel.toLowerCase()} fuel and ${vehicle.transmission.toLowerCase()} transmission. Its estimated catalogue price is Rs. ${vehicle.price.toLocaleString('en-PK')}.`;

  const handleCompare = () => {
    Alert.alert(
      'Compare Vehicle',
      'Vehicle comparison will be available through the Compare feature.'
    );
  };

  const handleSuitability = () => {
    Alert.alert(
      'Check Suitability',
      'Vehicle suitability assessment will be available through the recommendation flow.'
    );
  };

  return (
    <View style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <BackButton fallbackRoute="/decide/catalogue" />
          <AppText size={20} weight="bold">
            Vehicle Details
          </AppText>
        </View>

        {/* Vehicle Image */}
        <View style={styles.heroContainer}>
          <Image
            source={vehicle.image}
            style={styles.vehicleImage}
            resizeMode="contain"
          />
        </View>

        {/* Vehicle Name and Bookmark */}
        <View style={styles.vehicleTitleRow}>
          <View style={styles.vehicleNameContainer}>
            <AppText size={21} weight="bold">
              {vehicle.name}
            </AppText>
            <AppText color={colors.secondary} size={13}>
              {vehicle.year} Model
            </AppText>
          </View>

          <BookmarkButton
            isBookmarked={isBookmarked}
            onPress={() => setIsBookmarked(previous => !previous)}
          />
        </View>


{/* Price & Data Source Card */}
<AppCard style={styles.priceCard}>
  <View style={styles.priceCardContent}>
    {/* Left Side */}
    <View style={styles.priceInfo}>
      <AppText
        color="#DEAC29"
        size={25}
        weight="bold"
        style={styles.priceValue}
      >
        Rs. {vehicle.price.toLocaleString('en-PK')}
      </AppText>

      <AppText
        color={colors.secondary}
        size={11}
        style={styles.priceMetadata}
      >
        Source: {details?.priceSource || 'Not available'} •
        {'\n'}
        Effective: {details?.priceEffectiveDate || 'Not available'} •
        {'\n'}
        Last Updated: {details?.priceLastUpdated || 'Not available'}
      </AppText>
    </View>

    {/* Right Side: Estimated Badge */}
    <View style={styles.estimatedBadge}>
      <AppText color="#DEAC29" size={11} weight="bold">
        Estimated
      </AppText>
    </View>
  </View>
</AppCard>


        {/* Vehicle Specifications */}
        <View style={styles.section}>
          <AppText size={19} weight="bold">
            Vehicle Specifications
          </AppText>

          <View style={styles.specificationsGrid}>
            {specifications.map((specification, index) => (
              <VehicleSpecCard
                key={index}
                icon={specification.icon}
                label={specification.label}
                value={specification.value}
              />
            ))}
          </View>
        </View>

        {/* Overview */}
        <View style={styles.section}>
          <AppCard style={styles.overviewCard}>
            <AppText size={18} weight="bold">
              Overview
            </AppText>

            <AppText
              color={colors.secondary}
              size={13}
              style={styles.overviewDescription}
            >
              {overview}
            </AppText>

            {/* Expandable Features and Maintenance */}
            <Pressable
              style={styles.featuresRow}
              onPress={() => setShowFeatures(previous => !previous)}
            >
              <MaterialCommunityIcons
                name="tools"
                size={21}
                color="#DEAC29"
              />

              <AppText
                size={13}
                weight="semibold"
                style={styles.featuresText}
              >
                Features and maintenance info
              </AppText>

              <Ionicons
                name={showFeatures ? 'chevron-up' : 'chevron-forward'}
                size={19}
                color={colors.secondary}
              />
            </Pressable>

            {showFeatures && (
              <View style={styles.featuresContent}>
                <AppText color={colors.secondary} size={13}>
                  {details?.featuresMaintenance || 'Not available'}
                </AppText>
              </View>
            )}
          </AppCard>
        </View>


{/* Bottom Action Buttons */}
<View style={styles.actionRow}>
  <Pressable
    style={styles.compareButton}
    onPress={handleCompare}
    accessibilityRole="button"
  >
    <AppText
      color="#141414"
      size={13}
      weight="semibold"
    >
      Compare Vehicle
    </AppText>
  </Pressable>

  <Pressable
    style={styles.suitabilityButton}
    onPress={handleSuitability}
    accessibilityRole="button"
  >
    <AppText
      color="#F5F5F5"
      size={13}
      weight="semibold"
  >
      Check Suitability
    </AppText>
  </Pressable>
</View>

      </ScrollView>

      <BottomNavigation activeTab="decide" />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },

  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 40,
    paddingBottom: 120,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 15,
  },

  heroContainer: {
    width: '100%',
    height: 205,
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginBottom: 16,
  },

  vehicleImage: {
    width: '100%',
    height: '100%',
  },

  vehicleTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },

  vehicleNameContainer: {
    flex: 1,
    paddingRight: 10,
    gap: 4,
  },

  priceCard: {
  backgroundColor: colors.surfaceHigh,
  marginBottom: 22,
  borderRadius: 14,
  borderWidth: 1,
  borderColor: colors.border,
  padding: 15,
},
priceCardContent: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 10,
},

  priceTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },

priceInfo: {
  flex: 1,
},

  estimatedBadge: {
  backgroundColor: '#302719',
  borderRadius: 8,
  paddingHorizontal: 11,
  paddingVertical: 7,
  alignSelf: 'center',
},

  priceDivider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 13,
  },

  priceValue: {
  fontVariant: ['tabular-nums'],
  marginBottom: 9,
},

priceMetadata: {
  lineHeight: 17,
},

  section: {
    marginBottom: 20,
  },

  specificationsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 13,
  },

  overviewCard: {
    backgroundColor: colors.surface,
  },

  overviewDescription: {
    lineHeight: 20,
    marginTop: 9,
    marginBottom: 16,
  },

  featuresRow: {
    minHeight: 49,
    backgroundColor: colors.surfaceHigh,
    borderRadius: 10,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  featuresText: {
    flex: 1,
  },

  featuresContent: {
    paddingTop: 13,
    paddingHorizontal: 4,
  },

  actionRow: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 10,
  width: '100%',
  marginTop: 12,
  marginBottom: 10,
},

  compareButton: {
  flex: 1,
  minHeight: 48,
  backgroundColor: '#B8860B',
  borderRadius: 11,
  alignItems: 'center',
  justifyContent: 'center',
  paddingHorizontal: 10,
},

suitabilityButton: {
  flex: 1,
  minHeight: 48,
  backgroundColor: '#222221',
  borderWidth: 1,
  borderColor: '#343432',
  borderRadius: 11,
  alignItems: 'center',
  justifyContent: 'center',
  paddingHorizontal: 10,
},

  notFound: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 18,
    paddingTop: 16,
    gap: 20,
  },
});
