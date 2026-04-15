# ⚙️ Config Toolkit - JSON/YAML/TOML Converter & Validator

A powerful browser-based toolkit for working with configuration files. Convert between formats, validate syntax and schemas, compare versions, and format your configs - all client-side with no server required.

## ✨ Features

### 🔄 Format Converter
- **Bidirectional Conversion**: JSON ⇄ YAML ⇄ TOML
- **Smart Parsing**: Handles complex nested structures
- **Quick Examples**: Pre-loaded templates for common config files
- **Download Results**: Save converted files instantly

### ✓ Validator
- **Syntax Validation**: Check if your config is well-formed
- **JSON Schema Support**: Validate data against schemas
- **Detailed Error Messages**: Know exactly what's wrong
- **Multiple Format Support**: Works with JSON, YAML, and TOML

### 📊 Diff Viewer
- **Visual Comparison**: See differences at a glance
- **Cross-Format Diff**: Compare JSON vs YAML vs TOML
- **Statistics**: Track additions, deletions, and modifications
- **Detailed Output**: Path-level difference reporting

### ✨ Formatter
- **Beautify Code**: Auto-format messy configs
- **Minification**: Compress for production
- **Customizable Indent**: 2 spaces, 4 spaces, or tabs
- **Format Preservation**: Maintains data structure

## 🚀 Live Demo

Visit: [https://yourusername.github.io/config-toolkit](https://yourusername.github.io/config-toolkit)

## 📖 Usage Examples

### Converting package.json to TOML
1. Select "Converter" tab
2. Paste your package.json
3. Set input format to JSON
4. Set output format to TOML
5. Click "Convert"

### Validating Against JSON Schema
1. Select "Validator" tab
2. Paste your data
3. Paste your JSON Schema
4. Click "Validate"

### Comparing Config Versions
1. Select "Diff Viewer" tab
2. Paste old version in "Before"
3. Paste new version in "After"
4. Click "Compare"

## 🛠️ Technologies

- **js-yaml** - YAML parsing and generation
- **@iarna/toml** - TOML parsing and generation
- **Ajv** - JSON Schema validation
- **Vanilla JavaScript** - No framework dependencies
- **Pure CSS** - Responsive design

## 📦 Common Use Cases

- Converting Rust `Cargo.toml` to JSON for processing
- Validating Kubernetes YAML manifests
- Converting Docker Compose files between formats
- Formatting messy configuration files
- Comparing config changes before deployment
- Converting Python `pyproject.toml` to JSON

## 🎯 Supported Formats

| Format | Read | Write | Validate | Schema |
|--------|------|-------|----------|--------|
| JSON   | ✅   | ✅    | ✅       | ✅     |
| YAML   | ✅   | ✅    | ✅       | ❌     |
| TOML   | ✅   | ✅    | ✅       | ❌     |

## 🔐 Privacy

All processing happens entirely in your browser. Your configuration files never leave your device - no data is sent to any server.

## 💻 Local Development

```bash
# Clone repository
git clone https://github.com/yourusername/config-toolkit.git
cd config-toolkit

# Serve locally
python -m http.server 8000
# or
npx serve