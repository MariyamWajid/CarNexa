
// import React, { useMemo, useState } from 'react';
// import { useRouter } from 'expo-router';
// import {
//   Alert,
//   Image,
//   Modal,
//   Pressable,
//   ScrollView,
//   StatusBar,
//   StyleSheet,
//   Text,
//   TextInput,
//   View,
// } from 'react-native';

// import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

// import BackButton from '../../src/components/common/BackButton';
// import BottomNavigation from '../../src/components/layout/BottomNavigation';

// import { catalogueVehicles } from '../../src/data/catalogueVehicles';
// import type { CatalogueVehicle } from '../../src/data/catalogueVehicles';

// const C = {
//   background: '#060606',
//   surface: '#121212',
//   card: '#121212',
//   gold: '#B8860B',
//   white: '#F5F5F5',
//   secondary: '#A6A6A6',
//   border: '#2A2A2A',
//   green: '#55C58B',
//   amber: '#D6A34A',
//   icon: '#D1D5DB',
// };

// type FilterType = 'body' | 'fuel' | 'transmission';

// const filterOptions: Record<FilterType, string[]> = {
//   body: ['All Bodies', 'Sedan', 'Hatchback', 'SUV'],
//   fuel: ['All Fuels', 'Petrol', 'Hybrid'],
//   transmission: ['All Trans.', 'Automatic', 'Manual'],
// };

// const initialFilters = {
//   body: 'All Bodies',
//   fuel: 'All Fuels',
//   transmission: 'All Trans.',
// };

// function formatPrice(price: number) {
//   return `Rs. ${price.toLocaleString('en-PK')}`;
// }

// export default function VehicleCatalogueScreen() {
//   const router = useRouter();
//   const insets = useSafeAreaInsets();

//   const [search, setSearch] = useState('');
//   const [filters, setFilters] = useState(initialFilters);
//   const [activeFilter, setActiveFilter] = useState<FilterType | null>(null);
//   const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);

//   const filteredVehicles = useMemo(() => {
//     const query = search.trim().toLowerCase();

//     return catalogueVehicles.filter((vehicle) => {
//       const matchesSearch =
//         query.length === 0 ||
//         vehicle.name.toLowerCase().includes(query) ||
//         vehicle.body.toLowerCase().includes(query) ||
//         vehicle.fuel.toLowerCase().includes(query);

//       const matchesBody =
//         filters.body === 'All Bodies' ||
//         vehicle.body === filters.body;

//       const matchesFuel =
//         filters.fuel === 'All Fuels' ||
//         vehicle.fuel === filters.fuel;

//       const matchesTransmission =
//         filters.transmission === 'All Trans.' ||
//         vehicle.transmission === filters.transmission;

//       return (
//         matchesSearch &&
//         matchesBody &&
//         matchesFuel &&
//         matchesTransmission
//       );
//     });
//   }, [search, filters]);

//   const toggleBookmark = (id: string) => {
//     setBookmarkedIds((previous) =>
//       previous.includes(id)
//         ? previous.filter((item) => item !== id)
//         : [...previous, id]
//     );
//   };

//   const selectFilter = (value: string) => {
//     if (!activeFilter) return;

//     setFilters((previous) => ({
//       ...previous,
//       [activeFilter]: value,
//     }));

//     setActiveFilter(null);
//   };

//   const clearFilters = () => {
//     setFilters(initialFilters);
//     setSearch('');
//   };

//   const handleViewDetails = (vehicle: CatalogueVehicle) => {
//     router.push(`/decide/${vehicle.id}`);
//   };

//   const renderVehicle = (vehicle: CatalogueVehicle) => {
//     const isBookmarked = bookmarkedIds.includes(vehicle.id);

//     return (
//       <View key={vehicle.id} style={styles.vehicleCard}>
//         <View style={styles.imageContainer}>
//           <Image
//             source={vehicle.image}
//             style={styles.vehicleImage}
//             resizeMode="cover"
//           />
//         </View>

//         <View style={styles.vehicleInfo}>
//           <View style={styles.vehicleHeadingRow}>
//             <View style={styles.vehicleHeadingContent}>
//               <Text style={styles.vehicleName}>
//                 {vehicle.name}
//               </Text>

//               <Text style={styles.vehicleSpecs}>
//                 {vehicle.year} • {vehicle.body} • {vehicle.fuel} • {vehicle.transmission}
//               </Text>
//             </View>

