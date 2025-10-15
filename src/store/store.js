import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export const useQuickNoteStore = create(
  persist(
    (set) => ({
      notes: [],
      searchText: '',
      totalCharacters: 300,

      onSearchTextChange: (newText) => set({ searchText: newText }),

      addNewNote: (newNote) => set((state) => ({
        notes: [...state?.notes, newNote]
      })),

      deleteNote: (noteId) => set((state) => ({
        notes: state?.notes?.filter((item) => item?.id !== noteId)
      })),

      editNote: (noteId, updatedNote) => set((state) => ({
        notes: state?.notes?.map((item) => item?.id === noteId ? { ...item, ...updatedNote } : item)
      })),

    }),
    {
      name: 'QuickNote',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        notes: state?.notes,
        totalCharacters: state?.totalCharacters,
      })
    }
  )
);