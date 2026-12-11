import type { ReactNode } from 'react';
import { View } from 'react-native';

export function Card({ children }: { children: ReactNode }) {
  return (
    <View className="rounded-2xl border border-agri-border bg-white p-5">
      {children}
    </View>
  );
}
