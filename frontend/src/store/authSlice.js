import { createSlice } from '@reduxjs/toolkit';

const stored = (() => {
  try {
    const raw = localStorage.getItem('saavant_auth');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
})();

const initialState = stored || {
  user: null,
  accessToken: null,
  refreshToken: null
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      const { user, accessToken, refreshToken } = action.payload;
      state.user = user;
      state.accessToken = accessToken;
      state.refreshToken = refreshToken ?? state.refreshToken;
      localStorage.setItem(
        'saavant_auth',
        JSON.stringify({ user: state.user, accessToken: state.accessToken, refreshToken: state.refreshToken })
      );
    },
    logout: (state) => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      localStorage.removeItem('saavant_auth');
    }
  }
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
