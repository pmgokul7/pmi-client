import { Button, Divider, Text, TextField, View } from "reshaped";
import "./login.css";
import { useEffect, useRef, useState } from "react";
import { FcGoogle } from "react-icons/fc";
import * as jwt_decode from "jwt-decode";

export const Login = () => {
  const emailInputRef = useRef(null);
  const [email, setEmail] = useState("");
  const [isLoading, setIsloading] = useState(false);
  const [googleLoaded, setGoogleLoaded] = useState(false);

  // Load Google script


  const onSubmit = () => {

  };

  const handleGoogleLogin = () => {
    if (!googleLoaded) return console.warn("Google script not loaded yet");
    /* global google */
    google.accounts.id.initialize({
      client_id:
        "197035117939-6db0gv7fv7g0kpcousansvcf8uo4buqd.apps.googleusercontent.com",
      callback: handleCredentialResponse,
    });

    google.accounts.id.prompt(); // Show One Tap or popup
  };

  const handleCredentialResponse = (response) => {
    console.log("JWT Token:", response.credential);
    const user = jwt_decode.jwtDecode(response.credential);
    console.log("User info:", user);
  };

  return (
    <div className="login-container">
      <section className="login-left"></section>

      <section className="login-right">
        <section className="login-box">
          <View>
            <Text variant="featured-2">Signin to your account</Text>
            <Text variant="body-1">
              Enter your details toLog in
            </Text>

            <View gap={3} paddingTop={4}>
              <TextField
                inputRef={emailInputRef}
                name="email"
                placeholder="enter your email"
                className="email-textbox"
                value={email}
                onChange={({ value }) => setEmail(value)}
              />
              <Button onClick={onSubmit} color="primary" loading={isLoading}>
                Log in
              </Button>
            </View>
          </View>

          <View padding={3}>
            <Divider>
              <Text>or log in with</Text>
            </Divider>
          </View>
          <Button
            variant="outline"
            color="inherit"
            onClick={handleGoogleLogin}
            
          >
            <FcGoogle />
            Google
          </Button>
        </section>
      </section>
    </div>
  );
};
