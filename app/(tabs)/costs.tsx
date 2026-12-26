import { AnimatedCard } from '@/components/animated-card';
import { ContentContainer } from '@/components/content-container';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useResponsive } from '@/hooks/use-responsive';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Slider from '@react-native-community/slider';
import * as Haptics from 'expo-haptics';
import React, { useEffect, useState } from 'react';
import { AccessibilityActionEvent, LayoutAnimation, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PieChart } from 'react-native-chart-kit';

const CATEGORIES = [
  {
    name: 'Zakwaterowanie',
    key: 'rent',
    min: 400,
    max: 3500,
    step: 50,
    initialValue: 800,
    description: 'Akademik, stancja lub kawalerka',
    icon: 'home-city-outline',
    color: '#FF6384',
  },
  {
    name: 'Wyżywienie',
    key: 'food',
    min: 400,
    max: 1200,
    step: 50,
    initialValue: 600,
    description: 'Jedzenie na mieście i w domu',
    icon: 'food-apple-outline',
    color: '#36A2EB',
  },
  {
    name: 'Transport',
    key: 'transport',
    min: 0,
    max: 150,
    step: 2,
    initialValue: 48,
    description: 'Bilet miesięczny ulgowy (MPK Łódź) lub jednorazowe',
    icon: 'bus',
    color: '#FFCE56',
  },
  {
    name: 'Rozrywka i inne',
    key: 'entertainment',
    min: 100,
    max: 800,
    step: 20,
    initialValue: 300,
    description: 'Kino, imprezy, siłownia, etc.',
    icon: 'party-popper',
    color: '#4BC0C0',
  },
];

const initialCosts = CATEGORIES.reduce((acc, category) => {
  acc[category.key] = category.initialValue;
  return acc;
}, {} as { [key: string]: number });

