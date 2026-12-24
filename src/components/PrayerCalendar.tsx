import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, spacing, radii } from '../theme';
import { formatHijriDate } from '../utils/date';

// Dates here are calendar labels, independent of DST and device time zone.
function shift(date: Date, days: number) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

function Arrow({ label, disabled, press, back = false }: {
  label: string; disabled: boolean; press: () => void; back?: boolean;
}) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label}
      disabled={disabled} onPress={press} style={[styles.arrow, disabled && styles.dim]}>
      <Text style={{ color: colors.accentDeep, fontSize: 26 }}>{back ? '‹' : '›'}</Text>
    </Pressable>
  );
}

export function useCalendarDay(today: Date) {
  const [picked, setPicked] = useState<Date | null>(null);
  const min = shift(today, -365);
  const max = shift(today, 365);
  const day = !picked ? today : picked < min ? min : picked > max ? max : picked;
  const isToday = +day === +today;
  function select(date: Date) {
    if (date >= min && date <= max) setPicked(+date === +today ? null : date);
  }
  return { today, min, max, day, isToday, select, step: (n: number) => select(shift(day, n)) };
}

export function PrayerCalendar({ calendar }: { calendar: ReturnType<typeof useCalendarDay> }) {
  const { today, min, max, day, isToday, select, step } = calendar;
  const [month, setMonth] = useState<Date | null>(null);
  const first = month ?? new Date(day.getFullYear(), day.getMonth(), 1);
  const next = new Date(first.getFullYear(), first.getMonth() + 1, 1);
  const blanks = (first.getDay() + 6) % 7;
  const label = day.toLocaleDateString('en-GB', {
    weekday: 'short', day: 'numeric', month: 'short', year: 'numeric',
  });
  const hijri = formatHijriDate(new Date(Date.UTC(day.getFullYear(), day.getMonth(), day.getDate())), 'UTC');
  function choose(date: Date) {
    select(date);
    setMonth(null);
  }
  return (
    <>
      <View style={[styles.row, { marginTop: spacing.sm }]}>
        <Arrow back label="Previous day" disabled={day <= min} press={() => step(-1)} />
        <Pressable accessibilityRole="button" accessibilityLabel={'Open calendar, ' + label}
          style={{ flex: 1, alignItems: 'center', paddingVertical: 6 }} onPress={() => setMonth(first)}>
          <Text style={styles.bold}>{hijri}</Text>
          <Text style={{ color: colors.text, marginTop: 4 }}>{label} ▾</Text>
        </Pressable>
        <Arrow label="Next day" disabled={day >= max} press={() => step(1)} />
      </View>
      {!isToday && <Pressable accessibilityRole="button" style={styles.today} onPress={() => select(today)}>
        <Text style={styles.bold}>Back to today</Text>
      </Pressable>}
      {month && <Modal transparent animationType="fade" onRequestClose={() => setMonth(null)}>
        <View style={styles.overlay}>
          <Pressable accessibilityLabel="Dismiss calendar" style={StyleSheet.absoluteFill} onPress={() => setMonth(null)} />
          <ScrollView style={styles.card} contentContainerStyle={{ padding: spacing.md }}>
            <View style={styles.row}>
              <Arrow back label="Previous month" disabled={first <= min}
                press={() => setMonth(new Date(first.getFullYear(), first.getMonth() - 1, 1))} />
              <Text style={styles.bold}>{first.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</Text>
              <Arrow label="Next month" disabled={next > max} press={() => setMonth(next)} />
            </View>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
              {['Mo','Tu','We','Th','Fr','Sa','Su'].map(d =>
                <View key={d} style={styles.cell}><Text style={styles.bold}>{d}</Text></View>)}
              {Array.from({ length: blanks + shift(next, -1).getDate() }, (_, i) => {
                if (i < blanks) return <View key={i} style={styles.cell} />;
                const date = shift(first, i - blanks);
                const disabled = date < min || date > max;
                const selected = +date === +day;
                return <Pressable key={i} accessibilityRole="button" disabled={disabled}
                  accessibilityLabel={date.toDateString()} accessibilityState={{ selected, disabled }}
                  onPress={() => choose(date)} style={[styles.cell, disabled && styles.dim]}>
                  <Text style={[styles.number, +date === +today && styles.outline, selected && styles.selected]}>
                    {date.getDate()}
                  </Text>
                </Pressable>;
              })}
            </View>
            <View style={styles.row}>
              <Pressable accessibilityRole="button" style={styles.today} onPress={() => choose(today)}>
                <Text style={styles.bold}>Today</Text>
              </Pressable>
              <Pressable accessibilityRole="button" style={styles.today} onPress={() => setMonth(null)}>
                <Text style={styles.bold}>Close</Text>
              </Pressable>
            </View>
          </ScrollView>
        </View>
      </Modal>}
    </>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  arrow: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surfaceWarm, borderRadius: radii.full },
  bold: { color: colors.accentDeep, fontWeight: '700', textAlign: 'center' },
  today: { padding: 14, alignSelf: 'center' },
  overlay: { flex: 1, backgroundColor: '#14281e66', justifyContent: 'center', alignItems: 'center', padding: 12 },
  card: { flexGrow: 0, width: '100%', maxWidth: 400, maxHeight: '90%', backgroundColor: colors.background, borderRadius: 18 },
  cell: { width: '14.2857%', minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  number: { color: colors.text, width: 34, lineHeight: 32, textAlign: 'center', borderRadius: 17, overflow: 'hidden' },
  outline: { borderWidth: 1, borderColor: colors.accent },
  selected: { backgroundColor: colors.accentDeep, color: colors.onAccent },
  dim: { opacity: 0.3 },
});
