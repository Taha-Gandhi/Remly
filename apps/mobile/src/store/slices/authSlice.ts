import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Session } from "@supabase/supabase-js";

type AuthState = {
  session: Session | null;
  isLoading: boolean;
};

const initialState: AuthState = {
  session: null,
  isLoading: true
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setSession(state, action: PayloadAction<Session | null>) {
      state.session = action.payload;
      state.isLoading = false;
    },
    setAuthLoading(state, action: PayloadAction<boolean>) {
      state.isLoading = action.payload;
    }
  }
});

export const { setSession, setAuthLoading } = authSlice.actions;
export default authSlice.reducer;
