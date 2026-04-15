// Conversion functions between formats

const Converters = {
    // JSON to YAML
    jsonToYaml(jsonStr) {
        try {
            const obj = JSON.parse(jsonStr);
            return jsyaml.dump(obj, {
                indent: 2,
                lineWidth: -1,
                noRefs: true
            });
        } catch (error) {
            throw new Error(`JSON parsing error: ${error.message}`);
        }
    },

    // JSON to TOML
    jsonToToml(jsonStr) {
        try {
            const obj = JSON.parse(jsonStr);
            return TOML.stringify(obj);
        } catch (error) {
            throw new Error(`Conversion error: ${error.message}`);
        }
    },

    // YAML to JSON
    yamlToJson(yamlStr, pretty = true) {
        try {
            const obj = jsyaml.load(yamlStr);
            return pretty ? JSON.stringify(obj, null, 2) : JSON.stringify(obj);
        } catch (error) {
            throw new Error(`YAML parsing error: ${error.message}`);
        }
    },

    // YAML to TOML
    yamlToToml(yamlStr) {
        try {
            const obj = jsyaml.load(yamlStr);
            return TOML.stringify(obj);
        } catch (error) {
            throw new Error(`Conversion error: ${error.message}`);
        }
    },

    // TOML to JSON
    tomlToJson(tomlStr, pretty = true) {
        try {
            const obj = TOML.parse(tomlStr);
            return pretty ? JSON.stringify(obj, null, 2) : JSON.stringify(obj);
        } catch (error) {
            throw new Error(`TOML parsing error: ${error.message}`);
        }
    },

    // TOML to YAML
    tomlToYaml(tomlStr) {
        try {
            const obj = TOML.parse(tomlStr);
            return jsyaml.dump(obj, {
                indent: 2,
                lineWidth: -1,
                noRefs: true
            });
        } catch (error) {
            throw new Error(`Conversion error: ${error.message}`);
        }
    },

    // Format/beautify based on format
    format(str, format, options = {}) {
        const indent = options.indent || 2;
        const minify = options.minify || false;

        try {
            switch (format) {
                case 'json': {
                    const obj = JSON.parse(str);
                    return minify ? JSON.stringify(obj) : JSON.stringify(obj, null, indent);
                }
                case 'yaml': {
                    const obj = jsyaml.load(str);
                    return jsyaml.dump(obj, {
                        indent: minify ? 0 : indent,
                        lineWidth: minify ? -1 : 80,
                        noRefs: true
                    });
                }
                case 'toml': {
                    const obj = TOML.parse(str);
                    return TOML.stringify(obj);
                }
                default:
                    throw new Error('Unsupported format');
            }
        } catch (error) {
            throw new Error(`Formatting error: ${error.message}`);
        }
    },

    // Validate syntax
    validate(str, format) {
        try {
            switch (format) {
                case 'json':
                    JSON.parse(str);
                    return { valid: true, message: 'Valid JSON' };
                case 'yaml':
                    jsyaml.load(str);
                    return { valid: true, message: 'Valid YAML' };
                case 'toml':
                    TOML.parse(str);
                    return { valid: true, message: 'Valid TOML' };
                default:
                    return { valid: false, message: 'Unknown format' };
            }
        } catch (error) {
            return { valid: false, message: error.message };
        }
    },

    // Convert between any two formats
    convert(input, fromFormat, toFormat) {
        if (fromFormat === toFormat) {
            return this.format(input, fromFormat);
        }

        const conversionKey = `${fromFormat}To${toFormat.charAt(0).toUpperCase() + toFormat.slice(1)}`;
        
        if (this[conversionKey]) {
            return this[conversionKey](input);
        }

        throw new Error(`Conversion from ${fromFormat} to ${toFormat} not supported`);
    }
};

// Example templates
const Examples = {
    package: {
        format: 'json',
        content: `{
  "name": "my-awesome-app",
  "version": "1.0.0",
  "description": "An awesome application",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "test": "jest",
    "build": "webpack --mode production"
  },
  "dependencies": {
    "express": "^4.18.0",
    "axios": "^1.4.0"
  },
  "devDependencies": {
    "jest": "^29.0.0",
    "webpack": "^5.88.0"
  },
  "keywords": ["nodejs", "express", "api"],
  "author": "Your Name",
  "license": "MIT"
}`
    },
    cargo: {
        format: 'toml',
        content: `[package]
name = "my-rust-project"
version = "0.1.0"
edition = "2021"
authors = ["Your Name <you@example.com>"]

[dependencies]
serde = { version = "1.0", features = ["derive"] }
tokio = { version = "1.0", features = ["full"] }
reqwest = "0.11"

[dev-dependencies]
mockito = "1.1"

[profile.release]
opt-level = 3
lto = true`
    },
    docker: {
        format: 'yaml',
        content: `version: '3.8'

services:
  web:
    image: nginx:latest
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./html:/usr/share/nginx/html
    environment:
      - NGINX_HOST=example.com
      - NGINX_PORT=80
    networks:
      - app-network

  app:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgresql://db:5432/myapp
    depends_on:
      - db
    networks:
      - app-network

  db:
    image: postgres:15
    environment:
      - POSTGRES_USER=admin
      - POSTGRES_PASSWORD=secret
      - POSTGRES_DB=myapp
    volumes:
      - db-data:/var/lib/postgresql/data
    networks:
      - app-network

networks:
  app-network:
    driver: bridge

volumes:
  db-data:`
    },
    config: {
        format: 'json',
        content: `{
  "app": {
    "name": "MyApplication",
    "version": "2.0.0",
    "environment": "production"
  },
  "server": {
    "host": "0.0.0.0",
    "port": 8080,
    "ssl": {
      "enabled": true,
      "cert": "/path/to/cert.pem",
      "key": "/path/to/key.pem"
    }
  },
  "database": {
    "host": "localhost",
    "port": 5432,
    "name": "mydb",
    "pool": {
      "min": 2,
      "max": 10
    }
  },
  "logging": {
    "level": "info",
    "format": "json",
    "outputs": ["stdout", "file"]
  },
  "features": {
    "auth": true,
    "cache": true,
    "analytics": false
  }
}`
    }
};