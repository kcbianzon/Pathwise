import type { ReactNode } from 'react';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

interface ScreenContainerProps {
  children: ReactNode;
  className?: string;
  edges?: Edge[];
}

export function ScreenContainer({
  children,
  className = '',
  edges = ['top', 'left', 'right', 'bottom'],
}: ScreenContainerProps) {
  return (
    <SafeAreaView edges={edges} className={`flex-1 bg-surface-muted ${className}`}>
      {children}
    </SafeAreaView>
  );
}
