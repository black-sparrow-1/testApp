import React, { useRef, useEffect, useState, useCallback, memo } from 'react';
import { View, FlatList, Platform } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import MaskedView from '@react-native-masked-view/masked-view';
import styles from '../styles';
import { LYRICS } from '../data';
import LyricLine from './LyricLine';
import { CircleButton } from './UIComponents';

interface Props {
  position: number;
  showTranslation: boolean;
  onOpenMenu: () => void;
}

const LyricsList = ({ position, showTranslation, onOpenMenu }: Props) => {
  const flatListRef = useRef<FlatList>(null);
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    let index = LYRICS.findIndex(line => line.time > position);
    let currentLineIndex = index === -1 ? LYRICS.length - 1 : index - 1;
    if (currentLineIndex < 0) currentLineIndex = 0;

    if (currentLineIndex !== activeIndex) {
      setActiveIndex(currentLineIndex);
      if (flatListRef.current) {
        flatListRef.current.scrollToIndex({
          index: currentLineIndex,
          animated: true,
          viewPosition: 0.35,
        });
      }
    }
  }, [activeIndex, position]);

  const renderItem = useCallback(
    ({ item, index }: { item: any; index: number }) => {
      const nextLineTime = LYRICS[index + 1]?.time || item.time + 5;
      const rawDuration = (nextLineTime - item.time) * 1000;
      const duration = rawDuration;

      return (
        <LyricLine
          item={item}
          isActive={index === activeIndex}
          showTranslation={showTranslation}
          duration={duration}
        />
      );
    },
    [activeIndex, showTranslation],
  );
  return (
    <View style={styles.middleContainer}>
      <MaskedView
        style={styles.maskedView}
        maskElement={
          <LinearGradient
            style={{ flex: 1 }}
            colors={['transparent', 'black', 'black', 'transparent']}
            locations={[0, 0.3, 0.4, 1]}
          />
        }
      >
        <FlatList
          ref={flatListRef}
          data={LYRICS}
          renderItem={renderItem}
          keyExtractor={(_, index) => index.toString()}
          showsVerticalScrollIndicator={false}
          initialNumToRender={15}
          maxToRenderPerBatch={10}
          windowSize={10}
          removeClippedSubviews={Platform.OS === 'android'}
          contentContainerStyle={styles.contentContainer}
          onScrollToIndexFailed={info => {
            setTimeout(() => {
              flatListRef.current?.scrollToIndex({
                index: info.index,
                animated: true,
                viewPosition: 0.35,
              });
            }, 50);
          }}
        />
      </MaskedView>

      <View style={styles.floatingControls}>
        <CircleButton
          iconName="language"
          size={18}
          onPress={onOpenMenu}
          active={showTranslation}
        />
        <CircleButton iconName="mic" size={18} />
      </View>
    </View>
  );
};

export default memo(LyricsList);
