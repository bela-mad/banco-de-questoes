const express = require('express');
const fs = require('fs');
const path = require('path');
const rateLimit = require('express-rate-limit');

const router = express.Router();

const TEMP_DIR = path.resolve(__dirname, '..', 'temp');
const EXTENSOES_PERMITIDAS = new Set(['pdf', 'docx']);

function obterNomeDownloadLimpo(filename) {
    const extensao = path.extname(filename);
    const base = path.basename(filename, extensao);
    const baseLimpa = base.replace(/-[0-9]{13}-[a-f0-9]{16}$/i, '');
    return `${baseLimpa || base}${extensao}`;
}

const downloadLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 30,
    message: { error: 'Muitos downloads. Tente novamente mais tarde.' },
    standardHeaders: true,
    legacyHeaders: false,
});

router.get('/:filename', downloadLimiter, async (req, res) => {
    try {
        const filename = req.params.filename;

        if (typeof filename !== 'string' || filename.length === 0 || filename.length > 200) {
            return res.status(400).json({ error: 'Arquivo inválido.' });
        }

        // Bloqueia caracteres perigosos e path traversal (ex: ../)
        if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(filename)) {
            return res.status(400).json({ error: 'Nome de arquivo inválido.' });
        }

        const extensao = path.extname(filename).slice(1).toLowerCase();
        if (!EXTENSOES_PERMITIDAS.has(extensao)) {
            return res.status(400).json({ error: 'Extensão de arquivo não permitida.' });
        }

        const arquivoResolvido = path.resolve(TEMP_DIR, filename);
        const prefixo = TEMP_DIR + path.sep;
        const dentroDeTemp = process.platform === 'win32'
            ? arquivoResolvido.toLowerCase().startsWith(prefixo.toLowerCase())
            : arquivoResolvido.startsWith(prefixo);

        if (!dentroDeTemp) {
            return res.status(400).json({ error: 'Caminho de arquivo inválido.' });
        }

        try {
            await fs.promises.stat(arquivoResolvido);
        } catch {
            return res.status(404).json({ error: 'Arquivo não encontrado.' });
        }

        res.setHeader('Cache-Control', 'no-store');

        const nomeDownload = obterNomeDownloadLimpo(filename);

        return res.download(arquivoResolvido, nomeDownload, (err) => {
            if (err) {
                console.error(err.message);
                if (!res.headersSent) {
                    res.status(500).json({ error: 'Erro ao baixar arquivo.' });
                }
            }
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: 'Erro interno ao baixar arquivo.' });
    }
});

module.exports = router;