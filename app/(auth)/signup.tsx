import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Link, router } from 'expo-router';

import { AuthDivider, SocialAuthButton } from '@/components/auth/AuthButtons';
import { Button } from '@/components/ui/Button';
import { ScreenContainer } from '@/components/ui/ScreenContainer';
import { TextField } from '@/components/ui/TextField';
import {
  signupSchema,
  type SignupFormValues,
} from '@/features/auth/schemas/auth.schema';
import { useAuthStore } from '@/stores/app.store';

export default function SignupScreen() {
  const signUpWithEmail = useAuthStore((state) => state.signUpWithEmail);
  const signInWithGoogle = useAuthStore((state) => state.signInWithGoogle);
  const isLoading = useAuthStore((state) => state.isLoading);
  const error = useAuthStore((state) => state.error);
  const clearError = useAuthStore((state) => state.clearError);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    clearError();
    try {
      await signUpWithEmail(values);
      router.replace('/(tabs)');
    } catch {
      // Error state handled in store.
    }
  });

  const handleGoogleSignUp = async () => {
    clearError();
    try {
      await signInWithGoogle();
      router.replace('/(tabs)');
    } catch {
      // Error state handled in store.
    }
  };

  return (
    <ScreenContainer>
      <ScrollView
        className="flex-1 px-6"
        contentContainerClassName="pb-8 pt-12"
        keyboardShouldPersistTaps="handled"
      >
        <Text className="text-3xl font-bold text-content">Create account</Text>
        <Text className="mt-2 text-base text-content-secondary">
          Join Pathwise and start building your career path.
        </Text>

        <View className="mt-8">
          <SocialAuthButton
            provider="google"
            label="Sign up with Google"
            onPress={handleGoogleSignUp}
          />
        </View>

        <AuthDivider label="or sign up with email" />

        <View className="gap-4">
          <View className="flex-row gap-3">
            <View className="flex-1">
              <Controller
                control={control}
                name="firstName"
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextField
                    label="First name"
                    value={value}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    error={errors.firstName?.message}
                  />
                )}
              />
            </View>
            <View className="flex-1">
              <Controller
                control={control}
                name="lastName"
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextField
                    label="Last name"
                    value={value}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    error={errors.lastName?.message}
                  />
                )}
              />
            </View>
          </View>

          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextField
                label="Email"
                value={value}
                onBlur={onBlur}
                onChangeText={onChange}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                error={errors.email?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextField
                label="Password"
                value={value}
                onBlur={onBlur}
                onChangeText={onChange}
                secureTextEntry
                autoComplete="new-password"
                error={errors.password?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="confirmPassword"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextField
                label="Confirm password"
                value={value}
                onBlur={onBlur}
                onChangeText={onChange}
                secureTextEntry
                autoComplete="new-password"
                error={errors.confirmPassword?.message}
              />
            )}
          />
        </View>

        {error ? (
          <Text className="mt-4 text-sm text-danger">{error}</Text>
        ) : null}

        <View className="mt-6">
          <Button
            label="Create Account"
            isLoading={isLoading}
            onPress={onSubmit}
          />
        </View>

        <View className="mt-6 flex-row justify-center">
          <Text className="text-sm text-content-secondary">
            Already have an account?{' '}
          </Text>
          <Link href="/(auth)/login" asChild>
            <Pressable accessibilityRole="link">
              <Text className="text-sm font-semibold text-primary">Sign in</Text>
            </Pressable>
          </Link>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
