// Arduino Visual Block Coder - local transfer server
// Copyright (C) 2025 ek15072809
// Licensed under the MIT License. See LICENSE for details.
const express = require('express');
const bodyParser = require('body-parser');
const { exec } = require('child_process');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(express.static(__dirname)); // HTMLファイルや関連リソースを提供

// コードをindex.txtに保存するエンドポイント
app.post('/save', async (req, res) => {
    try {
        const code = req.body.code;
        await fs.writeFile('index.txt', code);
        console.log('index.txtに保存しました');
        res.json({ success: true });
    } catch (error) {
        console.error('保存エラー:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Arduinoに転送するエンドポイント
app.post('/upload', async (req, res) => {
    try {
        // index.txtの存在を確認
        try {
            await fs.access('index.txt');
        } catch (error) {
            console.error('index.txtが見つかりません:', error);
            return res.status(500).json({ success: false, error: 'index.txtが見つかりません' });
        }

        // indexフォルダを作成（存在しない場合）
        const sketchDir = path.join(__dirname, 'index');
        try {
            await fs.mkdir(sketchDir, { recursive: true });
        } catch (error) {
            console.error('フォルダ作成エラー:', error);
            return res.status(500).json({ success: false, error: 'フォルダ作成に失敗しました' });
        }

        // index.txtをindex/index.inoにコピー
        const sketchPath = path.join(sketchDir, 'index.ino');
        await fs.copyFile('index.txt', sketchPath);
        console.log('index/index.inoを生成しました');

        // Arduino CLIでコンパイルとアップロード
        // Compile and upload with arduino-cli.
        // Override the defaults below with environment variables, e.g.:
        //   ARDUINO_FQBN=arduino:avr:uno ARDUINO_PORT=/dev/ttyUSB0 node server.js
        const fqbn = process.env.ARDUINO_FQBN || 'arduino:avr:uno';
        const port = process.env.ARDUINO_PORT || 'COM5'; // 実際のポートに変更 / set this to your board's actual serial port
        const compileCmd = `arduino-cli compile --fqbn ${fqbn} "${sketchDir}"`;
        const uploadCmd = `arduino-cli upload -p ${port} --fqbn ${fqbn} "${sketchDir}"`;

        exec(`${compileCmd} && ${uploadCmd}`, { cwd: __dirname }, (error, stdout, stderr) => {
            if (error) {
                console.error('転送エラー:', error, stderr);
                return res.status(500).json({ success: false, error: stderr || error.message });
            }
            console.log('転送成功:', stdout);
            res.json({ success: true });
        });
    } catch (error) {
        console.error('転送エラー:', error);
        return res.status(500).json({ success: false, error: error.message });
    }
});

app.listen(port, () => {
    console.log(`サーバーが http://localhost:${port} で起動しました`);
});