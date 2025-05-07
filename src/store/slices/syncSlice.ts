
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import api from '../../api/axios';
import { toast } from 'sonner';

interface SyncItem {
  id: string;
  type: string; // 'business', 'marketing', 'finance', etc.
  action: 'create' | 'update' | 'delete';
  data: any;
  timestamp: number;
}

interface SyncState {
  pendingOperations: SyncItem[];
  isOnline: boolean;
  isSyncing: boolean;
  lastSync: number | null;
  status: 'idle' | 'syncing' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: SyncState = {
  pendingOperations: [],
  isOnline: navigator.onLine,
  isSyncing: false,
  lastSync: null,
  status: 'idle',
  error: null
};

// Load pending operations from localStorage
const loadPendingOperations = (): SyncItem[] => {
  const saved = localStorage.getItem('pendingOperations');
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to parse pending operations:', e);
      return [];
    }
  }
  return [];
};

// Save pending operations to localStorage
const savePendingOperations = (operations: SyncItem[]) => {
  try {
    localStorage.setItem('pendingOperations', JSON.stringify(operations));
  } catch (e) {
    console.error('Failed to save pending operations:', e);
  }
};

// Sync data with server
export const syncWithServer = createAsyncThunk(
  'sync/syncWithServer',
  async (_, { getState, rejectWithValue, dispatch }) => {
    try {
      const state = getState() as { sync: SyncState };
      const { pendingOperations } = state.sync;
      
      if (pendingOperations.length === 0) {
        return { synced: 0, timestamp: Date.now() };
      }
      
      // Submit batch of operations to server
      const response = await api.post('/sync/batch', { operations: pendingOperations });
      
      // Here you might want to dispatch actions to update other slices
      // based on what was synced successfully
      
      toast.success(`تمت المزامنة بنجاح - ${pendingOperations.length} عمليات`);
      return {
        synced: pendingOperations.length,
        timestamp: Date.now()
      };
    } catch (error: any) {
      toast.error(`فشل في المزامنة مع الخادم: ${error.message}`);
      return rejectWithValue(error.message || 'Failed to sync with server');
    }
  }
);

const syncSlice = createSlice({
  name: 'sync',
  initialState: {
    ...initialState,
    pendingOperations: loadPendingOperations()
  },
  reducers: {
    setOnlineStatus: (state, action: PayloadAction<boolean>) => {
      state.isOnline = action.payload;
      if (action.payload && state.pendingOperations.length > 0) {
        state.status = 'idle'; // Ready to sync
      }
    },
    addPendingOperation: (state, action: PayloadAction<Omit<SyncItem, 'timestamp'>>) => {
      const newOperation = {
        ...action.payload,
        timestamp: Date.now()
      };
      state.pendingOperations.push(newOperation);
      savePendingOperations(state.pendingOperations);
    },
    removePendingOperation: (state, action: PayloadAction<string>) => {
      state.pendingOperations = state.pendingOperations.filter(op => op.id !== action.payload);
      savePendingOperations(state.pendingOperations);
    },
    clearSyncErrors: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(syncWithServer.pending, (state) => {
        state.status = 'syncing';
        state.isSyncing = true;
      })
      .addCase(syncWithServer.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.isSyncing = false;
        state.pendingOperations = [];
        state.lastSync = action.payload.timestamp;
        savePendingOperations([]);
      })
      .addCase(syncWithServer.rejected, (state, action) => {
        state.status = 'failed';
        state.isSyncing = false;
        state.error = action.payload as string;
      });
  }
});

export const { setOnlineStatus, addPendingOperation, removePendingOperation, clearSyncErrors } = syncSlice.actions;
export default syncSlice.reducer;
