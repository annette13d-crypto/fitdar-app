import { CameraView, useCameraPermissions } from 'expo-camera';
import * as Haptics from 'expo-haptics';
import { useEffect, useRef } from 'react';
import { Linking, Modal, Pressable, StyleSheet, Text, View } from 'react-native';

/** Texts in the language of the screens. */
export type ScanWords = { hint: string; close: string; denied: string; settings: string };

type Props = { words: ScanWords | null; onCode: (code: string) => void; onClose: () => void };

/** The camera over the whole app, to scan a customer's entry code. Anything that is not a Fitdar code is ignored. */
export function Scanner({ words, onCode, onClose }: Props) {
  return (
    <Modal visible={!!words} animationType="slide" onRequestClose={onClose} supportedOrientations={['portrait', 'landscape']}>
      {words && <Camera words={words} onCode={onCode} onClose={onClose} />}
    </Modal>
  );
}

function Camera({ words, onCode, onClose }: Props & { words: ScanWords }) {
  const [permission, ask] = useCameraPermissions();
  // The camera reports the same code many times a second.
  const done = useRef(false);

  const undecided = permission?.status === 'undetermined';
  useEffect(() => {
    if (undecided) ask().catch((error) => console.warn('Could not ask for the camera', error));
  }, [undecided, ask]);

  const refused = permission && !permission.granted && !undecided;
  return (
    <View style={styles.root}>
      {permission?.granted && (
        <CameraView
          style={StyleSheet.absoluteFill}
          barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
          onBarcodeScanned={({ data }) => {
            if (done.current || !/^FD-\d{6}$/.test(data)) return;
            done.current = true;
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
            onCode(data);
          }}
        />
      )}
      {permission?.granted && <View style={styles.frame} pointerEvents="none" />}
      <View style={styles.panel}>
        <Text style={styles.text}>{refused ? words.denied : words.hint}</Text>
        {refused && (
          <Pressable style={styles.button} accessibilityRole="button" onPress={() => Linking.openSettings().catch(() => {})}>
            <Text style={styles.label}>{words.settings}</Text>
          </Pressable>
        )}
        <Pressable style={[styles.button, styles.close]} accessibilityRole="button" onPress={onClose}>
          <Text style={[styles.label, styles.closeLabel]}>{words.close}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F5F4F0', alignItems: 'center', justifyContent: 'center' },
  frame: { width: 240, height: 240, borderRadius: 28, borderWidth: 5, borderColor: '#C8F542', marginBottom: 140 },
  panel: { position: 'absolute', left: 16, right: 16, bottom: 40, padding: 18, borderRadius: 26, backgroundColor: '#FFFFFF', gap: 12 },
  text: { fontSize: 17, fontWeight: '600', textAlign: 'center', color: '#14161B' },
  button: { minHeight: 52, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: '#2B5CFF' },
  label: { fontSize: 17, fontWeight: '700', color: '#FFFFFF' },
  close: { backgroundColor: '#F5F4F0' },
  closeLabel: { color: '#14161B' },
});
