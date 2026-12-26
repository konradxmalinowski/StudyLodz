import { AnimatedCard } from '@/components/animated-card';
import { ContentContainer } from '@/components/content-container';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { DISCOUNT_CATEGORIES, DISCOUNT_PARTNERS } from '@/constants/discounts';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useResponsive } from '@/hooks/use-responsive';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import React, { useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DiscountsScreen() {
  const colorScheme = useColorScheme();
  const tintColor = Colors[colorScheme ?? 'light'].tint;
  const { isTablet } = useResponsive();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const openLink = (url: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Linking.openURL(url).catch(() => {});
  };

  const toggleCategory = (name: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedCategory((prev) => (prev === name ? null : name));
  };

  const visiblePartners = selectedCategory
    ? DISCOUNT_PARTNERS.filter((p) => p.category === selectedCategory)
    : DISCOUNT_PARTNERS;

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['left', 'right']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <ContentContainer>
        <AnimatedCard>
          <ThemedView style={styles.header}>
            <ThemedText type="title">Zniżki studenckie w Łodzi</ThemedText>
            <ThemedText style={styles.subtitle}>
              Dzięki Karcie Łodzianina i pakietowi &quot;Młodzi w Łodzi&quot; możesz korzystać z wielu atrakcyjnych zniżek w całym mieście.
            </ThemedText>
          </ThemedView>
        </AnimatedCard>

        <AnimatedCard delay={100}>
          <ThemedView style={styles.card} lightColor="#f9f9f9" darkColor="#1c1c1e">
            <ThemedText type="subtitle">Jak to działa?</ThemedText>
            <ThemedText style={styles.paragraph}>
              Pakiet &quot;Młodzi w Łodzi&quot; jest bezpłatny i przeznaczony dla studentów łódzkich uczelni do 26. roku życia. Aby go aktywować, wystarczy złożyć wniosek online lub w jednym z punktów obsługi i okazać ważną legitymację studencką.
            </ThemedText>
            <Pressable
              style={[styles.button, { backgroundColor: tintColor }]}
              onPress={() => openLink('https://kartalodzianina.pl/')}
              accessibilityRole="link"
              accessibilityLabel="Odwiedź stronę Karty Łodzianina"
            >
              <MaterialCommunityIcons name="web" size={20} color="#fff" />
              <ThemedText style={styles.buttonText}>Odwiedź stronę Karty Łodzianina</ThemedText>
            </Pressable>
          </ThemedView>
        </AnimatedCard>

        <AnimatedCard delay={200}>
          <ThemedView style={styles.card} lightColor="#f9f9f9" darkColor="#1c1c1e">
            <ThemedText type="subtitle">Kategorie zniżek</ThemedText>
            <ThemedText style={styles.hint}>Dotknij kategorię, aby filtrować listę.</ThemedText>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipsRow}>
              {DISCOUNT_CATEGORIES.map((category) => {
                const active = selectedCategory === category.name;
                return (
                  <Pressable
                    key={category.name}
                    onPress={() => toggleCategory(category.name)}
                    accessibilityRole="button"
                    accessibilityLabel={`Filtruj: ${category.name}`}
                    accessibilityState={{ selected: active }}
                    style={[
                      styles.chip,
                      active
                        ? { backgroundColor: tintColor, borderColor: tintColor }
                        : { backgroundColor: 'transparent', borderColor: colorScheme === 'dark' ? '#444' : '#d0d0d0' },
                    ]}
                  >
                    <IconSymbol
                      name={category.icon as any}
                      size={16}
                      color={active ? '#fff' : colorScheme === 'dark' ? '#9BA1A6' : '#687076'}
                    />
                    <Text style={[styles.chipText, { color: active ? '#fff' : colorScheme === 'dark' ? '#ECEDEE' : '#11181C' }]}>
                      {category.name}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          </ThemedView>
        </AnimatedCard>

        <AnimatedCard delay={300}>
          <View style={styles.partnersSection}>
            <ThemedText type="subtitle">
              {selectedCategory ?? 'Wszystkie zniżki'}
            </ThemedText>
            <ThemedText style={styles.hint}>
              {visiblePartners.length} {visiblePartners.length === 1 ? 'partner' : 'partnerów'}, dane orientacyjne, sprawdź na kartalodzianina.pl
            </ThemedText>
            <View style={[styles.partnersGrid, isTablet && styles.partnersGridTablet]}>
              {visiblePartners.map((partner) => (
                <Pressable
                  key={partner.name}
                  onPress={partner.url ? () => openLink(partner.url!) : undefined}
                  accessibilityRole={partner.url ? 'link' : undefined}
                  accessibilityLabel={`${partner.name}: ${partner.discount}`}
                  style={({ pressed }) => [styles.partnerCardWrapper, isTablet && styles.partnerCardTablet, pressed && { opacity: 0.7 }]}
                >
                  <ThemedView style={styles.partnerCard} lightColor="#f5f5f7" darkColor="#2c2c2e">
                    <View style={styles.partnerContent}>
                      <ThemedText type="defaultSemiBold">{partner.name}</ThemedText>
                      <ThemedText style={[styles.discountText, { color: tintColor }]}>{partner.discount}</ThemedText>
                      {partner.address && (
                        <ThemedText style={styles.addressText}>{partner.address}</ThemedText>
                      )}
                    </View>
                    {partner.url && (
                      <MaterialCommunityIcons name="open-in-new" size={16} color={tintColor} style={{ marginTop: 2 }} />
                    )}
                  </ThemedView>
                </Pressable>
              ))}
            </View>
          </View>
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
  header: {
    gap: 8,
  },
  subtitle: {
    fontSize: 16,
    opacity: 0.8,
    lineHeight: 22,
  },
  card: {
    padding: 20,
    borderRadius: 16,
    gap: 16,
  },
  paragraph: {
    lineHeight: 22,
  },
  hint: {
    fontSize: 13,
    opacity: 0.5,
    marginTop: -8,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  chipsRow: {
    flexDirection: 'row',
    gap: 8,
    paddingVertical: 4,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '500',
  },
  partnersSection: {
    gap: 12,
  },
  partnersGrid: {
    gap: 8,
  },
  partnersGridTablet: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'stretch',
    gap: 10,
  },
  partnerCardWrapper: {
    borderRadius: 10,
    overflow: 'hidden',
  },
  partnerCardTablet: {
    flexBasis: '48%',
  },
  partnerCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    padding: 14,
    borderRadius: 10,
    flex: 1,
  },
  partnerContent: {
    flex: 1,
    gap: 4,
  },
  discountText: {
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 18,
  },
  addressText: {
    fontSize: 12,
    opacity: 0.5,
    marginTop: 2,
  },
});
