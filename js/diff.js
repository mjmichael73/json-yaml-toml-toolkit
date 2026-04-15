// Diff utilities

const DiffUtil = {
    // Compare two objects and return differences
    compareObjects(obj1, obj2, path = '') {
        const differences = [];

        const allKeys = new Set([
            ...Object.keys(obj1 || {}),
            ...Object.keys(obj2 || {})
        ]);

        allKeys.forEach(key => {
            const currentPath = path ? `${path}.${key}` : key;
            const val1 = obj1?.[key];
            const val2 = obj2?.[key];

            if (!(key in obj1)) {
                differences.push({
                    type: 'added',
                    path: currentPath,
                    value: val2
                });
            } else if (!(key in obj2)) {
                differences.push({
                    type: 'removed',
                    path: currentPath,
                    value: val1
                });
            } else if (typeof val1 === 'object' && typeof val2 === 'object' && 
                       val1 !== null && val2 !== null &&
                       !Array.isArray(val1) && !Array.isArray(val2)) {
                differences.push(...this.compareObjects(val1, val2, currentPath));
            } else if (JSON.stringify(val1) !== JSON.stringify(val2)) {
                differences.push({
                    type: 'modified',
                    path: currentPath,
                    oldValue: val1,
                    newValue: val2
                });
            }
        });

        return differences;
    },

    // Format differences for display
    formatDifferences(differences) {
        if (differences.length === 0) {
            return '<div class="diff-line unchanged">No differences found - files are identical</div>';
        }

        let html = '';
        let additions = 0;
        let deletions = 0;
        let modifications = 0;

        differences.forEach(diff => {
            switch (diff.type) {
                case 'added':
                    additions++;
                    html += `<div class="diff-line added">+ ${diff.path}: ${JSON.stringify(diff.value)}</div>`;
                    break;
                case 'removed':
                    deletions++;
                    html += `<div class="diff-line removed">- ${diff.path}: ${JSON.stringify(diff.value)}</div>`;
                    break;
                case 'modified':
                    modifications++;
                    html += `<div class="diff-line removed">- ${diff.path}: ${JSON.stringify(diff.oldValue)}</div>`;
                    html += `<div class="diff-line added">+ ${diff.path}: ${JSON.stringify(diff.newValue)}</div>`;
                    break;
            }
        });

        return {
            html,
            stats: { additions, deletions, modifications }
        };
    },

    // Parse content based on format
    parseContent(content, format) {
        try {
            switch (format) {
                case 'json':
                    return JSON.parse(content);
                case 'yaml':
                    return jsyaml.load(content);
                case 'toml':
                    return TOML.parse(content);
                default:
                    throw new Error('Unsupported format');
            }
        } catch (error) {
            throw new Error(`Failed to parse ${format.toUpperCase()}: ${error.message}`);
        }
    }
};