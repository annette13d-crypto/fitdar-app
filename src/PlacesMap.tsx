import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import MapView, { Marker, type Region } from 'react-native-maps';
import Svg, { Path } from 'react-native-svg';

import type { Point } from './location';

/** One pin, as the screens describe it. The icon is the SVG path of its sport. */
export type Pin = Point & { id: string; name: string; label: string; icon: string; color: string; ink: string };

export type MapRequest = {
  /** Where the screens left room for the map, in points. */
  rect: { x: number; y: number; width: number; height: number };
  pins: Pin[];
  selected: string | null;
  center: Point;
  showMe: boolean;
  arabic: boolean;
};

/** Zoomed out further than this (in degrees of latitude), names would cover each other, so pins show icon and price. */
const NAMES_UP_TO = 0.2;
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
  const [names, setNames] = useState(true);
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
        onRegionChangeComplete={({ latitudeDelta }) => setNames(latitudeDelta <= NAMES_UP_TO)}
      >
        {last.pins.map((pin) => {
          const on = pin.id === last.selected;
          return (
            <Marker
              key={pin.id}
              coordinate={{ latitude: pin.lat, longitude: pin.lng }}
              anchor={{ x: 0.5, y: 0.5 }}
              zIndex={on ? 2 : 1}
              accessibilityLabel={`${pin.name} ${pin.label}`}
              onPress={() => onPick(pin.id)}
            >
              <View style={[styles.pin, on && styles.pinOn]}>
                <View style={[styles.icon, { backgroundColor: pin.color }]}>
                  <Svg width={18} height={18} viewBox="0 0 24 24">
                    <Path d={pin.icon} fill={pin.ink} />
                  </Svg>
                </View>
                {names || on || pin.label ? (
                  <View style={styles.text}>
                    {names || on ? (
                      <Text numberOfLines={1} style={[styles.name, last.arabic && styles.arabic, on && styles.textOn]}>
                        {pin.name}
                      </Text>
                    ) : null}
                    {pin.label ? <Text style={[styles.price, last.arabic && styles.arabic, on && styles.textOn]}>{pin.label}</Text> : null}
                  </View>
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
  );
}

const styles = StyleSheet.create({
  frame: { position: 'absolute', overflow: 'hidden' },
  pin: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    maxWidth: 170,
    paddingVertical: 4,
    paddingHorizontal: 4,
    borderRadius: 99,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: 'rgba(20,22,27,.12)',
  },
  pinOn: { backgroundColor: '#14161B' },
  icon: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  text: { flexShrink: 1, marginRight: 7 },
  name: { fontSize: 12, fontWeight: '700', color: '#14161B' },
  price: { fontSize: 12, fontWeight: '600', color: '#5B5F6B' },
  arabic: { fontFamily: 'Tajawal-Bold', fontWeight: 'normal' },
  textOn: { color: '#fff' },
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
