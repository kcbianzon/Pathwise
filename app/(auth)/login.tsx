import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Link, router } from 'expo-router';

import { AuthDivider, SocialAuthButton } from '@/components/auth/AuthButtons';
import { Button } from '@/components/ui/Button';
import { ScreenContainer } from '@/components/ui/ScreenContainer';
import { TextField } from '@/components/ui/TextField';
import {
  loginSchema,
  type LoginFormValues,
} from '@/features/auth/schemas/auth.schema';
import { useAuthStore } from '@/stores/app.store';

export default function LoginScreen() {
  const signInWithEmail = useAuthStore((state) => state.signInWithEmail);
  const signInWithGoogle = useAuthStore((state) => state.signInWithGoogle);
  const isLoading = useAuthStore((state) => state.isLoading);
  const error = useAuthStore((state) => state.error);
  const clearError = useAuthStore((state) => state.clearError);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    clearError();
    try {
      await signInWithEmail(values);
      router.replace('/(tabs)');
    } catch {
      // Error state handled in store.
    }
  });

  const handleGoogleSignIn = async () => {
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
        <Text className="text-3xl font-bold text-content">Welcome back</Text>
        <Text className="mt-2 text-base text-content-secondary">
          Sign in to continue your career journey.
        </Text>

        <View className="mt-8">
          <SocialAuthButton
            provider="google"
            label="Continue with Google"
            onPress={handleGoogleSignIn}
          />
          <SocialAuthButton
            provider="email"
            label="Continue with Email"
            onPress={() => undefined}
          />
        </View>

        <AuthDivider label="or sign in with email" />

        <View className="gap-4">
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
                autoComplete="password"
                error={errors.password?.message}
              />
            )}
          />
        </View>

        {error ? (
          <Text className="mt-4 text-sm text-danger">{error}</Text>
        ) : null}

        <View className="mt-6">
          <Button
            label="Sign In"
            isLoading={isLoading}
            onPress={onSubmit}
          />
        </View>

        <View className="mt-6 flex-row justify-center">
          <Text className="text-sm text-content-secondary">
            Don&apos;t have an account?{' '}
          </Text>
          <Link href="/(auth)/signup" asChild>
            <Pressable accessibilityRole="link">
              <Text className="text-sm font-semibold text-primary">Sign up</Text>
            </Pressable>
          </Link>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
