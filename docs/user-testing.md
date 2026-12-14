# Pocket Gallery – User Testing

## 1. Testing Overview

The Pocket Gallery application was tested during development to check its main features, usability, accessibility and error handling.

Testing was performed by the developer using the application on a mobile device with Expo Go.

## 2. Test Tasks

The following three tasks were selected to evaluate the application.

### Task 1: Find an Artwork

**Goal:** Find an artwork using the search feature.

**Steps:**
1. Open the Pocket Gallery application.
2. Enter an artwork title or keyword in the search field.
3. Press the Search button.
4. Browse the search results.
5. Select an artwork.

**Expected result:** Relevant artwork results should appear, and the user should be able to open an artwork.

### Task 2: View and Save a Favourite

**Goal:** View artwork information and save an artwork as a favourite.

**Steps:**
1. Select an artwork from the gallery.
2. View its image and information.
3. Add the artwork to favourites.
4. Open the Favourites screen.
5. Check that the artwork appears there.
6. Close and reopen the application.

**Expected result:** The artwork should appear in favourites and remain saved after reopening the application.

### Task 3: Browse More Artworks

**Goal:** Load additional artworks and check error handling.

**Steps:**
1. Open the gallery.
2. Scroll down to the Load More button.
3. Press Load More.
4. Check that additional artworks appear.
5. Test the feature without an internet connection.

**Expected result:** More artworks should load when internet access is available. An understandable error message should appear when loading fails.

## 3. Testing Results

| Feature tested | Result |
|---|---|
| Artwork search | Passed |
| Artwork details | Passed |
| Add and remove favourites | Passed |
| Favourites saved after reopening | Passed |
| Load More artworks | Passed |
| Error message when offline | Passed |
| Loading more after reconnecting | Passed |
| Artwork text readability | Passed |
| VoiceOver reads Search button and artwork titles | Passed |

## 4. Accessibility Testing

The application was tested using VoiceOver on an iPhone.

- VoiceOver announced the Search button.
- VoiceOver read artwork titles aloud.
- Search input includes an accessibility hint.
- Text sizes were increased to improve readability.

## 5. Error Handling

The application was tested without an internet connection.

When loading additional artworks failed, an error message was displayed. After reconnecting to the internet, loading additional artworks worked successfully.

## 6. Reflection

Testing helped identify areas that needed improvement during development.

The application was improved with clearer error messages, larger text, accessibility labels and hints, and better handling of loading additional artworks.

Further testing with additional users would help identify more usability problems and improve the application.