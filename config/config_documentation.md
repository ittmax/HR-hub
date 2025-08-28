# =========================================================
# File: config_documentation.md
# Purpose: Complete documentation for config.json settings and configuration management
# Target: Windows (local dev) → future Linux/WSL deployment
# Standards: See dev_standards.md - Configuration documentation standard
# =========================================================

# 🔧 HR Portal Configuration Documentation

## 📁 File Purpose
This document provides comprehensive documentation for the `config/config.json` file used by the HR Portal system. The configuration file contains all settings for database, server, authentication, and logging components.

---

## ⚙️ Configuration Structure

### **Database Configuration**
```json
{
  "db_type": "sqlite",
  "db_path": "./db/hr_prototype.db"
}
```

#### Database Type (`db_type`)
- **Description**: Defines the database system to use for HR data storage
- **Supported Values**: `sqlite` (currently), `postgresql` (future), `mysql` (future)
- **Default**: `sqlite`
- **Usage**: Currently implemented for SQLite with future extensibility for other databases

#### Database Path (`db_path`)
- **Description**: File location for SQLite database relative to project root
- **Default**: `./db/hr_prototype.db`
- **Requirements**: `./db/` directory must exist with write permissions
- **Production**: Use absolute paths in production environments

---

### **Server Configuration**
```json
{
  "server_port": 8000
}
```

#### Server Port (`server_port`)
- **Description**: Network port where the FastAPI server will listen for HTTP requests
- **Supported Range**: 1024-65535 (avoid ports below 1024 on Unix-like systems)
- **Default**: 8000
- **Development**: Use 3000-9999 range for development
- **Production**: Consider ports 80 (HTTP), 443 (HTTPS), or 8080 for web services

---

### **Logging Configuration**
```json
{
  "log_path": "./logs/"
}
```

#### Log Path (`log_path`)
- **Description**: Directory path where all application log files will be written
- **Default**: `./logs/`
- **Requirements**: Directory must exist with write permissions
- **File Structure**: Separate log files are created for different system components
- **Production**: Use absolute paths and implement log rotation

---

### **Authentication Configuration**
```json
{
  "auth_mode": "jwt",
  "jwt_secret": "your-secret-key-here",
  "jwt_expiry_hours": 24
}
```

#### Authentication Mode (`auth_mode`)
- **Description**: Defines the authentication method used by the system
- **Supported Values**: `jwt` (currently), OAuth2 (future), LDAP (future)
- **Default**: `jwt`
- **Security**: Token-based authentication with stateless sessions

#### JWT Secret Key (`jwt_secret`)
- **Description**: Secret key used to sign and verify JWT tokens
- **Security Level**: CRITICAL - This key protects all user sessions
- **Generation**: Use cryptographically secure methods:
  ```bash
  # Generate with OpenSSL (recommended)
  openssl rand -hex 32

  # Alternative: Use Node.js crypto
  node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
  ```
- **Production Requirements**:
  - Minimum 256-bit key (32 bytes, 64 hex characters)
  - Never commit real keys to version control
  - Store as environment variable in production
  - Rotate keys periodically for security

#### JWT Expiry Hours (`jwt_expiry_hours`)
- **Description**: Number of hours after which JWT tokens expire and require renewal
- **Default**: 24 hours (1 day)
- **Security Considerations**:
  - **Development**: 24-48 hours for convenience
  - **Production**: 1-8 hours for security (shorter = more secure)
  - **Long-Lived Sessions**: Use refresh tokens for user experience
- **Business Impact**: Balance security vs user convenience

---

## 🔒 Security Guidelines

### **Critical Security Settings**

#### **1. JWT Secret Key Management**
```bash
# ⚠️ CRITICAL: Generate strong keys for production
openssl rand -hex 32

# Expected length: 64 hex characters (256 bits)
# Example: a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6
```

**❌ Never Use:**
- `your-secret-key-here` (default value)
- Short keys (< 32 characters)
- Common dictionary words
- Predictable patterns

#### **2. Environment-Specific Configurations**
```bash
# Development: config.dev.json
{
  "jwt_expiry_hours": 24,
  "jwt_secret": "dev_only_key_change_in_production"
}

# Production: config.prod.json
{
  "jwt_expiry_hours": 2,
  "jwt_secret": "a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6..."
}
```

---

## 📋 Configuration Validation

### **Required Settings Check**
When the application starts, it validates these critical settings:

