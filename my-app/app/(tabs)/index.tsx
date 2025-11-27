import React, { useState, useEffect } from "react";
import { StyleSheet, Text, View, Button } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";

export default function HomeScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scannedCode, setScannedCode] = useState(null);
  const [isScanning, setIsScanning] = useState(true);

  useEffect(() => {
    if (!permission) return;
    if (!permission.granted) {
      requestPermission();
    }
  }, [permission]);

  if (!permission) {
    return (
      <View style={styles.center}>
        <Text>Ladataan kameran lupaa...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text>Tarvitsemme kameran luvan viivakoodin lukemista varten.</Text>
        <Button title="Salli kamera" onPress={requestPermission} />
      </View>
    );
  }

  const handleBarcodeScanned = ({ data, type }) => {
    setScannedCode({ data, type });
    setIsScanning(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.cameraContainer}>
        {isScanning ? (
          <CameraView
            style={StyleSheet.absoluteFillObject}
            barcodeScannerSettings={{
              barcodeTypes: ["ean8", "ean13"],
            }}
            onBarcodeScanned={handleBarcodeScanned}
          />
        ) : (
          <View style={styles.center}>
            <Text style={styles.infoText}>Skannaus pysäytetty.</Text>
          </View>
        )}
      </View>

      <View style={styles.resultContainer}>
        <Text style={styles.title}>Luettu viivakoodi (EAN):</Text>
        {scannedCode ? (
          <>
            <Text style={styles.codeText}>{scannedCode.data}</Text>
            <Text style={styles.typeText}>Tyyppi: {scannedCode.type}</Text>
          </>
        ) : (
          <Text>Ei vielä luettua viivakoodia.</Text>
        )}

        {!isScanning && (
          <Button
            title="Skannaa uudelleen"
            onPress={() => {
              setScannedCode(null);
              setIsScanning(true);
            }}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  cameraContainer: {
    flex: 3,
    overflow: "hidden",
    borderBottomWidth: 1,
    borderColor: "#ccc",
  },
  resultContainer: {
    flex: 2,
    padding: 16,
    justifyContent: "center",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  codeText: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 4,
  },
  typeText: {
    fontSize: 14,
    color: "#555",
    marginBottom: 16,
  },
  infoText: {
    fontSize: 16,
    textAlign: "center",
    paddingHorizontal: 16,
  },
});
