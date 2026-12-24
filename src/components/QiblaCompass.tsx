import { memo } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../theme';
import { turnTo } from '../utils/compass';

const bronze = '#996022';
const degrees = (value: number) => Math.round(value) % 360 + '°';
const rotate = (value: number) => ({ transform: [{ rotate: value + 'deg' }] });

const Dial = memo(function Dial({ bearing }: { bearing: number }) {
  return (
    <View style={StyleSheet.absoluteFill}>
      {Array.from({ length: 72 }, (_, i) => (
        <View key={i} style={[s.axis, rotate(i * 5)]}>
          <View style={[s.tick, i % 6 === 0 && s.major]} />
        </View>
      ))}
      {['N', 'E', 'S', 'W'].map((letter, i) => (
        <View key={letter} style={[s.axis, rotate(i * 90)]}>
          <Text style={[s.label, rotate(-i * 90)]}>{letter}</Text>
        </View>
      ))}
      <View style={s.face} />
      <View style={[s.axis, rotate(bearing)]}>
        <View style={[s.marker, rotate(-bearing)]}>
          <Image source={require('../../assets/kaaba.png')} style={s.kaaba} />
        </View>
        <View style={s.targetLine} />
        <View style={s.targetTip} />
      </View>
    </View>
  );
});

type Props = { bearing: number; heading: number | null; accuracy: number | null };

export function QiblaCompass({ bearing, heading, accuracy }: Props) {
  const turn = heading === null ? null : turnTo(heading, bearing);
  const close = turn !== null && Math.abs(turn) <= 5;
  const aligned = close && (accuracy ?? 0) >= 2;
  const guidance = turn === null ? 'Qibla · ' + degrees(bearing) + ' from north'
    : aligned ? 'Facing Qibla'
    : close ? 'Check compass accuracy'
    : 'Turn ' + Math.round(Math.abs(turn)) + '° ' + (turn > 0 ? 'right' : 'left');

  return (
    <>
      <View aria-hidden style={[s.dial, aligned && s.aligned]}>
        <Dial bearing={bearing} />
        {heading !== null && (
          <View style={[s.axis, rotate(heading)]}>
            <View style={s.needle} />
            <View style={s.tip} />
          </View>
        )}
        <View style={s.hub} />
      </View>
      <Text style={s.guidance}>{guidance}</Text>
      {heading !== null && (
        <View style={s.legend}>
          <Text style={s.labelText}>▲ Qibla {degrees(bearing)}</Text>
          <Text style={[s.labelText, { color: bronze }]}>↑ Phone {degrees(heading)}</Text>
        </View>
      )}
    </>
  );
}

const s = StyleSheet.create({
  dial: {
    width: '100%', maxWidth: 320, aspectRatio: 1, borderRadius: 160,
    backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 2,
    alignItems: 'center', justifyContent: 'center',
  },
  aligned: { borderColor: colors.accent },
  axis: { ...StyleSheet.absoluteFillObject, alignItems: 'center' },
  tick: { marginTop: 6, height: 5, width: 1, backgroundColor: colors.borderStrong },
  major: { height: 10, width: 2, backgroundColor: colors.accent },
  label: { top: '7%', fontWeight: '800', color: colors.accentDeep, fontSize: 13 },
  face: {
    position: 'absolute', top: '15%', left: '15%', width: '70%', height: '70%',
    borderRadius: 120, backgroundColor: colors.background, borderColor: colors.border, borderWidth: 1,
  },
  marker: {
    position: 'absolute', top: -16, width: 36, height: 36, borderRadius: 18,
    backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1,
    alignItems: 'center', justifyContent: 'center',
  },
  kaaba: { width: 28, height: 28 },
  targetLine: { position: 'absolute', top: '24%', bottom: '50%', width: 6, backgroundColor: colors.accentDeep },
  targetTip: {
    position: 'absolute', top: '16%', borderLeftWidth: 13, borderRightWidth: 13,
    borderColor: 'transparent', borderBottomWidth: 30, borderBottomColor: colors.accentDeep,
  },
  needle: { position: 'absolute', top: '29%', bottom: '43%', width: 3, backgroundColor: bronze },
  tip: {
    position: 'absolute', top: '25%', width: 14, height: 14, borderColor: bronze,
    borderLeftWidth: 4, borderTopWidth: 4, ...rotate(45),
  },
  hub: { width: 17, height: 17, borderRadius: 9, backgroundColor: colors.accentDeep, borderColor: colors.surface, borderWidth: 3 },
  guidance: { marginTop: spacing.lg, fontSize: 21, fontWeight: '700', color: colors.accentDeep, textAlign: 'center' },
  legend: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: spacing.lg, marginTop: spacing.sm },
  labelText: { fontWeight: '600', color: colors.accentDeep, fontVariant: ['tabular-nums'] },
});
