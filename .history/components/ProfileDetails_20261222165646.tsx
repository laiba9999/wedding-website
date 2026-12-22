
import {
  View,
  Text,
  Image,
  StyleSheet,
} from 'react-native';

import type { ImageSourcePropType } from 'react-native';
import type { ComponentProps } from 'react';

import { fonts } from '../theme/typography';


import { Ionicons } from '@expo/vector-icons';


// ==========================================
// 1. TYPES
// ==========================================

type IconName = ComponentProps<typeof Ionicons>['name'];

type DetailField = {
  label: string;
  value: string;
  icon: IconName;
  emoji?: string;
  hideWhenNo?: boolean;
};

type ProfileDetailsProps = {
  profile: {
    id: number;
    name: string;
    age: number;
    occupation: string;
    location: string;
    distance: string;
    verified: boolean;
    photos: ImageSourcePropType[];
    about: string;
    faithValues: string[];
    interests: string[];
    prompt: string;
    lookingFor: string;
  };
};


// ==========================================
// 2. TEMPORARY EXTENDED PROFILE DATA
// ==========================================

// This is additional dummy data for Amira.
// Later, this information will come from the database.

const extendedProfiles: Record<number, {
  nationality: string;
  ethnicity: string;
  birthplace: string;
  personalityType: string;
  personalityDescription: string;
  personalityTraits: string[];
  faith: DetailField[];
  family: DetailField[];
  education: string;
  industry: string;
  workPreferences: string[];
  lifestyle: DetailField[];
  languages: string[];
}> = {

  1: {

    nationality: 'British',

    ethnicity: 'Pakistani',

    birthplace: 'Born in the UK',

    personalityType: 'Type B',

    personalityDescription:
      'Relaxed, flexible, goes with the flow.',

    personalityTraits: [
      'Funny',
      'Supportive',
      'Patient',
      'Communicative',
    ],

    faith: [
      {
        label: 'Sect',
        value: 'Sunni',
        emoji: '🌙',
        icon: 'moon-outline',
      },
      {
        label: 'Outlook',
        value: 'Balanced',
        emoji: '⚖️',
        icon: 'compass-outline',
      },
      {
        label: 'Prayer',
        value: 'Prays 5 times a day',
        emoji: '🤲',
        icon: 'time-outline',
      },
      {
        label: 'Modesty',
        value: 'Modest',
        emoji: '🧕',
        icon: 'shield-outline',
      },
      {
        label: 'Mawlid',
        value: 'Mawlid sometimes',
        emoji: '✨',
        icon: 'star-outline',
        hideWhenNo: true,
      },
      {
        label: 'Hafiza',
        value: 'No',
        emoji: '📖',
        icon: 'book-outline',
        hideWhenNo: true,
      },
    ],

    family: [
      {
        label: 'Family',
        value: 'Eldest of four',
        icon: 'people-outline',
      },
      {
        label: 'Parents from',
        value: 'Pakistan',
        icon: 'location-outline',
      },
      {
        label: 'Children',
        value: 'No kids, wants kids',
        icon: 'people-outline',
      },
      {
        label: 'Marital status',
        value: 'Never married',
        icon: 'heart-outline',
      },
      {
        label: 'Relationship',
        value: 'Monogamy',
        icon: 'heart-outline',
      },
      {
        label: 'Living',
        value: 'Separately',
        icon: 'home-outline',
      },
      {
        label: 'Roles',
        value: '50:50',
        icon: 'people-outline',
      },
      {
        label: 'Culture',
        value: 'Balanced',
        icon: 'globe-outline',
      },
    ],

    education: "Master's degree",

    industry: 'Healthcare',

    workPreferences: [
      'Shifts / rota',
      'Good work-life balance',
      'Work travel sometimes',
      'Might move abroad',
      'Will keep working after kids',
    ],

    lifestyle: [
      {
        label: '',
        value: "Doesn't drink",
        icon: 'close-outline',
      },
      {
        label: '',
        value: "Doesn't smoke",
        icon: 'close-outline',
      },
      {
        label: '',
        value: 'No drugs',
        icon: 'close-outline',
      },
      {
        label: '',
        value: 'Shisha sometimes',
        icon: 'ellipse-outline',
      },
      {
        label: '',
        value: 'Zabiha',
        icon: 'restaurant-outline',
      },
      {
        label: '',
        value: 'A few mixed friends',
        icon: 'people-outline',
      },
      {
        label: '',
        value: 'Drives',
        icon: 'car-outline',
      },
    ],

    languages: [
      'English',
      'Urdu',
      'Punjabi',
    ],

  },

};