1. **Database Path**: Must be writable by application
2. **Server Port**: Must be available and within valid range
3. **Log Path**: Must be writable by application
4. **JWT Secret**: Must be at least 32 characters for security

### **Optional Enhancement: Configuration Validation**
```python
# Add to backend/main.py for enhanced validation
def validate_config(config):
    """Validate configuration settings on startup"""
    errors = []

    if len(config.get('jwt_secret', '')) < 32:
        errors.append("JWT secret must be at least 32 characters")

    if config.get('server_port', 0) < 1 or config.get('server_port', 0) > 65535:
        errors.append("Server port must be between 1 and 65535")

    # Add more validations as needed
    return errors
```

---

## 🚀 Environment Management

### **Multiple Environment Support**
```json
// config.dev.json - Development
{
  "db_path": "./db/dev.db",
  "server_port": 8000,
  "jwt_expiry_hours": 24
}

// config.prod.json - Production
{
  "db_path": "/var/lib/hr_portal/db/production.db",
  "server_port": 8080,
  "jwt_expiry_hours": 2
}
```

### **Environment Variable Override**
```python
# Support environment variable overrides
import os

config = load_config()
config['server_port'] = int(os.getenv('HR_PORTAL_PORT', config.get('server_port', 8000)))
config['jwt_secret'] = os.getenv('HR_JWT_SECRET', config.get('jwt_secret'))
```

---

## 📝 Configuration Best Practices

### **1. Security First**
- Never commit real secrets to version control
- Use environment variables for sensitive data
- Implement secret rotation policies
- Regularly review and audit configuration access

### **2. Documentation**
- Keep this documentation updated
- Document every configuration option
- Include examples for complex settings
- Maintain change log for configuration updates

### **3. Validation**
- Implement startup configuration validation
- Use schema validation for configuration files
- Provide clear error messages for misconfigurations
- Implement configuration monitoring

### **4. Monitoring**
- Log configuration changes (non-sensitive)
- Monitor configuration access patterns
- Implement configuration backup and recovery
- Alert on configuration drift

---

## 🔧 Troubleshooting

### **Common Configuration Issues**

#### **1. Database Connection Error**
```
Error: [WinError 3] The system cannot find the path specified: './db/'
```
**Solution**:
```bash
# Create database directory
mkdir -p ./db
# Ensure write permissions
chmod 755 ./db
```

#### **2. Port Already in Use**
```
Error: [Errno 48] Address already in use
```
**Solution**:
```bash
# Check what's using the port
netstat -tulpn | grep :8000
# Kill process or change port in config
```

#### **3. JWT Secret Too Weak**
```
Warning: JWT secret is shorter than 32 characters
```
**Solution**:
```bash
# Generate strong secret
openssl rand -hex 32
# Update config.json with new value
```

---

## 📊 Configuration Impact Analysis

### **Performance Considerations**
- **Database Path**: Local SQLite vs remote database affects query speeds
- **JWT Expiry**: Shorter tokens reduce security risks but increase login frequency
- **Log Path**: Local logging vs remote logging affects I/O performance

### **Business Impact**
- **Security Settings**: Directly affect system security posture
- **Server Port**: May require firewall configuration
- **Database Choice**: Affects scalability and features

---

## 🚀 Future Enhancements

### **Planned Configuration Features**
1. **Environment Profiles**: Automatically load environment-specific configs
2. **Configuration UI**: Web interface for configuration management
3. **Configuration Validation**: Real-time validation with suggestions
4. **Configuration Synchronization**: Multi-instance configuration sync
5. **Configuration Backup**: Automated backup and recovery

### **New Configuration Options**
```json
{
  "database_pool_size": 10,
  "enable_caching": true,
  "enable_metrics": true,
  "cors_allowed_origins": ["*"],
  "rate_limiting_enabled": true
}
```

---

## 📞 Support & Contact

### **Configuration Documentation Standards**
- **Version**: 1.0
- **Last Updated**: Current Date
- **Maintainer**: HR Portal Development Team
- **Review Cycle**: Every 6 months or major configuration changes

### **When to Update This Document**
- Adding new configuration options
- Changing default values
- Updating security requirements
- Discovering configuration-related issues
- Major system deployments

---

*This configuration documentation ensures that all team members understand the HR Portal system's configuration structure, security implications, and maintenance requirements. Regular review and updates are essential for maintaining system security and operational excellence.*