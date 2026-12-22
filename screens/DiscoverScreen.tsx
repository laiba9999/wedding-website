
import React, {
  useState,
  useRef,
  useMemo,
  useCallback,
  useEffect,
  useLayoutEffect,
} from 'react';

import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ImageBackground,
  Animated,
  ScrollView,
  useWindowDimensions,
} from 'react-native';

import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from 'react-native-gesture-handler';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useIsFocused } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import ProfileDetails from '../components/ProfileDetails';


// ==========================================
// 1. PROFILE DATA
// ==========================================

const demoPhoto = require('../assets/profiles/amira.jpg');

const profiles = [
  {
    id: 1,
    name: 'Amira',
    age: 29,
    occupation: 'Pharmacist',
    location: 'North London',
    distance: '3 mi',
    verified: true,

    photos: [
      demoPhoto,
      require('../assets/profiles/amira-2.jpg'),
      require('../assets/profiles/amira-3.jpg'),
    ],

    tags: [
      'Practising',
      'Prays 5×',
      'Marriage in 1–2 yrs',
    ],

    about:
      'I love travelling, discovering new coffee spots and spending time with family. Looking for someone to share new experiences with.',

    faithValues: [
      'Practising Muslim',
      'Prays five times a day',
      'Family-oriented',
      'Marriage in 1–2 years',
    ],

    interests: [
      'Travelling',
      'Coffee',
      'Cooking',
      'Fitness',
    ],

    prompt:
      'A slow morning, good coffee and a long walk somewhere new.',

    lookingFor:
      'Someone kind, ambitious, emotionally mature and intentional about marriage.',
  },

  {
    id: 2,
    name: 'Sara',
    age: 27,
    occupation: 'Accountant',
    location: 'West London',
    distance: '5 mi',
    verified: true,

    photos: [
      require('../assets/profiles/sara.jpg'),
      require('../assets/profiles/sara-2.jpg'),
    ],

    tags: [
      'Practising',
      'Non-smoker',
      'Marriage in 1–2 yrs',
    ],

    about:
      'A big foodie who loves exploring new cities, reading and spending time with friends.',

    faithValues: [
      'Practising Muslim',
      'Family-oriented',
      'Non-smoker',
    ],

    interests: [
      'Restaurants',
      'Reading',
      'Travel',
      'Photography',
    ],

    prompt:
      'Finding a new brunch spot and spending the afternoon with family.',

    lookingFor:
      'Someone thoughtful, funny and serious about building a future together.',
  },

  {
    id: 3,
    name: 'Yasmin',
    age: 30,
    occupation: 'Doctor',
    location: 'South London',
    distance: '8 mi',
    verified: false,

    photos: [
      require('../assets/profiles/yasmin.jpg'),
      // require('../assets/profiles/yasmin-2.jpg'),
    ],

    tags: [
      'Practising',
      'Family-oriented',
      'Marriage in 1–2 yrs',
    ],

    about:
      'I enjoy staying active, discovering new places and having meaningful conversations.',

    faithValues: [
      'Practising Muslim',
      'Family-oriented',
      'Marriage-minded',
    ],

    interests: [
      'Fitness',
      'Hiking',
      'Photography',
      'Cooking',
    ],

    prompt:
      'An early morning hike followed by a home-cooked meal.',

    lookingFor:
      'Someone compassionate, grounded and motivated.',
  },
];


// ==========================================
// 2. ANALYTICS
// ==========================================

function trackEvent(
  eventType: string,
  profileId: number,
  extraData: Record<string, unknown> = {},
) {
  const event = {
    viewerUserId: 101,
    viewedUserId: profileId,
    eventType,
    source: 'DISCOVER',
    timestamp: new Date().toISOString(),
    ...extraData,
  };

  console.log(
    '[QALB ANALYTICS]',
    JSON.stringify(event)
  );
}


// ==========================================
// 3. DISCOVER SCREEN
// ==========================================

