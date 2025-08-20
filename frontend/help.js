/*
=============================================================
File: help.js
Purpose: Standalone help module providing detailed explanations of HR Prototype features and settings.
Target: Windows (local dev) → future Linux/WSL
Config: All settings pulled from config.json
=============================================================
*/

// ==============================
// Setup Block
// ==============================
// Purpose: Define help data and configuration

const HELP_CONTENT = {
  overview: {
    title: "HR Prototype Overview",
    content: `
      The HR Prototype is a comprehensive Human Resources Management System designed to streamline
      employee management, recruitment, and organizational processes. The system provides tools for
      managing employees, positions, applications, absences, and performance evaluations.
    `
  },

  features: {
    title: "Core Features",
    sections: [
      {
        name: "Employee Management",
        description: "Complete employee lifecycle management including:",
        items: [
          "Employee profiles with personal and contact information",
          "Position assignments and role management",
          "Hire date tracking and tenure calculation",
          "Active/inactive status management"
        ]
      },
      {
        name: "Position Management",
        description: "Organizational structure and job role management:",
        items: [
          "Job position definitions with titles and departments",
          "Detailed job descriptions and requirements",
          "Salary range specifications",
          "Position-employee relationships"
        ]
      },
      {
        name: "Recruitment Management",
        description: "End-to-end recruitment process handling:",
        items: [
          "Job application collection and tracking",
          "Candidate information management",
          "Application status tracking (pending, approved, rejected)",
          "Resume and document storage integration"
        ]
      },
      {
        name: "Absence Management",
        description: "Employee absence and leave management:",
        items: [
          "Absence request submission and approval workflow",
          "Leave type categorization (vacation, sick, etc.)",
          "Approval chain management",
          "Absence tracking and reporting"
        ]
      },
      {
        name: "Performance Management",
        description: "Employee evaluation and development tracking:",
        items: [
          "Performance evaluation scheduling",
          "Multi-rater feedback collection",
          "Goal setting and progress tracking",
          "Performance score tracking and analytics"
        ]
      }
    ]
  },

  dashboards: {
    title: "Dashboard Types",
    sections: [
      {
        name: "Employee Dashboard",
        description: "Primary dashboard for employees showing:",
        items: [
          "Personal information and updates",
          "Upcoming evaluations and deadlines",
          "Recent absence requests and status",
          "Quick access to common functions"
        ]
      },
      {
        name: "Admin Dashboard",
        description: "Administrative control panel with:",
        items: [
          "System-wide statistics and metrics",
          "User and role management tools",
          "Data management and backup functions",
          "Advanced reporting capabilities"
        ]
      },
      {
        name: "Analytics Dashboard",
        description: "Data-driven insights including:",
        items: [
          "Workforce analytics and trends",
          "Recruitment metrics and KPIs",
          "Absence patterns and insights",
          "Predictive analytics and forecasting"
        ]
      }
    ]
  },

  settings: {
    title: "Configuration Settings",
    sections: [
      {
        name: "Database Configuration",
        description: "Database connection and management settings:",
        items: [
          "Database type selection (SQLite/PostgreSQL)",
          "Connection string configuration",
          "Database path and credentials",
          "Backup and maintenance settings"
        ]
      },
      {
        name: "Server Configuration",
        description: "Application server settings:",
        items: [
          "Port configuration for API server",
          "Host binding and network settings",
          "SSL/TLS configuration options",
          "CORS and security settings"
        ]
      },
      {
        name: "Authentication Settings",
        description: "Security and access control configuration:",
        items: [
          "JWT token configuration",
          "Token expiry time settings",
          "Secret key management",
          "Role-based access control setup"
        ]
      },
      {
        name: "Logging Configuration",
        description: "System logging and monitoring setup:",
        items: [
          "Log file location and naming",
          "Log level configuration",
          "Log rotation and retention policies",
          "Performance monitoring settings"
        ]
      }
    ]
  },

  api: {
    title: "API Reference",
    content: `
      The HR Prototype provides a RESTful API for integration with other systems and
      frontend applications. All endpoints support JSON data format and use JWT tokens
      for authentication.

      Base URL: Configurable via config.json (default: http://localhost:8000)

      Authentication: Bearer token in Authorization header
      Content-Type: application/json
    `,
    endpoints: [
      { method: "GET", path: "/health", description: "System health check" },
      { method: "POST", path: "/login", description: "User authentication" },
      { method: "GET", path: "/config", description: "Get frontend configuration" },
      { method: "GET", path: "/employees", description: "List all employees" },
      { method: "POST", path: "/employees", description: "Create new employee" },
      { method: "GET", path: "/employees/{id}", description: "Get employee by ID" },
      { method: "PUT", path: "/employees/{id}", description: "Update employee" },
      { method: "DELETE", path: "/employees/{id}", description: "Delete employee" },
      { method: "GET", path: "/positions", description: "List all positions" },
      { method: "GET", path: "/absences", description: "List all absences" },
      { method: "GET", path: "/applications", description: "List all applications" }
    ]
  },

  troubleshooting: {
    title: "Troubleshooting Guide",
    sections: [
      {
        name: "Common Issues",
        items: [
          "Database connection errors - Check DB configuration in config.json",
          "Authentication failures - Verify JWT secret and expiry settings",
          "Frontend not loading - Confirm API server is running on correct port",
          "Slow performance - Check database indexes and query optimization"
        ]
      },
      {
        name: "Configuration Issues",
        items: [
          "Invalid config.json format - Ensure valid JSON syntax",
          "Missing configuration keys - Compare with config template",
          "Permission errors - Check file and directory permissions",
          "Port conflicts - Verify server port is available"
        ]
      },
      {
        name: "Development Tips",
        items: [
          "Use browser developer tools for debugging",
          "Check browser console for JavaScript errors",
          "Monitor server logs for backend issues",
          "Test API endpoints using tools like curl or Postman"
        ]
      }
    ]
  }
};

