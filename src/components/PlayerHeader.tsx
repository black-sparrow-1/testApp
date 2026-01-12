import React, { memo } from 'react';
import { View, Image, Text } from 'react-native';
import styles from '../styles';
import { IconBtn } from './UIComponents';
import { TRACK } from '../data';

const PlayerHeader = () => {
  return (
    <View style={styles.header}>
      <Image source={{ uri: TRACK.artwork }} style={styles.headerCover} />
      <View style={styles.headerInfo}>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {TRACK.title}
        </Text>
        <Text style={styles.headerArtist} numberOfLines={1}>
          {TRACK.artist}
        </Text>
      </View>
      <View style={styles.headerIcons}>
        <IconBtn
          name="star-outline"
          size={22}
          style={{ marginRight: 15, opacity: 0.7 }}
        />
        <IconBtn
          name="ellipsis-horizontal-circle-outline"
          size={26}
          style={{ opacity: 0.7 }}
        />
      </View>
    </View>
  );
};

export default memo(PlayerHeader);