export default function DiscoverScreen() {

  const { width } = useWindowDimensions();

  const isFocused = useIsFocused();


  // CURRENT PROFILE

  const [profileIndex, setProfileIndex] = useState(0);

  const profile = profiles[profileIndex];

  const profileId = profile?.id;


  // CURRENT PHOTOGRAPH

  const [photoIndex, setPhotoIndex] = useState(0);

  const photoIndexRef = useRef(0);

  const currentPhoto =
    profile?.photos[photoIndex] ??
    profile?.photos[0];


  // FAVOURITES

  const [favourites, setFavourites] =
    useState<number[]>([]);

  const isFavourite =
    profile !== undefined &&
    favourites.includes(profile.id);


  // SCREEN DIMENSIONS

  const [viewportHeight, setViewportHeight] =
    useState(0);

  const cardWidth = useRef(0);


  // ANIMATION

  const translateX = useRef(
    new Animated.Value(0)
  ).current;

  const isAnimating = useRef(false);

  const isDragging = useRef(false);


  // PROFILE VIEW TRACKING

  const scrollY = useRef(0);

  const viewedProfiles = useRef(
    new Set<number>()
  );

  const viewTimer = useRef<
    ReturnType<typeof setTimeout> | null
  >(null);

  const profileViewThreshold = 160;


  // ========================================
  // 4. CLEAR PROFILE VIEW TIMER
  // ========================================

  const clearViewTimer = useCallback(() => {

    if (viewTimer.current !== null) {

      clearTimeout(viewTimer.current);

      viewTimer.current = null;

    }

  }, []);


  // ========================================
  // 5. RESET WHEN PROFILE CHANGES
  // ========================================

  useLayoutEffect(() => {

    translateX.stopAnimation();

    translateX.setValue(0);

    scrollY.current = 0;

    isAnimating.current = false;

    isDragging.current = false;

    photoIndexRef.current = 0;

    setPhotoIndex(0);

    clearViewTimer();

    return clearViewTimer;

  }, [
    profileId,
    translateX,
    clearViewTimer,
  ]);


  // ========================================
  // 6. PROFILE IMPRESSIONS
  // ========================================

  useEffect(() => {

    if (profileId !== undefined && isFocused) {

      trackEvent(
        'PROFILE_IMPRESSION',
        profileId
      );

    }

    return clearViewTimer;

  }, [
    profileId,
    isFocused,
    clearViewTimer,
  ]);


  // ========================================
  // 7. CHANGE PHOTOGRAPH
  // ========================================

  const changePhoto = useCallback((
    direction: 'next' | 'previous'
  ) => {

    if (
      !profile ||
      isAnimating.current ||
      isDragging.current
    ) {
      return;
    }

    const previousIndex = photoIndexRef.current;

    const newIndex =
      direction === 'next'
        ? Math.min(
            previousIndex + 1,
            profile.photos.length - 1
          )
        : Math.max(
            previousIndex - 1,
            0
          );

    if (newIndex === previousIndex) {
      return;
    }

    photoIndexRef.current = newIndex;

    setPhotoIndex(newIndex);

    trackEvent(
      'PROFILE_PHOTO_VIEWED',
      profile.id,
      {
        photoIndex: newIndex,
        photoNumber: newIndex + 1,
        totalPhotos: profile.photos.length,
      }
    );

  }, [profile]);


  // ========================================
  // 8. TRACK EXTENDED PROFILE VIEWS
  // ========================================

  const handleScroll = (offset: number) => {

    scrollY.current = offset;

    if (
      !profile ||
      !isFocused ||
      isAnimating.current ||
      isDragging.current ||
      offset < profileViewThreshold
    ) {

      clearViewTimer();

      return;

    }

    if (viewedProfiles.current.has(profile.id)) {
      return;
    }

    if (viewTimer.current !== null) {
      return;
    }

    const viewedId = profile.id;

    viewTimer.current = setTimeout(() => {

      viewTimer.current = null;

      if (
        scrollY.current >= profileViewThreshold &&
        !isAnimating.current &&
        !isDragging.current &&
        !viewedProfiles.current.has(viewedId)
      ) {

        viewedProfiles.current.add(viewedId);

        trackEvent(
          'PROFILE_VIEWED',
          viewedId
        );

      }

    }, 1000);

  };


  // ========================================
  // 9. LIKE OR DISLIKE
  // ========================================

  const swipe = useCallback((
    direction: 'left' | 'right'
  ) => {

    if (!profile || isAnimating.current) {
      return;
    }

    isAnimating.current = true;

    clearViewTimer();

    const eventType =
      direction === 'left'
        ? 'PROFILE_DISLIKED'
        : 'PROFILE_LIKED';

    const nextProfile = () => {

      trackEvent(
        eventType,
        profile.id,
        {
          extendedProfileViewed:
            viewedProfiles.current.has(profile.id),
        }
      );

      setProfileIndex(previous => previous + 1);

    };


    // If reading the extended profile,
    // move directly to the next person.

    if (scrollY.current > 40) {

      nextProfile();

      return;

    }


    // Otherwise animate the photograph.

    Animated.timing(translateX, {

      toValue:
        direction === 'right'
          ? width * 1.5
          : -width * 1.5,

      duration: 250,

      useNativeDriver: true,

    }).start(({ finished }) => {

      if (finished) {

        nextProfile();

      } else {

        translateX.setValue(0);

        isAnimating.current = false;

      }

    });

  }, [
    profile,
    width,
    translateX,
    clearViewTimer,
  ]);


  // ========================================
  // 10. FAVOURITES
  // ========================================

  const toggleFavourite = () => {

    if (!profile || isAnimating.current) {
      return;
    }

    if (isFavourite) {

      setFavourites(previous =>
        previous.filter(id => id !== profile.id)
      );

      trackEvent(
        'PROFILE_UNFAVOURITED',
        profile.id
      );

    } else {

      setFavourites(previous => [
        ...previous,
        profile.id,
      ]);

      trackEvent(
        'PROFILE_FAVOURITED',
        profile.id
      );

    }

  };


  // ========================================
  // 11. RESET CARD POSITION
  // ========================================

  const resetPosition = useCallback(() => {

    Animated.spring(translateX, {

      toValue: 0,

      friction: 7,

      tension: 60,

      useNativeDriver: true,

    }).start();

  }, [translateX]);


  // ========================================
  // 12. NATIVE SCROLL GESTURE
  // ========================================

  const scrollGesture = useMemo(
    () => Gesture.Native(),
    [profileId]
  );


  // ========================================
  // 13. TAP AND SWIPE GESTURES
  // ========================================

  const cardGesture = useMemo(() => {

    // TAP GESTURE

    const tapGesture = Gesture.Tap()

    .maxDuration(400)

    .maxDistance(10)

    .runOnJS(true)

    .blocksExternalGesture(scrollGesture)

    .onEnd((event, success) => {

        if (!success || isAnimating.current) {
        return;
        }

        const measuredWidth =
        cardWidth.current || width - 24;

        console.log('[QALB TAP]', {
        profileId: profileId,
        touchX: event.x,
        cardWidth: measuredWidth,
        });

        if (event.x < measuredWidth / 2) {

        changePhoto('previous');

        } else {

        changePhoto('next');

        }

    });


    // PAN GESTURE
    // Moves between people.

    const panGesture = Gesture.Pan()

      .activeOffsetX([-15, 15])

      .failOffsetY([-12, 12])

      .maxPointers(1)

      .runOnJS(true)

      .blocksExternalGesture(scrollGesture)

      .onStart(() => {

        if (isAnimating.current) {
          return;
        }

        isDragging.current = true;

        translateX.stopAnimation();

        clearViewTimer();

      })

      .onUpdate((event) => {

        if (
          !isAnimating.current &&
          isDragging.current
        ) {

          translateX.setValue(
            event.translationX
          );

        }

      })

      .onEnd((event, success) => {

        if (
          !success ||
          !isDragging.current ||
          isAnimating.current
        ) {
          return;
        }

        isDragging.current = false;

        if (event.translationX > 100) {

          swipe('right');

        } else if (event.translationX < -100) {

          swipe('left');

        } else {

          resetPosition();

        }

      })

      .onFinalize(() => {

        if (isDragging.current) {

          isDragging.current = false;

          if (!isAnimating.current) {

            resetPosition();

          }

        }

      });


    // Only one gesture can win.
    // A tap cannot also become a swipe.

    return Gesture.Race(
      panGesture,
      tapGesture
    );

  }, [
    profileId,
    width,
    translateX,
    swipe,
    changePhoto,
    resetPosition,
    clearViewTimer,
    scrollGesture,
  ]);


  // ========================================
  // 14. CARD ROTATION
  // ========================================

  const rotation = translateX.interpolate({

    inputRange: [-width, 0, width],

    outputRange: [
      '-18deg',
      '0deg',
      '18deg',
    ],

    extrapolate: 'clamp',

  });


  // ========================================
  // 15. SCREEN INTERFACE
  // ========================================

  return (

    <GestureHandlerRootView style={styles.root}>

      <SafeAreaView
        style={styles.container}
        edges={['top', 'left', 'right']}
      >

        {/* FIXED HEADER */}

        <View style={styles.header}>

          <View style={styles.brand}>

            <Text style={styles.logo}>
              qb
            </Text>

            <Text style={styles.brandName}>
              Qalb
            </Text>

          </View>

          <Pressable
            style={styles.filterButton}
            onPress={() =>
              console.log('Filters pressed')
            }
            accessibilityRole="button"
            accessibilityLabel="Filters"
          >

            <Ionicons
              name="options-outline"
              size={24}
              color="#241C22"
            />

          </Pressable>

        </View>


        {/* MAIN CONTENT AREA */}

        <View
          style={styles.contentArea}
          onLayout={(event) => {

            setViewportHeight(
              event.nativeEvent.layout.height
            );

          }}
        >

          {profile ? (

            viewportHeight > 0 ? (

              <>

                {/* VERTICAL SCROLLING */}

                <GestureDetector
                  key={profile.id}
                  gesture={scrollGesture}
                >

                  <ScrollView
                    style={styles.scrollView}
                    contentContainerStyle={
                      styles.scrollContent
                    }
                    showsVerticalScrollIndicator={false}
                    directionalLockEnabled={true}
                    scrollEventThrottle={16}
                    onScroll={(event) => {

                      handleScroll(
                        event.nativeEvent.contentOffset.y
                      );

                    }}
                  >

                    {/* INITIAL PROFILE VIEW */}

                    <View
                      style={{
                        height: viewportHeight,
                      }}
                    >

                      {/* TAP AND SWIPE DETECTOR */}

                      <GestureDetector
                        gesture={cardGesture}
                      >

                        <Animated.View
                          collapsable={false}
                          onLayout={(event) => {

                            cardWidth.current =
                              event.nativeEvent.layout.width;

                          }}
                          style={[
                            styles.cardWrapper,
                            {
                              height: Math.max(
                                0,
                                viewportHeight - 52
                              ),

                              transform: [
                                { translateX },
                                { rotate: rotation },
                              ],
                            },
                          ]}
                        >

                          <ImageBackground
                            source={currentPhoto}
                            style={styles.profileCard}
                            resizeMode="cover"
                            onError={(event) => {

                              console.log(
                                '[PHOTO ERROR]',
                                event.nativeEvent.error
                              );

                            }}
                          >

                            {/* GRADIENT */}

                            <LinearGradient
                              colors={[
                                'rgba(0,0,0,0.35)',
                                'rgba(0,0,0,0)',
                                'rgba(0,0,0,0)',
                                'rgba(0,0,0,0.95)',
                              ]}
                              locations={[
                                0,
                                0.22,
                                0.45,
                                1,
                              ]}
                              style={
                                StyleSheet.absoluteFill
                              }
                              pointerEvents="none"
                            />


                            {/* PHOTO INDICATORS */}

                            <View
                              style={styles.photoIndicators}
                              pointerEvents="none"
                            >

                              {profile.photos.map(
                                (_, index) => (

                                  <View
                                    key={index}
                                    style={[
                                      styles.indicator,

                                      index === photoIndex &&
                                        styles.activeIndicator,
                                    ]}
                                  />

                                )
                              )}

                            </View>


                            {/* VERIFIED BADGE */}

                            {profile.verified && (

                              <View
                                style={styles.verifiedBadge}
                                pointerEvents="none"
                              >

                                <Ionicons
                                  name="shield-checkmark-outline"
                                  size={16}
                                  color="#723C83"
                                />

                                <Text
                                  style={styles.verifiedText}
                                >
                                  Verified
                                </Text>

                              </View>

                            )}


                            {/* PROFILE INFORMATION */}

                            <View
                              style={styles.profileInfo}
                              pointerEvents="none"
                            >

                              <Text
                                style={styles.profileName}
                              >
                                {profile.name}, {profile.age}
                              </Text>

                              <Text
                                style={styles.profileSubtitle}
                              >
                                {profile.occupation}
                                {' · '}
                                {profile.location}
                                {' · '}
                                {profile.distance}
                              </Text>


                              {/* PROFILE TAGS */}

                              <View
                                style={styles.tagsContainer}
                              >

                                {profile.tags.map((tag) => (

                                  <View
                                    key={tag}
                                    style={styles.tag}
                                  >

                                    <Text
                                      style={styles.tagText}
                                    >
                                      {tag}
                                    </Text>

                                  </View>

                                ))}

                              </View>

                            </View>

                          </ImageBackground>

                        </Animated.View>

                      </GestureDetector>

                    </View>


                    {/* EXTENDED PROFILE */}

                    <ProfileDetails
                      profile={profile}
                    />

                  </ScrollView>

                </GestureDetector>


                {/* FIXED ACTION BUTTONS */}

                <View
                  style={styles.actions}
                  pointerEvents="box-none"
                >

                  {/* DISLIKE */}

                  <Pressable
                    style={styles.passButton}
                    onPress={() => swipe('left')}
                    accessibilityRole="button"
                    accessibilityLabel="Dislike profile"
                  >

                    <Ionicons
                      name="close"
                      size={32}
                      color="#241C22"
                    />

                  </Pressable>


                  {/* FAVOURITE */}

                  <Pressable
                    style={[
                      styles.starButton,

                      isFavourite &&
                        styles.starButtonActive,
                    ]}
                    onPress={toggleFavourite}
                    accessibilityRole="button"
                    accessibilityLabel={
                      isFavourite
                        ? 'Remove favourite'
                        : 'Save favourite'
                    }
                    accessibilityState={{
                      selected: isFavourite,
                    }}
                  >

                    <Ionicons
                      name={
                        isFavourite
                          ? 'star'
                          : 'star-outline'
                      }
                      size={25}
                      color={
                        isFavourite
                          ? '#FFFFFF'
                          : '#241C22'
                      }
                    />

                  </Pressable>


                  {/* LIKE */}

                  <Pressable
                    style={styles.likeButton}
                    onPress={() => swipe('right')}
                    accessibilityRole="button"
                    accessibilityLabel="Like profile"
                  >

                    <Ionicons
                      name="heart"
                      size={32}
                      color="#FFFFFF"
                    />

                  </Pressable>

                </View>

              </>

            ) : null

          ) : (

            /* NO MORE PROFILES */

            <View style={styles.emptyState}>

              <Ionicons
                name="people-outline"
                size={48}
                color="#60244E"
              />

              <Text style={styles.emptyTitle}>
                You're all caught up
              </Text>

              <Text style={styles.emptySubtitle}>
                You've viewed all available profiles.
              </Text>

              <Pressable
                style={styles.restartButton}
                onPress={() => setProfileIndex(0)}
              >

                <Text style={styles.restartText}>
                  Restart demo
                </Text>

              </Pressable>

            </View>

          )}

        </View>

      </SafeAreaView>

    </GestureHandlerRootView>

  );

}


