import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { Button } from '@/components/ui/Button';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { ScreenContainer } from '@/components/ui/ScreenContainer';
import { TextField } from '@/components/ui/TextField';
import {
  editProfileSchema,
  type EditProfileFormValues,
} from '@/features/profile/schemas/profile.schema';
import { useAuthStore } from '@/stores/app.store';

export default function EditProfileScreen() {
  const user = useAuthStore((state) => state.session?.user);
  const updateProfile = useAuthStore((state) => state.updateProfile);
  const isLoading = useAuthStore((state) => state.isLoading);
  const error = useAuthStore((state) => state.error);
  const clearError = useAuthStore((state) => state.clearError);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<EditProfileFormValues>({
    resolver: zodResolver(editProfileSchema),
    defaultValues: {
      firstName: user?.firstName ?? '',
      lastName: user?.lastName ?? '',
      degree: user?.degree ?? '',
      school: user?.school ?? '',
      bio: user?.bio ?? '',
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    clearError();
    try {
      await updateProfile(values);
      router.back();
    } catch {
      // Error handled in store.
    }
  });

  return (
    <ScreenContainer>
      <ScreenHeader title="Edit Profile" onBack={() => router.back()} />

      <ScrollView
        className="flex-1 px-5"
        contentContainerClassName="pb-8"
        keyboardShouldPersistTaps="handled"
      >
        <View className="mb-6 items-center">
          <View className="h-24 w-24 items-center justify-center rounded-full bg-primary-50">
            <Ionicons name="person-outline" size={40} color="#2563EB" />
          </View>
          <Text className="mt-3 text-sm font-medium text-primary">
            Change photo
          </Text>
        </View>

        <View className="gap-4">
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

          <Controller
            control={control}
            name="degree"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextField
                label="Degree"
                value={value}
                onBlur={onBlur}
                onChangeText={onChange}
                error={errors.degree?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="school"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextField
                label="School"
                value={value}
                onBlur={onBlur}
                onChangeText={onChange}
                error={errors.school?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="bio"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextField
                label="Bio"
                value={value}
                onBlur={onBlur}
                onChangeText={onChange}
                multiline
                numberOfLines={4}
                className="h-28 py-3"
                error={errors.bio?.message}
              />
            )}
          />
        </View>

        {error ? <Text className="mt-4 text-sm text-danger">{error}</Text> : null}

        <View className="mt-6">
          <Button label="Save Changes" isLoading={isLoading} onPress={onSubmit} />
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
