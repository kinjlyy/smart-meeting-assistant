const fs = require('fs');
const path = require('path');

const logFile = path.join(process.cwd(), 'debug_output.txt');
const envPath = path.join(process.cwd(), '.env');
const publicEnvPath = path.join(process.cwd(), 'public', '.env');

function log(message) {
    fs.appendFileSync(logFile, message + '\n');
}

// Clear log file
if (fs.existsSync(logFile)) fs.unlinkSync(logFile);

log('Starting debug scan...');

function checkFile(filePath) {
    log(`\nChecking file: ${filePath}`);
    if (fs.existsSync(filePath)) {
        log('File exists.');
        const content = fs.readFileSync(filePath);
        log(`Size: ${content.length} bytes`);

        // Check BOM
        if (content[0] === 0xEF && content[1] === 0xBB && content[2] === 0xBF) log('BOM detected: UTF-8');
        else if (content[0] === 0xFF && content[1] === 0xFE) log('BOM detected: UTF-16 LE');
        else if (content[0] === 0xFE && content[1] === 0xFF) log('BOM detected: UTF-16 BE');
        else log('No BOM detected.');

        const text = content.toString('utf8');
        const lines = text.split(/\r?\n/);
        log(`Total lines: ${lines.length}`);

        let keyFound = false;
        let secretFound = false;

        lines.forEach((line, i) => {
            const trimmed = line.trim();
            if (trimmed.startsWith('STREAM_API_KEY=')) {
                keyFound = true;
                log(`Line ${i + 1}: STREAM_API_KEY is SET. Length: ${trimmed.split('=')[1].length}`);
            }
            if (trimmed.startsWith('STREAM_API_SECRET=')) {
                secretFound = true;
                log(`Line ${i + 1}: STREAM_API_SECRET is SET. Length: ${trimmed.split('=')[1].length}`);
            }
            // Also check for NEXT_PUBLIC variants
            if (trimmed.startsWith('NEXT_PUBLIC_STREAM_API_KEY=')) {
                log(`Line ${i + 1}: NEXT_PUBLIC_STREAM_API_KEY is SET. Length: ${trimmed.split('=')[1].length}`);
            }
        });

        if (!keyFound) log('WARNING: STREAM_API_KEY not found.');
        if (!secretFound) log('WARNING: STREAM_API_SECRET not found.');

    } else {
        log('File NOT found.');
    }
}

checkFile(envPath);
checkFile(publicEnvPath);
