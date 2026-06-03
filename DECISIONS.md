# Technical Decisions

## Component Architecture

The application is divided into focused reusable components to improve maintainability and scalability.

Examples include:

* ProductGallery
* ProductInfo
* VariantSelector
* QuantitySelector
* AddToCart
* ReviewSection

## State Management

React Context API was selected for cart management because the application requires lightweight shared state without introducing additional dependencies.

## Local Storage

Cart information is persisted using localStorage to preserve user actions across browser refreshes.

## URL Synchronization

Selected variants are synced with URL parameters to support deep-linking and state persistence.

Example:

?color=Black&size=S

## Styling

SCSS Modules were used to provide locally scoped styles and avoid global CSS conflicts.

## API Layer

API requests are isolated inside a service layer to separate data fetching from presentation logic.

## Custom Hooks

A custom useProduct hook was created to encapsulate product loading logic and keep components focused on rendering.
