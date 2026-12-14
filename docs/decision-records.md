# Pocket Gallery – Technical Decision Records

## Decision 1: Use React Native and Expo

**Decision:** Build the application using React Native and Expo.

**Reason:** React Native allows the application to run on mobile platforms using JavaScript. Expo makes development and testing easier, especially with Expo Go.

**Result:** The application can be developed and tested on a mobile device without building a separate native application for each platform.

## Decision 2: Use the Cleveland Museum of Art API

**Decision:** Use the Cleveland Museum of Art API to retrieve artwork information.

**Reason:** The API provides access to real artwork images and information, making it suitable for an art gallery application.

**Result:** Users can browse and search for real artworks.

## Decision 3: Use a Two-Column Gallery Layout

**Decision:** Display artworks in a two-column grid.

**Reason:** A grid allows users to see several artworks at once and makes browsing more convenient on a mobile screen.

**Result:** Users can browse artworks visually and select an artwork to view more details.

## Decision 4: Add Search and Pagination

**Decision:** Include artwork search and a Load More feature.

**Reason:** Users need a way to find specific artworks. Pagination also avoids loading too many artworks at once.

**Result:** Users can search by keyword and load additional artworks when needed.

## Decision 5: Save Favourites Locally

**Decision:** Use AsyncStorage to save favourite artworks.

**Reason:** Local storage allows favourite artworks to remain saved when users close and reopen the application.

**Result:** Users can add and remove favourites without needing an account or an online database.

**Note:** AsyncStorage is the current implementation. The project requirements for SQLite and Drizzle still need to be addressed.