import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AuthContext } from './context/AuthContext.jsx';
import LandingPage from './pages/LandingPage.jsx';

const SSR_AUTH_VALUE = {
  user: null,
  profile: null,
  loading: false,
  login: async () => null,
  loginWithGoogle: async () => null,
  register: async () => null,
  logout: async () => {},
  setProfile: () => {},
  refreshUser: async () => null,
};

export function renderLanding() {
  return renderToString(
    <StaticRouter location="/">
      <AuthContext.Provider value={SSR_AUTH_VALUE}>
        <LandingPage />
      </AuthContext.Provider>
    </StaticRouter>,
  );
}
