import { Avatar, Button, Divider, Text, TextField, ToastProvider, useToast, View } from "reshaped";
import "./signup.css";
import { useEffect, useRef, useState } from "react";
import { FcGoogle } from "react-icons/fc";
import * as jwt_decode from "jwt-decode";
import { useDispatch } from "react-redux";
import { loginUser } from "../../redux/auth.slice";
import { isValidEmail } from "../../helpers/utiliteis";
import { useNavigate } from "react-router-dom";

export const Signup = () => {
  const emailInputRef = useRef(null);
  const [email, setEmail] = useState("");
  const [isLoading, setIsloading] = useState(false);
  const [isLoadingGoogle, setIsloadingGoogle] = useState(false);

  const [error, setError] = useState("")

  const [googleLoaded, setGoogleLoaded] = useState(false);
const navigate = useNavigate();
  const toast = useToast()
  const dispatch = useDispatch()

  // Load Google script
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    script.onload = () => setGoogleLoaded(true); // Script loaded
    document.body.appendChild(script);

    if (emailInputRef.current) {
      emailInputRef.current.focus();
    }
  }, []);

  const onSubmit = async () => {
    if (email && isValidEmail(email)) {
      const result = await dispatch(loginUser({ email, origin: "normal" }))
      if (loginUser.fulfilled.match(result)) {
        setIsloadingGoogle(false)
        toast.show({
          startSlot: <Avatar initials={result?.payload?.username[0].toUpperCase()} color="positive" size={10} />,
          text: `${result?.payload?.new == true ? "registration success" : "login success"} ${result?.payload?.username}`,
          color: "neutral",
          className: "custom-toast"
        })
      } else if (loginUser.pending.match(result)) {
        setIsloadingGoogle(true)
      } else if (loginUser.rejected.match(result)) {
        setIsloadingGoogle(false)
        console.log(result)
        setError(result?.payload?.message || "something went wrong please try again later")
      }
    }

  };

  const handleGooglesignup = () => {
    setIsloadingGoogle(true)
    if (!googleLoaded) return console.warn("Google script not loaded yet");

    /* global google */
    google.accounts.id.initialize({
      client_id:
        import.meta.env.VITE_GOOGLE_CLIENT_ID,
      callback: handleCredentialResponse,
    });

    google.accounts.id.prompt();
  };

  const handleCredentialResponse = async (response) => {
    const result = await dispatch(loginUser({ token: response.credential, origin: "google" }))
    if (loginUser.fulfilled.match(result)) {
      setIsloadingGoogle(false)
      toast.show({
        startSlot: <Avatar initials={result?.payload?.username[0].toUpperCase()} color="positive" size={10} />,
        text: `${result?.payload?.new == true ? "registration success" : "login success"} ${result?.payload?.username}`,
        color: "neutral",
        className: "custom-toast"
      })
      navigate("/home")

    } else if (loginUser.pending.match(result)) {
      setIsloadingGoogle(true)
    } else if (loginUser.rejected.match(result)) {
      setIsloadingGoogle(false)
      setError("something went wrong please try again later")
    }
  };

  return (
    <div className="signup-container">
      <section className="signup-left">
        <div className="stripe"></div>
        <div className="stripe"></div>
        <div className="stripe"></div>
        <div className="stripe"></div>
        <div className="stripe"></div>
        <div className="stripe"></div>
        <div className="stripe"></div>
      </section>

      <section className="signup-right">
        <section className="signup-box">
          <View>
            <Text variant="featured-2">Create your account</Text>
            <Text variant="body-1">
              Enter your details to start using our product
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
                Sign up
              </Button>
            </View>
          </View>

          <View padding={3}>
            <Divider>
              <Text>or sign up with</Text>
            </Divider>
          </View>
          <Button
            variant="outline"
            color="inherit"
            loading={isLoadingGoogle}
            onClick={handleGooglesignup}
            disabled={!googleLoaded} // Disable until script loaded
          >
            <FcGoogle />
            Google
          </Button>
          <section style={{ width: "100%", marginTop: "10px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Text color="critical">{error}</Text>
          </section>

        </section>
      </section>
    </div>
  );
};
