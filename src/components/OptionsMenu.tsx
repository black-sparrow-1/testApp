import React, { memo } from 'react';
import {
  Modal,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
  Text,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import styles from '../styles';

interface Props {
  visible: boolean;
  onClose: () => void;
  showTranslation: boolean;
  onToggleTranslation: () => void;
}

const OptionsMenu = ({
  visible,
  onClose,
  showTranslation,
  onToggleTranslation,
}: Props) => {
  return (
    <Modal
      transparent={true}
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={styles.modalOverlay}
        activeOpacity={1}
        onPress={onClose}
      >
        <TouchableWithoutFeedback>
          <View style={styles.menuPopup}>
            <TouchableOpacity style={styles.menuItem}>
              <Ionicons
                name="chatbox-ellipses-outline"
                size={20}
                color="#ccc"
                style={{ marginRight: 10 }}
              />
              <Text style={styles.menuText}>Show Pronunciation</Text>
            </TouchableOpacity>
            <View style={styles.menuDivider} />
            <TouchableOpacity
              style={styles.menuItem}
              onPress={onToggleTranslation}
            >
              <Ionicons
                name="language-outline"
                size={20}
                color="#ccc"
                style={{ marginRight: 10 }}
              />
              <View style={styles.menuTextRow}>
                <Text style={styles.menuText}>Show Translation</Text>
                {showTranslation && (
                  <Ionicons name="checkmark" size={18} color="#fff" />
                )}
              </View>
            </TouchableOpacity>
          </View>
        </TouchableWithoutFeedback>
      </TouchableOpacity>
    </Modal>
  );
};

export default memo(OptionsMenu);
