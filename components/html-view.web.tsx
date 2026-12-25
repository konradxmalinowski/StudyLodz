type HtmlViewProps = { html: string; title: string; scrollEnabled?: boolean };

// react-native-webview has no web implementation.
export function HtmlView({ html, title }: HtmlViewProps) {
  return (
    <iframe
      srcDoc={html}
      title={title}
      sandbox="allow-scripts allow-popups"
      style={{ border: 0, width: '100%', height: '100%', flex: 1 }}
    />
  );
}