//             <Pressable
//               style={styles.bookmarkButton}
//               onPress={() => toggleBookmark(vehicle.id)}
//               accessibilityRole="button"
//               accessibilityLabel={
//                 isBookmarked ? 'Remove bookmark' : 'Bookmark vehicle'
//               }
//             >
//               <View
//                 style={[
//                   styles.bookmarkGlyph,
//                   isBookmarked && styles.bookmarkedGlyph,
//                 ]}
//               >
//                 <View
//                   style={[
//                     styles.bookmarkNotchLeft,
//                     isBookmarked && styles.bookmarkedNotch,
//                   ]}
//                 />

//                 <View
//                   style={[
//                     styles.bookmarkNotchRight,
//                     isBookmarked && styles.bookmarkedNotch,
//                   ]}
//                 />
//               </View>
//             </Pressable>
//           </View>

//           {vehicle.note ? (
//             <Text style={styles.vehicleNote}>
//               {vehicle.note}
//             </Text>
//           ) : null}

//           <View style={styles.cardFooter}>
//             <View style={styles.priceContainer}>
//               <Text style={styles.vehiclePrice}>
//                 {formatPrice(vehicle.price)}
//               </Text>

//               <Text style={styles.priceLabel}>
//                 Indicative Ex-Factory
//               </Text>
//             </View>

//             <Pressable
//               style={styles.detailsButton}
//               onPress={() => handleViewDetails(vehicle)}
//               accessibilityRole="button"
//             >
//               <Text style={styles.detailsButtonText}>
//                 View Details
//               </Text>
//             </Pressable>
//           </View>
//         </View>
//       </View>
//     );
//   };

//   const activeOptions = activeFilter
//     ? filterOptions[activeFilter]
//     : [];

//   const activeFilterTitle =
//     activeFilter === 'body'
//       ? 'Select Body Type'
//       : activeFilter === 'fuel'
//         ? 'Select Fuel Type'
//         : 'Select Transmission';

//   return (
//     <SafeAreaView
//       style={styles.safeArea}
//       edges={['top', 'left', 'right']}
//     >
//       <StatusBar barStyle="light-content" />

//       {/* HEADER */}
//       <View style={styles.header}>
// <BackButton fallbackRoute="/decide/catalogue" />
//         <Text style={styles.headerTitle}>
//           Vehicle Catalogue
//         </Text>

//         <View style={styles.headerSpacer} />
//       </View>

//       {/* MAIN CONTENT */}
//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={[
//           styles.scrollContent,
//           { paddingBottom: 110 + insets.bottom },
//         ]}
//         keyboardShouldPersistTaps="handled"
//       >
//         {/* SEARCH */}
//         <View style={styles.searchContainer}>
//           <Text style={styles.searchIcon}>⌕</Text>

//           <TextInput
//             value={search}
//             onChangeText={setSearch}
//             placeholder="Search Toyota, Honda, Suzuki..."
//             placeholderTextColor={C.secondary}
//             style={styles.searchInput}
//             returnKeyType="search"
//           />

//           {search.length > 0 && (
//             <Pressable
//               onPress={() => setSearch('')}
//               accessibilityRole="button"
//               accessibilityLabel="Clear search"
//               hitSlop={8}
//             >
//               <Text style={styles.clearSearch}>×</Text>
//             </Pressable>
//           )}
//         </View>

//         {/* FILTERS */}
//         <View style={styles.filtersRow}>
//           <Pressable
//             style={styles.filterButton}
//             onPress={() => setActiveFilter('body')}
//           >
//             <Text style={styles.filterText}>
//               {filters.body}
//             </Text>
//             <Text style={styles.filterArrow}>⌄</Text>
//           </Pressable>

//           <Pressable
//             style={styles.filterButton}
//             onPress={() => setActiveFilter('fuel')}
//           >
//             <Text style={styles.filterText}>
//               {filters.fuel}
//             </Text>
//             <Text style={styles.filterArrow}>⌄</Text>
//           </Pressable>

//           <Pressable
//             style={styles.filterButton}
//             onPress={() => setActiveFilter('transmission')}
//           >
//             <Text style={styles.filterText}>
//               {filters.transmission}
//             </Text>
//             <Text style={styles.filterArrow}>⌄</Text>
//           </Pressable>
//         </View>

//         {/* DATASET INFORMATION */}
//         <View style={styles.datasetCard}>
//           <View style={styles.datasetTopRow}>
//             <View style={styles.datasetSource}>
//               <Text style={styles.datasetTitle}>
//                 Source: CarNexa Reference Dataset v1.2
//               </Text>

