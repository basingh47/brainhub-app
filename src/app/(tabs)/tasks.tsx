import { Image } from 'expo-image';
import { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EditTaskModal } from '@/features/tasks/edit-task-modal';
import { TaskRow } from '@/features/tasks/task-row';
import { useBrandColors } from '@/constants/brand';
import { useTasks, type Task } from '@/features/tasks/use-tasks';

// Design: docs/planning/daily-tasks/README.md
export default function TasksScreen() {
  const colors = useBrandColors();
  const { tasks, error, canUndo, load, addTask, toggleTask, editTask, deleteTask, undoDelete } = useTasks();
  const [title, setTitle] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showDone, setShowDone] = useState(true);
  const [editing, setEditing] = useState<Task | null>(null); // the task in the edit window

  const open = tasks?.filter((task) => !task.is_done) ?? [];
  const done = tasks?.filter((task) => task.is_done) ?? [];
  const total = open.length + done.length;

  // One list: open tasks, the "Completed today" line, then the ticked tasks
  const rows = [...open, ...(done.length ? ['completed' as const] : []), ...(showDone ? done : [])];

  const today = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short' });

  async function handleAdd() {
    if (isAdding || !title.trim()) return;
    setIsAdding(true);
    // Keep the text if saving failed, or if the next task is already being typed
    if (await addTask(title.trim())) setTitle((current) => (current === title ? '' : current));
    setIsAdding(false);
  }

  async function handleRefresh() {
    setIsRefreshing(true);
    await load();
    setIsRefreshing(false);
  }

  const header = (
    <View style={styles.header}>
      <Text style={[styles.small, { color: colors.muted }]}>{today}</Text>
      <Text style={[styles.title, { color: colors.title }]}>My tasks</Text>
      {total > 0 && (
        <>
          <Text style={[styles.small, { color: colors.muted }]}>
            <Text style={[styles.left, { color: colors.task }]}>{open.length} left</Text> · {done.length} done
          </Text>
          <View style={[styles.track, { backgroundColor: colors.border }]}>
            <View style={[styles.bar, { backgroundColor: colors.task, width: `${(done.length / total) * 100}%` }]} />
          </View>
        </>
      )}
    </View>
  );

  const empty = (
    <View style={styles.empty}>
      {tasks ? (
        <>
          <Image source={require('@/assets/images/brainhub-logo.png')} style={styles.logo} />
          <Text style={[styles.emptyTitle, { color: colors.title }]}>Nothing to do yet</Text>
          <Text style={[styles.emptyText, { color: colors.muted }]}>
            Add your first task below.{'\n'}Small steps make a big day.
          </Text>
        </>
      ) : error ? (
        <Pressable accessibilityRole="button" onPress={load} style={styles.button}>
          <Text style={styles.buttonText}>Try again</Text>
        </Pressable>
      ) : (
        <ActivityIndicator size="large" color={colors.task} />
      )}
    </View>
  );

  return (
    <GestureHandlerRootView style={[styles.screen, { backgroundColor: colors.background }]}>
      {/* Keeps the add box above the keyboard */}
      <KeyboardAvoidingView behavior="padding" style={styles.screen}>
        <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
          <FlatList
            data={rows}
            keyExtractor={(row) => (row === 'completed' ? row : String(row.id))}
            renderItem={({ item: row }) =>
              row === 'completed' ? (
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ expanded: showDone }}
                  onPress={() => setShowDone(!showDone)}
                  style={styles.completed}>
                  <Text style={[styles.completedText, { color: colors.muted }]}>
                    {showDone ? '▾' : '▸'} Completed today ({done.length})
                  </Text>
                </Pressable>
              ) : (
                <TaskRow
                  task={row}
                  onToggle={() => toggleTask(row)}
                  onEdit={() => setEditing(row)}
                  onDelete={() => deleteTask(row)}
                />
              )
            }
            ListHeaderComponent={header}
            ListEmptyComponent={empty}
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            keyboardShouldPersistTaps="handled"
            style={styles.screen}
            contentContainerStyle={styles.list}
          />

          {canUndo && (
            <View accessibilityLiveRegion="polite" style={[styles.undo, { backgroundColor: colors.text }]}>
              <Text style={[styles.undoText, { color: colors.background }]}>Task deleted</Text>
              <Pressable accessibilityRole="button" hitSlop={14} onPress={undoDelete}>
                <Text style={[styles.undoButton, { color: colors.background }]}>UNDO</Text>
              </Pressable>
            </View>
          )}

          {error !== '' && (
            <Text accessibilityRole="alert" style={[styles.error, { color: colors.error }]}>
              {error}
            </Text>
          )}

          <View style={[styles.addBar, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <TextInput
              accessibilityLabel="New task"
              placeholder="Add a task…"
              placeholderTextColor={colors.muted}
              value={title}
              onChangeText={setTitle}
              onSubmitEditing={handleAdd}
              submitBehavior="submit" // keeps the keyboard open to add the next one
              returnKeyType="done"
              maxLength={255}
              style={[styles.input, { color: colors.text, borderColor: colors.border }]}
            />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Add task"
              disabled={isAdding || !title.trim()}
              onPress={handleAdd}
              style={[styles.add, (isAdding || !title.trim()) && styles.addDisabled]}>
              <Text style={styles.addText}>+</Text>
            </Pressable>
          </View>
        </SafeAreaView>
      </KeyboardAvoidingView>

      {editing && (
        <EditTaskModal
          task={editing}
          error={error}
          onSave={(newTitle) => editTask(editing, newTitle)}
          onClose={() => setEditing(null)}
        />
      )}
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  list: {
    flexGrow: 1,
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    padding: 20,
    gap: 8,
  },
  header: {
    gap: 4,
    marginBottom: 12,
  },
  small: {
    fontSize: 14,
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
  },
  left: {
    fontWeight: '600',
  },
  track: {
    height: 6,
    marginTop: 8,
    borderRadius: 3,
    overflow: 'hidden',
  },
  bar: {
    height: 6,
    borderRadius: 3,
  },
  completed: {
    marginTop: 8,
    paddingVertical: 8,
  },
  completedText: {
    fontSize: 14,
    fontWeight: '600',
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingVertical: 40,
  },
  logo: {
    width: 96,
    height: 96,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '700',
  },
  emptyText: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
  },
  button: {
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#4F46E5',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  undo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginBottom: 8,
    padding: 14,
    borderRadius: 12,
  },
  undoText: {
    fontSize: 14,
  },
  undoButton: {
    fontSize: 14,
    fontWeight: '700',
  },
  error: {
    fontSize: 14,
    marginHorizontal: 16,
    marginBottom: 8,
  },
  addBar: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
  },
  input: {
    flex: 1,
    height: 48,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderRadius: 12,
    fontSize: 16,
  },
  add: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: '#4F46E5',
  },
  addDisabled: {
    opacity: 0.5,
  },
  addText: {
    color: '#FFFFFF',
    fontSize: 24,
    lineHeight: 28,
  },
});
