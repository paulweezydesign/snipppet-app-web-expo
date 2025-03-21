import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, TextInput } from 'react-native';
import { Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Editor from '../../components/Editor';
import { useSnippetsStore } from '../../store/snippets';

export default function SnippetsScreen() {
  const { snippets, addSnippet } = useSnippetsStore();
  const [showNewSnippet, setShowNewSnippet] = useState(false);
  const [newSnippetTitle, setNewSnippetTitle] = useState('');
  const [newSnippetContent, setNewSnippetContent] = useState('');

  const handleCreateSnippet = () => {
    if (newSnippetTitle && newSnippetContent) {
      addSnippet({
        title: newSnippetTitle,
        content: newSnippetContent,
        language: 'javascript',
        tags: [],
      });
      setShowNewSnippet(false);
      setNewSnippetTitle('');
      setNewSnippetContent('');
    }
  };

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          headerRight: () => (
            <Pressable
              onPress={() => setShowNewSnippet(true)}
              style={({ pressed }) => [
                styles.addButton,
                pressed && styles.addButtonPressed,
              ]}>
              <Ionicons name="add" size={24} color="#fff" />
            </Pressable>
          ),
        }}
      />
      
      {showNewSnippet ? (
        <View style={styles.editor}>
          <TextInput
            style={styles.titleInput}
            value={newSnippetTitle}
            onChangeText={setNewSnippetTitle}
            placeholder="Snippet title..."
            placeholderTextColor="#666"
          />
          <Editor
            content={newSnippetContent}
            placeholder="Write your code snippet here..."
            onChange={setNewSnippetContent}
          />
          <View style={styles.editorActions}>
            <Pressable
              onPress={() => setShowNewSnippet(false)}
              style={styles.cancelButton}>
              <Text style={styles.buttonText}>Cancel</Text>
            </Pressable>
            <Pressable
              onPress={handleCreateSnippet}
              style={styles.saveButton}>
              <Text style={styles.buttonText}>Save</Text>
            </Pressable>
          </View>
        </View>
      ) : (
        <ScrollView style={styles.snippetsList}>
          {snippets.map((snippet) => (
            <Pressable
              key={snippet.id}
              style={styles.snippetCard}>
              <Text style={styles.snippetTitle}>{snippet.title}</Text>
              <Text style={styles.snippetPreview}>
                {snippet.content.substring(0, 100)}...
              </Text>
              <View style={styles.snippetMeta}>
                <Text style={styles.snippetDate}>
                  {new Date(snippet.updatedAt).toLocaleDateString()}
                </Text>
                <View style={styles.snippetTags}>
                  {snippet.tags.map((tag) => (
                    <Text key={tag} style={styles.tag}>
                      {tag}
                    </Text>
                  ))}
                </View>
              </View>
            </Pressable>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  addButton: {
    marginRight: 15,
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#333',
  },
  addButtonPressed: {
    opacity: 0.7,
  },
  editor: {
    flex: 1,
    padding: 15,
  },
  titleInput: {
    fontSize: 20,
    color: '#fff',
    marginBottom: 15,
    padding: 10,
    backgroundColor: '#333',
    borderRadius: 8,
  },
  editorActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 15,
  },
  cancelButton: {
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#333',
  },
  saveButton: {
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#0066cc',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
  snippetsList: {
    flex: 1,
    padding: 15,
  },
  snippetCard: {
    backgroundColor: '#333',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
  },
  snippetTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  snippetPreview: {
    color: '#ccc',
    fontSize: 14,
    marginBottom: 10,
  },
  snippetMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  snippetDate: {
    color: '#666',
    fontSize: 12,
  },
  snippetTags: {
    flexDirection: 'row',
    gap: 5,
  },
  tag: {
    backgroundColor: '#0066cc',
    color: '#fff',
    fontSize: 12,
    padding: 4,
    borderRadius: 4,
  },
});