//               <Text style={styles.datasetSubtitle}>
//                 Verified Specs
//               </Text>
//             </View>

//             <View style={styles.verifiedBadge}>
//               <Text style={styles.verifiedText}>
//                 ✓ Verified
//               </Text>
//             </View>
//           </View>

//           <View style={styles.datasetDivider} />

//           <Text style={styles.datasetDescription}>
//             Effective: 01 Dec 2026 • Last Updated: 08 Dec 2026
//           </Text>

//           <Text style={styles.datasetDescription}>
//             Prices are Estimated Ex-Factory PKR (missing regional ratings marked Partial).
//           </Text>
//         </View>

//         {/* RESULTS HEADING */}
//         <View style={styles.resultsHeader}>
//           <View>
//             <Text style={styles.resultsTitle}>
//               Available Vehicles
//             </Text>

//             <Text style={styles.resultsSubtitle}>
//               {filteredVehicles.length} vehicles found
//             </Text>
//           </View>

//           <Pressable
//             onPress={clearFilters}
//             accessibilityRole="button"
//           >
//             <Text style={styles.clearFiltersText}>
//               Reset
//             </Text>
//           </Pressable>
//         </View>

//         {/* VEHICLE LIST */}
//         {filteredVehicles.length > 0 ? (
//           filteredVehicles.map(renderVehicle)
//         ) : (
//           <View style={styles.emptyState}>
//             <Text style={styles.emptyIcon}>⌕</Text>

//             <Text style={styles.emptyTitle}>
//               No vehicles found
//             </Text>

//             <Text style={styles.emptyDescription}>
//               Try changing your search or filters.
//             </Text>

//             <Pressable
//               style={styles.resetButton}
//               onPress={clearFilters}
//             >
//               <Text style={styles.resetButtonText}>
//                 Clear Search & Filters
//               </Text>
//             </Pressable>
//           </View>
//         )}
//       </ScrollView>

//       {/* BOTTOM NAVIGATION */}
//       <BottomNavigation activeTab="decide" />

//       {/* FILTER MODAL */}
//       <Modal
//         visible={activeFilter !== null}
//         transparent
//         animationType="fade"
//         onRequestClose={() => setActiveFilter(null)}
//       >
//         <Pressable
//           style={styles.modalOverlay}
//           onPress={() => setActiveFilter(null)}
//         >
//           <Pressable
//             style={styles.modalContent}
//             onPress={() => { }}
//           >
//             <View style={styles.modalHandle} />

//             <Text style={styles.modalTitle}>
//               {activeFilterTitle}
//             </Text>

//             {activeOptions.map((option) => {
//               const selected =
//                 activeFilter !== null &&
//                 filters[activeFilter] === option;

//               return (
//                 <Pressable
//                   key={option}
//                   style={styles.optionRow}
//                   onPress={() => selectFilter(option)}
//                 >
//                   <Text
//                     style={[
//                       styles.optionText,
//                       selected && styles.selectedOptionText,
//                     ]}
//                   >
//                     {option}
//                   </Text>

//                   {selected && (
//                     <Text style={styles.optionCheck}>
//                       ✓
//                     </Text>
//                   )}
//                 </Pressable>
//               );
//             })}

//             <Pressable
//               style={styles.modalCloseButton}
//               onPress={() => setActiveFilter(null)}
//             >
//               <Text style={styles.modalCloseText}>
//                 Close
//               </Text>
//             </Pressable>
//           </Pressable>
//         </Pressable>
//       </Modal>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   safeArea: {
//     flex: 1,
//     backgroundColor: C.background,
//   },

//   header: {
//     height: 58,
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 18,
//     borderBottomWidth: 1,
//     borderBottomColor: C.border,
//   },

//   headerTitle: {
//     color: C.white,
//     fontSize: 18,
//     fontWeight: '700',
//     marginLeft: 13,
//   },

//   headerSpacer: {
//     flex: 1,
//   },

//   scrollContent: {
//     paddingHorizontal: 16,
//     paddingTop: 17,
//     paddingBottom: 20,

//   },

//   searchContainer: {
//     height: 49,
//     backgroundColor: C.surface,
//     borderWidth: 1,
//     borderColor: C.border,
//     borderRadius: 12,
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 13,
//   },

//   searchIcon: {
//     fontSize: 25,
//     color: C.secondary,
//     marginRight: 9,
//   },

//   searchInput: {
//     flex: 1,
//     color: C.white,
//     fontSize: 13,
//     paddingVertical: 0,
//   },

