# Pocket Gallery – Project Report

## 1. Introduction

Pocket Gallery is a mobile application developed using React Native and Expo. The purpose of the application is to allow users to discover, browse, search and save artworks.

The application uses the Cleveland Museum of Art API to retrieve artwork information and images.

The project focuses on providing a simple and user-friendly mobile experience. Users can browse artworks, view detailed information and save their favourite artworks for later.

## 2. Project Objectives

The main objectives of Pocket Gallery are:

- Create a mobile artwork gallery.
- Allow users to search for artworks.
- Display artwork images and information.
- Allow users to save and remove favourite artworks.
- Provide simple navigation between screens.
- Support loading additional artworks.
- Improve accessibility and readability.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| React Native | Mobile application development |
| Expo SDK 58 | Development and testing environment |
| JavaScript | Application programming |
| Cleveland Museum of Art API | Artwork data and images |
| AsyncStorage | Local storage of favourite artworks |
| Git and GitHub | Version control and project hosting |
| VS Code | Code editing |

## 4. Main Application Features

### 4.1 Artwork Gallery

The home screen displays artworks in a two-column grid. Users can browse artwork images and select an item to see more information.

### 4.2 Search

Users can enter an artwork title or keyword to search for artworks.

### 4.3 Artwork Details

The details view displays available information such as the artwork image, title, artist, date, technique, department and description.

### 4.4 Favourites

Users can add artworks to their favourites and remove them when they are no longer needed. Favourite artworks are saved locally using AsyncStorage.

### 4.5 Load More

Users can load additional artworks using the Load More button instead of loading all results at once.

### 4.6 Error Handling

The application displays loading indicators and understandable error messages when artwork data cannot be retrieved.
## 5. User Research and Design

### 5.1 Target Users

Pocket Gallery is designed for people who are interested in discovering and learning about artworks.

Two example personas were created during the design process:

- **Anna – Art Enthusiast:** Wants to discover artworks, learn about artists and save favourites.
- **Mark – Casual Gallery Visitor:** Wants to browse artworks quickly using a simple mobile application.

These personas represent possible users and their needs.

### 5.2 User Journey

The main user journey is:

1. Open the Pocket Gallery application.
2. Browse the artwork gallery or search for an artwork.
3. Select an artwork.
4. View its image and details.
5. Add the artwork to favourites.
6. Open the Favourites screen to see saved artworks.

### 5.3 Screen Flow Design

A screen-flow diagram was created to illustrate the navigation and main features of Pocket Gallery.

The diagram is included in the project's `design` folder as `pocket-gallery-flow.png`.

### 5.4 Design Decisions

The application uses a two-column gallery layout to display several artworks at once.

The bottom navigation provides access to the Home and Favourites screens. Larger text and accessibility labels were also added to improve usability and readability.

## 6. Testing and Evaluation

### 6.1 Testing Approach

The application was tested during development using Expo Go on an iPhone.

Three main test tasks were selected:

1. Search for an artwork and open its details.
2. Save an artwork to favourites and check that it remains saved after reopening the application.
3. Load additional artworks and test the error message when the internet connection is unavailable.

### 6.2 Testing Results

The following tests were completed:

| Test | Result |
|---|---|
| Search for artworks | Passed |
| Open artwork details | Passed |
| Add and remove favourites | Passed |
| Save favourites after reopening | Passed |
| Load additional artworks | Passed |
| Display an error when offline | Passed |
| Load artworks after reconnecting | Passed |
| Check text readability | Passed |
| Test VoiceOver announcements | Passed |

### 6.3 Accessibility

VoiceOver was used to check accessibility. It successfully announced the Search button and artwork titles.

The application also includes accessibility labels and hints. Text sizes were increased to make artwork information easier to read.

### 6.4 Improvements During Testing

Testing helped identify improvements in the application.

- Clearer error messages were added.
- Text sizes were increased.
- Accessibility labels and hints were improved.
- Loading additional artworks was tested with and without an internet connection.

## 7. Reflection

Developing Pocket Gallery helped me improve my knowledge of React Native, Expo, JavaScript and API integration.

During the project, I learned how to retrieve data from an external API, display artwork images, implement search functionality and manage local favourites.

I also learned the importance of testing an application on a real mobile device. Testing helped me improve error handling, accessibility and readability.

One challenge was handling internet connection problems when retrieving artwork data. This was addressed by adding error messages and allowing users to try again.

## 8. Limitations and Future Development

Although the main features are working, there are areas that could be improved.

Possible future improvements include:

- Implement SQLite and Drizzle for local database storage, as required by the project specification.
- Perform usability testing with additional participants.
- Improve the visual design and navigation.
- Add more artwork information where available.
- Improve offline functionality.

## 9. Conclusion

Pocket Gallery provides a mobile experience for discovering, browsing and saving artworks.

The project successfully implements artwork search, artwork details, favourites, pagination and basic accessibility features.

The development process provided practical experience in mobile application development, API integration, testing and version control.

