import React, { useRef, useState, memo } from 'react';
import { View, Text, TouchableOpacity, Animated } from 'react-native';
import Slider from '@react-native-community/slider';
import Ionicons from 'react-native-vector-icons/Ionicons';
import styles from '../styles';
import { IconBtn } from './UIComponents';
import { formatTime } from '../utils';

interface Props {
  position: number;
  duration: number;
  isPlaying: boolean;
  onTogglePlayback: () => void;
  onSeek: (val: number) => void;
  onSlidingStart: () => void;
  onSlidingChange: (val: number) => void;
  onSlidingComplete: (val: number) => void;
}

const PlayerControls = ({
  position,
  duration,
  isPlaying,
  onTogglePlayback,
  onSlidingStart,
  onSlidingChange,
  onSlidingComplete,
}: Props) => {
  const [volume, setVolume] = useState(0.8);
  const progressBarScale = useRef(new Animated.Value(1)).current;
  const volumeBarScale = useRef(new Animated.Value(1)).current;

  const animateScale = (animValue: Animated.Value, toValue: number) => {
    Animated.timing(animValue, {
      toValue,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={styles.bottomSection}>
      <Animated.View
        style={[
          styles.sliderContainer,
          { transform: [{ scaleY: progressBarScale }] },
        ]}
      >
        <Slider
          style={styles.mainSlider}
          minimumValue={0}
          maximumValue={duration || 60}
          value={position}
          onSlidingStart={() => {
            onSlidingStart();
            animateScale(progressBarScale, 2);
          }}
          onValueChange={onSlidingChange}
          onSlidingComplete={val => {
            onSlidingComplete(val);
            animateScale(progressBarScale, 1);
          }}
          minimumTrackTintColor="#FFFFFF"
          maximumTrackTintColor="rgba(255, 255, 255, 0.2)"
          thumbTintColor="transparent"
        />
      </Animated.View>

      <View style={styles.timeRow}>
        <Text style={styles.timeText}>{formatTime(position)}</Text>
        <Text style={styles.timeText}>-{formatTime(duration - position)}</Text>
      </View>
      <View style={styles.controlsRow}>
        <IconBtn name="play-skip-back" size={45} onPress={() => {}} />
        <TouchableOpacity
          onPress={onTogglePlayback}
          style={styles.playPauseButton}
        >
          <Ionicons
            name={isPlaying ? 'pause' : 'play'}
            size={65}
            color="#fff"
          />
        </TouchableOpacity>
        <IconBtn name="play-skip-forward" size={45} onPress={() => {}} />
      </View>

      <View style={styles.volumeRow}>
        <Ionicons name="volume-low" size={20} color="rgba(255,255,255,0.7)" />
        <Animated.View
          style={[
            styles.volumeSliderContainer,
            { transform: [{ scaleY: volumeBarScale }] },
          ]}
        >
          <Slider
            style={styles.volumeSlider}
            minimumValue={0}
            maximumValue={1}
            value={volume}
            onValueChange={setVolume}
            onSlidingStart={() => animateScale(volumeBarScale, 2)}
            onSlidingComplete={() => animateScale(volumeBarScale, 1)}
            minimumTrackTintColor="#FFFFFF"
            maximumTrackTintColor="rgba(255, 255, 255, 0.2)"
            thumbTintColor="transparent"
          />
        </Animated.View>
        <Ionicons name="volume-high" size={20} color="rgba(255,255,255,0.7)" />
      </View>

      <View style={styles.footerIcons}>
        <View style={styles.activeFooterIconCtx}>
          <Ionicons name="chatbubble-ellipses" size={22} color="#000" />
        </View>
        <Ionicons
          name="radio-outline"
          size={24}
          color="rgba(255,255,255,0.5)"
        />
        <Ionicons name="list-outline" size={24} color="rgba(255,255,255,0.5)" />
      </View>
    </View>
  );
};

export default memo(PlayerControls);