//   clearSearch: {
//     color: C.secondary,
//     fontSize: 23,
//     paddingHorizontal: 5,
//   },

//   filtersRow: {
//     flexDirection: 'row',
//     gap: 8,
//     marginTop: 13,
//   },

//   filterButton: {
//     flex: 1,
//     minWidth: 0,
//     height: 39,
//     backgroundColor: C.surface,
//     borderWidth: 1,
//     borderColor: C.border,
//     borderRadius: 9,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingHorizontal: 5,
//   },

//   filterText: {
//     color: C.white,
//     fontSize: 11,
//     fontWeight: '600',
//     flexShrink: 1,
//   },

//   filterArrow: {
//     color: C.gold,
//     fontSize: 15,
//     marginLeft: 4,
//   },

//   datasetCard: {
//     backgroundColor: C.surface,
//     borderRadius: 12,
//     borderWidth: 1,
//     borderColor: C.border,
//     padding: 13,
//     marginTop: 16,
//   },

//   datasetTopRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },

//   datasetSource: {
//     flex: 1,
//     paddingRight: 8,
//   },

//   datasetTitle: {
//     color: C.gold,
//     fontSize: 12,
//     fontWeight: '700',
//   },

//   datasetSubtitle: {
//     color: C.green,
//     fontSize: 11,
//     fontWeight: '600',
//     marginTop: 5,
//   },

//   verifiedBadge: {
//     backgroundColor: '#173326',
//     paddingHorizontal: 8,
//     paddingVertical: 5,
//     borderRadius: 6,
//   },

//   verifiedText: {
//     color: C.green,
//     fontSize: 10,
//     fontWeight: '700',
//   },

//   datasetDivider: {
//     height: 1,
//     backgroundColor: C.border,
//     marginVertical: 10,
//   },

//   datasetDescription: {
//     color: C.secondary,
//     fontSize: 10,
//     lineHeight: 16,
//   },

//   resultsHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginTop: 21,
//     marginBottom: 12,
//   },

//   resultsTitle: {
//     color: C.white,
//     fontSize: 16,
//     fontWeight: '700',
//   },

//   resultsSubtitle: {
//     color: C.secondary,
//     fontSize: 11,
//     marginTop: 4,
//   },

//   clearFiltersText: {
//     color: C.gold,
//     fontSize: 12,
//     fontWeight: '600',
//   },

//   vehicleCard: {
//     backgroundColor: C.card,
//     borderRadius: 13,
//     borderWidth: 1,
//     borderColor: C.border,
//     overflow: 'hidden',
//     marginBottom: 15,
//   },

//   imageContainer: {
//     height: 170,
//     width: '100%',
//     backgroundColor: C.surface,
//   },

//   vehicleImage: {
//     width: '100%',
//     height: '100%',
//   },

//   vehicleInfo: {
//     padding: 13,
//   },

//   vehicleHeadingRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     gap: 10,
//   },

//   vehicleHeadingContent: {
//     flex: 1,
//     minWidth: 0,
//   },

//   vehicleName: {
//     color: C.white,
//     fontSize: 16,
//     fontWeight: '700',
//   },

//   vehicleSpecs: {
//     color: C.secondary,
//     fontSize: 12,
//     fontWeight: '400',
//     marginTop: 7,
//   },

//   bookmarkButton: {
//     width: 36,
//     height: 36,
//     borderRadius: 18,
//     backgroundColor: '#242424',
//     borderWidth: 1,
//     borderColor: '#303030',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   bookmarkGlyph: {
//     width: 13,
//     height: 17,
//     borderWidth: 1.5,
//     borderColor: C.icon,
//     borderBottomWidth: 0,
//     borderTopLeftRadius: 2,
//     borderTopRightRadius: 2,
//     alignItems: 'center',
//     justifyContent: 'flex-end',
//   },

//   bookmarkedGlyph: {
//     borderColor: C.gold,
//     backgroundColor: 'rgba(184,134,11,0.18)',
//   },

//   bookmarkNotchLeft: {
//     position: 'absolute',
//     bottom: -1,
//     left: -1,
//     width: 8,
//     height: 1.5,
//     backgroundColor: C.icon,
//     transform: [{ rotate: '42deg' }],
//   },

//   bookmarkNotchRight: {
//     position: 'absolute',
//     bottom: -1,
//     right: -1,
//     width: 8,
//     height: 1.5,
//     backgroundColor: C.icon,
//     transform: [{ rotate: '-42deg' }],
//   },

