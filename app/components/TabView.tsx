import React from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';
import { useBrowser, browserActions } from '../context/BrowserContext';
import { useTheme } from '../theme/ThemeProvider';

/**
 * TabView component - renders the tab bar at the top of the browser
 */
const TabView: React.FC = () => {
  const { state, dispatch } = useBrowser();
  const { tabs, activeTabIndex } = state;
  const { theme } = useTheme();

  /**
   * Handle tab selection
   */
  const handleTabPress = (index: number) => {
    dispatch(browserActions.setActiveTab(index));
  };

  /**
   * Handle tab close
   */
  const handleTabClose = (tabId: string, event: any) => {
    // Prevent the tab press event from firing
    event.stopPropagation();
    dispatch(browserActions.closeTab(tabId));
  };

  /**
   * Handle adding a new tab
   */
  const handleAddTab = () => {
    dispatch(browserActions.addTab({
      url: 'https://www.google.com',
      title: 'New Tab',
      canGoBack: false,
      canGoForward: false,
      isLoading: false,
    }));
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.surface }]}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {tabs.map((tab, index) => {
          const isActive = index === activeTabIndex;
          
          return (
            <TouchableOpacity
              key={tab.id}
              style={[
                styles.tab,
                {
                  backgroundColor: isActive ? theme.colors.primaryContainer : theme.colors.surfaceContainerHigh,
                  borderColor: isActive ? theme.colors.primary : theme.colors.outline,
                },
              ]}
              onPress={() => handleTabPress(index)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.tabTitle,
                  {
                    color: isActive ? theme.colors.onPrimaryContainer : theme.colors.onSurface,
                  },
                ]}
                numberOfLines={1}
                ellipsizeMode="tail"
              >
                {tab.title}
              </Text>
              
              <TouchableOpacity
                style={[
                  styles.closeButton,
                  { backgroundColor: `${theme.colors.onSurfaceVariant}20` }
                ]}
                onPress={(event) => handleTabClose(tab.id, event)}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                activeOpacity={0.6}
              >
                <Text style={[styles.closeButtonText, { color: theme.colors.onSurfaceVariant }]}>×</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <TouchableOpacity
        style={[styles.addButton, { backgroundColor: theme.colors.primary }]}
        onPress={handleAddTab}
        activeOpacity={0.7}
      >
        <Text style={[styles.addButtonText, { color: theme.colors.onPrimary }]}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.08)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    alignItems: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    alignItems: 'center',
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginHorizontal: 3,
    minWidth: 130,
    maxWidth: 200,
    borderWidth: 1,
  },
  tabTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    marginRight: 10,
  },
  closeButton: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButtonText: {
    fontSize: 15,
    fontWeight: 'bold',
    lineHeight: 17,
  },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  addButtonText: {
    fontSize: 19,
    fontWeight: 'bold',
    lineHeight: 21,
  },
});

export default TabView;