// ==========================================
// 3. REUSABLE SECTION HEADING
// ==========================================

function SectionHeading({
  title,
  icon,
}: {
  title: string;
  icon: IconName;
}) {

  return (
    <View style={styles.sectionHeading}>

      <Ionicons
        name={icon}
        size={20}
        color="#60244E"
      />

      <Text style={styles.sectionTitle}>
        {title}
      </Text>

    </View>
  );

}



// ==========================================
// REUSABLE INFORMATION GRID
// ==========================================


function DetailGrid({
  fields,
  showLabels = true,
}: {
  fields: DetailField[];
  showLabels?: boolean;
}) {

  // Remove optional negative answers

  const visibleFields = fields.filter(field => {

    const answer = field.value.trim().toLowerCase();

    const negativeAnswers = [
      'no',
      'never',
      'not a hafiza',
    ];

    if (
      field.hideWhenNo &&
      negativeAnswers.includes(answer)
    ) {
      return false;
    }

    return true;

  });

  return (

    <View style={styles.detailGrid}>

      {visibleFields.map((field, index) => (

        <View
          key={index}
          style={styles.detailTile}
        >

          {/* Circular icon or emoji */}

          <View style={styles.tileIcon}>

            {field.emoji ? (

              <Text style={styles.tileEmoji}>
                {field.emoji}
              </Text>

            ) : (

              <Ionicons
                name={field.icon}
                size={20}
                color="#60244E"
              />

            )}

          </View>


          {/* Main value */}

          <Text style={styles.tileValue}>
            {field.value}
          </Text>


          {/* Optional secondary label */}

          {showLabels && field.label !== '' && (

            <Text style={styles.tileLabel}>
              {field.label}
            </Text>

          )}

        </View>

      ))}

    </View>

  );

}




// ==========================================
// 5. REUSABLE TAG COMPONENT
// ==========================================

function Tag({
  label,
  icon,
}: {
  label: string;
  icon?: IconName;
}) {

  return (

    <View style={styles.tag}>

      {icon && (

        <Ionicons
          name={icon}
          size={13}
          color="#60244E"
        />

      )}

      <Text style={styles.tagText}>
        {label}
      </Text>

    </View>

  );

}


// ==========================================
// 6. REUSABLE PHOTOGRAPH COMPONENT
// ==========================================

function ProfilePhoto({
  source,
  caption,
}: {
  source: ImageSourcePropType;
  caption?: string;
}) {

  return (

    <View style={styles.photoContainer}>

      <Image
        source={source}
        style={styles.photo}
        resizeMode="cover"
      />

      {caption && (

        <View style={styles.photoCaptionContainer}>

          <Text style={styles.photoCaption}>
            {caption}
          </Text>

        </View>

      )}

    </View>

  );

}


// ==========================================
// 7. INTEREST ICONS
// ==========================================

const interestIcons: Record<string, IconName> = {
  Travelling: 'airplane-outline',
  Travel: 'airplane-outline',
  Coffee: 'cafe-outline',
  Cooking: 'restaurant-outline',
  Restaurants: 'restaurant-outline',
  Fitness: 'fitness-outline',
  Reading: 'book-outline',
  Photography: 'camera-outline',
  Hiking: 'leaf-outline',
  'Nature-loving': 'leaf-outline',
  Culinary: 'restaurant-outline',
  Literary: 'book-outline',
};


// ==========================================
// 8. MAIN PROFILE DETAILS COMPONENT
// ==========================================

