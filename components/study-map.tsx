import { campusMapHtml } from '@/constants/campus-map-html';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { HtmlView } from './html-view';
import { ThemedText } from './themed-text';

const PREVIEW_HTML = campusMapHtml({ interactive: false });

export function StudyMap() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const tintColor = Colors[colorScheme ?? 'light'].tint;

  return (
    <View style={styles.container}>
      <View
        pointerEvents="none"
        style={StyleSheet.absoluteFill}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants">
        <HtmlView html={PREVIEW_HTML} title="Mapa kampusów w Łodzi" scrollEnabled={false} />
      </View>
      <Pressable
        style={styles.overlay}
        onPress={() => router.push({ pathname: '/modal', params: { map: 'campuses' } })}
        accessibilityRole="button"
        accessibilityLabel="Otwórz interaktywną mapę kampusów"
      >
        <View style={[styles.openButton, { backgroundColor: tintColor }]}>
          <MaterialCommunityIcons name="map-search" size={18} color="#fff" />
          <ThemedText style={styles.openButtonText}>Otwórz mapę</ThemedText>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 200,
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 8,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    padding: 12,
  },
  openButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  openButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
});
