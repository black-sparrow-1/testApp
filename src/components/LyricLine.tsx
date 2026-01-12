import React, { useEffect, useRef, useState, memo } from 'react';
import { Animated, View, Text, StyleSheet, Easing } from 'react-native';
import MaskedView from '@react-native-masked-view/masked-view';

interface Props {
  item: any;
  isActive: boolean;
  showTranslation: boolean;
  duration: number;
}

const LyricLine = ({ item, isActive, showTranslation, duration }: Props) => {
  const scaleAnim = useRef(new Animated.Value(isActive ? 1.05 : 1)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  const [lines, setLines] = useState<any[]>([]);

  useEffect(() => {
    if (isActive) {
      Animated.timing(scaleAnim, {
        toValue: 1.08,
        duration: 400,
        useNativeDriver: true,
      }).start();

      progressAnim.setValue(0);
      Animated.timing(progressAnim, {
        toValue: 1,
        duration: duration,
        easing: Easing.out(Easing.quad),
        useNativeDriver: false,
      }).start();

    } else {
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }).start();
      progressAnim.setValue(0);
    }
  }, [isActive, duration, scaleAnim, progressAnim]);

  const onTextLayout = (e: any) => {
    setLines(e.nativeEvent.lines);
  };

  const totalLength = lines.reduce((acc, line) => acc + line.text.length, 0);
  
  let accumulatedLength = 0;

  return (
    <Animated.View style={[styles.wrapper, { transform: [{ scale: scaleAnim }] }]}>
      
      <View style={styles.textContainer}>
        <Text 
          style={[styles.lyricText, styles.inactiveColor]} 
          onTextLayout={onTextLayout}
        >
          {item.text}
        </Text>

        {isActive && lines.length > 0 && (
          <MaskedView
            style={StyleSheet.absoluteFill}
            maskElement={
              <View>
                {lines.map((line, index) => {
                  const lineLength = line.text.length;
                  const startPercent = accumulatedLength / totalLength;
                  const endPercent = (accumulatedLength + lineLength) / totalLength;
                  
                  accumulatedLength += lineLength;
                  const lineWidth = progressAnim.interpolate({
                    inputRange: [startPercent, endPercent],
                    outputRange: [0, line.width],
                    extrapolate: 'clamp',
                  });

                  return (
                    <Animated.View
                      key={index}
                      style={{
                        position: 'absolute',
                        left: line.x,
                        top: line.y,
                        height: line.height,
                        width: lineWidth,
                        backgroundColor: 'black',
                      }}
                    />
                  );
                })}
              </View>
            }
          >
            <Text style={[styles.lyricText, styles.activeColor]}>
              {item.text}
            </Text>
          </MaskedView>
        )}
      </View>
      
      {isActive && item.translation && showTranslation && (
        <View style={styles.translationContainer}>
           <Text style={styles.translationText}>{item.translation}</Text>
        </View>
      )}
    </Animated.View>
  );
};

const arePropsEqual = (prevProps: any, nextProps: any) => {
  return (
    prevProps.isActive === nextProps.isActive && 
    prevProps.showTranslation === nextProps.showTranslation &&
    prevProps.item.text === nextProps.item.text &&
    prevProps.duration === nextProps.duration
  );
};

export default memo(LyricLine, arePropsEqual);

const styles = StyleSheet.create({
  wrapper: {
    paddingVertical: 12,
    paddingHorizontal: 25,
    minHeight: 60,
    justifyContent: 'center',
  },
  textContainer: {
    position: 'relative',
  },
  lyricText: {
    textAlign: 'left',
    fontWeight: '800',
    fontSize: 36,
    lineHeight: 42,
  },
  inactiveColor: {
    color: '#FFFFFF', 
    opacity: 0.8,
  },
  activeColor: {
    color: '#FFFFFF',
    textShadowColor: 'rgba(255, 255, 255, 0.2)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
  },
  translationContainer: {
    marginTop: 8,
  },
  translationText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 20,
    marginTop: 4,
    fontWeight: '600',
  },
});