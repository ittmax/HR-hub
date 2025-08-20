# Configuration Guide

This guide provides detailed explanations of all configuration options available in the HR Prototype system. Configuration is managed through the `config/config.json` file.

## Configuration File Structure

```json
{
  "db_type": "sqlite",
  "db_path": "./db/hr_prototype.db",
  "server_port": 8000,
  "log_path": "./logs/",
  "auth_mode": "jwt",
  "jwt_secret": "your-secret-key-here",
  "jwt_expiry_hours": 24
}
```

## Database Configuration

### db_type
**Type:** String
**Required:** Yes
**Default:** "sqlite"
**Options:**
- `"sqlite"` - Use SQLite database (recommended for development)
- `"postgresql"` - Use PostgreSQL database (recommended for production)

**Description:**
Specifies the type of database to use for data persistence. SQLite is lightweight and requires no additional setup, while PostgreSQL offers better performance and scalability for production environments.

**Examples:**
```json
"db_type": "sqlite"
"db_type": "postgresql"
```

### db_path
**Type:** String
**Required:** Yes (when using SQLite)
**Default:** "./db/hr_prototype.db"

**Description:**
Specifies the file path for the SQLite database. The path is relative to the project root directory. The system will automatically create the database file and any necessary directories if they don't exist.

**Examples:**
```json
"db_path": "./db/hr_prototype.db"
"db_path": "/var/lib/hr_prototype/database.db"
"db_path": "C:\\hr_prototype\\database.db"
```

**Notes:**
- Use forward slashes (/) for cross-platform compatibility
- Ensure the application has write permissions to the directory

## Server Configuration

### server_port
**Type:** Integer
**Required:** Yes
**Default:** 8000
**Range:** 1024-65535

**Description:**
Specifies the port number on which the FastAPI server will listen for incoming HTTP requests. Choose a port that doesn't conflict with other services running on the system.

**Examples:**
```json
"server_port": 8000
"server_port": 3000
"server_port": 8080
```

**Notes:**
- Ports below 1024 may require administrator/root privileges
- Common alternative ports: 3000, 8080, 5000
- Ensure the port is not already in use by another application

## Security Configuration

### auth_mode
**Type:** String
**Required:** Yes
**Default:** "jwt"
**Options:**
- `"jwt"` - JSON Web Token based authentication (recommended)

**Description:**
Specifies the authentication mechanism to use for securing API endpoints. Currently, only JWT (JSON Web Token) authentication is supported.

**Examples:**
```json
"auth_mode": "jwt"
```

**Notes:**
- JWT is a secure, stateless authentication method
- Tokens are included in the Authorization header of HTTP requests
- The system supports role-based access control

### jwt_secret
**Type:** String
**Required:** Yes (when using JWT authentication)
**Default:** "your-secret-key-here"

**Description:**
A secret key used to sign and verify JWT tokens. This should be a long, random string that is kept secure and not shared publicly.

**Examples:**
```json
"jwt_secret": "my-very-secure-secret-key-12345"
"jwt_secret": "a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6"
```

**Security Recommendations:**
- Use at least 32 characters
- Include a mix of uppercase, lowercase, numbers, and special characters
- Store this value securely (consider using environment variables in production)
- Change this value regularly for enhanced security

### jwt_expiry_hours
**Type:** Integer
**Required:** Yes (when using JWT authentication)
**Default:** 24
**Range:** 1-168 (1 hour to 1 week)

**Description:**
Specifies how long JWT tokens remain valid before expiring, measured in hours. After expiration, users must log in again to obtain a new token.

**Examples:**
```json
"jwt_expiry_hours": 24
"jwt_expiry_hours": 8
"jwt_expiry_hours": 168
```

**Security Considerations:**
- **Shorter durations (8-24 hours)**: More secure, requires more frequent logins
- **Longer durations (24-168 hours)**: More convenient, slightly less secure
- Consider your security requirements and user experience needs

## Logging Configuration

### log_path
**Type:** String
**Required:** Yes
**Default:** "./logs/"

**Description:**
Specifies the directory where application log files will be stored. The path is relative to the project root directory. The system will automatically create the directory if it doesn't exist.

**Examples:**
```json
"log_path": "./logs/"
"log_path": "/var/log/hr_prototype/"
"log_path": "C:\\hr_prototype\\logs\\"
```

**Notes:**
- Use forward slashes (/) for cross-platform compatibility
- Ensure the application has write permissions to the directory
- Logs are automatically rotated to prevent excessive disk usage

## Advanced Configuration

### Database Connection Pooling (Future)
When using PostgreSQL, additional connection parameters can be added:

```json
"db_pool_size": 10,
"db_max_overflow": 20,
"db_pool_timeout": 30
```

### Email Configuration (Future)
For notification systems:

```json
"email_smtp_server": "smtp.company.com",
"email_port": 587,
"email_username": "hr-system@company.com",
"email_password": "secure-password"
```

### File Upload Configuration (Future)
For document management:

