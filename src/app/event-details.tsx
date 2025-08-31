import React from "react";
import { View, Text, Image, ScrollView, TouchableOpacity, StatusBar } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEventDetails } from "../core/hooks/useEvents";
import { useFavorites } from "../core/hooks/useFavorites";
import MapPreview from "../components/MapPreview";
import { theme } from "../theme";
import { useI18n } from "../core/i18n";
import { createRtlHelper } from "../core/utils/rtlHelper";

export default function EventDetailsScreen() {
  const { eventId } = useLocalSearchParams<{ eventId: string }>();
  const { t, isRTL } = useI18n();
  const { event, loading } = useEventDetails(eventId!);
  const favs = useFavorites();
  const router = useRouter();
  const isFav = favs.ids.includes(eventId!);

  // Create RTL helper
  const rtlText = createRtlHelper(isRTL);

  if (loading) {
    return (
      <View style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: theme.colors.bg
      }}>
        <Text style={{
          ...theme.typography.body,
          color: theme.colors.text,
          marginBottom: 16,
          ...rtlText.getTextAlign()
        }}>
          Loading event details...
        </Text>
        <View style={{
          width: 40,
          height: 40,
          borderRadius: 20,
          borderWidth: 3,
          borderColor: theme.colors.primary,
          borderTopColor: "transparent"
        }} />
      </View>
    );
  }

  if (!event) {
    return (
      <View style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: theme.colors.bg,
        paddingHorizontal: 20
      }}>
        <Text style={{ fontSize: 48, marginBottom: 16 }}>😕</Text>
        <Text style={{
          ...theme.typography.h3,
          color: theme.colors.text,
          textAlign: "center",
          marginBottom: 8
        }}>
          Event Not Found
        </Text>
        <Text style={{
          ...theme.typography.caption,
          color: theme.colors.subtext,
          textAlign: "center",
          marginBottom: 24
        }}>
          This event might have been removed or doesn't exist
        </Text>
        <TouchableOpacity
          onPress={() => router.back()}
          style={{
            backgroundColor: theme.colors.primary,
            paddingHorizontal: 24,
            paddingVertical: 12,
            borderRadius: theme.radius.md
          }}
        >
          <Text style={{
            ...theme.typography.body,
            color: "white",
            fontWeight: "600"
          }}>
            Go Back
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  const image = event.images?.sort((a: any, b: any) => b.width - a.width)?.[0]?.url;
  const venue = event?._embedded?.venues?.[0];
  const lat = venue?.location?.latitude ? parseFloat(venue.location.latitude) : undefined;
  const lng = venue?.location?.longitude ? parseFloat(venue.location.longitude) : undefined;
  const eventDate = event.dates?.start?.localDate;

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.bg }}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Image Section */}
        <View style={{ height: 300, position: "relative" }}>
          {image ? (
            <>
              <Image
                source={{ uri: image }}
                style={{
                  width: "100%",
                  height: "100%",
                  backgroundColor: theme.colors.cardElevated
                }}
                resizeMode="cover"
              />
              <LinearGradient
                colors={['rgba(0,0,0,0.3)', 'transparent', 'rgba(0,0,0,0.8)']}
                locations={[0, 0.5, 1]}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0
                }}
              />
            </>
          ) : (
            <View style={{
              width: "100%",
              height: "100%",
              backgroundColor: theme.colors.cardElevated,
              alignItems: "center",
              justifyContent: "center"
            }}>
              <Text style={{ fontSize: 80, opacity: 0.3 }}>🎭</Text>
            </View>
          )}

          {/* Favorite Button */}
          <TouchableOpacity
            onPress={() => favs.toggle(eventId!)}
            style={{
              position: "absolute",
              top: 50,
              right: isRTL ? undefined : 20,
              left: isRTL ? 20 : undefined,
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: theme.colors.glass,
              borderWidth: 1,
              borderColor: theme.colors.glassBorder,
              alignItems: "center",
              justifyContent: "center",
              ...theme.shadows.sm
            }}
          >
            <Text style={{ fontSize: 20 }}>
              {isFav ? "❤️" : "🤍"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Content Section */}
        <View style={{
          backgroundColor: theme.colors.bg,
          marginTop: -20,
          borderTopLeftRadius: theme.radius.xl,
          borderTopRightRadius: theme.radius.xl,
          paddingTop: 24,
          paddingHorizontal: 20
        }}>
          {/* Event Title */}
          <Text style={{
            ...theme.typography.h2,
            color: theme.colors.text,
            marginBottom: 12,
            lineHeight: 32,
            ...rtlText.getTextAlign()
          }}>
            {event.name}
          </Text>

          {/* Event Info Cards */}
          <View style={{
            flexDirection: isRTL ? "row-reverse" : "row",
            flexWrap: "wrap",
            gap: 12,
            marginBottom: 24
          }}>
            {eventDate && (
              <View style={{
                backgroundColor: theme.colors.card,
                borderRadius: theme.radius.md,
                borderWidth: 1,
                borderColor: theme.colors.border,
                paddingHorizontal: 16,
                paddingVertical: 10,
                flexDirection: isRTL ? "row-reverse" : "row",
                alignItems: "center"
              }}>
                <Text style={{
                  fontSize: 16,
                  ...rtlText.getMargin(8, 0)
                }}>📅</Text>
                <Text style={{
                  ...theme.typography.caption,
                  color: theme.colors.textSecondary,
                  fontWeight: "500"
                }}>
                  {new Date(eventDate).toLocaleDateString()}
                </Text>
              </View>
            )}

            {venue?.city?.name && (
              <View style={{
                backgroundColor: theme.colors.card,
                borderRadius: theme.radius.md,
                borderWidth: 1,
                borderColor: theme.colors.border,
                paddingHorizontal: 16,
                paddingVertical: 10,
                flexDirection: isRTL ? "row-reverse" : "row",
                alignItems: "center"
              }}>
                <Text style={{
                  fontSize: 16,
                  ...rtlText.getMargin(8, 0)
                }}>📍</Text>
                <Text style={{
                  ...theme.typography.caption,
                  color: theme.colors.textSecondary,
                  fontWeight: "500"
                }}>
                  {venue.city.name}
                </Text>
              </View>
            )}
          </View>

          {/* Venue Information */}
          {venue && (
            <View style={{
              backgroundColor: theme.colors.card,
              borderRadius: theme.radius.lg,
              borderWidth: 1,
              borderColor: theme.colors.border,
              padding: 20,
              marginBottom: 24,
              ...theme.shadows.sm
            }}>
              <Text style={{
                ...theme.typography.body,
                color: theme.colors.textSecondary,
                fontWeight: "600",
                marginBottom: 12,
                ...rtlText.getTextAlign()
              }}>
                {t("venueInformation")}
              </Text>

              <Text style={{
                ...theme.typography.body,
                color: theme.colors.text,
                marginBottom: 8,
                ...rtlText.getTextAlign()
              }}>
                {venue.name}
              </Text>

              <Text style={{
                ...theme.typography.caption,
                color: theme.colors.subtext,
                ...rtlText.getTextAlign()
              }}>
                {venue.city?.name}{venue.country?.name ? `, ${venue.country.name}` : ""}
              </Text>
            </View>
          )}

          {/* Favorite Action */}
          <TouchableOpacity
            onPress={() => favs.toggle(eventId!)}
            style={{
              backgroundColor: isFav ? theme.colors.accent : theme.colors.primary,
              paddingVertical: 16,
              borderRadius: theme.radius.lg,
              alignItems: "center",
              marginBottom: 24,
              ...theme.shadows.sm
            }}
          >
            <Text style={{
              ...theme.typography.body,
              color: "white",
              fontWeight: "600"
            }}>
              {isFav ? t("removeFromFavorites") : t("addToFavorites")}
            </Text>
          </TouchableOpacity>

          {/* Map Section */}
          <View style={{
            backgroundColor: theme.colors.card,
            borderRadius: theme.radius.lg,
            borderWidth: 1,
            borderColor: theme.colors.border,
            padding: 20,
            marginBottom: 40,
            ...theme.shadows.sm
          }}>
            <Text style={{
              ...theme.typography.body,
              color: theme.colors.textSecondary,
              fontWeight: "600",
              marginBottom: 16,
              ...rtlText.getTextAlign()
            }}>
              Location
            </Text>

            <MapPreview latitude={lat} longitude={lng} title={venue?.name} />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}