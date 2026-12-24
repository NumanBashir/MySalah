import { DuaAudio } from './DuaAudio';
import { memo, useState } from 'react';
import { Linking, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { categories, findDuas, type Dua } from '../data/duas';
import { defaults, limits, useDuaSizes } from '../hooks/useDuaSizes';
import { arabicFont, colors, spacing, typography } from '../theme';

function textSize(fontSize: number, ratio = 1.52) {
  return { fontSize, lineHeight: Math.round(fontSize * ratio) };
}

function DuaReader({ dua, close, preferences }: {
  dua: Dua; close: () => void; preferences: ReturnType<typeof useDuaSizes>;
}) {
  const [editing, setEditing] = useState(false);
  const { sizes, save, failed } = preferences;
  return (
    <Modal transparent animationType="fade" onRequestClose={close}>
      <View style={s.overlay}>
        <Pressable aria-hidden focusable={false} style={StyleSheet.absoluteFill} onPress={close} />
        <View style={s.sheet}>
          <View style={s.readerHeader}>
            <Text accessibilityRole="header" style={s.readerTitle}>{dua.title}</Text>
            <Pressable accessibilityRole="button" accessibilityLabel="Text size"
              accessibilityState={{ expanded: editing }}
              onPress={() => setEditing(open => !open)} style={[s.close, editing && s.pressed]}>
              <Text style={s.sizeButton}>Aa</Text>
            </Pressable>
            <Pressable accessibilityRole="button" accessibilityLabel="Close dua" onPress={close} style={s.close}>
              <Text style={s.cross}>×</Text>
            </Pressable>
          </View>
          <ScrollView style={{ flexShrink: 1 }} contentContainerStyle={s.reading}>
            {editing && (
              <View style={s.controls}>
                {(['arabic', 'text'] as const).map(field => {
                  const label = field === 'arabic' ? 'Arabic' : 'Other text';
                  const value = sizes[field];
                  const { min, max, step } = limits[field];
                  return (
                    <View key={field} style={s.sizeRow}>
                      <Text style={s.sizeLabel}>{label}</Text>
                      <Pressable accessibilityRole="button" accessibilityLabel={`Decrease ${label} size`}
                        disabled={value <= min} style={[s.close, value <= min && s.disabled]}
                        onPress={() => save({ ...sizes, [field]: value - step })}>
                        <Text style={s.sizeButton}>−</Text>
                      </Pressable>
                      <Text accessibilityLiveRegion="polite" style={s.sizeValue}>{value}</Text>
                      <Pressable accessibilityRole="button" accessibilityLabel={`Increase ${label} size`}
                        disabled={value >= max} style={[s.close, value >= max && s.disabled]}
                        onPress={() => save({ ...sizes, [field]: value + step })}>
                        <Text style={s.sizeButton}>+</Text>
                      </Pressable>
                    </View>
                  );
                })}
                <Pressable accessibilityRole="button" style={s.reset} onPress={() => save(defaults)}>
                  <Text style={s.link}>Reset sizes</Text>
                </Pressable>
                {failed && <Text accessibilityRole="alert">Could not save sizes on this device.</Text>}
              </View>
            )}
            <View style={s.arabicPanel}>
              <Text style={[s.caption, { color: colors.onAccentMuted }]}>Arabic</Text>
              <Text selectable accessibilityLanguage="ar" style={[s.arabic, textSize(sizes.arabic, 1.85)]}>{dua.arabic}</Text>
            </View>
            {dua.audio && <DuaAudio key={dua.audio} src={dua.audio} title={dua.title} />}
            <View style={s.section}>
              <Text style={s.caption}>Pronunciation</Text>
              <Text selectable style={[s.pronunciation, textSize(sizes.text + 2)]}>{dua.pronunciation}</Text>
            </View>
            <View style={s.section}>
              <Text style={s.caption}>English</Text>
              <Text selectable accessibilityLanguage="en" style={[s.translation, textSize(sizes.text)]}>{dua.english}</Text>
            </View>
            <View style={s.section}>
              <Text style={s.caption}>Dansk</Text>
              <Text selectable accessibilityLanguage="da" style={[s.translation, textSize(sizes.text)]}>{dua.danish}</Text>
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
  const preferences = useDuaSizes();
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
      {selected && <DuaReader preferences={preferences} dua={selected} close={() => setSelected(null)} />}
    </ScrollView>
  );
});

const s = StyleSheet.create({
  page: { width: '100%', maxWidth: 660, alignSelf: 'center', padding: spacing.lg, paddingBottom: spacing.xl },
  heading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  title: { color: colors.text, fontSize: typography.title, fontWeight: '800' },
  script: { fontFamily: arabicFont, color: colors.accent, fontSize: 28 },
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
  controls: { backgroundColor: colors.surfaceWarm, borderRadius: 14, paddingHorizontal: 12, marginBottom: 12 },
  sizeRow: { flexDirection: 'row', alignItems: 'center' },
  sizeLabel: { flex: 1, color: colors.text, fontWeight: '600' },
  sizeValue: { minWidth: 30, textAlign: 'center', fontVariant: ['tabular-nums'] },
  sizeButton: { color: colors.accentDeep, fontSize: 19, fontWeight: '600' },
  disabled: { opacity: 0.35 },
  reset: { alignSelf: 'center', minHeight: 44, justifyContent: 'center' },
  arabicPanel: { backgroundColor: colors.accentDeep, borderRadius: 14, padding: 16, gap: 10 },
  arabic: { fontFamily: arabicFont, writingDirection: 'rtl', textAlign: 'right', color: colors.onAccent },
  section: { paddingVertical: 18, borderBottomWidth: 1, borderColor: colors.border, gap: 7 },
  pronunciation: { color: colors.accentDeep, fontWeight: '500' },
  translation: { fontSize: 17, lineHeight: 26, color: colors.text },
  source: { minHeight: 48, justifyContent: 'center', alignSelf: 'flex-start' },
  link: { fontSize: 14, color: colors.accentDeep, textDecorationLine: 'underline' },
});
