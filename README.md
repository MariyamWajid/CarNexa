
# CarNexa – Your Smarter Automotive Journey

## 1. Project Description

CarNexa is a Pakistan-focused, Android-first automotive decision-support and ownership platform that helps users make informed vehicle decisions through smart comparisons, inquiries, recommendations, and ownership-related services.

## 2. Project Overview

CarNexa provides a structured platform to help users explore vehicles, evaluate their options, and manage their automotive journey.

**Main Journey:**

**DECIDE → AGREE → BUY or RENT → OWN**

### Core Modules

- **Decide:** Vehicle discovery, comparisons, recommendations, and financial estimates.
- **Agree:** Family-based vehicle decision-making through the Decision Room.
- **Buy:** Explore vehicle listings and send inquiries to providers.
- **Rent:** Explore rental options and contact rental providers.
- **Own:** Manage vehicle information and ownership-related activities.
- **Special Services:** Discover automotive services and submit inquiries.
- **Trust & Safety:** Support verification, privacy, and platform administration.

The platform also provides AI-assisted guidance through Gemini-powered Retrieval-Augmented Generation (RAG).

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| React Native | Mobile application development |
| Expo | Development and testing |
| TypeScript | Type-safe development |
| Expo Router | Navigation and routing |
| React Native StyleSheet | UI styling |
| MaterialCommunityIcons | Interface icons |
| Node.js & Express | Backend API |
| Supabase | Database, authentication, and storage |
| PostgreSQL & pgvector | Data management and vector search |
| Gemini API | AI-assisted guidance |
| Git & GitHub | Version control and collaboration |

## 4. Frontend Development Status

The frontend is being developed according to the finalized CarNexa UI/UX designs.

- React Native and Expo project setup completed.
- Application structure and navigation established.
- Reusable UI components and shared styling implemented.
- Frontend screens are being developed module by module.
- Decide module development is in progress.
- Remaining modules and screens are under development.
- Completed screens are tested on Android before integration.

## 5. Project Structure

The frontend follows a modular structure to support maintainability, code reuse, and organized development.

| Directory / File | Purpose |
|---|---|
| `app/` | Application screens and routes |
| `src/components/` | Reusable UI components |
| `src/features/` | Module-specific components and functionality |
| `src/data/` | Frontend mock data and datasets |
| `src/theme/` | Shared colors and styling |
| `assets/` | Images and other visual resources |

## 6. System Architecture

CarNexa follows a client-server architecture.

- **Mobile Application:** React Native and Expo provide the Android application interface.
- **Backend API:** Node.js and Express handle server-side operations and API communication.
- **Database:** Supabase with PostgreSQL manages application data, authentication, and storage.
- **Vector Search:** pgvector supports contextual retrieval for AI-assisted guidance.
- **AI Integration:** Gemini API is accessed through the backend for contextual assistance using Retrieval-Augmented Generation (RAG).

The recommendation engine is designed around deterministic logic, while AI provides additional contextual guidance.

## 7. Current Development Status

| Development Area | Status |
|---|---|
| Project Setup | Completed |
| Frontend Development | In Progress |
| Reusable Components | In Progress |
| Backend Development | Pending |
| Database Integration | Pending |
| Authentication Integration | Pending |
| Gemini RAG Integration | Pending |
| System Integration and Testing | Pending |

## 8. Development Approach

The application is being developed collaboratively using a modular and iterative development approach.

- Frontend screens are implemented according to finalized UI/UX designs.
- Reusable components maintain consistency across the application.
- Screens are tested on Android during development.
- Git feature branches are used for individual development work.
- Completed and reviewed changes are integrated into the main branch.
- Backend and database integration will follow the frontend development process.

## 9. Version Control and Collaboration

Git and GitHub are used for source code management and team collaboration.

### Development Branches

| Branch | Purpose |
|---|---|
| `main` | Shared integration branch |
| `feature/mariyam` | Mariyam's development branch |
| `feature/asma` | Asma's development branch |

Development changes are committed and pushed to individual feature branches. Completed work is integrated into `main` to maintain a shared and updated project codebase.

## 10. Project Objective

The objective of CarNexa is to simplify the automotive decision-making and ownership journey in Pakistan by bringing vehicle discovery, family decision-making, buying and renting inquiries, ownership management, and automotive services together in one structured platform.

**CarNexa – Your Smarter Automotive Journey.**
