const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const { gerarListaMultiFormato } = require('../controller/geradorLista');

/**
 * Rate limiter para o endpoint de geração de listas
 * Previne ataques DoS limitando o número de requisições por IP
 * CWE-770: Allocation of Resources Without Limits
 */
const geradorLimite = rateLimit({
    windowMs: 15 * 60 * 1000, // janela de 15 minutos
    max: 5, // máximo de 5 requisições por IP
    message: { error: 'Limite de listas atingido. Tente novamente em 15 minutos.' },
    standardHeaders: true,
    legacyHeaders: false,
    skip: (req) => {
        // Permite requisições sem body (healthcheck)
        return !req.body;
    },
    handler: (req, res) => {
        res.status(429).json({ 
            error: 'Muitas requisições. Por favor, aguarde antes de tentar novamente.',
            retryAfter: req.rateLimit.resetTime 
        });
    }
});

// Middleware para limitar tamanho do payload
// Impede ataques de memory exhaustion (CWE-770)
const payloadLimit = express.json({ limit: '50kb' });

// Middleware para rejeitar requisições muito grandes antes do processamento
const validatePayloadSize = (req, res, next) => {
    const contentLength = parseInt(req.headers['content-length'] || 0, 10);
    if (contentLength > 50 * 1024) { // 50KB
        return res.status(413).json({ 
            error: 'Payload muito grande. Limite máximo: 50KB' 
        });
    }
    next();
};

// Rotas
router.post('/', validatePayloadSize, payloadLimit, geradorLimite, gerarListaMultiFormato);

module.exports = router;