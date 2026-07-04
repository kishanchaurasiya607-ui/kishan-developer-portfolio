/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { INITIAL_PROJECTS } from './data/projects';

// The "Shift Link" represents the database connection URI or server API URL.
// We store it in localStorage to make it extremely easy to persist on the client.
const STORAGE_KEYS = {
  DB_LINK: 'kishan_db_shift_link',
  PROJECTS: 'kishan_portfolio_projects',
  CONNECTION_TYPE: 'kishan_db_conn_type' // 'local' or 'mongodb'
};

/**
 * Get the currently configured Database "Shift Link" / Connection string.
 */
export function getDbShiftLink() {
  return localStorage.getItem(STORAGE_KEYS.DB_LINK) || '';
}

/**
 * Save the Database "Shift Link" and check connection with the backend.
 */
export async function connectToDatabase(shiftLink) {
  if (!shiftLink) {
    localStorage.removeItem(STORAGE_KEYS.DB_LINK);
    localStorage.setItem(STORAGE_KEYS.CONNECTION_TYPE, 'local');
    return { success: true, type: 'local', message: 'Switched to Local Cache Storage' };
  }

  try {
    // Try sending it to our server's dynamic database gateway
    const response = await fetch('/api/connect-db', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ shiftLink })
    });

    if (response.ok) {
      const data = await response.json();
      localStorage.setItem(STORAGE_KEYS.DB_LINK, shiftLink);
      localStorage.setItem(STORAGE_KEYS.CONNECTION_TYPE, 'mongodb');
      return { success: true, type: 'mongodb', message: data.message };
    } else {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error || 'Failed to connect to backend database gateway');
    }
  } catch (err) {
    console.error('Database connection failed:', err);
    return { 
      success: false, 
      type: 'local', 
      message: err.message || 'Connection failed. Defaulting to local fallback.' 
    };
  }
}

/**
 * Fetch connection status from the backend.
 */
export async function getDbStatus() {
  const currentLink = getDbShiftLink();
  if (!currentLink) {
    return { status: 'disconnected', type: 'local', message: 'Running on Local Client Cache' };
  }

  try {
    const res = await fetch('/api/db-status');
    if (res.ok) {
      const data = await res.json();
      return {
        status: data.connected ? 'connected' : 'disconnected',
        type: 'mongodb',
        message: data.message,
        url: data.url
      };
    }
  } catch (err) {
    return { status: 'disconnected', type: 'local', message: 'Backend unreachable, using local fallback' };
  }
  return { status: 'disconnected', type: 'local', message: 'Disconnected' };
}

/**
 * Retrieve all projects.
 * Attempts to fetch from MERN server first (which may be connected to MongoDB Atlas),
 * falls back to localStorage client cache, and lastly the initial portfolio catalog.
 */
export async function fetchProjects() {
  try {
    const res = await fetch('/api/projects');
    if (res.ok) {
      const data = await res.json();
      return data;
    }
  } catch (err) {
    console.warn('Backend server project fetch failed, falling back to local storage:', err);
  }

  // Fallback to local storage
  const cached = localStorage.getItem(STORAGE_KEYS.PROJECTS);
  if (cached) {
    try {
      return JSON.parse(cached);
    } catch (e) {
      console.error('Failed to parse local projects cache', e);
    }
  }

  // Final fallback
  localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(INITIAL_PROJECTS));
  return INITIAL_PROJECTS;
}

/**
 * Save / Update projects.
 * Synchronizes with the backend server if connected, and mirrors in local cache.
 */
export async function saveProjectsList(projects) {
  // Always update local cache for robust offline experience
  localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));

  try {
    const res = await fetch('/api/projects/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ projects })
    });
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.warn('Backend server sync failed, changes saved to local browser cache:', err);
  }
  return { success: true, message: 'Saved to local browser cache' };
}
