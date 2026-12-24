import { memo, useState } from 'react';
import { Linking, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { categories, findDuas, type Dua } from '../data/duas';
import { colors, spacing, typography } from '../theme';

function DuaReader({ dua, close }: { dua: Dua; close: () => void }) {
  return (
    <Modal transparent animationType="fade" onRequestClose={close}>
      <View style={s.overlay}>
        <Pressable aria-hidden focusable={false} style={StyleSheet.absoluteFill} onPress={close} />
        <View style={s.sheet}>
          <View style={s.readerHeader}>
            <Text accessibilityRole="header" style={s.readerTitle}>{dua.title}</Text>
            <Pressable accessibilityRole="button" accessibilityLabel="Close dua" onPress={close} style={s.close}>
              <Text style={s.cross}>×</Text>
            </Pressable>
          </View>
          <ScrollView style={{ flexShrink: 1 }} contentContainerStyle={s.reading}>
            <View style={s.arabicPanel}>
              <Text style={[s.caption, { color: colors.onAccentMuted }]}>Arabic</Text>
              <Text selectable accessibilityLanguage="ar" style={s.arabic}>{dua.arabic}</Text>
            </View>
            <View style={s.section}>
              <Text style={s.caption}>Pronunciation</Text>
              <Text selectable style={s.pronunciation}>{dua.pronunciation}</Text>
            </View>
            <View style={s.section}>
              <Text style={s.caption}>English</Text>
              <Text selectable accessibilityLanguage="en" style={s.translation}>{dua.english}</Text>
            </View>
            <View style={s.section}>
              <Text style={s.caption}>Dansk</Text>
              <Text selectable accessibilityLanguage="da" style={s.translation}>{dua.danish}</Text>
            </View>
            <Pressable accessibilityRole="link" onPress={() => Linking.openURL(dua.url)} style={s.source}>
              <Text style={s.link}>{dua.source} ↗</Text>
            </Pressable>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

export const DuaScreen = memo(function DuaScreen() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState<Dua | null>(null);
  const matches = findDuas(filter, query);

  return (
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={s.page}>
      <View style={s.heading}>
        <Text accessibilityRole="header" style={s.title}>Duas</Text>
        <Text accessibilityLanguage="ar" style={s.script}>أدعية</Text>
      </View>
      <View style={s.search}>
        <TextInput
          accessibilityLabel="Search duas"
          placeholder="Search duas"
          placeholderTextColor="#70685C"
          value={query}
          onChangeText={setQuery}
          autoCorrect={false}
          returnKeyType="search"
          style={s.input}
        />
        {!!query && (
          <Pressable accessibilityRole="button" accessibilityLabel="Clear search" onPress={() => setQuery('')} style={s.close}>
            <Text style={s.cross}>×</Text>
          </Pressable>
        )}
      </View>
      <View style={s.filters}>
        {['All', ...categories].map(category => {
          const active = category === filter;
          return (
            <Pressable key={category} accessibilityRole="button" accessibilityState={{ selected: active }}
              onPress={() => setFilter(category)} style={[s.chip, active && s.active]}>
              <Text style={[s.chipText, active && { color: colors.onAccent }]}>{category}</Text>
            </Pressable>
          );
        })}
      </View>
      {categories.map(category => {
        const group = matches.filter(dua => dua.category === category);
        if (!group.length) return null;
        return (
          <View key={category} style={s.group}>
            <Text accessibilityRole="header" style={s.caption}>{category}</Text>
            <View style={s.list}>
              {group.map((dua, index) => (
                <Pressable key={dua.title} accessibilityRole="button" onPress={() => setSelected(dua)}
                  style={({ pressed }) => [s.row, index > 0 && s.divider, pressed && s.pressed]}>
                  <Text style={s.name}>{dua.title}</Text>
                  <Text aria-hidden style={s.cross}>›</Text>
                </Pressable>
              ))}
            </View>
          </View>
        );
      })}
      {!matches.length && (
        <View style={s.empty}>
          <Text style={s.translation}>No matching duas</Text>
          <Pressable accessibilityRole="button" style={s.source} onPress={() => { setFilter('All'); setQuery(''); }}>
            <Text style={s.link}>Show all duas</Text>
          </Pressable>
        </View>
      )}
      {selected && <DuaReader dua={selected} close={() => setSelected(null)} />}
    </ScrollView>
  );
});

const s = StyleSheet.create({
  page: { width: '100%', maxWidth: 660, alignSelf: 'center', padding: spacing.lg, paddingBottom: spacing.xl },
  heading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  title: { color: colors.text, fontSize: typography.title, fontWeight: '800' },
  script: { color: colors.accent, fontSize: 28 },
  search: { backgroundColor: colors.surface, borderRadius: 12, borderWidth: 1, borderColor: colors.borderStrong, flexDirection: 'row', alignItems: 'center' },
  input: { flex: 1, padding: 12, minHeight: 48, color: colors.text, fontSize: 16 },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 12 },
  chip: { paddingHorizontal: 13, minHeight: 44, justifyContent: 'center', borderRadius: 24, backgroundColor: colors.surfaceWarm },
  active: { backgroundColor: colors.accentDeep },
  chipText: { color: colors.accentDeep, fontSize: 14, fontWeight: '600' },
  group: { marginTop: 24, gap: 9 },
  caption: { color: colors.accentDeep, fontSize: 12, fontWeight: '700', letterSpacing: 1.3, textTransform: 'uppercase' },
  list: { backgroundColor: colors.surface, borderRadius: 14, borderWidth: 1, borderColor: colors.border, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', minHeight: 56, paddingHorizontal: 16, paddingVertical: 10, gap: 12 },
  divider: { borderTopWidth: 1, borderTopColor: colors.border },
  pressed: { backgroundColor: colors.accentSoft },
  name: { flex: 1, color: colors.text, fontSize: 16, fontWeight: '600' },
  empty: { alignItems: 'center', paddingVertical: 36 },
  overlay: { flex: 1, backgroundColor: '#112A23A6', justifyContent: 'center', alignItems: 'center', padding: 12 },
  sheet: { width: '100%', maxWidth: 540, maxHeight: '90%', backgroundColor: colors.background, borderRadius: 20, overflow: 'hidden' },
  readerHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingLeft: 20, paddingRight: 12, paddingVertical: 12 },
  readerTitle: { flex: 1, fontSize: 20, fontWeight: '700', color: colors.text },
  close: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center' },
  cross: { fontSize: 26, color: colors.accentDeep },
  reading: { paddingHorizontal: 18, paddingBottom: 12 },
  arabicPanel: { backgroundColor: colors.accentDeep, borderRadius: 14, padding: 16, gap: 10 },
  arabic: { writingDirection: 'rtl', textAlign: 'right', color: colors.onAccent, fontSize: 28, lineHeight: 52 },
  section: { paddingVertical: 18, borderBottomWidth: 1, borderColor: colors.border, gap: 7 },
  pronunciation: { fontSize: 19, lineHeight: 29, color: colors.accentDeep, fontWeight: '500' },
  translation: { fontSize: 17, lineHeight: 26, color: colors.text },
  source: { minHeight: 48, justifyContent: 'center', alignSelf: 'flex-start' },
  link: { fontSize: 14, color: colors.accentDeep, textDecorationLine: 'underline' },
});
