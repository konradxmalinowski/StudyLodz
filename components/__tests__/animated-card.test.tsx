import { render, screen } from '@testing-library/react-native';
import { Pressable, Text } from 'react-native';

import { AnimatedCard } from '@/components/animated-card';

describe('AnimatedCard', () => {
  it('does not group its content into one element for screen readers', () => {
    render(
      <AnimatedCard>
        <Pressable accessibilityRole="button">
          <Text>Otwórz</Text>
        </Pressable>
      </AnimatedCard>
    );

    expect(screen.getByRole('button')).toBeTruthy();
    expect(screen.root.props.accessible).not.toBe(true);
  });
});