export default function ProfileDetails({
  profile,
}: ProfileDetailsProps) {

  const details = extendedProfiles[profile.id];

  return (

    <View style={styles.container}>

      {/* ===================================
          PERSONAL INFORMATION
          =================================== */}

      <View style={styles.section}>

        <View style={styles.nameRow}>

          <Text style={styles.profileName}>
            {profile.name}, {profile.age}
          </Text>

          {profile.verified && (

            <View style={styles.verifiedBadge}>

              <Ionicons
                name="shield-checkmark-outline"
                size={14}
                color="#723C83"
              />

              <Text style={styles.verifiedText}>
                Verified
              </Text>

            </View>

          )}

        </View>

        <Text style={styles.subtitle}>
          {profile.occupation} · {profile.location}
        </Text>

        <View style={styles.tagsContainer}>

          <Tag
            label={String(profile.age)}
            icon="calendar-outline"
          />

          <Tag
            label={profile.location}
            icon="location-outline"
          />

          {details && (

            <>

              <Tag
                label={details.nationality}
                icon="globe-outline"
              />

              <Tag
                label={details.ethnicity}
                icon="flag-outline"
              />

              <Tag
                label={details.birthplace}
                icon="location-outline"
              />

            </>

          )}

        </View>

        <Text style={styles.body}>
          {profile.about}
        </Text>

      </View>


      {/* ===================================
          INTERESTS
          =================================== */}

      <View style={styles.section}>

        <SectionHeading
          title="Into"
          icon="sparkles-outline"
        />

        <View style={styles.detailGrid}>

          {profile.interests.map((interest, index) => (

            <View
              key={index}
              style={styles.interestTile}
            >

              <Ionicons
                name={
                  interestIcons[interest] ??
                  'heart-outline'
                }
                size={27}
                color="#60244E"
              />

              <Text style={styles.interestText}>
                {interest}
              </Text>

            </View>

          ))}

        </View>

      </View>


      {/* ===================================
          SECOND PHOTOGRAPH
          =================================== */}

      {profile.photos[1] && (

        <ProfilePhoto
          source={profile.photos[1]}
          caption={profile.prompt}
        />

      )}


      {/* ===================================
          PERSONALITY
          =================================== */}

      {details && (

        <View style={styles.section}>

          <SectionHeading
            title="Personality"
            icon="heart-outline"
          />

          <View style={styles.personalityCard}>

            <Text style={styles.personalityType}>
              {details.personalityType}
            </Text>

            <Text style={styles.personalityDescription}>
              {details.personalityDescription}
            </Text>

          </View>

          <View style={styles.tagsContainer}>

            {details.personalityTraits.map(
              (trait, index) => (

                <Tag
                  key={index}
                  label={trait}
                />

              )
            )}

          </View>

        </View>

      )}


      {/* ===================================
          FAITH
          =================================== */}

      <View style={styles.section}>
        <SectionHeading
          title="Faith"
          icon="moon-outline"
        />

        <DetailGrid
          showLabels={false}
          fields={
            details?.faith ??
            profile.faithValues.map(value => ({
              label: '',
              value,
              icon: 'moon-outline',
            }))
          }
        />
      </View>


      {/* ===================================
          FAMILY AND FUTURE
          =================================== */}

      {details && (
        <View style={styles.section}>
          <SectionHeading
            title="Family & future"
            icon="home-outline"
          />

          <DetailGrid fields={details.family} />
        </View>
      )}


      {/* ===================================
          THIRD PHOTOGRAPH
          =================================== */}

      {profile.photos[2] && (

        <ProfilePhoto
          source={profile.photos[2]}
        />

      )}


      {/* ===================================
          WORK AND STUDY
          =================================== */}

      <View style={styles.section}>

        <SectionHeading
          title="Work & study"
          icon="briefcase-outline"
        />

        <Text style={styles.occupation}>
          {profile.occupation}
        </Text>

        {details && (

          <>

            <Text style={styles.subtitle}>
              {details.industry}
              {' · '}
              {details.education}
            </Text>

            <View style={styles.tagsContainer}>

              {details.workPreferences.map(
                (preference, index) => (

                  <Tag
                    key={index}
                    label={preference}
                    icon="briefcase-outline"
                  />

                )
              )}

            </View>

          </>

        )}

      </View>


      {/* ===================================
          LIFESTYLE
          =================================== */}

      {details && (

        <View style={styles.section}>

          <SectionHeading
            title="Lifestyle"
            icon="restaurant-outline"
          />

          <DetailGrid
            fields={details.lifestyle}
          />

        </View>

      )}


      {/* ===================================
          RELATIONSHIP EXPECTATIONS
          =================================== */}

      <View style={styles.section}>

        <SectionHeading
          title="What I'm looking for"
          icon="heart-outline"
        />

        <Text style={styles.body}>
          {profile.lookingFor}
        </Text>

        {!profile.photos[1] && (

          <Text style={styles.body}>
            {profile.prompt}
          </Text>

        )}

      </View>


      {/* ===================================
          LANGUAGES
          =================================== */}

      {details && (

        <View style={styles.section}>

          <SectionHeading
            title="Languages"
            icon="language-outline"
          />

          <View style={styles.tagsContainer}>

            {details.languages.map(
              (language, index) => (

                <Tag
                  key={index}
                  label={language}
                />

              )
            )}

          </View>

        </View>

      )}


      {/* ===================================
          ADDITIONAL PHOTOGRAPHS
          =================================== */}

      {profile.photos.slice(3).map(
        (photo, index) => (

          <ProfilePhoto
            key={index}
            source={photo}
          />

        )
      )}

    </View>

  );

}


