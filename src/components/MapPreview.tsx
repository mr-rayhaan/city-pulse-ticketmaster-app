import React from "react";
import { View, Text } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { theme } from "../theme";
import { useI18n } from "../core/i18n";

type Props = {
  latitude?: number;
  longitude?: number;
  title?: string;
};

export default function MapPreview({ latitude, longitude, title }: Props) {
  const { t } = useI18n();
  if (latitude == null || longitude == null) {
    return <Text style={{ color: theme.colors.subtext }}>{t("mapPreview")}: —</Text>;
  }
  return (
    <View style={{ height: 220, borderRadius: theme.radius.lg, overflow: "hidden", borderWidth: 1, borderColor: theme.colors.border }}>
      <MapView
        style={{ flex: 1 }}
        initialRegion={{
          latitude,
          longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05
        }}
      >
        <Marker coordinate={{ latitude, longitude }} title={title} />
      </MapView>
    </View>
  );
}
