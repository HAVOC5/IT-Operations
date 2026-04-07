import ITCommandBoard from './ITISCommandBoard'

// Storage configuration
// Set USE_API = true for AWS deployment, false for local development
const USE_API = import.meta.env.VITE_USE_API === 'true' || false;
const API_BASE = import.meta.env.VITE_API_URL || '/api';

// Storage shim - supports both localStorage (local dev) and AWS API (production)
if (!window.storage) {
  if (USE_API) {
    // AWS API Backend Storage
    window.storage = {
      async get(key) {
        try {
          const response = await fetch(`${API_BASE}/storage/${encodeURIComponent(key)}`);
          if (response.ok) {
            const value = await response.text();
            return { value };
          }
          return null;
        } catch (e) {
          console.error('Storage get error:', e);
          return null;
        }
      },
      async set(key, value) {
        try {
          const response = await fetch(`${API_BASE}/storage/${encodeURIComponent(key)}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: value
          });
          if (response.ok) {
            return { key, value };
          }
          return null;
        } catch (e) {
          console.error('Storage set error:', e);
          return null;
        }
      },
      async delete(key) {
        try {
          const response = await fetch(`${API_BASE}/storage/${encodeURIComponent(key)}`, {
            method: 'DELETE'
          });
          if (response.ok) {
            return { key, deleted: true };
          }
          return null;
        } catch (e) {
          console.error('Storage delete error:', e);
          return null;
        }
      },
      async list(prefix = '') {
        try {
          const response = await fetch(`${API_BASE}/storage?prefix=${encodeURIComponent(prefix)}`);
          if (response.ok) {
            const keys = await response.json();
            return { keys, prefix };
          }
          return { keys: [] };
        } catch (e) {
          console.error('Storage list error:', e);
          return { keys: [] };
        }
      }
    };
  } else {
    // LocalStorage (for local development)
    window.storage = {
      async get(key) {
        try {
          const value = localStorage.getItem(key);
          return value ? { value } : null;
        } catch (e) {
          console.error('Storage get error:', e);
          return null;
        }
      },
      async set(key, value) {
        try {
          localStorage.setItem(key, value);
          return { key, value };
        } catch (e) {
          console.error('Storage set error:', e);
          return null;
        }
      },
      async delete(key) {
        try {
          localStorage.removeItem(key);
          return { key, deleted: true };
        } catch (e) {
          console.error('Storage delete error:', e);
          return null;
        }
      },
      async list(prefix = '') {
        try {
          const keys = [];
          for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key.startsWith(prefix)) {
              keys.push(key);
            }
          }
          return { keys, prefix };
        } catch (e) {
          console.error('Storage list error:', e);
          return { keys: [] };
        }
      }
    };
  }
}

// Jira API helper (for AWS deployment)
window.jiraApi = {
  async createIncident(data) {
    const response = await fetch(`${API_BASE}/jira/create-incident`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },
  async createAAR(data) {
    const response = await fetch(`${API_BASE}/jira/create-aar`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },
  async createActionItem(data) {
    const response = await fetch(`${API_BASE}/jira/create-action-item`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },
  async checkActionItems(keys) {
    const response = await fetch(`${API_BASE}/jira/check-action-items`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ keys })
    });
    return response.json();
  }
};

// Google Calendar API helper (for AWS deployment)
window.calendarApi = USE_API ? {
  async syncSchedule(type, events) {
    try {
      const response = await fetch(`${API_BASE}/calendar/sync`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, events })
      });
      return response.json();
    } catch (e) {
      console.error('Calendar sync error:', e);
      return { error: e.message };
    }
  },
  async healthCheck() {
    try {
      const response = await fetch(`${API_BASE}/calendar/health-check`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      return response.json();
    } catch (e) {
      return { healthy: false, error: e.message };
    }
  }
} : null;

// Frontend error logging (for AWS deployment)
window.logError = USE_API ? async (error, context = {}) => {
  try {
    await fetch(`${API_BASE}/log-error`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: error.message || String(error),
        stack: error.stack,
        url: window.location.href,
        userAgent: navigator.userAgent,
        ...context
      })
    });
  } catch (e) {
    console.error('Failed to log error:', e);
  }
} : () => {};

function App() {
  return <ITCommandBoard />
}

export default App
