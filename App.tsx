import React, { useState } from 'react';
import {
  View,
  StatusBar,
  Image,
  LayoutAnimation,
  SafeAreaView,
} from 'react-native';
import styles from './src/styles';
import { TRACK } from './src/data';
import { usePlayer } from './src/hooks/usePlayer';

import PlayerHeader from './src/components/PlayerHeader';
import LyricsList from './src/components/LyricsList';
import PlayerControls from './src/components/PlayerControls';
import OptionsMenu from './src/components/OptionsMenu';

export default function App() {
  const {
    position,
    duration,
    isPlaying,
    setPosition,
    togglePlayback,
    onSeek,
    isSeeking,
  } = usePlayer();

  const [showTranslation, setShowTranslation] = useState(false);
  const [isMenuVisible, setMenuVisible] = useState(false);

  const handleToggleTranslation = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setShowTranslation(!showTranslation);
    setMenuVisible(false);
  };

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />
      <Image
        source={{ uri: TRACK.artwork }}
        style={styles.backgroundImage}
        blurRadius={80}
      />
      <View style={styles.overlay} />

      <SafeAreaView style={styles.safeArea}>
        <PlayerHeader />

        <LyricsList
          position={position}
          showTranslation={showTranslation}
          onOpenMenu={() => setMenuVisible(true)}
        />

        <PlayerControls
          position={position}
          duration={duration}
          isPlaying={isPlaying}
          onTogglePlayback={togglePlayback}
          onSeek={onSeek}
          onSlidingStart={() => {
            isSeeking.current = true;
          }}
          onSlidingChange={setPosition}
          onSlidingComplete={val => {
            isSeeking.current = false;
            onSeek(val);
          }}
        />

        <OptionsMenu
          visible={isMenuVisible}
          onClose={() => setMenuVisible(false)}
          showTranslation={showTranslation}
          onToggleTranslation={handleToggleTranslation}
        />
      </SafeAreaView>
    </View>
  );
}
