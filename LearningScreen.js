import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Animated,
  Dimensions,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width, height } = Dimensions.get('window');

export default function LearningScreen({ route, navigation }) {
  const { cardSet, setId } = route.params;
  
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [streak, setStreak] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answerSubmitted, setAnswerSubmitted] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [showHookInsight, setShowHookInsight] = useState(true);
  
  // Animation values
  const slideAnim = new Animated.Value(0);
  const successAnim = new Animated.Value(0);
  const celebrationAnims = Array(10).fill(0).map(() => new Animated.Value(0));

  useEffect(() => {
    loadStreak();
    animateCardEntry();
  }, []);

  useEffect(() => {
    if (showSuccess) {
      triggerSuccessAnimation();
    }
  }, [showSuccess]);

  const loadStreak = async () => {
    try {
      const savedStreak = await AsyncStorage.getItem(`streak_${setId}`);
      if (savedStreak !== null) {
        setStreak(parseInt(savedStreak));
      }
    } catch (error) {
      console.log('Error loading streak:', error);
    }
  };

  const saveStreak = async (newStreak) => {
    try {
      await AsyncStorage.setItem(`streak_${setId}`, newStreak.toString());
    } catch (error) {
      console.log('Error saving streak:', error);
    }
  };

  const animateCardEntry = () => {
    slideAnim.setValue(50);
    Animated.spring(slideAnim, {
      toValue: 0,
      tension: 50,
      friction: 7,
      useNativeDriver: true,
    }).start();
  };

  const triggerSuccessAnimation = () => {
    successAnim.setValue(0);
    Animated.sequence([
      Animated.spring(successAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();

    celebrationAnims.forEach((anim, index) => {
      anim.setValue(0);
      Animated.timing(anim, {
        toValue: 1,
        duration: 2000,
        delay: index * 100,
        useNativeDriver: true,
      }).start();
    });
  };

  const handleAnswerSelect = (index) => {
    if (!answerSubmitted) {
      setSelectedAnswer(index);
    }
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;
    
    setAnswerSubmitted(true);
    const currentCard = cardSet.cards[currentCardIndex];
    
    if (selectedAnswer === currentCard.correctAnswer) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      setShowSuccess(true);
      saveStreak(newStreak);
    } else {
      setStreak(0);
      setShowSuccess(false);
      saveStreak(0);
    }
  };

  const handleNextCard = () => {
    const nextIndex = (currentCardIndex + 1) % cardSet.cards.length;
    setCurrentCardIndex(nextIndex);
    setSelectedAnswer(null);
    setAnswerSubmitted(false);
    setShowSuccess(false);
    // reset to show hook/insight first on the next card
    setShowHookInsight(true);
    setShowQuiz(false);
    animateCardEntry();
  };

  const handleFinish = () => {
    // navigate back to the home screen when done
    try {
      navigation.navigate('Home');
    } catch (e) {
      navigation.popToTop();
    }
  };

  const handleGoBack = () => {
    navigation.goBack();
  };

  const currentCard = cardSet.cards[currentCardIndex];

  const getOptionStyle = (index) => {
    if (!answerSubmitted) {
      return selectedAnswer === index ? styles.optionSelected : styles.option;
    }
    
    if (index === currentCard.correctAnswer) {
      return styles.optionCorrect;
    }
    
    if (index === selectedAnswer && selectedAnswer !== currentCard.correctAnswer) {
      return styles.optionWrong;
    }
    
    return styles.option;
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <LinearGradient
        colors={cardSet.color || ['#667eea', '#764ba2']}
        style={styles.gradient}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Success Confetti */}
          {showSuccess && (
            <View style={styles.confettiContainer}>
              {celebrationAnims.map((anim, index) => (
                <Animated.Text
                  key={index}
                  style={[
                    styles.confetti,
                    {
                      left: Math.random() * width,
                      transform: [
                        {
                          translateY: anim.interpolate({
                            inputRange: [0, 1],
                            outputRange: [0, height],
                          }),
                        },
                        {
                          rotate: anim.interpolate({
                            inputRange: [0, 1],
                            outputRange: ['0deg', '720deg'],
                          }),
                        },
                      ],
                      opacity: anim.interpolate({
                        inputRange: [0, 0.5, 1],
                        outputRange: [1, 1, 0],
                      }),
                    },
                  ]}
                >
                  {['🎉', '⭐', '🔥', '✨', '💫'][index % 5]}
                </Animated.Text>
              ))}
            </View>
          )}

          {/* Back Button */}
          <TouchableOpacity style={styles.backButton} onPress={handleGoBack}>
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>

          {/* Set Title */}
          <View style={styles.setHeader}>
            <Text style={styles.setTitle}>{cardSet.icon} {cardSet.title}</Text>
            <Text style={styles.setProgress}>
              Card {currentCardIndex + 1} of {cardSet.cards.length}
            </Text>
          </View>

          {/* Streak Counter */}
          <View style={styles.streakContainer}>
            <Text style={styles.streakNumber}>🔥 {streak}</Text>
            <Text style={styles.streakLabel}>GROWTH STREAK</Text>
          </View>

          {/* Learning Card */}
          <Animated.View
            style={[
              styles.card,
              {
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            {/* Hook + Insight (separate, show first) */}
            {showHookInsight && (
              <>
                <Text style={styles.hook}>{currentCard.hook}</Text>

                <View style={styles.insightContainer}>
                  <Text style={styles.insight}>💡 {currentCard.insight}</Text>
                </View>

                <TouchableOpacity
                  style={[styles.nextButton, !showHookInsight && styles.nextButtonDisabled]}
                  onPress={() => {
                    setShowQuiz(true);
                    setShowHookInsight(false);
                  }}
                  disabled={!showHookInsight}
                >
                  <Text style={styles.nextButtonText}>➡️ Next</Text>
                </TouchableOpacity>
              </>
            )}

            {/* Quiz Section (shown after Next) */}
            {showQuiz && (
              <View style={styles.quizSection}>
                {/* Show question and options only before submit */}
                {!answerSubmitted && (
                  <>
                    <Text style={styles.question}>🤔 {currentCard.question}</Text>

                    {/* Options */}
                    <View style={styles.optionsContainer}>
                      {currentCard.options.map((option, index) => (
                        <TouchableOpacity
                          key={index}
                          style={getOptionStyle(index)}
                          onPress={() => handleAnswerSelect(index)}
                          disabled={answerSubmitted}
                        >
                          <Text style={styles.optionText}>{option}</Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </>
                )}

                {/* Success/Error Message stays visible after submit */}
                {answerSubmitted && (
                  <Animated.View
                    style={[
                      showSuccess ? styles.successMessage : styles.errorMessage,
                      {
                        transform: [
                          {
                            scale: successAnim.interpolate({
                              inputRange: [0, 1],
                              outputRange: [0.8, 1],
                            }),
                          },
                        ],
                      },
                    ]}
                  >
                    <Text style={styles.resultText}>
                      {showSuccess
                        ? "🎉 Correct! You're on fire! 🔥"
                        : `❌ Not quite! The correct answer was: ${currentCard.options[currentCard.correctAnswer]}`}
                    </Text>
                  </Animated.View>
                )}

                {/* Submit/Next Button */}
                {!answerSubmitted ? (
                  <TouchableOpacity
                    style={[
                      styles.submitButton,
                      selectedAnswer === null && styles.submitButtonDisabled,
                    ]}
                    onPress={handleSubmitAnswer}
                    disabled={selectedAnswer === null}
                  >
                    <Text style={styles.submitButtonText}>✅ Submit Answer</Text>
                  </TouchableOpacity>
                ) : (
                  // if this is the last card, show a finish button to go home
                  currentCardIndex === cardSet.cards.length - 1 ? (
                    <TouchableOpacity
                      style={styles.nextButton}
                      onPress={handleFinish}
                    >
                      <Text style={styles.nextButtonText}>🎉 You're done — Go Home</Text>
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity
                      style={styles.nextButton}
                      onPress={handleNextCard}
                    >
                      <Text style={styles.nextButtonText}>⬆️ Next Card</Text>
                    </TouchableOpacity>
                  )
                )}
              </View>
            )}
          </Animated.View>

          {/* Footer */}
          <Text style={styles.footer}>Keep learning! 🚀</Text>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#667eea',
  },
  gradient: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 10 : 10,
    paddingBottom: 40,
  },
  confettiContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: height,
    zIndex: 1000,
    pointerEvents: 'none',
  },
  confetti: {
    position: 'absolute',
    fontSize: 30,
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginBottom: 10,
  },
  backButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  setHeader: {
    marginBottom: 15,
    alignItems: 'center',
  },
  setTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  setProgress: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  streakContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
  },
  streakNumber: {
    fontSize: 40,
    fontWeight: 'bold',
    color: 'white',
  },
  streakLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '600',
    letterSpacing: 1,
    marginTop: 5,
  },
  card: {
    backgroundColor: 'transparent',
    borderRadius: 20,
    padding: 25,
    minHeight: 400,
  },
  hook: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    lineHeight: 36,
    marginBottom: 20,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  insightContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 15,
    padding: 20,
    marginBottom: 30,
    borderLeftWidth: 4,
    borderLeftColor: 'rgba(255, 255, 255, 0.5)',
  },
  insight: {
    fontSize: 16,
    lineHeight: 24,
    color: 'rgba(255, 255, 255, 0.95)',
  },
  quizSection: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 20,
    padding: 20,
  },
  question: {
    fontSize: 17,
    fontWeight: '600',
    color: 'white',
    marginBottom: 20,
    lineHeight: 24,
  },
  optionsContainer: {
    marginBottom: 20,
  },
  option: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  optionSelected: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 3,
    borderColor: '#667eea',
  },
  optionCorrect: {
    backgroundColor: '#4ade80',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  optionWrong: {
    backgroundColor: '#ef4444',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  optionText: {
    fontSize: 15,
    color: '#333',
    fontWeight: '500',
  },
  successMessage: {
    backgroundColor: '#4ade80',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
  },
  errorMessage: {
    backgroundColor: '#ef4444',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
  },
  resultText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 22,
  },
  submitButton: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
  },
  submitButtonDisabled: {
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  submitButtonText: {
    color: '#667eea',
    fontSize: 17,
    fontWeight: '700',
  },
  nextButton: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
  },
  nextButtonDisabled: {
    opacity: 0.6,
  },
  nextButtonText: {
    color: '#667eea',
    fontSize: 17,
    fontWeight: '700',
  },
  footer: {
    textAlign: 'center',
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 13,
    marginTop: 30,
  },
});
