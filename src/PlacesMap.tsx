import { useEffect, useRef, useState } from 'react';
import { I18nManager, Pressable, StyleSheet, Text, View } from 'react-native';
import MapView, { Marker, type Region } from 'react-native-maps';
import Svg, { Path } from 'react-native-svg';

import type { Point } from './location';

/** One pin: only the icon of its sport (an SVG path). The name shows once it is tapped. */
export type Pin = Point & { id: string; name: string; icon: string; color: string; ink: string };

export type MapRequest = {
  /** Where the screens left room for the map, in points. */
  rect: { x: number; y: number; width: number; height: number };
  pins: Pin[];
  selected: string | null;
  center: Point;
  showMe: boolean;
  arabic: boolean;
};

const LOCATE = 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm0-6v3m0 14v3M2 12h3m14 0h3';
const around = ({ lat, lng }: Point): Region => ({
  latitude: lat,
  longitude: lng,
  latitudeDelta: 0.09,
  longitudeDelta: 0.09,
});

type Props = { request: MapRequest | null; onPick: (id: string) => void };

/**
 * Apple's map, laid over the room the screens leave for it.
 * It stays mounted while hidden, so coming back finds the same spot and zoom.
 */
export function PlacesMap({ request, onPick }: Props) {
  const map = useRef<MapView>(null);
  const [last, setLast] = useState(request);
  if (request && request !== last) setLast(request);

  const centre = last ? `${last.center.lat},${last.center.lng}` : '';
  const shownCentre = useRef(centre);
  useEffect(() => {
    if (last && centre !== shownCentre.current) map.current?.animateToRegion(around(last.center));
    shownCentre.current = centre;
  }, [centre, last]);

  if (!last) return null;
  const { x, y, width, height } = last.rect;
  return (
    <View pointerEvents="box-none" style={styles.layer}>
      <View
        pointerEvents={request ? 'auto' : 'none'}
        style={[styles.frame, { left: x, top: y, width, height, opacity: request ? 1 : 0 }]}
      >
        <MapView
          ref={map}
          style={StyleSheet.absoluteFill}
          initialRegion={around(last.center)}
          showsUserLocation={last.showMe}
          showsPointsOfInterests={false}
          rotateEnabled={false}
          pitchEnabled={false}
        >
          {last.pins.map((pin) => {
            const on = pin.id === last.selected;
            return (
              <Marker
                key={pin.id}
                coordinate={{ latitude: pin.lat, longitude: pin.lng }}
                anchor={{ x: 0.5, y: 0.5 }}
                zIndex={on ? 2 : 1}
                accessibilityLabel={pin.name}
                onPress={() => onPick(pin.id)}
              >
                <View style={[styles.pin, on && styles.pinOn]}>
                  <View style={[styles.icon, { backgroundColor: pin.color }]}>
                    <Svg width={18} height={18} viewBox="0 0 24 24">
                      <Path d={pin.icon} fill={pin.ink} />
                    </Svg>
                  </View>
                  {on ? (
                    <Text numberOfLines={1} style={[styles.name, last.arabic && styles.arabic]}>
                      {pin.name}
                    </Text>
                  ) : null}
                </View>
              </Marker>
            );
          })}
        </MapView>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Fitdar"
          style={styles.locate}
          onPress={() => map.current?.animateToRegion(around(last.center))}
        >
          <Svg width={22} height={22} viewBox="0 0 24 24">
            <Path d={LOCATE} fill="none" stroke="#14161B" strokeWidth={2} strokeLinecap="round" />
          </Svg>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // The app is declared Hebrew, so iOS lays it out right to left and React Native reads `left` as
  // `right`. The screens measure from the
  // real left edge, so the map is placed left to right; only its contents stay right to left.
  layer: { ...StyleSheet.absoluteFill, direction: 'ltr' },
  frame: { position: 'absolute', overflow: 'hidden', direction: I18nManager.isRTL ? 'rtl' : 'ltr' },
  pin: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    maxWidth: 200,
    paddingVertical: 4,
    paddingHorizontal: 4,
    borderRadius: 99,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: 'rgba(20,22,27,.12)',
  },
  pinOn: { backgroundColor: '#14161B' },
  icon: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  name: { flexShrink: 1, marginRight: 7, fontSize: 13, fontWeight: '700', color: '#fff' },
  arabic: { fontFamily: 'Tajawal-Bold', fontWeight: 'normal' },
  locate: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(20,22,27,.12)',
  },
});
