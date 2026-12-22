
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';


// ==========================================
// DEFINE THE DATA THIS COMPONENT RECEIVES
// ==========================================

type ProfileDetailsProps = {
  profile: {
    name: string;
    about: string;
    faithValues: string[];
    interests: string[];
    prompt: string;
    lookingFor: string;
  };
};


// ==========================================
// PROFILE DETAILS COMPONENT
// ==========================================

export default function ProfileDetails({
  profile,
}: ProfileDetailsProps) {

  return (
    <View style={styles.container}>

      {/* ABOUT ME */}

      <View style={styles.section}>
        <Text style={styles.heading}>
          About {profile.name}
        </Text>

        <Text style={styles.body}>
          {profile.about}
        </Text>
      </View>


      {/* FAITH AND VALUES */}

      <View style={styles.section}>

        <Text style={styles.heading}>
          Faith & Values
        </Text>

        {profile.faithValues.map((value) => (

          <View key={value} style={styles.detailRow}>

            <Ionicons
              name="checkmark-circle-outline"
              size={22}
              color="#60244E"
            />

            <Text style={styles.detailText}>
              {value}
            </Text>

          </View>

        ))}

      </View>


      {/* INTERESTS */}

      <View style={styles.section}>

        <Text style={styles.heading}>
          My interests
        </Text>

        <View style={styles.interestsContainer}>

          {profile.interests.map((interest) => (

            <View
              key={interest}
              style={styles.interestTag}
            >
              <Text style={styles.interestText}>
                {interest}
              </Text>
            </View>

          ))}

        </View>

      </View>


      {/* PERSONAL PROMPT */}

      <View style={styles.promptCard}>

        <Text style={styles.promptHeading}>
          A perfect Sunday looks like...
        </Text>

        <Text style={styles.promptAnswer}>
          {profile.prompt}
        </Text>

      </View>


      {/* WHAT I AM LOOKING FOR */}

      <View style={styles.section}>

        <Text style={styles.heading}>
          What I'm looking for
        </Text>

        <Text style={styles.body}>
          {profile.lookingFor}
        </Text>

      </View>

    </View>
  );
}


// ==========================================
// STYLING
// ==========================================

const styles = StyleSheet.create({

  container: {
    paddingHorizontal: 4,
    paddingTop: 8,
    paddingBottom: 24,
    gap: 20,
  },

  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 20,
    borderWidth: 1,
    borderColor: '#EEE9ED',
    gap: 14,
  },

  heading: {
    fontSize: 22,
    fontWeight: '600',
    color: '#241C22',
  },

  body: {
    fontSize: 16,
    lineHeight: 26,
    color: '#514950',
  },

  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  detailText: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
    color: '#514950',
  },

  interestsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },

  interestTag: {
    backgroundColor: '#F3EAF4',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },

  interestText: {
    fontSize: 14,
    color: '#60244E',
    fontWeight: '500',
  },

  promptCard: {
    backgroundColor: '#F7F2F6',
    borderRadius: 24,
    padding: 24,
    gap: 14,
  },

  promptHeading: {
    fontSize: 14,
    alignItems: 'center',
    fontWeight: '600',
    color: '#60244E',
  },

  promptAnswer: {
    fontFamily: 'Georgia',
    fontSize: 26,
    lineHeight: 36,
    color: '#241C22',
  },

});
