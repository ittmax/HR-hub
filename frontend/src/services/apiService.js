// =========================================================
// File: apiService.js
// Purpose: Centralized API service for frontend-backend communication with JWT authentication
// Target: Windows (local dev) → future Linux/WSL
// Config: All settings pulled from config.json
// Standards: See dev_standards.md
// =========================================================

// ==============================
// Setup Block
// ==============================
import axios from 'axios';

// Get API base URL from environment variables
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

// ==============================
// Main Logic Block
// ==============================

/**
 * Centralized API service class for handling all frontend-backend communication
 * Implements JWT authentication and automatic token management
 */
class ApiService {
  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add request interceptor to include auth token
    this.api.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Add response interceptor to handle auth errors
    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Authentication methods
  async login(credentials) {
    try {
      const response = await this.api.post('/login', credentials);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Login failed');
    }
  }

  async validateToken() {
    try {
      const response = await this.api.get('/validate-token');
      return response.data;
    } catch (error) {
      throw new Error('Token validation failed');
    }
  }

  // Employee methods
  async getEmployees() {
    try {
      const response = await this.api.get('/employees');
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch employees');
    }
  }

  async getEmployee(id) {
    try {
      const response = await this.api.get(`/employees/${id}`);
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch employee');
    }
  }

  async createEmployee(employeeData) {
    try {
      const response = await this.api.post('/employees', employeeData);
      return response.data;
    } catch (error) {
      throw new Error('Failed to create employee');
    }
  }

  async updateEmployee(id, employeeData) {
    try {
      const response = await this.api.put(`/employees/${id}`, employeeData);
      return response.data;
    } catch (error) {
      throw new Error('Failed to update employee');
    }
  }

  async deleteEmployee(id) {
    try {
      const response = await this.api.delete(`/employees/${id}`);
      return response.data;
    } catch (error) {
      throw new Error('Failed to delete employee');
    }
  }

  // Absence methods
  async getAbsences() {
    try {
      const response = await this.api.get('/absences');
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch absences');
    }
  }

  async createAbsence(absenceData) {
    try {
      const response = await this.api.post('/absences', absenceData);
      return response.data;
    } catch (error) {
      throw new Error('Failed to create absence request');
    }
  }

  async updateAbsence(id, absenceData) {
    try {
      const response = await this.api.put(`/absences/${id}`, absenceData);
      return response.data;
    } catch (error) {
      throw new Error('Failed to update absence');
    }
  }

  // Application methods
  async getApplications() {
    try {
      const response = await this.api.get('/applications');
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch applications');
    }
  }

  async createApplication(applicationData) {
    try {
      const response = await this.api.post('/applications', applicationData);
      return response.data;
    } catch (error) {
      throw new Error('Failed to create application');
    }
  }

  async updateApplication(id, applicationData) {
    try {
      const response = await this.api.put(`/applications/${id}`, applicationData);
      return response.data;
    } catch (error) {
      throw new Error('Failed to update application');
    }
  }
}

const apiService = new ApiService();

// ==============================
// Finalization Block
// ==============================

export default apiService;