//   bookmarkedNotch: {
//     backgroundColor: C.gold,
//   },

//   vehicleNote: {
//     color: C.amber,
//     fontSize: 10,
//     fontWeight: '600',
//     marginTop: 9,
//   },

//   cardFooter: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginTop: 15,
//     gap: 8,
//   },

//   priceContainer: {
//     flex: 1,
//   },

//   vehiclePrice: {
//     color: C.gold,
//     fontSize: 16,
//     fontWeight: '800',
//   },

//   priceLabel: {
//     color: C.secondary,
//     fontSize: 10,
//     marginTop: 4,
//   },

//   detailsButton: {
//     backgroundColor: C.gold,
//     paddingHorizontal: 13,
//     paddingVertical: 11,
//     borderRadius: 8,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   detailsButtonText: {
//     color: C.background,
//     fontSize: 11,
//     fontWeight: '800',
//   },

//   emptyState: {
//     alignItems: 'center',
//     paddingVertical: 45,
//     paddingHorizontal: 20,
//   },

//   emptyIcon: {
//     color: C.secondary,
//     fontSize: 38,
//   },

//   emptyTitle: {
//     color: C.white,
//     fontSize: 16,
//     fontWeight: '700',
//     marginTop: 12,
//   },

//   emptyDescription: {
//     color: C.secondary,
//     fontSize: 12,
//     textAlign: 'center',
//     marginTop: 7,
//   },

//   resetButton: {
//     backgroundColor: C.gold,
//     borderRadius: 8,
//     paddingHorizontal: 16,
//     paddingVertical: 11,
//     marginTop: 17,
//   },

//   resetButtonText: {
//     color: C.background,
//     fontSize: 11,
//     fontWeight: '700',
//   },

//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.7)',
//     justifyContent: 'flex-end',
//   },

//   modalContent: {
//     backgroundColor: C.surface,
//     borderTopLeftRadius: 22,
//     borderTopRightRadius: 22,
//     paddingHorizontal: 20,
//     paddingTop: 12,
//     paddingBottom: 30,
//     borderWidth: 1,
//     borderColor: C.border,
//   },

//   modalHandle: {
//     width: 38,
//     height: 4,
//     borderRadius: 3,
//     backgroundColor: C.secondary,
//     alignSelf: 'center',
//     marginBottom: 20,
//   },

//   modalTitle: {
//     color: C.white,
//     fontSize: 17,
//     fontWeight: '700',
//     marginBottom: 12,
//   },

//   optionRow: {
//     minHeight: 48,
//     borderBottomWidth: 1,
//     borderBottomColor: C.border,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },

//   optionText: {
//     color: C.white,
//     fontSize: 13,
//   },

//   selectedOptionText: {
//     color: C.gold,
//     fontWeight: '700',
//   },

//   optionCheck: {
//     color: C.gold,
//     fontSize: 18,
//     fontWeight: '700',
//   },

//   modalCloseButton: {
//     height: 45,
//     borderRadius: 9,
//     backgroundColor: C.card,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginTop: 17,
//   },

//   modalCloseText: {
//     color: C.white,
//     fontSize: 13,
//     fontWeight: '700',
//   },
// });




