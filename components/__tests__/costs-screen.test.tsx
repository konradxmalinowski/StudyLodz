import { fireEvent, render, screen } from '@testing-library/react-native';

import CostsScreen from '@/app/(tabs)/costs';

jest.mock('expo-haptics');
jest.mock('@expo/vector-icons', () => ({ MaterialCommunityIcons: () => null }));

const swipe = (label: string, actionName: 'increment' | 'decrement') =>
  fireEvent(screen.getByLabelText(label), 'accessibilityAction', { nativeEvent: { actionName } });

describe('Cost sliders with a screen reader', () => {
  it('change by one step and read the amount', () => {
    render(<CostsScreen />);
    expect(screen.getByLabelText('Zakwaterowanie').props.accessibilityValue).toEqual({ text: '800 PLN' });

    swipe('Zakwaterowanie', 'increment');
    expect(screen.getByLabelText('Zakwaterowanie').props.accessibilityValue).toEqual({ text: '850 PLN' });

    swipe('Zakwaterowanie', 'decrement');
    swipe('Zakwaterowanie', 'decrement');
    expect(screen.getByLabelText('Zakwaterowanie').props.accessibilityValue).toEqual({ text: '750 PLN' });
  });

  it('stop at the minimum', () => {
    render(<CostsScreen />);
    for (let i = 0; i < 20; i++) swipe('Zakwaterowanie', 'decrement');
    expect(screen.getByLabelText('Zakwaterowanie').props.accessibilityValue).toEqual({ text: '400 PLN' });
  });

  it('can be reset', () => {
    render(<CostsScreen />);
    swipe('Transport', 'increment');
    fireEvent.press(screen.getByLabelText('Przywróć domyślne kwoty'));
    expect(screen.getByLabelText('Transport').props.accessibilityValue).toEqual({ text: '48 PLN' });
  });
});
