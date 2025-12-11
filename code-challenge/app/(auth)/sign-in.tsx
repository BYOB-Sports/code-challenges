import { useSignIn } from "@clerk/clerk-expo";
import { Link, useRouter } from "expo-router";
import React from "react";
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { AuthErrorMessage } from "@/components/auth/AuthErrorMessage";
import { AuthFooterLink } from "@/components/auth/AuthFooterLink";
import { AuthHeader } from "@/components/auth/AuthHeader";
import AuthInput from "@/components/auth/AuthInput";
import { AuthScreenWrapper } from "@/components/auth/AuthScreenWrapper";
import { PrimaryButton } from "@/components/auth/PrimaryButton";
import { SocialSignInRow } from "@/components/auth/SocialSignInRow";

const PRIMARY_BLUE = "#2563EB";
const FORGOT_PASSWORD_LINK = "/(auth)/forgot-password";

export default function SignInScreen() {
  const { signIn, setActive, isLoaded } = useSignIn();
  const router = useRouter();

  const [emailAddress, setEmailAddress] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const onSignInPress = async () => {
    if (!isLoaded || isSubmitting) return;
    if (!emailAddress.trim() || !password.trim()) {
      setError("Please enter both email and password.");
      return;
    }
    setError(null);
    setIsSubmitting(true);

    try {
      const signInAttempt = await signIn.create({
        identifier: emailAddress,
        password,
      });

      if (signInAttempt.status === "complete") {
        await setActive({ session: signInAttempt.createdSessionId });
        router.replace("/");
      } else {
        console.error(JSON.stringify(signInAttempt, null, 2));
        setError("Sign in is not complete. Please try again.");
      }
    } catch (err: any) {
      const clerkError =
        err?.errors?.[0]?.longMessage ||
        err?.errors?.[0]?.message ||
        "Invalid credentials. Please try again.";
      setError(clerkError);
      console.error(JSON.stringify(err, null, 2));
    } finally {
      setIsSubmitting(false);
    }
  };

  const isButtonDisabled =
    !isLoaded || isSubmitting || !emailAddress.trim() || !password.trim();

  return (
    <AuthScreenWrapper contentStyle={styles.scrollContent}>
      <View style={styles.content}>
        <AuthHeader
          appBrand="CourtReserve"
          title="Welcome Back"
          subtitle="Sign in to book your next court time."
        />

        <View style={styles.fieldGroup}>
          <AuthInput
            iconName="mail"
            placeholder="Email or Phone Number"
            value={emailAddress}
            onChangeText={setEmailAddress}
            keyboardType="email-address"
            returnKeyType="next"
          />
        </View>

        <View style={styles.fieldGroup}>
          <View style={styles.passwordContainer}>
            <AuthInput
              iconName="lock"
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              returnKeyType="done"
              isPassword
            />

            <Link href={FORGOT_PASSWORD_LINK} asChild>
              <TouchableOpacity style={styles.forgotButton}>
                <Text style={styles.forgotText}>Forgot Password?</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </View>

        <AuthErrorMessage message={error} />

        <PrimaryButton
          onPress={onSignInPress}
          title="Sign In Securely"
          isLoading={isSubmitting}
          isDisabled={isButtonDisabled}
        />

        <SocialSignInRow
          onApplePress={() => console.log("Apple Sign In")}
          onGooglePress={() => console.log("Google Sign In")}
        />

        <AuthFooterLink
          label="Ready to start playing?"
          linkText="Create an Account"
          href="/(auth)/sign-up"
        />
      </View>
    </AuthScreenWrapper>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingTop: Platform.OS === "android" ? 20 : 0,
  },
  content: {
    width: "100%",
  },
  fieldGroup: {
    marginBottom: 16,
  },
  passwordContainer: {
    position: "relative",
  },
  forgotButton: {
    marginTop: 8,
    alignSelf: "flex-end",
    paddingVertical: 4,
    paddingHorizontal: 4,
  },
  forgotText: {
    fontSize: 13,
    fontWeight: "600",
    color: PRIMARY_BLUE,
  },
});
