import React from 'react';
import {StyleSheet} from 'react-native';
import {Text as NativeText} from 'react-native-paper';
import {getFontFamily} from '../constants/fonts.constants';

type AppTextProps = React.ComponentProps<typeof NativeText> & {
  children: React.ReactNode;
};

const Text = ({style, children, ...props}: AppTextProps): React.JSX.Element => {
  const flattened = StyleSheet.flatten(style);
  const resolvedFontFamily = getFontFamily(flattened?.fontWeight);

  if (__DEV__) {
    console.log('[AppText]', {
      fontWeight: flattened?.fontWeight,
      resolvedFontFamily,
      flattenedStyle: flattened,
    });
  }

  return (
    <NativeText
      {...props}
      style={[style, {fontFamily: resolvedFontFamily, fontWeight: 'normal'}]}>
      {children}
    </NativeText>
  );
};

export {Text};
