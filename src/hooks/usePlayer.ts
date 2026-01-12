import { useState, useEffect, useRef } from 'react';
import TrackPlayer, { Capability, State } from 'react-native-track-player';
import { TRACK } from '../data';

export const usePlayer = () => {
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const isSeeking = useRef(false);

  useEffect(() => {
    setupPlayer();
  }, []);

  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(async () => {
        if (!isSeeking.current) {
          const currentPos = await TrackPlayer.getPosition();
          const currentDur = await TrackPlayer.getDuration();
          setPosition(currentPos);
          if (currentDur > 0) setDuration(currentDur);
        }
      }, 250);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const setupPlayer = async () => {
    try {
      try {
        await TrackPlayer.reset();
      } catch {}
      await TrackPlayer.setupPlayer();
      await TrackPlayer.add(TRACK);
      await TrackPlayer.updateOptions({
        capabilities: [Capability.Play, Capability.Pause, Capability.SeekTo],
      });
    } catch (e) {
      console.log('Setup error', e);
    }
  };

  const togglePlayback = async () => {
    const state = await TrackPlayer.getState();
    if (state === State.Playing) {
      await TrackPlayer.pause();
      setIsPlaying(false);
    } else {
      await TrackPlayer.play();
      setIsPlaying(true);
    }
  };

  const onSeek = async (value: number) => {
    await TrackPlayer.seekTo(value);
    setPosition(value);
  };

  return {
    position,
    duration,
    isPlaying,
    setPosition,
    togglePlayback,
    onSeek,
    isSeeking,
  };
};
