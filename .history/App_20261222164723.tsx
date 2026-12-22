
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';


// ==========================================
// IMPORT INTER FONTS
// ==========================================

import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
} from '@expo-google-fonts/inter';


// ==========================================
// IMPORT APPLICATION SCREENS
// ==========================================

import EventsScreen from './screens/EventsScreen';
import DiscoverScreen from './screens/DiscoverScreen';
import ExploreScreen from './screens/ExploreScreen';
import MessagesScreen from './screens/MessagesScreen';
import ProfileScreen from './screens/ProfileScreen';


// ==========================================
// INITIALISE BOTTOM TAB NAVIGATION
// ==========================================

const Tab = createBottomTabNavigator();


// ==========================================
// MAIN APPLICATION
// ==========================================

export default function App() {

  // LOAD INTER FONTS

  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Inter_800ExtraBold,
  });


  // Check for font loading errors

  if (fontError) {
    throw fontError;
  }


  // Wait until fonts have loaded before
  // displaying the application

  if (!fontsLoaded) {
    return null;
  }


  // ========================================
  // APPLICATION INTERFACE
  // ========================================

  return (

    <NavigationContainer>

      <StatusBar style="dark" />

      <Tab.Navigator

        initialRouteName="Discover"

        screenOptions={({ route }) => ({

          // Hide the default top header

          headerShown: false,


          // =================================
          // NAVIGATION COLOURS
          // =================================

          tabBarActiveTintColor: '#241C22',

          tabBarInactiveTintColor: '#241C22',


          // =================================
          // NAVIGATION BAR STYLING
          // =================================

          tabBarStyle: {
            backgroundColor: '#FFFFFF',
            borderTopWidth: 1,
            borderTopColor: '#F0F0F0',
            paddingTop: 8,
            elevation: 0,
            shadowOpacity: 0,
          },


          // =================================
          // NAVIGATION LABEL FONT
          // =================================

          tabBarLabelStyle: {
            fontFamily: 'Inter_500Medium',
            fontSize: 12,
            letterSpacing: 0,
          },


          // =================================
          // NAVIGATION ICONS
          // =================================

          tabBarIcon: ({ focused, color }) => {

            let iconName: keyof typeof Ionicons.glyphMap;

            switch (route.name) {

              // EVENTS ICON

              case 'Events':
                iconName = focused
                  ? 'calendar'
                  : 'calendar-outline';
                break;


              // DISCOVER ICON

              case 'Discover':
                iconName = focused
                  ? 'albums'
                  : 'albums-outline';
                break;


              // EXPLORE ICON

              case 'Explore':
                iconName = focused
                  ? 'compass'
                  : 'compass-outline';
                break;


              // MESSAGES ICON

              case 'Messages':
                iconName = focused
                  ? 'chatbubble'
                  : 'chatbubble-outline';
                break;


              // PROFILE ICON

              case 'Profile':
                iconName = focused
                  ? 'person'
                  : 'person-outline';
                break;


              // DEFAULT ICON

              default:
                iconName = 'ellipse-outline';

            }

            return (
              <Ionicons
                name={iconName}
                size={27}
                color={color}
              />
            );

          },

        })}
      >

        {/* ==================================
            TAB 1 - EVENTS
            ================================== */}

        <Tab.Screen
          name="Events"
          component={EventsScreen}
        />


        {/* ==================================
            TAB 2 - DISCOVER
            ================================== */}

        <Tab.Screen
          name="Discover"
          component={DiscoverScreen}
        />


        {/* ==================================
            TAB 3 - EXPLORE
            ================================== */}

        <Tab.Screen
          name="Explore"
          component={ExploreScreen}
        />


        {/* ==================================
            TAB 4 - MESSAGES
            ================================== */}

        <Tab.Screen
          name="Messages"
          component={MessagesScreen}
          options={{
            tabBarBadge: 3,
            tabBarBadgeStyle: {
              backgroundColor: '#9E294D',
              color: '#FFFFFF',
              fontFamily: 'Inter_600SemiBold',
              fontSize: 11,
            },
          }}
        />


        {/* ==================================
            TAB 5 - PROFILE
            ================================== */}

        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
        />

      </Tab.Navigator>

    </NavigationContainer>

  );

}
