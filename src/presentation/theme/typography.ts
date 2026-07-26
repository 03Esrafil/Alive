import { TextStyle } from 'react-native';

export const Fonts = {
  bold: 'Montserrat-Bold',
  semibold: 'Montserrat-SemiBold',
  regular: 'Montserrat-Regular',
  medium: 'Montserrat-Medium',
};

export const Typography = {
  h1: {
    fontFamily: Fonts.bold,
    fontSize: 30,
    lineHeight: 38,
    color: '#FFFFFF',
  } as TextStyle,

  h2: {
    fontFamily: Fonts.semibold,
    fontSize: 20,
    lineHeight: 28,
    color: '#FFFFFF',
  } as TextStyle,

  body: {
    fontFamily: Fonts.regular,
    fontSize: 14,
    lineHeight: 20,
    color: '#FFFFFF',
  } as TextStyle,

  caption: {
    fontFamily: Fonts.medium,
    fontSize: 12,
    lineHeight: 16,
    color: '#A1A1AA',
  } as TextStyle,
};