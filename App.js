
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Modal,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { searchArtworks, getArtworkById } from './services/artworkApi';

const STORAGE_KEY = '@pocket_gallery_favourites';

export default function App() {
  const [artworks, setArtworks] = useState([]);
  const [skip, setSkip] = useState(0);
const [hasMore, setHasMore] = useState(true);
const [loadingMore, setLoadingMore] = useState(false);
const [loadMoreError, setLoadMoreError] = useState('');
const LIMIT = 20;
  const [favourites, setFavourites] = useState([]);
  const [keyword, setKeyword] = useState('');
  const [activeTab, setActiveTab] = useState('Home');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedArtwork, setSelectedArtwork] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState('');

  useEffect(() => {
    loadFavourites();
    loadArtworks();
  }, []);

  async function loadFavourites() {
    try {
      const saved = await AsyncStorage.getItem(STORAGE_KEY);
      if (saved) {
        setFavourites(JSON.parse(saved));
      }
    } catch (err) {
      console.error('Could not load favourites:', err);
    }
  }

  async function saveFavourites(updated) {
    setFavourites(updated);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (err) {
      console.error('Could not save favourites:', err);
    }
  }

  function toggleFavourite(artwork) {
    if (!artwork || artwork.id == null) return;

    const alreadySaved = favourites.some(
      item => String(item.id) === String(artwork.id)
    );

    const updated = alreadySaved
      ? favourites.filter(
          item => String(item.id) !== String(artwork.id)
        )
      : [...favourites, artwork];

    saveFavourites(updated);
  }

  function isFavourite(artwork) {
    return favourites.some(
      item => String(item.id) === String(artwork.id)
    );
  }

  
  async function loadArtworks(searchTerm = '') {
    try {
      setLoading(true);
      setError('');
      setLoadMoreError('');
      setSkip(0);
      setHasMore(true);

      const result = await searchArtworks(searchTerm, 0, LIMIT);

      setArtworks(result.artworks);
      setHasMore(result.artworks.length === LIMIT);
      setSkip(result.artworks.length);
    } catch (err) {
      setError('Could not load artworks. Please check your internet connection.');
    } finally {
      setLoading(false);
    }
  }

  async function loadMoreArtworks() {
    if (loadingMore || !hasMore || loading) return;

    try {
      setLoadingMore(true);
       setLoadMoreError('');

      const result = await searchArtworks(keyword, skip, LIMIT);

      setArtworks(previous => [...previous, ...result.artworks]);
      setSkip(previous => previous + result.artworks.length);
      setHasMore(result.artworks.length === LIMIT);
    } catch (err) {
      setLoadMoreError(
        'Could not load more artworks. Please check your internet connection and try again.'
      );
    } finally {
      setLoadingMore(false);
    }
  }

  async function openArtwork(item) {
    setSelectedArtwork(item);
    setDetailLoading(true);
    setDetailError('');

    try {
      const details = await getArtworkById(item.id);
      if (details) {
        setSelectedArtwork(details);
      }
    } catch (err) {
      setDetailError('Could not load full details. Please try again.');
    } finally {
      setDetailLoading(false);
    }
  }


  async function retryDetails() {
    if (selectedArtwork) {
      await openArtwork(selectedArtwork);
    }
  }

  function renderArtwork({ item }) {
    const imageUrl =
      item.images?.web?.url ||
      item.images?.print?.url ||
      item.images?.full?.url;

    return (
      <View style={styles.artCard}>
        <TouchableOpacity
          style={styles.artworkButton}
          onPress={() => openArtwork(item)}
          accessibilityRole="button"
          accessibilityLabel={`View ${item.title || 'artwork'}`}
        >
          {imageUrl ? (
            <Image source={{ uri: imageUrl }} style={styles.artImage} />
          ) : (
            <View style={styles.noImage}>
              <Text>No image available</Text>
            </View>
          )}

          <Text style={styles.artTitle} numberOfLines={2}>
            {item.title || 'Untitled'}
          </Text>
          <Text style={styles.artist} numberOfLines={2}>
            {item.creators?.[0]?.description || 'Unknown artist'}
          </Text>
          <Text style={styles.date}>
            {item.creation_date || ''}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.favouriteButton}
          onPress={() => toggleFavourite(item)}
          accessibilityRole="button"
          accessibilityLabel={
            isFavourite(item)
              ? 'Remove from favourites'
              : 'Save to favourites'
          }
        >
          <Text style={styles.heart}>
            {isFavourite(item) ? '♥' : '♡'}
          </Text>
          <Text style={styles.favouriteLabel}>
            {isFavourite(item) ? 'Saved' : 'Save'}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  const displayedArtworks =
    activeTab === 'Favourites' ? favourites : artworks;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <Text style={styles.heading}>Pocket Gallery</Text>
        <Text style={styles.subtitle}>Discover art from around the world</Text>
      </View>

      {activeTab === 'Home' && (
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search artworks..."
            placeholderTextColor="#666666"
            value={keyword}
            onChangeText={setKeyword}
            onSubmitEditing={() => loadArtworks(keyword)}
            returnKeyType="search"
            accessibilityLabel="Search artworks"
            accessibilityHint="Enter an artwork title or keyword to search"
          />
          <TouchableOpacity
            style={styles.searchButton}
            onPress={() => loadArtworks(keyword)}
            accessibilityRole="button"
            accessibilityLabel="Search artworks"
          >
            <Text style={styles.searchButtonText}>Search</Text>
          </TouchableOpacity>
        </View>
      )}

      <Text style={styles.sectionTitle}>
        {activeTab === 'Home' ? 'Explore Artworks' : 'My Favourites'}
      </Text>

      {loading && activeTab === 'Home' ? (
        <ActivityIndicator size="large" color="#315C50" style={styles.loader} />
      ) : error && activeTab === 'Home' ? (
        <View style={styles.messageContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity
            style={styles.searchButton}
            onPress={() => loadArtworks(keyword)}
          >
            <Text style={styles.searchButtonText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      ) : displayedArtworks.length === 0 ? (
        <View style={styles.messageContainer}>
          <Text style={styles.emptyText}>
            {activeTab === 'Favourites'
              ? 'You have not saved any artworks yet.'
              : 'No artworks found. Try another search.'}
          </Text>
        </View>
      ) : (
        <FlatList
          key={activeTab}
          data={displayedArtworks}
          renderItem={renderArtwork}
          keyExtractor={(item, index) => String(item.id || index)}
          numColumns={2}
          contentContainerStyle={styles.list}
          columnWrapperStyle={styles.row}
          ListFooterComponent={
  activeTab === 'Home' && hasMore ? (
    <View>
      {loadMoreError ? (
        <Text style={styles.errorText}>{loadMoreError}</Text>
      ) : null}

      <TouchableOpacity
        style={styles.loadMoreButton}
        onPress={loadMoreArtworks}
        disabled={loadingMore}
        accessibilityRole="button"
        accessibilityLabel="Load more artworks"
      >
        {loadingMore ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.searchButtonText}>
            Load More Artworks
          </Text>
        )}
      </TouchableOpacity>
    </View>
  ) : null
}
        />
      )}

      <View style={styles.bottomNavigation}>
        <TouchableOpacity
          style={styles.navButton}
          onPress={() => setActiveTab('Home')}
          accessibilityRole="button"
          accessibilityState={{ selected: activeTab === 'Home' }}
        >
          <Text style={activeTab === 'Home' ? styles.activeNav : styles.navText}>
            Home
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navButton}
          onPress={() => setActiveTab('Favourites')}
          accessibilityRole="button"
          accessibilityState={{ selected: activeTab === 'Favourites' }}
        >
          <Text
            style={
              activeTab === 'Favourites' ? styles.activeNav : styles.navText
            }
          >
            ♥ Favourites ({favourites.length})
          </Text>
        </TouchableOpacity>
      </View>

      <Modal
        visible={!!selectedArtwork}
        animationType="slide"
        onRequestClose={() => setSelectedArtwork(null)}
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => setSelectedArtwork(null)}
              accessibilityRole="button"
              accessibilityLabel="Go back"
            >
              <Text style={styles.backText}>← Back</Text>
            </TouchableOpacity>

            {selectedArtwork && (
              <TouchableOpacity
                style={styles.detailFavourite}
                onPress={() => toggleFavourite(selectedArtwork)}
                accessibilityRole="button"
                accessibilityLabel={
                  isFavourite(selectedArtwork)
                    ? 'Remove from favourites'
                    : 'Save to favourites'
                }
              >
                <Text style={styles.heart}>
                  {isFavourite(selectedArtwork) ? '♥' : '♡'}
                </Text>
              </TouchableOpacity>
            )}
          </View>

          {detailLoading ? (
            <ActivityIndicator size="large" color="#315C50" style={styles.loader} />
          ) : selectedArtwork ? (
            <ScrollView contentContainerStyle={styles.detailContent}>
              {detailError ? (
                <View>
                  <Text style={styles.errorText}>{detailError}</Text>
                  <TouchableOpacity
                    style={styles.searchButton}
                    onPress={retryDetails}
                  >
                    <Text style={styles.searchButtonText}>Try Again</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <>
                  {(
                    selectedArtwork.images?.web?.url ||
                    selectedArtwork.images?.print?.url ||
                    selectedArtwork.images?.full?.url
                  ) ? (
                    <Image
                      source={{
                        uri:
                          selectedArtwork.images?.web?.url ||
                          selectedArtwork.images?.print?.url ||
                          selectedArtwork.images?.full?.url,
                      }}
                      style={styles.detailImage}
                      resizeMode="contain"
                    />
                  ) : null}

                  <Text style={styles.detailTitle}>
                    {selectedArtwork.title || 'Untitled'}
                  </Text>
                  <Text style={styles.detailArtist}>
                    {selectedArtwork.creators?.[0]?.description ||
                      'Unknown artist'}
                  </Text>

                  <Text style={styles.detailLabel}>Date</Text>
                  <Text style={styles.detailText}>
                    {selectedArtwork.creation_date || 'Not available'}
                  </Text>

                  <Text style={styles.detailLabel}>Technique</Text>
                  <Text style={styles.detailText}>
                    {selectedArtwork.technique || 'Not available'}
                  </Text>

                  <Text style={styles.detailLabel}>Department</Text>
                  <Text style={styles.detailText}>
                    {selectedArtwork.department || 'Not available'}
                  </Text>

                  <Text style={styles.detailLabel}>Culture</Text>
                  <Text style={styles.detailText}>
                    {selectedArtwork.culture || 'Not available'}
                  </Text>

                  <Text style={styles.detailLabel}>Description</Text>
                  <Text style={styles.detailText}>
                    {selectedArtwork.description ||
                      'No description available.'}
                  </Text>
                </>
              )}
            </ScrollView>
          ) : null}
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
    loadMoreButton: {
    backgroundColor: '#315C50',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
    marginVertical: 15,
    minHeight: 55,
  },
  container: {
    flex: 1,
    backgroundColor: '#F7F5F0',
  },
  header: {
    paddingHorizontal: 18,
    paddingTop: 16,
    paddingBottom: 12,
  },
  heading: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#203D35',
  },
  subtitle: {
    fontSize: 16,
    color: '#444444',
    marginTop: 4,
  },
  searchContainer: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginVertical: 10,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#777777',
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 17,
    minHeight: 50,
    color: '#222222',
  },
  searchButton: {
    backgroundColor: '#315C50',
    paddingHorizontal: 18,
    minHeight: 50,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  searchButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#203D35',
    marginHorizontal: 18,
    marginTop: 12,
    marginBottom: 8,
  },
  list: {
    paddingHorizontal: 10,
    paddingBottom: 12,
  },
  row: {
    justifyContent: 'space-between',
  },
  artCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 9,
    marginBottom: 14,
    elevation: 2,
  },
  artworkButton: {
    flex: 1,
  },
  artImage: {
    width: '100%',
    height: 150,
    borderRadius: 8,
    backgroundColor: '#E8E8E8',
  },
  noImage: {
    height: 150,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E8E8E8',
  },
  artTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222222',
    marginTop: 9,
  },
  artist: {
    fontSize: 16,
    color: '#444444',
    marginTop: 4,
  },
  date: {
    fontSize: 15,
    color: '#555555',
    marginTop: 4,
  },
  favouriteButton: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 5,
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
  },
  heart: {
    fontSize: 25,
    color: '#A12E42',
    marginRight: 7,
  },
  favouriteLabel: {
    fontSize: 16,
    color: '#333333',
    fontWeight: '600',
  },
  bottomNavigation: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#DDDDDD',
    minHeight: 60,
  },
  navButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 60,
  },
  navText: {
    fontSize: 17,
    color: '#444444',
  },
  activeNav: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#315C50',
  },
  messageContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emptyText: {
    fontSize: 17,
    color: '#444444',
    textAlign: 'center',
  },
  errorText: {
    fontSize: 17,
    color: '#A12E42',
    textAlign: 'center',
  },
  loader: {
    marginTop: 40,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#F7F5F0',
  },
  modalHeader: {
    minHeight: 60,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backButton: {
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  backText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#315C50',
  },
  detailFavourite: {
    minWidth: 48,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailContent: {
    padding: 18,
    paddingBottom: 40,
  },
  detailImage: {
    width: '100%',
    height: 280,
    backgroundColor: '#EEEEEE',
    borderRadius: 12,
    marginBottom: 20,
  },
  detailTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#203D35',
  },
  detailArtist: {
    fontSize: 20,
    color: '#444444',
    marginTop: 8,
    marginBottom: 18,
  },
  detailLabel: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#203D35',
    marginTop: 14,
  },
  detailText: {
    fontSize: 18,
    color: '#333333',
    lineHeight: 24,
    marginTop: 4,
  },
});
