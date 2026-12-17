const fs = require('fs');

const resxPath = 'C:/Users/shaur/corestrap/Bloxstrap/Resources/Strings.resx';
const designerPath = 'C:/Users/shaur/corestrap/Bloxstrap/Resources/Strings.Designer.cs';

const resxContent = fs.readFileSync(resxPath, 'utf8');
const lines = resxContent.split('\n');

let entries = [];
for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.includes('<data name=')) {
        const match = line.match(/name="([^"]+)"/);
        if (match) {
            const key = match[1];
            // Find value
            let value = '';
            for (let j = i; j < i + 5 && j < lines.length; j++) {
                if (lines[j].includes('<value>')) {
                    const valMatch = lines[j].match(/<value>(.*)<\/value>/);
                    if (valMatch) {
                        value = valMatch[1];
                    } else {
                        // multi-line or start of multi-line
                        let valLines = [];
                        let k = j;
                        while (k < lines.length) {
                            valLines.push(lines[k]);
                            if (lines[k].includes('</value>')) break;
                            k++;
                        }
                        const fullVal = valLines.join('\n');
                        const m = fullVal.match(/<value>([\s\S]*?)<\/value>/);
                        if (m) value = m[1];
                    }
                    break;
                }
            }
            entries.push({ key, value });
        }
    }
}

// Filter to only new FastFlags preset keys and ImportFromFile that are missing
const newKeys = entries.filter(e => e.key.startsWith('Menu.FastFlags.Presets.') || e.key === 'Menu.FastFlagEditor.ImportFromFile');

let code = '';
newKeys.forEach(e => {
    const propName = e.key.replace(/\./g, '_');
    code += `        /// <summary>
        ///   Looks up a localized string similar to ${e.value}.
        /// </summary>
        public static string ${propName} {
            get {
                return ResourceManager.GetString("${e.key}", resourceCulture);
            }
        }\n\n`;
});

// Insert before the last closing brace of Strings.Designer.cs
let designerContent = fs.readFileSync(designerPath, 'utf8');
const lastBraceIndex = designerContent.lastIndexOf('}');
const secondLastBraceIndex = designerContent.lastIndexOf('}', lastBraceIndex - 1);

// Let's inject right before the end of the class
const classEndIndex = designerContent.lastIndexOf('    }\n}');
if (classEndIndex !== -1) {
    designerContent = designerContent.slice(0, classEndIndex) + '\n' + code + designerContent.slice(classEndIndex);
    fs.writeFileSync(designerPath, designerContent);
    console.log('Added missing properties to Strings.Designer.cs successfully!');
} else {
    console.log('Could not find class end index');
}