// ==============================
// Main Logic Block
// ==============================
// Purpose: Provide help functionality and display methods

class HelpSystem {
  constructor() {
    this.content = HELP_CONTENT;
  }

  getSection(sectionName) {
    return this.content[sectionName] || null;
  }

  getAllSections() {
    return Object.keys(this.content);
  }

  searchHelp(query) {
    const results = [];
    const searchTerm = query.toLowerCase();

    for (const [section, data] of Object.entries(this.content)) {
      if (data.title.toLowerCase().includes(searchTerm)) {
        results.push({ section, data });
      }

      if (data.content && data.content.toLowerCase().includes(searchTerm)) {
        results.push({ section, data, match: 'content' });
      }

      if (data.sections) {
        for (const subsection of data.sections) {
          if (subsection.name.toLowerCase().includes(searchTerm) ||
              subsection.description.toLowerCase().includes(searchTerm)) {
            results.push({ section, data, subsection, match: 'subsection' });
          }

          if (subsection.items) {
            const matchingItems = subsection.items.filter(item =>
              item.toLowerCase().includes(searchTerm)
            );
            if (matchingItems.length > 0) {
              results.push({ section, data, subsection, items: matchingItems, match: 'items' });
            }
          }
        }
      }
    }

    return results;
  }

  getQuickStartGuide() {
    return {
      title: "Quick Start Guide",
      steps: [
        "1. Configure database settings in config.json",
        "2. Start the backend server (python backend/main.py)",
        "3. Open frontend/index.jsx in a web browser",
        "4. Login with default credentials (admin/password)",
        "5. Begin managing your HR data through the dashboards"
      ]
    };
  }

  getFeatureOverview() {
    return this.content.features;
  }

  getConfigurationHelp() {
    return this.content.settings;
  }
}

// ==============================
// Finalization Block
// ==============================
// Purpose: Export the help system for use in other modules

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = HelpSystem;
} else {
  window.HelpSystem = HelpSystem;
}