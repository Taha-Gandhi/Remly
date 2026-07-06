import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { CreateMemoryScreen } from "../../features/memories/screens/CreateMemoryScreen";
import { ExploreScreen } from "../../features/explore/screens/ExploreScreen";
import { MapHomeScreen } from "../../features/map/screens/MapHomeScreen";
import { MemoryFeedScreen } from "../../features/memories/screens/MemoryFeedScreen";
import { NotificationsScreen } from "../../features/notifications/screens/NotificationsScreen";
import { ProfileScreen } from "../../features/profile/screens/ProfileScreen";
import { TimeCapsulesScreen } from "../../features/time-capsules/screens/TimeCapsulesScreen";

export type AppTabParamList = {
  Map: undefined;
  Feed: undefined;
  Create: undefined;
  Explore: undefined;
  Capsules: undefined;
  Alerts: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<AppTabParamList>();

export function AppTabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Map" component={MapHomeScreen} />
      <Tab.Screen name="Feed" component={MemoryFeedScreen} />
      <Tab.Screen name="Create" component={CreateMemoryScreen} />
      <Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen name="Capsules" component={TimeCapsulesScreen} />
      <Tab.Screen name="Alerts" component={NotificationsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
