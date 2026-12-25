import { WebView } from 'react-native-webview';

type HtmlViewProps = { html: string; title: string; scrollEnabled?: boolean };

export function HtmlView({ html, title, scrollEnabled = true }: HtmlViewProps) {
  return (
    <WebView
      source={{ html }}
      style={{ flex: 1 }}
      accessibilityLabel={title}
      scrollEnabled={scrollEnabled}
      showsVerticalScrollIndicator={false}
      showsHorizontalScrollIndicator={false}
    />
  );
}
