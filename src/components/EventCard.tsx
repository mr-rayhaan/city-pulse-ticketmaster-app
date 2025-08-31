import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { theme } from "../theme";
import { useI18n } from "../core/i18n";
import { useFavorites } from "../core/hooks/useFavorites";
import { createRtlHelper } from "../core/utils/rtlHelper";

type Props = {
  id: string;
  title: string;
  date?: string;
  city?: string;
  image?: string;
  onPress?: () => void;
};

export default function EventCard({ id, title, date, city, image, onPress }: Props) {
  const favs = useFavorites();
  const isFav = favs.ids.includes(id);
  const { t, isRTL } = useI18n();

  // Create RTL helper 
  const rtlText = createRtlHelper(isRTL);

  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: theme.colors.card,
        borderRadius: theme.radius.lg,
        borderWidth: 1,
        borderColor: theme.colors.border,
        overflow: "hidden",
        marginBottom: 16,
        ...theme.shadows.md
      }}
      activeOpacity={0.9}
    >
      {/* Image Section with Gradient Overlay */}
      <View style={{ position: "relative", height: 180 }}>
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
            {/* Gradient Overlay */}
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.3)', 'rgba(0,0,0,0.7)']}
              locations={[0, 0.6, 1]}
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: 80
              }}
            />
            {/* Favorite Button Overlay */}
            <TouchableOpacity
              onPress={() => favs.toggle(id)}
              style={{
                position: "absolute",
                top: 12,
                right: isRTL ? undefined : 12,
                left: isRTL ? 12 : undefined,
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
              <Text style={{ fontSize: 18 }}>
                {isFav ? "❤️" : "🤍"}
              </Text>
            </TouchableOpacity>
          </>
        ) : (
          <View style={{
            width: "100%",
            height: "100%",
            backgroundColor: theme.colors.cardElevated,
            alignItems: "center",
            justifyContent: "center"
          }}>
            <Text style={{ fontSize: 48, opacity: 0.3 }}>🎭</Text>
          </View>
        )}
      </View>

      {/* Content Section */}
      <View style={{ padding: 16 }}>
        {/* Title */}
        <Text
          style={{
            ...theme.typography.body,
            color: theme.colors.text,
            fontWeight: "600",
            marginBottom: 8,
            lineHeight: 22,
            ...rtlText.getTextAlign()
          }}
          numberOfLines={2}
        >
          {title}
        </Text>

        {/* Event Details */}
        <View style={{
          flexDirection: isRTL ? "row-reverse" : "row",
          alignItems: "center",
          marginBottom: 12
        }}>
          <View style={{
            flexDirection: isRTL ? "row-reverse" : "row",
            alignItems: "center",
            flex: 1
          }}>
            {date && (
              <View style={{
                flexDirection: isRTL ? "row-reverse" : "row",
                alignItems: "center",
                ...rtlText.getMargin(0, 16)
              }}>
                <Text style={{
                  fontSize: 14,
                  ...rtlText.getMargin(4, 0)
                }}>📅</Text>
                <Text style={{
                  ...theme.typography.small,
                  color: theme.colors.subtext
                }}>
                  {new Date(date).toLocaleDateString()}
                </Text>
              </View>
            )}

            {city && (
              <View style={{
                flexDirection: isRTL ? "row-reverse" : "row",
                alignItems: "center"
              }}>
                <Text style={{
                  fontSize: 14,
                  ...rtlText.getMargin(4, 0)
                }}>📍</Text>
                <Text style={{
                  ...theme.typography.small,
                  color: theme.colors.subtext
                }}>
                  {city}
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* Action Buttons */}
        <View style={{
          flexDirection: isRTL ? "row-reverse" : "row",
          alignItems: "center",
          justifyContent: "space-between"
        }}>
          {/* Favorite Button (if no image overlay) */}
          {!image && (
            <TouchableOpacity
              onPress={() => favs.toggle(id)}
              style={{
                backgroundColor: isFav ? theme.colors.accent : theme.colors.cardElevated,
                borderWidth: 1,
                borderColor: isFav ? theme.colors.accentLight : theme.colors.border,
                paddingHorizontal: 16,
                paddingVertical: 8,
                borderRadius: theme.radius.md,
                flexDirection: isRTL ? "row-reverse" : "row",
                alignItems: "center"
              }}
            >
              <Text style={{
                fontSize: 16,
                ...rtlText.getMargin(6, 0)
              }}>
                {isFav ? "❤️" : "🤍"}
              </Text>
              <Text style={{
                ...theme.typography.small,
                color: isFav ? theme.colors.text : theme.colors.subtext,
                fontWeight: "500"
              }}>
                {isFav ? t("unfavourite") : t("favourite")}
              </Text>
            </TouchableOpacity>
          )}

          {/* View Details Indicator */}
          <View style={{
            flexDirection: isRTL ? "row-reverse" : "row",
            alignItems: "center",
            backgroundColor: theme.colors.primary + "20",
            paddingHorizontal: 12,
            paddingVertical: 6,
            borderRadius: theme.radius.sm
          }}>
            <Text style={{
              ...theme.typography.small,
              color: theme.colors.primaryLight,
              fontWeight: "500",
              ...rtlText.getMargin(4, 0)
            }}>
              {t("viewDetails")}
            </Text>
            <Text style={{
              fontSize: 12,
              color: theme.colors.primaryLight
            }}>

            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}