```json
"upload_max_size": 10485760,
"upload_allowed_types": ["pdf", "doc", "docx", "jpg", "png"],
"upload_path": "./uploads/"
```

## Configuration Management

### Environment-Specific Configurations

You can create different configuration files for different environments:

- `config.dev.json` - Development settings
- `config.staging.json` - Staging environment
- `config.prod.json` - Production settings

### Configuration Validation

The system validates configuration on startup and will report errors for:
- Missing required fields
- Invalid data types
- Invalid value ranges
- Inaccessible file paths

### Hot Reloading

Configuration changes require a server restart to take effect. The system logs configuration loading status during startup.

## Security Best Practices

### Secret Management
1. **Never commit secrets** to version control
2. Use environment variables for production deployments:
   ```bash
   export JWT_SECRET="your-production-secret"
   ```
3. Use different secrets for each environment
4. Rotate secrets periodically

### File Permissions
1. Ensure config files have restricted permissions:
   ```bash
   chmod 600 config/config.json
   ```
2. Use file system permissions to protect sensitive directories
3. Log directory should be writable by the application user only

### Network Security
1. Use HTTPS in production environments
2. Restrict server binding to specific interfaces if needed
3. Implement rate limiting for API endpoints
4. Use firewalls to restrict access to the server port

## Troubleshooting Configuration Issues

### Common Problems

**"Configuration file not found"**
- Ensure `config/config.json` exists
- Check file permissions
- Verify the working directory

**"Invalid JSON format"**
- Validate JSON syntax using a JSON validator
- Check for trailing commas
- Ensure proper quote usage

**"Permission denied" errors**
- Check file and directory permissions
- Ensure the application user can write to log and database directories
- Verify database file permissions

**"Port already in use"**
- Change the `server_port` to an available port
- Check what services are using the port: `netstat -tlnp | grep :8000`
- Stop conflicting services or use a different port

### Configuration Testing

Test your configuration by:
1. Starting the application and checking startup logs
2. Accessing the `/health` endpoint to verify the server is running
3. Testing authentication with the `/login` endpoint
4. Verifying database operations work correctly

### Performance Tuning

Based on your usage patterns, consider adjusting:
- `jwt_expiry_hours` based on session requirements
- Database connection parameters for high-traffic scenarios
- Log levels (development vs production)

## Configuration Examples

### Development Environment
```json
{
  "db_type": "sqlite",
  "db_path": "./db/hr_prototype_dev.db",
  "server_port": 3000,
  "log_path": "./logs/",
  "auth_mode": "jwt",
  "jwt_secret": "dev-secret-key-12345",
  "jwt_expiry_hours": 24
}
```

### Production Environment
```json
{
  "db_type": "postgresql",
  "db_path": "",
  "server_port": 443,
  "log_path": "/var/log/hr_prototype/",
  "auth_mode": "jwt",
  "jwt_secret": "production-secret-key-change-me",
  "jwt_expiry_hours": 8
}
```

Remember to adjust these examples according to your specific deployment requirements and security policies.

## Dependencies and Requirements

### Python Dependencies

The HR Prototype system requires the following Python packages:

- **fastapi** (>=0.104.0) - Modern web framework for building APIs
- **uvicorn** (>=0.24.0) - ASGI server for running FastAPI applications
- **PyJWT** (>=2.8.0) - JSON Web Token handling for authentication
- **python-jose** (>=3.3.0) - Additional JWT library for enhanced security
- **sqlalchemy** (>=2.0.0) - SQL database toolkit and Object-Relational Mapping
- **alembic** (>=1.12.0) - Database migration tool for SQLAlchemy
- **pytest** (>=7.4.0) - Testing framework for Python

### Installation

Install all required dependencies using:

```bash
# Navigate to backend directory
cd backend

# Install dependencies
pip install -r requirements.txt
```

### Dependency Management

Dependencies are managed through the `backend/requirements.txt` file, which should be kept up-to-date with:

1. **Version pinning** - Specific versions to ensure consistency
2. **Comments** - Purpose of each dependency
3. **Grouped organization** - Related packages together

### Development Dependencies

For development and testing, additional packages may be needed:

- **pytest-cov** - Code coverage reporting
- **black** - Code formatting
- **flake8** - Code linting
- **mypy** - Type checking

### System Requirements

- **Python**: 3.8 or higher
- **Database**: SQLite (included) or PostgreSQL (optional)
- **Memory**: Minimum 4GB RAM recommended
- **Storage**: 1GB free space for database and logs

### Troubleshooting Dependencies

**Import Errors:**
- Ensure all dependencies are installed: `pip install -r backend/requirements.txt`
- Check Python version compatibility
- Verify virtual environment activation

**Version Conflicts:**
- Update pip: `pip install --upgrade pip`
- Use `pip list --outdated` to check for updates
- Consider using `pip-tools` for advanced dependency management

**Database Issues:**
- Install database drivers for PostgreSQL if needed
- Ensure database server is running and accessible
- Check database connection string format