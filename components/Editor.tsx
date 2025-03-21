import React from 'react';
import { Platform, StyleSheet, View, TextInput } from 'react-native';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import CodeBlockLowlight from '@tiptap/extension-code-block-lowlight';
import { lowlight } from 'lowlight';
import javascript from 'highlight.js/lib/languages/javascript';
import typescript from 'highlight.js/lib/languages/typescript';
import html from 'highlight.js/lib/languages/xml';
import css from 'highlight.js/lib/languages/css';
import Highlight from '@tiptap/extension-highlight';
import Placeholder from '@tiptap/extension-placeholder';

// Register commonly used languages
lowlight.registerLanguage('javascript', javascript);
lowlight.registerLanguage('typescript', typescript);
lowlight.registerLanguage('html', html);
lowlight.registerLanguage('css', css);

interface EditorProps {
  content?: string;
  placeholder?: string;
  onChange?: (content: string) => void;
}

export default function Editor({ content = '', placeholder = '', onChange }: EditorProps) {
  // Only initialize TipTap editor on web platform
  const editor = Platform.OS === 'web' ? useEditor({
    extensions: [
      StarterKit,
      CodeBlockLowlight.configure({
        lowlight,
      }),
      Highlight,
      Placeholder.configure({
        placeholder,
      }),
    ],
    content,
    onUpdate: ({ editor }) => {
      onChange?.(editor.getHTML());
    },
  }) : null;

  // Return a simple TextInput for non-web platforms
  if (Platform.OS !== 'web') {
    return (
      <TextInput
        style={styles.nativeInput}
        multiline
        value={content}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor="#666"
      />
    );
  }

  return (
    <View style={styles.container}>
      <EditorContent editor={editor} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  nativeInput: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    color: '#fff',
    padding: 10,
    textAlignVertical: 'top',
    fontSize: 16,
  },
});