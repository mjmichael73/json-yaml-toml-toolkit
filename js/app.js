// Main application logic

class ConfigToolkit {
    constructor() {
        this.currentTab = 'converter';
        this.initializeElements();
        this.attachEventListeners();
        this.updateLineNumbers();
    }

    initializeElements() {
        // Tab elements
        this.tabBtns = document.querySelectorAll('.tab-btn');
        this.tabContents = document.querySelectorAll('.tab-content');

        // Converter elements
        this.inputEditor = document.getElementById('inputEditor');
        this.outputEditor = document.getElementById('outputEditor');
        this.inputFormat = document.getElementById('inputFormat');
        this.outputFormat = document.getElementById('outputFormat');
        this.convertBtn = document.getElementById('convertBtn');
        this.swapBtn = document.getElementById('swapBtn');
        this.copyOutputBtn = document.getElementById('copyOutputBtn');
        this.downloadBtn = document.getElementById('downloadBtn');
        this.clearInputBtn = document.getElementById('clearInputBtn');
        this.loadSampleBtn = document.getElementById('loadSampleBtn');

        // Validator elements
        this.validatorEditor = document.getElementById('validatorEditor');
        this.schemaEditor = document.getElementById('schemaEditor');
        this.validatorFormat = document.getElementById('validatorFormat');
        this.validateBtn = document.getElementById('validateBtn');
        this.validationOutput = document.getElementById('validationOutput');
        this.clearSchemaBtn = document.getElementById('clearSchemaBtn');

        // Diff elements
        this.beforeEditor = document.getElementById('beforeEditor');
        this.afterEditor = document.getElementById('afterEditor');
        this.beforeFormat = document.getElementById('beforeFormat');
        this.afterFormat = document.getElementById('afterFormat');
        this.compareDiffBtn = document.getElementById('compareDiffBtn');
        this.diffOutput = document.getElementById('diffOutput');
        this.diffStats = document.getElementById('diffStats');

        // Formatter elements
        this.formatterEditor = document.getElementById('formatterEditor');
        this.formatterFormat = document.getElementById('formatterFormat');
        this.formatBtn = document.getElementById('formatBtn');
        this.minifyCheckbox = document.getElementById('minifyCheckbox');
        this.indentSize = document.getElementById('indentSize');

        // Line numbers
        this.inputLineNumbers = document.getElementById('inputLineNumbers');
        this.outputLineNumbers = document.getElementById('outputLineNumbers');
        this.validatorLineNumbers = document.getElementById('validatorLineNumbers');
        this.formatterLineNumbers = document.getElementById('formatterLineNumbers');
    }

    attachEventListeners() {
        // Tab switching
        this.tabBtns.forEach(btn => {
            btn.addEventListener('click', () => this.switchTab(btn.dataset.tab));
        });

        // Converter
        this.convertBtn.addEventListener('click', () => this.convert());
        this.swapBtn.addEventListener('click', () => this.swapEditors());
        this.copyOutputBtn.addEventListener('click', () => this.copyOutput());
        this.downloadBtn.addEventListener('click', () => this.downloadOutput());
        this.clearInputBtn.addEventListener('click', () => this.clearInput());
        this.loadSampleBtn.addEventListener('click', () => this.loadSample());

        // Validator
        this.validateBtn.addEventListener('click', () => this.validateData());
        this.clearSchemaBtn.addEventListener('click', () => this.clearSchema());

        // Diff
        this.compareDiffBtn.addEventListener('click', () => this.compareDiff());

        // Formatter
        this.formatBtn.addEventListener('click', () => this.formatData());

        // Line numbers updates
        this.inputEditor.addEventListener('input', () => this.updateLineNumbers('input'));
        this.inputEditor.addEventListener('scroll', () => this.syncScroll('input'));
        this.outputEditor.addEventListener('scroll', () => this.syncScroll('output'));
        this.validatorEditor.addEventListener('input', () => this.updateLineNumbers('validator'));
        this.validatorEditor.addEventListener('scroll', () => this.syncScroll('validator'));
        this.formatterEditor.addEventListener('input', () => this.updateLineNumbers('formatter'));
        this.formatterEditor.addEventListener('scroll', () => this.syncScroll('formatter'));

        // Example cards
        document.querySelectorAll('.example-card').forEach(card => {
            card.addEventListener('click', () => this.loadExample(card));
        });

        // Tab key handling
        [this.inputEditor, this.validatorEditor, this.beforeEditor, 
         this.afterEditor, this.formatterEditor].forEach(editor => {
            editor.addEventListener('keydown', (e) => this.handleTabKey(e));
        });
    }

