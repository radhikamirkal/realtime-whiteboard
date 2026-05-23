import {
  useEffect,
  useState
} from 'react';

import type {
  ReactNode
} from 'react';

import keycloak
  from './keycloak';

interface Props {
  children: ReactNode;
}

function AuthProvider({
  children
}: Props) {

  const [
    authenticated,
    setAuthenticated
  ] = useState(false);

  const [
    loading,
    setLoading
  ] = useState(true);

  useEffect(() => {

    keycloak.init({
  onLoad: 'login-required',
  redirectUri: window.location.origin
})
      .then((auth) => {

        setAuthenticated(auth);

        setLoading(false);
      });

  }, []);

  if (loading) {

    return (
      <div
        className="
          vh-100
          d-flex
          justify-content-center
          align-items-center
        "
      >
        Loading Authentication...
      </div>
    );
  }

  if (!authenticated) {

    return (
      <div>
        Authentication Failed
      </div>
    );
  }

  return children;
}

export default AuthProvider;