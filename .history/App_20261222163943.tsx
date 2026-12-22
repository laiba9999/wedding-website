
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
} from '@expo-google-fonts/inter';

import EventsScreen from './screens/EventsScreen';
import DiscoverScreen from './screens/DiscoverScreen';
import ExploreScreen from './screens/ExploreScreen';
import MessagesScreen from './screens/MessagesScreen';
import ProfileScreen from './screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" />

      <Tab.Navigator
        initialRouteName="Discover"
        screenOptions={({ route }) => ({
          headerShown: false,

          tabBarActiveTintColor: '#241C22',
          tabBarInactiveTintColor: '#241C22',

          tabBarStyle: {
            backgroundColor: '#FFFFFF',
            borderTopWidth: 1,
            borderTopColor: '#F0F0F0',
            paddingTop: 8,
            elevation: 0,
            shadowOpacity: 0,
          },

          tabBarLabelStyle: {
            fontSize: 12,
            letterSpacing: 0.3,
          },

          tabBarIcon: ({ focused, color }) => {
            let iconName: keyof typeof Ionicons.glyphMap;

            switch (route.name) {
              case 'Events':
                iconName = focused ? 'calendar' : 'calendar-outline';
                break;

              case 'Discover':
                iconName = focused ? 'albums' : 'albums-outline';
                break;

              case 'Explore':
                iconName = focused ? 'compass' : 'compass-outline';
                break;

              case 'Messages':
                iconName = focused
                  ? 'chatbubble'
                  : 'chatbubble-outline';
                break;

              case 'Profile':
                iconName = focused ? 'person' : 'person-outline';
                break;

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
        <Tab.Screen
          name="Events"
          component={EventsScreen}
        />

        <Tab.Screen
          name="Discover"
          component={DiscoverScreen}
        />

        <Tab.Screen
          name="Explore"
          component={ExploreScreen}
        />

        <Tab.Screen
          name="Messages"
          component={MessagesScreen}
          options={{
            tabBarBadge: 3,
            tabBarBadgeStyle: {
              backgroundColor: '#9E294D',
              color: '#FFFFFF',
              fontSize: 11,
              fontWeight: '600',
            },
          }}
        />

        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