// ==========================================
// 9. STYLING
// ==========================================

const styles = StyleSheet.create({

  // MAIN CONTAINER

  container: {
    gap: 12,
    paddingTop: 12,
    paddingBottom: 24,
  },


  tileEmoji: {
    fontSize: 21,
    textAlign: 'center',
  },


  // WHITE SECTION CARDS

  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    gap: 12,

    borderWidth: 1,
    borderColor: '#F0EDF0',

    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.035,
    shadowRadius: 8,
    elevation: 1,
  },


  // SECTION HEADINGS

  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 15,
  },

  sectionTitle: {
    fontFamily: fonts.bold,
    fontSize: 20,
  },


  // PERSONAL INFORMATION

  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },

  profileName: {
    fontFamily: fonts.bold,
    fontSize: 30,
    color: '#241C22',
    flexShrink: 1,
  },

  subtitle: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: '#817780',
    lineHeight: 20,
  },

  body: {
    fontFamily: fonts.regular,
    fontSize: 15,
    lineHeight: 24,
    color: '#514950',
  },


  // VERIFIED BADGE

  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#F3E9F4',
    borderRadius: 20,
    paddingHorizontal: 9,
    paddingVertical: 6,
  },

  verifiedText: {
    fontFamily: fonts.semibold,
    color: '#723C83',
    fontSize: 11,
  },


  // TAGS

  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 7,
  },

  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#F3EEF2',
    borderRadius: 20,
    paddingHorizontal: 11,
    paddingVertical: 7,
    maxWidth: '100%',
  },

  tagText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: '#60244E',
    flexShrink: 1,
  },


  
// THREE-COLUMN GRID

  detailGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    rowGap: 20,
  },


// INDIVIDUAL INFORMATION ITEM

detailTile: {
  width: '33.333%',
  alignItems: 'center',
  paddingHorizontal: 4,
  gap: 5,
},


// CIRCULAR ICON BACKGROUND

tileIcon: {
  width: 42,
  height: 42,
  borderRadius: 21,
  backgroundColor: '#F5EAF1',
  justifyContent: 'center',
  alignItems: 'center',
  marginBottom: 2,
},


// MAIN VALUE

tileValue: {
  fontFamily: fonts.bold,
  fontSize: 13,
  color: '#241C22',
  textAlign: 'center',
  lineHeight: 18,
},


// SMALL LABEL UNDERNEATH

tileLabel: {
  fontFamily: fonts.regular,
  fontSize: 11,
  color: '#817780',
  textAlign: 'center',
  lineHeight: 15,
},


  // INTEREST TILES

  interestTile: {
    width: '48.5%',
    minHeight: 100,
    borderRadius: 15,
    backgroundColor: '#F5EAF1',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 12,
    gap: 9,
  },

  interestText: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    color: '#60244E',
    textAlign: 'center',
  },


  // PERSONALITY CARD

  personalityCard: {
    backgroundColor: '#F5EAF1',
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    gap: 18,
  },

  personalityType: {
    fontFamily: fonts.bold,
    fontSize: 30,
    color: '#60244E',
    maxWidth: '40%',
  },

  personalityDescription: {
    fontFamily: fonts.regular,
    flex: 1,
    fontSize: 14,
    lineHeight: 21,
    color: '#514950',
  },


  // PHOTOGRAPHS

  photoContainer: {
    borderRadius: 22,
    overflow: 'hidden',
    backgroundColor: '#EEE7E0',
  },

  photo: {
    width: '100%',
    aspectRatio: 4 / 3,
    maxHeight: 300,
  },

  photoCaptionContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },

  photoCaption: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: '#FFFFFF',
    lineHeight: 21,
  },


  // OCCUPATION

  occupation: {
    fontFamily: fonts.bold,
    fontSize: 25,
    color: '#241C22',
  },

});
