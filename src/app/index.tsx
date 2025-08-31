import React, { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, RefreshControl, StatusBar } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useEvents } from "../core/hooks/useEvents";
import EventCard from "../components/EventCard";
import { useI18n } from "../core/i18n";
import { theme } from "../theme";
import { SafeAreaView } from 'react-native-safe-area-context';
import { createRtlHelper } from "../core/utils/rtlHelper";

export default function HomeScreen() {
  const [keyword, setKeyword] = useState("music");
  const [city, setCity] = useState("Dubai");
  const { t, isRTL } = useI18n();
  const { events, loading, error, refetch } = useEvents(keyword, city);
  const router = useRouter();

  // Create RTL helper 
  const rtlText = createRtlHelper(isRTL);

  const onSearch = () => refetch();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.bg }}>
      <View style={{ flex: 1, backgroundColor: theme.colors.bg }}>
        <StatusBar barStyle="light-content" backgroundColor={theme.colors.bg} />

        {/* Header with Gradient */}
        <LinearGradient
          colors={[theme.colors.bg, theme.colors.bgSecondary]}
          style={{ paddingHorizontal: 20, paddingBottom: 20 }}
        >
          {/* Welcome Section */}
          <View style={{ marginBottom: 24 }}>
            <Text style={{
              ...theme.typography.h2,
              color: theme.colors.text,
              marginBottom: 4,
              ...rtlText.getTextAlign()
            }}>
              {t("discoverEvents")}
            </Text>
            <Text style={{
              ...theme.typography.caption,
              color: theme.colors.subtext,
              ...rtlText.getTextAlign()
            }}>
              {t("findAmazingEventsInYourCity")}
            </Text>
          </View>

          {/* Enhanced Search Section */}
          <View style={{
            backgroundColor: theme.colors.glass,
            borderRadius: theme.radius.xl,
            borderWidth: 1,
            borderColor: theme.colors.glassBorder,
            padding: 16,
            ...theme.shadows.md
          }}>
            <View style={{ flexDirection: "row", gap: 12, marginBottom: error ? 12 : 0 }}>
              <View style={{ flex: 1 }}>
                <Text style={{
                  ...theme.typography.small,
                  color: theme.colors.subtext,
                  marginBottom: 8,
                  ...rtlText.getTextAlign()
                }}>
                  {t("eventType")}
                </Text>
                <TextInput
                  value={keyword}
                  onChangeText={setKeyword}
                  placeholder={t("searchPlaceholder")}
                  placeholderTextColor={theme.colors.subtextLight}
                  style={{
                    ...theme.typography.body,
                    color: theme.colors.text,
                    backgroundColor: theme.colors.cardElevated,
                    borderRadius: theme.radius.md,
                    paddingHorizontal: 14,
                    paddingVertical: 12,
                    borderWidth: 1,
                    borderColor: theme.colors.border,
                    ...rtlText.getPadding(14, 14),
                    textAlign: isRTL ? 'right' : 'left'
                  }}
                />
              </View>

              <View style={{ width: 120 }}>
                <Text style={{
                  ...theme.typography.small,
                  color: theme.colors.subtext,
                  marginBottom: 8,
                  ...rtlText.getTextAlign()
                }}>
                  {t("city")}
                </Text>
                <TextInput
                  value={city}
                  onChangeText={setCity}
                  placeholder={t("cityPlaceholder")}
                  placeholderTextColor={theme.colors.subtextLight}
                  style={{
                    ...theme.typography.body,
                    color: theme.colors.text,
                    backgroundColor: theme.colors.cardElevated,
                    borderRadius: theme.radius.md,
                    paddingHorizontal: 14,
                    paddingVertical: 12,
                    borderWidth: 1,
                    borderColor: theme.colors.border,
                    ...rtlText.getPadding(14, 14),
                    textAlign: isRTL ? 'right' : 'left'
                  }}
                />
              </View>
            </View>

            {error && (
              <View style={{
                backgroundColor: `${theme.colors.danger}20`,
                borderRadius: theme.radius.sm,
                padding: 12,
                marginBottom: 12,
                borderLeftWidth: 4,
                borderLeftColor: theme.colors.danger
              }}>
                <Text style={{
                  ...theme.typography.caption,
                  color: theme.colors.danger,
                  ...rtlText.getTextAlign()
                }}>
                  {error}
                </Text>
              </View>
            )}

            <TouchableOpacity
              onPress={onSearch}
              disabled={loading}
              style={{
                backgroundColor: loading ? theme.colors.border : theme.colors.primary,
                paddingVertical: 14,
                borderRadius: theme.radius.md,
                alignItems: "center",
                marginTop: 16,
                ...theme.shadows.sm
              }}
            >
              <Text style={{
                ...theme.typography.body,
                color: "white",
                fontWeight: "600",
                ...rtlText.getTextAlign()
              }}>
                {loading ? t("searching") : t("searchEvents")}
              </Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Events List */}
        <FlatList
          data={events}
          keyExtractor={(item) => item.id}
          refreshControl={
            <RefreshControl
              refreshing={loading}
              onRefresh={refetch}
              tintColor={theme.colors.primary}
              colors={[theme.colors.primary]}
            />
          }
          contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            const image = item.images?.sort((a, b) => b.width - a.width)?.[0]?.url;
            const date = item.dates?.start?.localDate;
            const cityName = item._embedded?.venues?.[0]?.city?.name;
            return (
              <EventCard
                id={item.id}
                title={item.name}
                date={date}
                city={cityName}
                image={image}
                onPress={() => router.push(`/event-details?eventId=${item.id}`)}
              />
            );
          }}
          ListEmptyComponent={
            !loading ? (
              <View style={{ alignItems: "center", paddingVertical: 60 }}>
                <Text style={{ fontSize: 48, marginBottom: 16 }}>🎭</Text>
                <Text style={{
                  ...theme.typography.h3,
                  color: theme.colors.textSecondary,
                  marginBottom: 8,
                  textAlign: "center"
                }}>
                  No events found
                </Text>
                <Text style={{
                  ...theme.typography.caption,
                  color: theme.colors.subtext,
                  textAlign: "center"
                }}>
                  Try searching for different keywords or cities
                </Text>
              </View>
            ) : null
          }
        />

        {/* Floating Profile Button */}
        <TouchableOpacity
          onPress={() => router.push("/profile")}
          style={{
            position: "absolute",
            bottom: 30,
            right: isRTL ? undefined : 20,
            left: isRTL ? 20 : undefined,
            width: 56,
            height: 56,
            backgroundColor: theme.colors.primary,
            borderRadius: 28,
            alignItems: "center",
            justifyContent: "center",
            ...theme.shadows.lg
          }}
        >
          <Text style={{ fontSize: 24 }}>👤</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}