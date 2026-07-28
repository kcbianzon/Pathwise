import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';

import { useAuthStore } from '@/stores/app.store';

export function HomeHeader() {
  const user = useAuthStore((state) => state.session?.user);

  return (
    <View className="mb-4 flex-row items-center justify-between px-5 pt-2">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Open profile"
        onPress={() => router.push('/profile')}
        className="flex-row items-center"
      >
        <View className="mr-3 h-11 w-11 items-center justify-center rounded-full bg-[#EAF3FF]">
          <Ionicons name="person-outline" size={20} color="#6EA8FF" />
        </View>
        <View>
          <Text className="text-[13px] text-content-secondary">Good Morning</Text>
          <Text className="text-[18px] font-bold leading-6 text-content">
            {user?.firstName ?? 'Guest'}
          </Text>
        </View>
      </Pressable>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Open notifications"
        onPress={() => router.push('/notifications')}
        className="h-10 w-10 items-center justify-center rounded-full bg-white"
        style={{
          shadowColor: '#D8DEE9',
          shadowOpacity: 0.2,
          shadowRadius: 8,
          shadowOffset: { width: 0, height: 4 },
          elevation: 2,
        }}
      >
        <Ionicons name="notifications-outline" size={18} color="#7B8591" />
        <View className="absolute right-[10px] top-[10px] h-2 w-2 rounded-full bg-[#FF4D5E]" />
      </Pressable>
    </View>
  );
}
