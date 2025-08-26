import { TouchableWithoutFeedback, View, StyleSheet } from 'react-native';

interface ModalBackdropProps {
  onPress?: () => void;
  backgroundColor?: string;
  opacity?: number;
}

export function ModalBackdrop({ 
  onPress, 
  backgroundColor = 'rgba(0, 0, 0, 0.5)', 
  opacity = 0.5 
}: ModalBackdropProps) {
  return (
    <TouchableWithoutFeedback onPress={onPress}>
      <View 
        style={[
          styles.backdrop, 
          { 
            backgroundColor,
            opacity 
          }
        ]} 
      />
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
});
