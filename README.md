# CarNexa
CarNexa is a Pakistan-focused, Android-first automotive decision-support and ownership platform that helps users make informed vehicle decisions through smart comparisons, inquiries, recommendations, and ownership-related services.

# CarNexa – Your Smarter Automotive Journey

## Project Description

CarNexa is a Pakistan-focused, Android-first automotive decision-support and ownership platform that helps users make informed vehicle decisions through smart comparisons, inquiries, recommendations, and ownership-related services.

## Project Overview

CarNexa aims to simplify the automotive decision-making process by providing users with a structured platform to explore vehicles and make informed decisions according to their needs and preferences.

The platform follows the main automotive journey:

**DECIDE → AGREE → BUY or RENT → OWN**

It also includes Special Services and Trust & Safety features to support users throughout their automotive journey.

## Technology Stack

The frontend is being developed using the following technologies:

| Technology | Purpose |
|---|---|
| React Native | Cross-platform mobile application development |
| Expo | Development and testing environment |
| TypeScript | Type-safe application development |
| Expo Router | File-based navigation and routing |
| React Native StyleSheet | Component styling |
| MaterialCommunityIcons | Interface icons |
| Git & GitHub | Version control and collaborative development |

## Frontend Implementation

The frontend is being developed screen by screen according to the finalized CarNexa UI design references.

### Implemented Screens

#### Screen 10 – Decide Dashboard

**Screen Reference:** 10  
**Implementation File:** `app/decide/index.tsx`

The Decide Dashboard serves as the main entry point to the vehicle decision-making module.

**Implemented Functionality:**
- Created the main Decide Dashboard interface.
- Added the vehicle decision journey entry point.
- Integrated navigation to the Vehicle Catalogue (Screen 11).
- Applied CarNexa's dark-themed interface with gold accents.
- Implemented the five-item bottom navigation bar.
- Used consistent icons, labels, spacing, and active navigation styling.
- Added mobile-friendly layout and safe-area handling.

#### Screen 11 – Vehicle Catalogue

**Screen Reference:** 11  
**Implementation File:** `app/decide/catalogue.tsx`

The Vehicle Catalogue allows users to explore available vehicle options through a structured catalogue interface.

**Implemented Functionality:**
- Created the Vehicle Catalogue interface.
- Displayed vehicle listings using reusable vehicle cards.
- Added vehicle search functionality.
- Added catalogue filtering options.
- Displayed vehicle images, specifications, and prices.
- Implemented bookmark interactions for vehicle listings.
- Added dataset source and vehicle verification indicators.
- Integrated the bottom navigation bar with consistent styling.
- Maintained the CarNexa dark and gold visual theme.

## Supporting Components and Files

The following files support the implementation of Screens 10 and 11:

| File | Responsibility |
|---|---|
| `src/data/catalogueVehicles.ts` | Provides mock vehicle data for the catalogue. |
| `src/features/decide/VehicleCard.tsx` | Reusable component for displaying vehicle information. |
| `src/components/layout/BottomNavigation.tsx` | Provides the application's bottom navigation interface. |
| `src/theme/colors.ts` | Contains shared application color definitions. |

## UI Design Approach

The implemented screens follow CarNexa's finalized visual design direction:

- Dark interface with gold accents.
- Consistent typography and component styling.
- Reusable UI components.
- Clear information hierarchy.
- Mobile-friendly layouts.
- Consistent navigation experience.

## Current Development Status

| Screen | Module | Status |
|---|---|---|
| Screen 10 | Decide Dashboard | Implemented |
| Screen 11 | Vehicle Catalogue | Implemented |

**Development Note:** Screens 10 and 11 currently use frontend mock data and implemented UI interactions. Backend integration and live database functionality are part of the remaining development work.

## Version Control

Git and GitHub are used to manage the project source code and support collaborative development through separate feature branches.


### Frontend Update – Screen 10 & 11

- **Screen 10 – Decide Dashboard:** Improved catalogue navigation and layout.
- **Screen 11 – Vehicle Catalogue:** Fixed bottom spacing to keep the fourth vehicle card visible above bottom navigation.
- Maintained consistent styling and tested on Android preview.

**GitHub:** Changes committed and pushed to `feature/mariyam`. Working tree is clean.

**Status:** Frontend updates completed; backend integration pending.
