const express = require('express');
const multer = require('multer');
const { exec } = require('child_process');
const path = require('path');
const fs = require('fs');
const cors = require('cors');

const app = express();
app.use(cors());

// File upload location
const upload = multer({ dest: 'uploads/' });

// Create uploads folder if not exists
if (!fs.existsSync('uploads')) fs.mkdirSync('uploads');

app.post('/convert', upload.single('pdf'), (req, res) => {
    if (!req.file) return res.status(400).send('No file uploaded.');

    const inputPath = req.file.path;
    const outputPath = `${inputPath}.docx`;

    // Python script call korche path argument shoho
    exec(`python p1.py "${inputPath}" "${outputPath}"`, (error) => {
        if (error) {
            console.error(error);
            return res.status(500).send('Conversion failed.');
        }

        // Conversion sesh hole file-ti download kora
        res.download(outputPath, 'converted.docx', (err) => {
            // Temporary file gulo delete kore deya
            fs.unlinkSync(inputPath);
            if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath);
        });
    });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));