    switchTab(tabName) {
        this.currentTab = tabName;
        
        this.tabBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tabName);
        });

        this.tabContents.forEach(content => {
            content.classList.toggle('active', content.id === tabName);
        });
    }

    // Converter functions
    convert() {
        const input = this.inputEditor.value.trim();
        if (!input) {
            this.showError('Please enter some content to convert');
            return;
        }

        const fromFormat = this.inputFormat.value;
        const toFormat = this.outputFormat.value;

        try {
            const output = Converters.convert(input, fromFormat, toFormat);
            this.outputEditor.value = output;
            this.updateLineNumbers('output');
            this.showSuccess('Conversion successful!');
        } catch (error) {
            this.showError(error.message);
            this.outputEditor.value = `Error: ${error.message}`;
        }
    }

    swapEditors() {
        const temp = this.inputEditor.value;
        this.inputEditor.value = this.outputEditor.value;
        this.outputEditor.value = temp;

        const tempFormat = this.inputFormat.value;
        this.inputFormat.value = this.outputFormat.value;
        this.outputFormat.value = tempFormat;

        this.updateLineNumbers('input');
        this.updateLineNumbers('output');
    }

    copyOutput() {
        const output = this.outputEditor.value;
        if (!output) {
            this.showError('Nothing to copy');
            return;
        }

        navigator.clipboard.writeText(output).then(() => {
            const originalText = this.copyOutputBtn.innerHTML;
            this.copyOutputBtn.innerHTML = '<span>✓</span> Copied!';
            setTimeout(() => {
                this.copyOutputBtn.innerHTML = originalText;
            }, 2000);
        }).catch(err => {
            this.showError('Failed to copy to clipboard');
        });
    }

    downloadOutput() {
        const output = this.outputEditor.value;
        if (!output) {
            this.showError('Nothing to download');
            return;
        }

        const format = this.outputFormat.value;
        const blob = new Blob([output], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `config.${format}`;
        a.click();
        URL.revokeObjectURL(url);
    }

    clearInput() {
        this.inputEditor.value = '';
        this.outputEditor.value = '';
        this.updateLineNumbers('input');
        this.updateLineNumbers('output');
    }

    loadSample() {
        const sample = Examples.package;
        this.inputEditor.value = sample.content;
        this.inputFormat.value = sample.format;
        this.updateLineNumbers('input');
    }

    loadExample(card) {
        const exampleName = card.dataset.example;
        const example = Examples[exampleName];
        
        if (example) {
            this.inputEditor.value = example.content;
            this.inputFormat.value = example.format;
            this.updateLineNumbers('input');
            this.inputEditor.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    // Validator functions
    validateData() {
        const data = this.validatorEditor.value.trim();
        if (!data) {
            this.validationOutput.textContent = 'Please enter data to validate';
            this.validationOutput.className = 'validation-output';
            return;
        }

        const format = this.validatorFormat.value;
        const schema = this.schemaEditor.value.trim();

        // First, validate syntax
        const syntaxCheck = Converters.validate(data, format);
        
        if (!syntaxCheck.valid) {
            this.validationOutput.innerHTML = `
                <div class="validation-error">
                    <strong>Syntax Error:</strong><br>
                    ${syntaxCheck.message}
                </div>
            `;
            this.validationOutput.className = 'validation-output error';
            return;
        }

        // If schema is provided, validate against it
        if (schema) {
            try {
                const schemaObj = JSON.parse(schema);
                const dataObj = format === 'json' ? JSON.parse(data) :
                                format === 'yaml' ? jsyaml.load(data) :
                                TOML.parse(data);

                const Ajv = window.ajv7;
                const ajv = new Ajv();
                const validate = ajv.compile(schemaObj);
                const valid = validate(dataObj);

                if (valid) {
                    this.validationOutput.innerHTML = `
                        <strong>✓ Validation Successful!</strong><br>
                        Data conforms to the provided schema.
                    `;
                    this.validationOutput.className = 'validation-output success';
                } else {
                    let errors = '';
                    validate.errors.forEach(err => {
                        errors += `
                            <div class="validation-error">
                                <strong>${err.instancePath || '(root)'}</strong>: ${err.message}
                            </div>
                        `;
                    });
                    this.validationOutput.innerHTML = `
                        <strong>✗ Validation Failed</strong><br>
                        ${errors}
                    `;
                    this.validationOutput.className = 'validation-output error';
                }
            } catch (error) {
                this.validationOutput.innerHTML = `
                    <div class="validation-error">
                        <strong>Schema Error:</strong><br>
                        ${error.message}
                    </div>
                `;
                this.validationOutput.className = 'validation-output error';
            }
        } else {
            // Just syntax validation
            this.validationOutput.innerHTML = `
                <strong>✓ Syntax Valid!</strong><br>
                Your ${format.toUpperCase()} is well-formed.<br>
                <em>Add a JSON Schema to perform deeper validation.</em>
            `;
            this.validationOutput.className = 'validation-output success';
        }
    }

    clearSchema() {
        this.schemaEditor.value = '';
    }

    // Diff functions
    compareDiff() {
        const before = this.beforeEditor.value.trim();
        const after = this.afterEditor.value.trim();

        if (!before || !after) {
            this.diffOutput.innerHTML = '<div class="diff-line unchanged">Please enter content in both editors</div>';
            this.diffStats.innerHTML = '';
            return;
        }

        const beforeFormat = this.beforeFormat.value;
        const afterFormat = this.afterFormat.value;

        try {
            const beforeObj = DiffUtil.parseContent(before, beforeFormat);
            const afterObj = DiffUtil.parseContent(after, afterFormat);

            const differences = DiffUtil.compareObjects(beforeObj, afterObj);
            const result = DiffUtil.formatDifferences(differences);

            this.diffOutput.innerHTML = result.html;

            if (result.stats) {
                this.diffStats.innerHTML = `
                    <span class="diff-stat additions">+${result.stats.additions} additions</span>
                    <span class="diff-stat deletions">-${result.stats.deletions} deletions</span>
                    <span class="diff-stat">~${result.stats.modifications} modifications</span>
                `;
            } else {
                this.diffStats.innerHTML = '';
            }
        } catch (error) {
            this.diffOutput.innerHTML = `<div class="diff-line removed">Error: ${error.message}</div>`;
            this.diffStats.innerHTML = '';
        }
    }

    // Formatter functions
    formatData() {
        const data = this.formatterEditor.value.trim();
        if (!data) {
            this.showError('Please enter data to format');
            return;
        }

        const format = this.formatterFormat.value;
        const minify = this.minifyCheckbox.checked;
        const indent = this.indentSize.value === 'tab' ? '\t' : parseInt(this.indentSize.value);

        try {
            const formatted = Converters.format(data, format, { indent, minify });
            this.formatterEditor.value = formatted;
            this.updateLineNumbers('formatter');
            this.showSuccess('Formatted successfully!');
        } catch (error) {
            this.showError(error.message);
        }
    }

    // UI Helper functions
    updateLineNumbers(editor = 'input') {
        const editorMap = {
            'input': { editor: this.inputEditor, lineNumbers: this.inputLineNumbers },
            'output': { editor: this.outputEditor, lineNumbers: this.outputLineNumbers },
            'validator': { editor: this.validatorEditor, lineNumbers: this.validatorLineNumbers },
            'formatter': { editor: this.formatterEditor, lineNumbers: this.formatterLineNumbers }
        };

        const { editor: textEditor, lineNumbers } = editorMap[editor];
        if (!textEditor || !lineNumbers) return;

        const lines = textEditor.value.split('\n').length;
        lineNumbers.innerHTML = Array.from({ length: lines }, (_, i) => i + 1).join('\n');
    }

    syncScroll(editor) {
        const editorMap = {
            'input': { editor: this.inputEditor, lineNumbers: this.inputLineNumbers },
            'output': { editor: this.outputEditor, lineNumbers: this.outputLineNumbers },
            'validator': { editor: this.validatorEditor, lineNumbers: this.validatorLineNumbers },
            'formatter': { editor: this.formatterEditor, lineNumbers: this.formatterLineNumbers }
        };

        const { editor: textEditor, lineNumbers } = editorMap[editor];
        if (textEditor && lineNumbers) {
            lineNumbers.scrollTop = textEditor.scrollTop;
        }
    }

    handleTabKey(e) {
        if (e.key === 'Tab') {
            e.preventDefault();
            const editor = e.target;
            const start = editor.selectionStart;
            const end = editor.selectionEnd;
            editor.value = editor.value.substring(0, start) + '    ' + editor.value.substring(end);
            editor.selectionStart = editor.selectionEnd = start + 4;
        }
    }

    showSuccess(message) {
        console.log('✓', message);
        // Could add toast notifications here
    }

    showError(message) {
        console.error('✗', message);
        // Could add toast notifications here
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new ConfigToolkit();
});