export default function CostsScreen() {
  const colorScheme = useColorScheme();
  const tintColor = Colors[colorScheme ?? 'light'].tint;
  const iconColor = colorScheme === 'dark' ? Colors.dark.icon : Colors.light.icon;
  const { isTablet, padding, screenWidth } = useResponsive();

  const chartWidth = Math.min(screenWidth - padding * 2 - 32, 860);

  const [costs, setCosts] = useState(initialCosts);

  const totalCost = Object.values(costs).reduce((acc, value) => acc + value, 0);

  const chartData = CATEGORIES.map(category => ({
    name: category.name,
    population: costs[category.key],
    color: category.color,
    share: Math.round((costs[category.key] / totalCost) * 100),
  }));

  useEffect(() => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
  }, [costs]);

  const handleValueChange = (key: string, value: number) => {
    setCosts((prevCosts) => ({ ...prevCosts, [key]: value }));
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleSliderAction = (category: (typeof CATEGORIES)[number], event: AccessibilityActionEvent) => {
    const change = event.nativeEvent.actionName === 'increment' ? category.step : -category.step;
    const value = Math.min(category.max, Math.max(category.min, costs[category.key] + change));
    handleValueChange(category.key, value);
  };

  const resetCosts = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setCosts(initialCosts);
  }

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['left', 'right']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <ContentContainer>
          <AnimatedCard delay={0}>
            <ThemedView style={styles.header}>
              <ThemedText type="title">Kalkulator kosztów życia</ThemedText>
              <ThemedText type="subtitleParagraph">
                Oszacuj swoje miesięczne wydatki w Łodzi. Poniższe wartości to rozsądne szacunki, które możesz dostosować do swoich potrzeb.
              </ThemedText>
            </ThemedView>
          </AnimatedCard>

          <AnimatedCard delay={100}>
            <PieChart
              data={chartData}
              width={chartWidth}
              height={220}
              chartConfig={{
                backgroundColor: 'transparent',
                backgroundGradientFrom: colorScheme === 'dark' ? '#1c1c1e' : '#f9f9f9',
                backgroundGradientTo: colorScheme === 'dark' ? '#2c2c2e' : '#e9e9e9',
                color: (opacity = 1) => colorScheme === 'dark' ? `rgba(255, 255, 255, ${opacity})` : `rgba(0, 0, 0, ${opacity})`,
                propsForLabels: {
                  fontWeight: 'bold',
                },
              }}
              accessor="population"
              backgroundColor="transparent"
              paddingLeft={String(chartWidth / 4)}
              hasLegend={false}
            />
            <View style={styles.legend}>
              {chartData.map(({ name, color, share }) => (
                <View key={name} style={styles.legendItem}>
                  <View style={[styles.legendDot, { backgroundColor: color }]} />
                  <ThemedText style={styles.legendText}>{name} {share}%</ThemedText>
                </View>
              ))}
            </View>
          </AnimatedCard>

          <AnimatedCard delay={200}>
            <View style={isTablet ? styles.categoriesGridTablet : styles.categoriesGrid}>
              {CATEGORIES.map((category) => (
                <ThemedView key={category.key} style={[styles.categoryContainer, isTablet && styles.categoryContainerTablet, { borderLeftColor: category.color }]} lightColor="#f9f9f9" darkColor="#1c1c1e">
                  <View style={styles.categoryHeader}>
                    <View style={styles.categoryTitle}>
                      <MaterialCommunityIcons name={category.icon as any} size={24} color={category.color} accessible={false} importantForAccessibility="no" />
                      <ThemedText type="subtitle">{category.name}</ThemedText>
                    </View>
                    <ThemedText type="defaultSemiBold" style={{ color: category.color }}>{costs[category.key]} PLN</ThemedText>
                  </View>
                  <ThemedText style={styles.categoryDescription}>{category.description}</ThemedText>
                  {/* The slider library does not forward VoiceOver swipes, so the wrapper handles them. */}
                  <View
                    accessible
                    accessibilityRole="adjustable"
                    accessibilityLabel={category.name}
                    accessibilityValue={{ text: `${costs[category.key]} PLN` }}
                    accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
                    onAccessibilityAction={(event) => handleSliderAction(category, event)}
                  >
                    <Slider
                      importantForAccessibility="no"
                      style={styles.slider}
                      minimumValue={category.min}
                      maximumValue={category.max}
                      step={category.step}
                      value={costs[category.key]}
                      onValueChange={(value) => handleValueChange(category.key, value)}
                      minimumTrackTintColor={category.color}
                      maximumTrackTintColor={colorScheme === 'dark' ? '#444' : '#ccc'}
                      thumbTintColor={category.color}
                    />
                  </View>
                </ThemedView>
              ))}
            </View>
          </AnimatedCard>

          <AnimatedCard delay={300}>
            <ThemedView style={[styles.totalContainer, { borderLeftColor: tintColor }]} lightColor="#f0f0f5" darkColor="#1c1c1e">
              <View style={styles.totalHeader}>
                <ThemedText style={styles.totalLabel}>Całkowity koszt miesięczny:</ThemedText>
                <Pressable onPress={resetCosts} accessibilityRole="button" accessibilityLabel="Przywróć domyślne kwoty">
                  <MaterialCommunityIcons name="restore" size={24} color={iconColor} />
                </Pressable>
              </View>
              <ThemedText style={[styles.totalValue, { color: tintColor }]}>{totalCost} PLN</ThemedText>
            </ThemedView>
          </AnimatedCard>
        </ContentContainer>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 1,
  },
  legend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    columnGap: 16,
    padding: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  legendText: {
    fontSize: 14,
  },
  categoriesGrid: {
    gap: 12,
  },
  categoriesGridTablet: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  categoryContainerTablet: {
    flexBasis: '48%',
  },
  header: {
    gap: 8,
  },
  categoryContainer: {
    padding: 20,
    borderRadius: 16,
    gap: 8,
    borderLeftWidth: 4,
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  categoryDescription: {
    opacity: 0.7,
    fontSize: 14,
    marginLeft: 32,
  },
  slider: {
    width: '100%',
    height: 40,
    marginTop: 8,
  },
  totalContainer: {
    padding: 24,
    borderRadius: 16,
    borderLeftWidth: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  totalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 18,
    opacity: 0.8,
  },
  totalValue: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: 'bold',
    marginTop: 8,
  },
});