import { TextStyle } from "react-native";

export const createRtlHelper = (isRTL: boolean) => ({
  getTextAlign: (): TextStyle => ({
    textAlign: isRTL ? "right" : "left",
  }),
  getPadding: (left: number, right: number): TextStyle => ({
    paddingLeft: isRTL ? right : left,
    paddingRight: isRTL ? left : right,
  }),
  getMargin: (left: number, right: number): TextStyle => ({
    marginLeft: isRTL ? right : left,
    marginRight: isRTL ? left : right,
  }),
});
