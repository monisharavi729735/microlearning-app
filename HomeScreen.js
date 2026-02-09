import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Platform,
  Alert,
  ActivityIndicator,
  TextInput,
  Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as DocumentPicker from 'expo-document-picker';
import { getAllSets, saveCustomSet, deleteCustomSet } from './cardSets';
import { generateCardSetFromDocument, validateCardSet } from './aiShredder';

export default function HomeScreen({ navigation }) {
  const [cardSets, setCardSets] = useState({});
  const [loading, setLoading] = useState(true);
  const [uploadModalVisible, setUploadModalVisible] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [setTitle, setSetTitle] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);

  useEffect(() => {
    loadCardSets();
  }, []);

  const loadCardSets = async () => {
    try {
      const sets = await getAllSets();
      setCardSets(sets);
    } catch (error) {
      console.error('Error loading card sets:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCategorySelect = (setId) => {
    const selectedSet = cardSets[setId];
    navigation.navigate('Learning', { 
      cardSet: selectedSet,
      setId: setId 
    });
  };

  const handleUploadDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['text/*', 'application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
        copyToCacheDirectory: true,
      });

      if (result.type === 'cancel' || !result.assets || result.assets.length === 0) {
        return;
      }

      const file = result.assets[0];
      setSelectedFile(file);
      setUploadModalVisible(true);
    } catch (error) {
      Alert.alert('Error', 'Failed to pick document: ' + error.message);
    }
  };

  const handleGenerateCardSet = async () => {
    if (!setTitle.trim()) {
      Alert.alert('Error', 'Please enter a title for your learning set');
      return;
    }

    if (!selectedFile) {
      Alert.alert('Error', 'Please select a document first');
      return;
    }

    setProcessing(true);

    try {
      // Read file content using File API when available, otherwise fall back
      // to FileSystem.readAsStringAsync. This avoids "file.readAsString is not a function" errors.
      const readFileContent = async (uri) => {
        try {
          if (typeof File !== 'undefined' && typeof File === 'function') {
            const f = new File(uri);
            if (f && typeof f.readAsString === 'function') {
              return await f.readAsString();
            }
          }
        } catch (e) {
          // ignore and fallback
        }

        if (FileSystem && typeof FileSystem.readAsStringAsync === 'function') {
          return await FileSystem.readAsStringAsync(uri);
        }

        throw new Error('No supported file read API available');
      };

      const fileContent = await readFileContent(selectedFile.uri);

      // Check if content is too short
      if (fileContent.length < 100) {
        Alert.alert('Error', 'Document is too short. Please upload a document with at least 100 characters.');
        setProcessing(false);
        return;
      }

      // Generate card set using AI
      // Note: You need to add your API key in aiShredder.js
      const generatedSet = await generateCardSetFromDocument(
        fileContent,
        setTitle,
        'gemini' // or 'openai'
      );

      // Validate the generated set
      if (!validateCardSet(generatedSet)) {
        throw new Error('Generated card set is invalid');
      }

      // Create set ID from title
      const setId = 'custom-' + setTitle.toLowerCase().replace(/[^a-z0-9]/g, '-');

      // Prepare set data
      const setData = {
        id: setId,
        title: generatedSet.title || setTitle,
        description: generatedSet.description || 'Custom learning set',
        icon: '📄',
        color: ['#43e97b', '#38f9d7'], // Green gradient for custom sets
        cards: generatedSet.cards,
        isCustom: true,
        createdAt: new Date().toISOString(),
      };

      // Save to storage
      const saved = await saveCustomSet(setId, setData);

      if (saved) {
        Alert.alert(
          'Success! 🎉',
          `Created "${setData.title}" with ${setData.cards.length} cards!`,
          [
            {
              text: 'Start Learning',
              onPress: () => {
                setUploadModalVisible(false);
                loadCardSets();
                setTimeout(() => handleCategorySelect(setId), 500);
              }
            },
            {
              text: 'View All Sets',
              onPress: () => {
                setUploadModalVisible(false);
                loadCardSets();
              }
            }
          ]
        );

        setSetTitle('');
        setSelectedFile(null);
      } else {
        throw new Error('Failed to save card set');
      }
    } catch (error) {
      console.error('Error generating card set:', error);
      Alert.alert(
        'Generation Failed',
        'Could not generate learning cards. This might be because:\n\n' +
        '1. API key is not configured (check aiShredder.js)\n' +
        '2. Network connection issue\n' +
        '3. Document format not supported\n\n' +
        'Error: ' + error.message
      );
    } finally {
      setProcessing(false);
    }
  };

  const handleDeleteCustomSet = (setId) => {
    Alert.alert(
      'Delete Set',
      'Are you sure you want to delete this custom learning set?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await deleteCustomSet(setId);
            loadCardSets();
          }
        }
      ]
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#667eea" />
        <Text style={styles.loadingText}>Loading your learning sets...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Growth Feed 🚀</Text>
          <Text style={styles.headerSubtitle}>Choose your learning path</Text>
        </View>

        {/* Upload Button */}
        <TouchableOpacity
          style={styles.uploadButton}
          onPress={handleUploadDocument}
        >
          <LinearGradient
            colors={['#1d0d04', '#703d15']}
            style={styles.uploadGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={styles.uploadIcon}>📄</Text>
            <View style={styles.uploadTextContainer}>
              <Text style={styles.uploadTitle}>Create Custom Set</Text>
              <Text style={styles.uploadSubtitle}>Upload a document to generate cards</Text>
            </View>
            <Text style={styles.uploadArrow}>→</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Categories */}
        <Text style={styles.sectionTitle}>Built-in Learning Sets</Text>
        
        {Object.values(cardSets)
          .filter(set => !set.isCustom)
          .map((set) => (
            <CategoryCard
              key={set.id}
              set={set}
              onPress={() => handleCategorySelect(set.id)}
            />
          ))}

        {/* Custom Sets */}
        {Object.values(cardSets).some(set => set.isCustom) && (
          <>
            <Text style={styles.sectionTitle}>Your Custom Sets</Text>
            {Object.values(cardSets)
              .filter(set => set.isCustom)
              .map((set) => (
                <CategoryCard
                  key={set.id}
                  set={set}
                  onPress={() => handleCategorySelect(set.id)}
                  onDelete={() => handleDeleteCustomSet(set.id)}
                  isCustom
                />
              ))}
          </>
        )}

        <View style={styles.bottomPadding} />
      </ScrollView>

      {/* Upload Modal */}
      <Modal
        visible={uploadModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setUploadModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Create Learning Set</Text>
            
            {selectedFile && (
              <View style={styles.fileInfo}>
                <Text style={styles.fileIcon}>📄</Text>
                <Text style={styles.fileName} numberOfLines={1}>
                  {selectedFile.name}
                </Text>
              </View>
            )}

            <TextInput
              style={styles.input}
              placeholder="Enter set title (e.g., 'React Fundamentals')"
              placeholderTextColor="#999"
              value={setTitle}
              onChangeText={setSetTitle}
              autoFocus
            />

            <Text style={styles.modalHint}>
              💡 The AI will analyze your document and create 5-8 bite-sized learning cards
            </Text>

            {processing ? (
              <View style={styles.processingContainer}>
                <ActivityIndicator size="large" color="#667eea" />
                <Text style={styles.processingText}>Generating cards...</Text>
                <Text style={styles.processingSubtext}>This may take 10-30 seconds</Text>
              </View>
            ) : (
              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={styles.modalButtonSecondary}
                  onPress={() => {
                    setUploadModalVisible(false);
                    setSetTitle('');
                    setSelectedFile(null);
                  }}
                >
                  <Text style={styles.modalButtonSecondaryText}>Cancel</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.modalButtonPrimary}
                  onPress={handleGenerateCardSet}
                >
                  <Text style={styles.modalButtonPrimaryText}>Generate Cards</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

function CategoryCard({ set, onPress, onDelete, isCustom }) {
  return (
    <TouchableOpacity 
      style={styles.categoryCard} 
      onPress={onPress}
      activeOpacity={0.7}
    >
      <LinearGradient
        colors={set.color}
        style={styles.categoryGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.categoryContent}>
          <View style={styles.categoryLeft}>
            <Text style={styles.categoryIcon}>{set.icon}</Text>
            <View style={styles.categoryInfo}>
              <Text style={styles.categoryTitle}>{set.title}</Text>
              <Text style={styles.categoryDescription}>{set.description}</Text>
              <Text style={styles.categoryCount}>{set.cards.length} cards</Text>
            </View>
          </View>
          
          <View style={styles.categoryRight}>
            {isCustom && (
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={(e) => {
                  e.stopPropagation();
                  onDelete();
                }}
              >
                <Text style={styles.deleteButtonText}>🗑️</Text>
              </TouchableOpacity>
            )}
            <Text style={styles.categoryArrow}>→</Text>
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#202020',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 25,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 25 : 25,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#f8f9fa',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#d3d3d3',
  },
  uploadButton: {
    marginHorizontal: 20,
    marginBottom: 30,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  uploadGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  uploadIcon: {
    fontSize: 40,
    marginRight: 15,
  },
  uploadTextContainer: {
    flex: 1,
  },
  uploadTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  uploadSubtitle: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  uploadArrow: {
    fontSize: 24,
    color: 'white',
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#f8f9fa',
    marginHorizontal: 20,
    marginBottom: 15,
    marginTop: 10,
  },
  categoryCard: {
    marginHorizontal: 20,
    marginBottom: 15,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  categoryGradient: {
    padding: 20,
  },
  categoryContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  categoryIcon: {
    fontSize: 40,
    marginRight: 15,
  },
  categoryInfo: {
    flex: 1,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  categoryDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 6,
  },
  categoryCount: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '600',
  },
  categoryRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deleteButton: {
    padding: 8,
    marginRight: 5,
  },
  deleteButtonText: {
    fontSize: 20,
  },
  categoryArrow: {
    fontSize: 24,
    color: 'white',
    fontWeight: 'bold',
  },
  bottomPadding: {
    height: 40,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 25,
    width: '100%',
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 20,
    textAlign: 'center',
  },
  fileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
  },
  fileIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  fileName: {
    flex: 1,
    fontSize: 14,
    color: '#333',
  },
  input: {
    borderWidth: 2,
    borderColor: '#e0e0e0',
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    marginBottom: 15,
    color: '#1a1a1a',
  },
  modalHint: {
    fontSize: 13,
    color: '#666',
    marginBottom: 25,
    lineHeight: 18,
  },
  processingContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  processingText: {
    marginTop: 15,
    fontSize: 16,
    fontWeight: '600',
    color: '#667eea',
  },
  processingSubtext: {
    marginTop: 5,
    fontSize: 13,
    color: '#999',
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  modalButtonSecondary: {
    flex: 1,
    padding: 15,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    alignItems: 'center',
  },
  modalButtonSecondaryText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
  },
  modalButtonPrimary: {
    flex: 1,
    padding: 15,
    borderRadius: 12,
    backgroundColor: '#667eea',
    alignItems: 'center',
  },
  modalButtonPrimaryText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
});
