import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';

import { Button } from '@/components/ui/Button';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { ScreenContainer } from '@/components/ui/ScreenContainer';
import { TextField } from '@/components/ui/TextField';
import {
  changePasswordSchema,
  type ChangePasswordFormValues,
} from '@/features/profile/schemas/profile.schema';
import { userRepository } from '@/services/user/user.repository';
import { useAuthStore } from '@/stores/app.store';

export default function ChangePasswordScreen() {
  const userId = useAuthStore((state) => state.session?.user.id);
  const isLoading = useAuthStore((state) => state.isLoading);

  const {
    control,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    if (!userId) {
      setError('root', { message: 'You must be signed in to change your password.' });
      return;
    }

    try {
      await userRepository.changePassword(
        userId,
        values.currentPassword,
        values.newPassword,
      );
      router.back();
    } catch {
      setError('root', {
        message: 'Unable to change your password. Please try again.',
      });
    }
  });

  return (
    <ScreenContainer>
      <ScreenHeader title="Change Password" onBack={() => router.back()} />

      <ScrollView
        className="flex-1 px-5"
        contentContainerClassName="pb-8"
        keyboardShouldPersistTaps="handled"
      >
        <Controller
          control={control}
          name="currentPassword"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextField
              label="Current password"
              value={value}
              onBlur={onBlur}
              onChangeText={onChange}
              secureTextEntry
              error={errors.currentPassword?.message}
            />
          )}
        />

        <View className="mt-4">
          <Controller
            control={control}
            name="newPassword"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextField
                label="New password"
                value={value}
                onBlur={onBlur}
                onChangeText={onChange}
                secureTextEntry
                error={errors.newPassword?.message}
              />
            )}
          />
        </View>

        <View className="mt-4">
          <Controller
            control={control}
            name="confirmPassword"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextField
                label="Confirm new password"
                value={value}
                onBlur={onBlur}
                onChangeText={onChange}
                secureTextEntry
                error={errors.confirmPassword?.message}
              />
            )}
          />
        </View>

        {errors.root?.message ? (
          <Text className="mt-4 text-sm text-danger">{errors.root.message}</Text>
        ) : null}

        <View className="mt-6">
          <Button label="Update Password" isLoading={isLoading} onPress={onSubmit} />
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
