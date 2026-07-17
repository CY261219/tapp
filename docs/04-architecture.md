# Architecture

## Application Type
- Progressive Web App (PWA)
- Mobile First
- Offline First


## Architecture Pattern
Feature Based Architecture
Repository Pattern
Service Layer Pattern


## Folder Structure
src/
- app
- assets
- components
- database
- features
- hooks
- services
- shared
- stores
- styles
- types
- utils

## Feature Structure
features/

- dashboard
- transactions
- customers
- payments
- reports
- settings

Each feature contains:

- components
- pages
- services
- hooks
- types

## Data Flow
UI 
↓
Components
↓
Hooks
↓
Services
↓
Repository
↓
Dexie Database
↓
IndexedDB

## Rules
- Components must never directly access database.
- All database operations must go through services.
- Services communicate with repositories.
- Keep business logic outside UI components.