import React, { useMemo, useState } from 'react';
import { useRouter } from 'expo-router';
import {
  Alert,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import BackButton from '../../src/components/common/BackButton';
import BookmarkButton from '../../src/components/common/BookmarkButton';
import BottomNavigation from '../../src/components/layout/BottomNavigation';

import { catalogueVehicles } from '../../src/data/catalogueVehicles';
import type { CatalogueVehicle } from '../../src/data/catalogueVehicles';

const C = {
  background: '#060606',
  surface: '#121212',
  card: '#121212',
  gold: '#B8860B',
  white: '#F5F5F5',
  secondary: '#A6A6A6',
  border: '#2A2A2A',
  green: '#55C58B',
  amber: '#D6A34A',
};

type FilterType = 'body' | 'fuel' | 'transmission';

const filterOptions: Record<FilterType, string[]> = {
  body: ['All Bodies', 'Sedan', 'Hatchback', 'SUV'],
  fuel: ['All Fuels', 'Petrol', 'Hybrid'],
  transmission: ['All Trans.', 'Automatic', 'Manual'],
};

const initialFilters = {
  body: 'All Bodies',
  fuel: 'All Fuels',
  transmission: 'All Trans.',
};

function formatPrice(price: number) {
  return `Rs. ${price.toLocaleString('en-PK')}`;
}

export default function VehicleCatalogueScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState(initialFilters);
  const [activeFilter, setActiveFilter] = useState<FilterType | null>(null);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);

  const filteredVehicles = useMemo(() => {
    const query = search.trim().toLowerCase();

    return catalogueVehicles.filter((vehicle) => {
      const matchesSearch =
        query.length === 0 ||
        vehicle.name.toLowerCase().includes(query) ||
        vehicle.body.toLowerCase().includes(query) ||
        vehicle.fuel.toLowerCase().includes(query);

      const matchesBody =
        filters.body === 'All Bodies' ||
        vehicle.body === filters.body;

      const matchesFuel =
        filters.fuel === 'All Fuels' ||
        vehicle.fuel === filters.fuel;

      const matchesTransmission =
        filters.transmission === 'All Trans.' ||
        vehicle.transmission === filters.transmission;

      return (
        matchesSearch &&
        matchesBody &&
        matchesFuel &&
        matchesTransmission
      );
    });
  }, [search, filters]);

  const toggleBookmark = (id: string) => {
    setBookmarkedIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const selectFilter = (value: string) => {
    if (!activeFilter) return;

    setFilters((previous) => ({
      ...previous,
      [activeFilter]: value,
    }));

    setActiveFilter(null);
  };

  const clearFilters = () => {
    setFilters(initialFilters);
    setSearch('');
  };

  const handleViewDetails = (vehicle: CatalogueVehicle) => {
    router.push(`/decide/${vehicle.id}`);
  };

  const renderVehicle = (vehicle: CatalogueVehicle) => {
    const isBookmarked = bookmarkedIds.includes(vehicle.id);

    return (
      <View key={vehicle.id} style={styles.vehicleCard}>
        <View style={styles.imageContainer}>
          <Image
            source={vehicle.image}
            style={styles.vehicleImage}
            resizeMode="cover"
          />
        </View>

        <View style={styles.vehicleInfo}>
          <View style={styles.vehicleHeadingRow}>
            <View style={styles.vehicleHeadingContent}>
              <Text style={styles.vehicleName}>
                {vehicle.name}
              </Text>

              <Text style={styles.vehicleSpecs}>
                {vehicle.year} • {vehicle.body} • {vehicle.fuel} • {vehicle.transmission}
              </Text>
            </View>

            {/* Reusable Bookmark Button */}
            <BookmarkButton
              isBookmarked={isBookmarked}
              onPress={() => toggleBookmark(vehicle.id)}
            />
          </View>

          {vehicle.note ? (
            <Text style={styles.vehicleNote}>
              {vehicle.note}
            </Text>
          ) : null}

          <View style={styles.cardFooter}>
            <View style={styles.priceContainer}>
              <Text style={styles.vehiclePrice}>
                {formatPrice(vehicle.price)}
              </Text>

              <Text style={styles.priceLabel}>
                Indicative Ex-Factory
              </Text>
            </View>

            <Pressable
              style={styles.detailsButton}
              onPress={() => handleViewDetails(vehicle)}
              accessibilityRole="button"
            >
              <Text style={styles.detailsButtonText}>
                View Details
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    );
  };

  const activeOptions = activeFilter
    ? filterOptions[activeFilter]
    : [];

  const activeFilterTitle =
    activeFilter === 'body'
      ? 'Select Body Type'
      : activeFilter === 'fuel'
        ? 'Select Fuel Type'
        : 'Select Transmission';

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={['top', 'left', 'right']}
    >
      <StatusBar barStyle="light-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <BackButton fallbackRoute="/decide" />

        <Text style={styles.headerTitle}>
          Vehicle Catalogue
        </Text>

        <View style={styles.headerSpacer} />
      </View>

      {/* MAIN CONTENT */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: 110 + insets.bottom },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        {/* SEARCH */}
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>⌕</Text>

          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search Toyota, Honda, Suzuki..."
            placeholderTextColor={C.secondary}
            style={styles.searchInput}
            returnKeyType="search"
          />

          {search.length > 0 && (
            <Pressable
              onPress={() => setSearch('')}
              accessibilityRole="button"
              accessibilityLabel="Clear search"
              hitSlop={8}
            >
              <Text style={styles.clearSearch}>×</Text>
            </Pressable>
          )}
        </View>

        {/* FILTERS */}
        <View style={styles.filtersRow}>
          <Pressable
            style={styles.filterButton}
            onPress={() => setActiveFilter('body')}
          >
            <Text style={styles.filterText}>
              {filters.body}
            </Text>
            <Text style={styles.filterArrow}>⌄</Text>
          </Pressable>

          <Pressable
            style={styles.filterButton}
            onPress={() => setActiveFilter('fuel')}
          >
            <Text style={styles.filterText}>
              {filters.fuel}
            </Text>
            <Text style={styles.filterArrow}>⌄</Text>
          </Pressable>

          <Pressable
            style={styles.filterButton}
            onPress={() => setActiveFilter('transmission')}
          >
            <Text style={styles.filterText}>
              {filters.transmission}
            </Text>
            <Text style={styles.filterArrow}>⌄</Text>
          </Pressable>
        </View>

        {/* DATASET INFORMATION */}
        <View style={styles.datasetCard}>
          <View style={styles.datasetTopRow}>
            <View style={styles.datasetSource}>
              <Text style={styles.datasetTitle}>
                Source: CarNexa Reference Dataset v1.2
              </Text>

              <Text style={styles.datasetSubtitle}>
                Verified Specs
              </Text>
            </View>

            <View style={styles.verifiedBadge}>
              <Text style={styles.verifiedText}>
                ✓ Verified
              </Text>
            </View>
          </View>

          <View style={styles.datasetDivider} />

          <Text style={styles.datasetDescription}>
            Effective: 01 Dec 2026 • Last Updated: 08 Dec 2026
          </Text>

          <Text style={styles.datasetDescription}>
            Prices are Estimated Ex-Factory PKR (missing regional ratings marked Partial).
          </Text>
        </View>

        {/* RESULTS HEADING */}
        <View style={styles.resultsHeader}>
          <View>
            <Text style={styles.resultsTitle}>
              Available Vehicles
            </Text>

            <Text style={styles.resultsSubtitle}>
              {filteredVehicles.length} vehicles found
            </Text>
          </View>

          <Pressable
            onPress={clearFilters}
            accessibilityRole="button"
          >
            <Text style={styles.clearFiltersText}>
              Reset
            </Text>
          </Pressable>
        </View>

        {/* VEHICLE LIST */}
        {filteredVehicles.length > 0 ? (
          filteredVehicles.map(renderVehicle)
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>⌕</Text>

            <Text style={styles.emptyTitle}>
              No vehicles found
            </Text>

            <Text style={styles.emptyDescription}>
              Try changing your search or filters.
            </Text>

            <Pressable
              style={styles.resetButton}
              onPress={clearFilters}
            >
              <Text style={styles.resetButtonText}>
                Clear Search & Filters
              </Text>
            </Pressable>
          </View>
        )}
      </ScrollView>

      {/* BOTTOM NAVIGATION */}
      <BottomNavigation activeTab="decide" />

      {/* FILTER MODAL */}
      <Modal
        visible={activeFilter !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setActiveFilter(null)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setActiveFilter(null)}
        >
          <Pressable
            style={styles.modalContent}
            onPress={() => {}}
          >
            <View style={styles.modalHandle} />

            <Text style={styles.modalTitle}>
              {activeFilterTitle}
            </Text>

            {activeOptions.map((option) => {
              const selected =
                activeFilter !== null &&
                filters[activeFilter] === option;

              return (
                <Pressable
                  key={option}
                  style={styles.optionRow}
                  onPress={() => selectFilter(option)}
                >
                  <Text
                    style={[
                      styles.optionText,
                      selected && styles.selectedOptionText,
                    ]}
                  >
                    {option}
                  </Text>

                  {selected && (
                    <Text style={styles.optionCheck}>
                      ✓
                    </Text>
                  )}
                </Pressable>
              );
            })}

            <Pressable
              style={styles.modalCloseButton}
              onPress={() => setActiveFilter(null)}
            >
              <Text style={styles.modalCloseText}>
                Close
              </Text>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: C.background,
  },

  header: {
    height: 58,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
  },

  headerTitle: {
    color: C.white,
    fontSize: 18,
    fontWeight: '700',
    marginLeft: 13,
  },

  headerSpacer: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 17,
    paddingBottom: 20,
  },

  searchContainer: {
    height: 49,
    backgroundColor: C.surface,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 13,
  },

  searchIcon: {
    fontSize: 25,
    color: C.secondary,
    marginRight: 9,
  },

  searchInput: {
    flex: 1,
    color: C.white,
    fontSize: 13,
    paddingVertical: 0,
  },

  clearSearch: {
    color: C.secondary,
    fontSize: 23,
    paddingHorizontal: 5,
  },

  filtersRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 13,
  },

  filterButton: {
    flex: 1,
    minWidth: 0,
    height: 39,
    backgroundColor: C.surface,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },

  filterText: {
    color: C.white,
    fontSize: 11,
    fontWeight: '600',
    flexShrink: 1,
  },

  filterArrow: {
    color: C.gold,
    fontSize: 15,
    marginLeft: 4,
  },

  datasetCard: {
    backgroundColor: C.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: C.border,
    padding: 13,
    marginTop: 16,
  },

  datasetTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  datasetSource: {
    flex: 1,
    paddingRight: 8,
  },

  datasetTitle: {
    color: C.gold,
    fontSize: 12,
    fontWeight: '700',
  },

  datasetSubtitle: {
    color: C.green,
    fontSize: 11,
    fontWeight: '600',
    marginTop: 5,
  },

  verifiedBadge: {
    backgroundColor: '#173326',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 6,
  },

  verifiedText: {
    color: C.green,
    fontSize: 10,
    fontWeight: '700',
  },

  datasetDivider: {
    height: 1,
    backgroundColor: C.border,
    marginVertical: 10,
  },

  datasetDescription: {
    color: C.secondary,
    fontSize: 10,
    lineHeight: 16,
  },

  resultsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 21,
    marginBottom: 12,
  },

  resultsTitle: {
    color: C.white,
    fontSize: 16,
    fontWeight: '700',
  },

  resultsSubtitle: {
    color: C.secondary,
    fontSize: 11,
    marginTop: 4,
  },

  clearFiltersText: {
    color: C.gold,
    fontSize: 12,
    fontWeight: '600',
  },

  vehicleCard: {
    backgroundColor: C.card,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: C.border,
    overflow: 'hidden',
    marginBottom: 15,
  },

  imageContainer: {
    height: 170,
    width: '100%',
    backgroundColor: C.surface,
  },

  vehicleImage: {
    width: '100%',
    height: '100%',
  },

  vehicleInfo: {
    padding: 13,
  },

  vehicleHeadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },

  vehicleHeadingContent: {
    flex: 1,
    minWidth: 0,
  },

  vehicleName: {
    color: C.white,
    fontSize: 16,
    fontWeight: '700',
  },

  vehicleSpecs: {
    color: C.secondary,
    fontSize: 12,
    fontWeight: '400',
    marginTop: 7,
  },

  vehicleNote: {
    color: C.amber,
    fontSize: 10,
    fontWeight: '600',
    marginTop: 9,
  },

  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 15,
    gap: 8,
  },

  priceContainer: {
    flex: 1,
  },

  vehiclePrice: {
    color: C.gold,
    fontSize: 16,
    fontWeight: '800',
  },

  priceLabel: {
    color: C.secondary,
    fontSize: 10,
    marginTop: 4,
  },

  detailsButton: {
    backgroundColor: C.gold,
    paddingHorizontal: 13,
    paddingVertical: 11,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },

  detailsButtonText: {
    color: C.background,
    fontSize: 11,
    fontWeight: '800',
  },

  emptyState: {
    alignItems: 'center',
    paddingVertical: 45,
    paddingHorizontal: 20,
  },

  emptyIcon: {
    color: C.secondary,
    fontSize: 38,
  },

  emptyTitle: {
    color: C.white,
    fontSize: 16,
    fontWeight: '700',
    marginTop: 12,
  },

  emptyDescription: {
    color: C.secondary,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 7,
  },

  resetButton: {
    backgroundColor: C.gold,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 11,
    marginTop: 17,
  },

  resetButtonText: {
    color: C.background,
    fontSize: 11,
    fontWeight: '700',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'flex-end',
  },

  modalContent: {
    backgroundColor: C.surface,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 30,
    borderWidth: 1,
    borderColor: C.border,
  },

  modalHandle: {
    width: 38,
    height: 4,
    borderRadius: 3,
    backgroundColor: C.secondary,
    alignSelf: 'center',
    marginBottom: 20,
  },

  modalTitle: {
    color: C.white,
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 12,
  },

  optionRow: {
    minHeight: 48,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  optionText: {
    color: C.white,
    fontSize: 13,
  },

  selectedOptionText: {
    color: C.gold,
    fontWeight: '700',
  },

  optionCheck: {
    color: C.gold,
    fontSize: 18,
    fontWeight: '700',
  },

  modalCloseButton: {
    height: 45,
    borderRadius: 9,
    backgroundColor: C.card,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 17,
  },

  modalCloseText: {
    color: C.white,
    fontSize: 13,
    fontWeight: '700',
  },
});
