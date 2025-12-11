import { useSignUp } from "@clerk/clerk-expo";
import * as React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { AuthErrorMessage } from "@/components/auth/AuthErrorMessage";
import { AuthFooterLink } from "@/components/auth/AuthFooterLink";
import { AuthHeader } from "@/components/auth/AuthHeader";
import AuthInput from "@/components/auth/AuthInput";
import { AuthScreenWrapper } from "@/components/auth/AuthScreenWrapper";
import { PrimaryButton } from "@/components/auth/PrimaryButton";
import { SocialSignInRow } from "@/components/auth/SocialSignInRow";

const PRIMARY_BLUE = "#2563EB";

export default function SignUpScreen() {
  const { isLoaded, signUp, setActive } = useSignUp();

  const [name, setName] = React.useState("");
  const [emailAddress, setEmailAddress] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [pendingVerification, setPendingVerification] = React.useState(false);
  const [code, setCode] = React.useState("");

  const [error, setError] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isVerifying, setIsVerifying] = React.useState(false);

  const onSignUpPress = async () => {
    if (!isLoaded || isSubmitting) return;

    if (!name.trim() || !emailAddress.trim() || !password.trim()) {
      setError("Please enter your name, email, and password.");
      return;
    }

    setError(null);
    setIsSubmitting(true);

    try {
      await signUp.create({
        emailAddress,
        password,
      });

      await signUp.prepareEmailAddressVerification({ strategy: "email_code" });
      setPendingVerification(true);
    } catch (err: any) {
      const clerkError =
        err?.errors?.[0]?.longMessage ||
        err?.errors?.[0]?.message ||
        "Sign up failed. Please check your inputs.";
      setError(clerkError);
      console.error(JSON.stringify(err, null, 2));
    } finally {
      setIsSubmitting(false);
    }
  };

  const onVerifyPress = async () => {
    if (!isLoaded || isVerifying) return;
    if (!code.trim()) {
      setError("Please enter the verification code.");
      return;
    }
    setError(null);
    setIsVerifying(true);

    try {
      const signUpAttempt = await signUp.attemptEmailAddressVerification({
        code,
      });

      if (signUpAttempt.status === "complete") {
        await setActive({ session: signUpAttempt.createdSessionId });
        // router.replace("/") can be used if you import useRouter
      } else {
        setError("Invalid code. Please check the email and try again.");
      }
    } catch (err: any) {
      setError("Verification failed. Try resending the code.");
    } finally {
      setIsVerifying(false);
    }
  };

  const onResendCode = async () => {
    if (!isLoaded) return;
    try {
      setError(null);
      await signUp.prepareEmailAddressVerification({ strategy: "email_code" });
    } catch (err: any) {
      setError("Could not resend the code. Please wait a moment.");
    }
  };

  const isSignUpButtonDisabled =
    !isLoaded ||
    isSubmitting ||
    !name.trim() ||
    !emailAddress.trim() ||
    !password.trim();

  // Verification UI
  if (pendingVerification) {
    return (
      <AuthScreenWrapper>
        <AuthHeader
          appBrand="CourtReserve"
          title="Verify Account"
          subtitle="We sent a code to your email. Enter it below to complete your registration."
        />

        <View style={styles.fieldGroup}>
          <AuthInput
            iconName="hash"
            value={code}
            placeholder="Enter 6-digit code"
            onChangeText={setCode}
            keyboardType="number-pad"
            returnKeyType="done"
          />
        </View>

        <AuthErrorMessage message={error} />

        <PrimaryButton
          onPress={onVerifyPress}
          title="Confirm Code"
          isLoading={isVerifying}
          isDisabled={isVerifying || !code.trim()}
          style={{ marginTop: 20 }}
        />

        <TouchableOpacity style={styles.linkButton} onPress={onResendCode}>
          <Text style={styles.linkButtonText}>Resend code</Text>
        </TouchableOpacity>
      </AuthScreenWrapper>
    );
  }

  // Main sign up UI
  return (
    <AuthScreenWrapper>
      <AuthHeader
        appBrand="CourtReserve"
        title="Create Account"
        subtitle="Sign up and book your first court!"
      />

      <View style={styles.fieldGroup}>
        <AuthInput
          iconName="user"
          value={name}
          placeholder="Full Name"
          onChangeText={setName}
          returnKeyType="next"
        />
      </View>

      <View style={styles.fieldGroup}>
        <AuthInput
          iconName="mail"
          value={emailAddress}
          placeholder="Email or Phone Number"
          onChangeText={setEmailAddress}
          keyboardType="email-address"
          returnKeyType="next"
        />
      </View>

      <View style={styles.fieldGroup}>
        <AuthInput
          iconName="lock"
          value={password}
          placeholder="Password"
          onChangeText={setPassword}
          isPassword
          returnKeyType="done"
        />
      </View>

      <AuthErrorMessage message={error} />

      <PrimaryButton
        onPress={onSignUpPress}
        title="Create Account"
        isLoading={isSubmitting}
        isDisabled={isSignUpButtonDisabled}
        style={{ marginTop: 20 }}
      />

      <SocialSignInRow
        onApplePress={() => console.log("Apple Sign Up")}
        onGooglePress={() => console.log("Google Sign Up")}
      />

      <AuthFooterLink
        label="Already have an account?"
        linkText="Sign In"
        href="/(auth)/sign-in"
      />
    </AuthScreenWrapper>
  );
}

const styles = StyleSheet.create({
  fieldGroup: {
    marginBottom: 16,
  },
  linkButton: {
    marginTop: 15,
    alignItems: "center",
  },
  linkButtonText: {
    fontSize: 15,
    fontWeight: "700",
    color: PRIMARY_BLUE,
  },
});
