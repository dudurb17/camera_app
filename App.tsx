import {useState} from 'react';
import {
  Image,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  ImageLibraryOptions,
  launchImageLibrary,
  launchCamera,
  CameraOptions,
} from 'react-native-image-picker';
import {SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context';

function App() {
  const [imageUri, setImageUri] = useState<string | null>(null);

  const pickImage = async () => {
    const options: ImageLibraryOptions = {
      mediaType: 'photo',
      quality: 1,
      selectionLimit: 1,
    };
    launchImageLibrary(options, result => {
      if (result.assets?.[0]?.uri) {
        setImageUri(result.assets[0].uri);
      }
    });
  };

  const takePhoto = async () => {
    const options: CameraOptions = {
      mediaType: 'photo',
      quality: 1,
      saveToPhotos: true,
    };
    launchCamera(options, result => {
      if (result.assets?.[0]?.uri) {
        setImageUri(result.assets[0].uri);
      }
    });
  };

  const clearImage = () => setImageUri(null);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor="#F2F2F7" />
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Camera App</Text>
          <Text style={styles.subtitle}>Capture ou escolha suas fotos</Text>
        </View>

        <View style={styles.previewCard}>
          {imageUri ? (
            <View style={styles.imageWrapper}>
              <Image
                source={{uri: imageUri}}
                style={styles.previewImage}
                resizeMode="cover"
              />
              <Pressable
                onPress={clearImage}
                style={({pressed}) => [
                  styles.clearButton,
                  pressed && styles.clearButtonPressed,
                ]}>
                <Text style={styles.clearButtonText}>✕</Text>
              </Pressable>
            </View>
          ) : (
            <View style={styles.placeholder}>
              <Text style={styles.placeholderIcon}>📷</Text>
              <Text style={styles.placeholderText}>
                Nenhuma foto selecionada
              </Text>
            </View>
          )}
        </View>

        <View style={styles.buttonsContainer}>
          <Pressable
            onPress={takePhoto}
            style={({pressed}) => [
              styles.button,
              styles.primaryButton,
              pressed && styles.buttonPressed,
            ]}>
            <Text style={styles.buttonIcon}>📸</Text>
            <Text style={styles.buttonLabel}>Tirar Foto</Text>
          </Pressable>

          <Pressable
            onPress={pickImage}
            style={({pressed}) => [
              styles.button,
              styles.secondaryButton,
              pressed && styles.buttonPressed,
            ]}>
            <Text style={styles.buttonIcon}>🖼️</Text>
            <Text style={styles.buttonLabel}>Galeria</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 8,
  },
  title: {
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: -0.5,
    color: '#1C1C1E',
  },
  subtitle: {
    fontSize: 16,
    marginTop: 4,
    fontWeight: '400',
    color: '#8E8E93',
  },
  previewCard: {
    flex: 1,
    marginHorizontal: 20,
    marginVertical: 20,
    borderRadius: 20,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#E5E5EA',
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5,
  },
  imageWrapper: {
    flex: 1,
  },
  previewImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  clearButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  clearButtonPressed: {
    backgroundColor: 'rgba(0,0,0,0.75)',
  },
  clearButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  placeholderIcon: {
    fontSize: 64,
  },
  placeholderText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#8E8E93',
  },
  buttonsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingBottom: 24,
    gap: 12,
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 16,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  buttonPressed: {
    opacity: 0.85,
    transform: [{scale: 0.97}],
  },
  primaryButton: {
    backgroundColor: '#007AFF',
  },
  secondaryButton: {
    backgroundColor: '#5856D6',
  },
  buttonIcon: {
    fontSize: 20,
  },
  buttonLabel: {
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.3,
    color: '#FFFFFF',
  },
});

export default App;
