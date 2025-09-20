import React from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';
import { useTheme } from '../theme/ThemeProvider';

/**
 * Props interface for the URLBar component
 */
interface URLBarProps {
  /** Current URL of the active tab */
  url: string;
  /** Function called when URL text changes */
  onURLChange: (url: string) => void;
  /** Function called when Go button is pressed */
  onGo: () => void;
  /** Function called when Back button is pressed */
  onGoBack: () => void;
  /** Whether the back button should be enabled */
  canGoBack: boolean;
  /** Function called when Forward button is pressed */
  onGoForward: () => void;
  /** Whether the forward button should be enabled */
  canGoForward: boolean;
  /** Function called to toggle sidebar visibility */
  onToggleSidebar: () => void;
  /** Function called to reload the current page */
  onReload: () => void;
  /** Whether the page is currently loading */
  isLoading: boolean;
}

/**
 * URLBar component - browser control panel with navigation and URL input
 */
const URLBar: React.FC<URLBarProps> = ({
  url,
  onURLChange,
  onGo,
  onGoBack,
  canGoBack,
  onGoForward,
  canGoForward,
  onToggleSidebar,
  onReload,
  isLoading,
}) => {
  const { theme } = useTheme();
  
  return (
    <View style={[styles.container, { backgroundColor: theme.colors.surfaceContainer }]}>
      {/* Back Button */}
      <TouchableOpacity
        style={[
          styles.button,
          styles.navigationButton,
          { 
            backgroundColor: theme.colors.surfaceContainerHigh,
            borderColor: theme.colors.outline,
          },
          !canGoBack && { 
            backgroundColor: theme.colors.surfaceVariant,
            borderColor: theme.colors.outlineVariant,
          },
        ]}
        onPress={onGoBack}
        disabled={!canGoBack}
        activeOpacity={0.7}
      >
        <Text
          style={[
            styles.buttonText,
            styles.navigationButtonText,
            { color: canGoBack ? theme.colors.onSurface : theme.colors.onSurfaceVariant },
          ]}
        >
          ‹
        </Text>
      </TouchableOpacity>

      {/* Forward Button */}
      <TouchableOpacity
        style={[
          styles.button,
          styles.navigationButton,
          { 
            backgroundColor: theme.colors.surfaceContainerHigh,
            borderColor: theme.colors.outline,
          },
          !canGoForward && { 
            backgroundColor: theme.colors.surfaceVariant,
            borderColor: theme.colors.outlineVariant,
          },
        ]}
        onPress={onGoForward}
        disabled={!canGoForward}
        activeOpacity={0.7}
      >
        <Text
          style={[
            styles.buttonText,
            styles.navigationButtonText,
            { color: canGoForward ? theme.colors.onSurface : theme.colors.onSurfaceVariant },
          ]}
        >
          ›
        </Text>
      </TouchableOpacity>

      {/* Reload Button */}
      <TouchableOpacity
        style={[
          styles.button,
          styles.navigationButton,
          { 
            backgroundColor: theme.colors.surfaceContainerHigh,
            borderColor: theme.colors.outline,
          },
        ]}
        onPress={onReload}
        activeOpacity={0.7}
      >
        <Text
          style={[
            styles.buttonText,
            styles.navigationButtonText,
            { color: theme.colors.onSurface },
          ]}
        >
          {isLoading ? '✕' : '↻'}
        </Text>
      </TouchableOpacity>

      {/* URL Input */}
      <TextInput
        style={[
          styles.urlInput,
          {
            backgroundColor: theme.colors.surfaceContainerHighest,
            borderColor: theme.colors.outline,
            color: theme.colors.onSurface,
          }
        ]}
        value={url}
        onChangeText={onURLChange}
        onSubmitEditing={onGo}
        placeholder="Search or enter URL..."
        placeholderTextColor={theme.colors.onSurfaceVariant}
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="url"
        returnKeyType="go"
        selectTextOnFocus={true}
      />

      {/* Go Button */}
      <TouchableOpacity
        style={[
          styles.button, 
          styles.actionButton,
          { backgroundColor: theme.colors.primary }
        ]}
        onPress={onGo}
        activeOpacity={0.7}
      >
        <Text style={[styles.buttonText, styles.actionButtonText, { color: theme.colors.onPrimary }]}>
          →
        </Text>
      </TouchableOpacity>

      {/* Sidebar Toggle Button */}
      <TouchableOpacity
        style={[
          styles.button, 
          styles.actionButton,
          { backgroundColor: theme.colors.secondary }
        ]}
        onPress={onToggleSidebar}
        activeOpacity={0.7}
      >
        <Text style={[styles.buttonText, styles.actionButtonText, { color: theme.colors.onSecondary }]}>
          ☰
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.08)',
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    marginHorizontal: 3,
  },
  navigationButton: {
    width: 40,
    height: 40,
    borderWidth: 1,
  },
  actionButton: {
    width: 44,
    height: 40,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  navigationButtonText: {
    fontSize: 19,
  },
  actionButtonText: {
    fontSize: 15,
  },
  urlInput: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    marginHorizontal: 8,
    fontSize: 16,
  },
});

export default URLBar;