import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { AuthNavigator } from "./auth/AuthNavigator";
import { AppTabs } from "./tabs/AppTabs";
import { supabase } from "../lib/supabase";
import { setSession } from "../store/slices/authSlice";
import type { RootState } from "../store/store";

export type RootStackParamList = {
  Auth: undefined;
  App: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const dispatch = useDispatch();
  const { session, isLoading } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => dispatch(setSession(data.session)));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      dispatch(setSession(nextSession));
    });
    return () => listener.subscription.unsubscribe();
  }, [dispatch]);

  if (isLoading) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {session ? <Stack.Screen name="App" component={AppTabs} /> : <Stack.Screen name="Auth" component={AuthNavigator} />}
    </Stack.Navigator>
  );
}