// ==========================================
// 16. STYLING
// ==========================================

const styles = StyleSheet.create({

  root: {
    flex: 1,
  },

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
  },


  // HEADER

  header: {
    height: 64,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 8,
  },

  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  logo: {
    fontSize: 30,
    fontWeight: '700',
    color: '#60244E',
  },

  brandName: {
    fontSize: 28,
    fontWeight: '600',
    fontFamily: 'Georgia',
    color: '#60244E',
  },

  filterButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EEEEEE',
    justifyContent: 'center',
    alignItems: 'center',
  },


  // CONTENT

  contentArea: {
    flex: 1,
    position: 'relative',
    overflow: 'hidden',
  },

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    paddingBottom: 104,
  },


  // PROFILE CARD

  cardWrapper: {
    width: '100%',
  },

  profileCard: {
    flex: 1,
    backgroundColor: '#D5C1AD',
    borderRadius: 28,
    overflow: 'hidden',
  },


  // PHOTO INDICATORS

  photoIndicators: {
    flexDirection: 'row',
    gap: 5,
    marginHorizontal: 14,
    marginTop: 12,
  },

  indicator: {
    flex: 1,
    height: 3,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.45)',
  },

  activeIndicator: {
    backgroundColor: '#FFFFFF',
  },


  // VERIFIED BADGE

  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginTop: 12,
    marginLeft: 14,
    gap: 6,
  },

  verifiedText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#723C83',
  },


  // PROFILE INFORMATION

  profileInfo: {
    position: 'absolute',
    bottom: 50,
    left: 18,
    right: 18,
  },

  profileName: {
    fontSize: 36,
    fontFamily: 'Georgia',
    fontWeight: '600',
    color: '#FFFFFF',
  },

  profileSubtitle: {
    fontSize: 14,
    color: '#FFFFFF',
    marginTop: 5,
  },


  // TAGS

  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginTop: 12,
  },

  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    backgroundColor: 'rgba(0,0,0,0.25)',
  },

  tagText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#FFFFFF',
  },


  // FIXED ACTION BUTTONS

  actions: {
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 28,
    zIndex: 10,
  },

  passButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 6,
  },

  starButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 5,
  },

  starButtonActive: {
    backgroundColor: '#60244E',
  },

  likeButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#60244E',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 6,
  },


  // EMPTY STATE

  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 24,
  },

  emptyTitle: {
    fontSize: 25,
    fontWeight: '600',
    color: '#241C22',
  },

  emptySubtitle: {
    fontSize: 15,
    color: '#777777',
    textAlign: 'center',
  },

  restartButton: {
    backgroundColor: '#60244E',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 25,
    marginTop: 12,
  },

  restartText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 15,
  },

});
