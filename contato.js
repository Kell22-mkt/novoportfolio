const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');

// Validação simples sem biblioteca externa
function validarEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function sanitizar(str = '') {
  return str.trim().slice(0, 1000);
}

// POST /api/contato
router.post('/', async (req, res) => {
  const { nome, email, assunto, mensagem } = req.body;

  // ── Validação ─────────────────────────────────────────
  if (!nome || !email || !mensagem) {
    return res.status(400).json({
      sucesso: false,
      erro: 'Os campos nome, email e mensagem são obrigatórios.',
    });
  }

  if (!validarEmail(email)) {
    return res.status(400).json({
      sucesso: false,
      erro: 'E-mail inválido.',
    });
  }

  // ── Envio ─────────────────────────────────────────────
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.EMAIL_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Portfólio" <${process.env.EMAIL_USER}>`,
      replyTo: `"${sanitizar(nome)}" <${email}>`,
      to: process.env.EMAIL_TO || process.env.EMAIL_USER,
      subject: `[Portfólio] ${sanitizar(assunto) || 'Nova mensagem de contato'}`,
      text: `
Nome: ${sanitizar(nome)}
E-mail: ${email}
Mensagem:
${sanitizar(mensagem)}
      `.trim(),
      html: `
        <div style="font-family: monospace; background:#1e1e2e; color:#cdd6f4; padding:24px; border-radius:8px;">
          <h2 style="color:#f38ba8;">📬 Nova mensagem do portfólio</h2>
          <p><strong style="color:#89b4fa;">Nome:</strong> ${sanitizar(nome)}</p>
          <p><strong style="color:#89b4fa;">E-mail:</strong> ${email}</p>
          <p><strong style="color:#89b4fa;">Assunto:</strong> ${sanitizar(assunto) || '—'}</p>
          <hr style="border-color:#313244; margin:16px 0;"/>
          <p style="color:#a6e3a1;">${sanitizar(mensagem).replace(/\n/g, '<br>')}</p>
        </div>
      `,
    });

    res.json({
      sucesso: true,
      mensagem: 'Mensagem enviada com sucesso! Responderei em breve 💌',
    });
  } catch (erro) {
    console.error('Erro ao enviar e-mail:', erro.message);

    // Em desenvolvimento, simula o sucesso para não depender do e-mail configurado
    if (process.env.NODE_ENV === 'development') {
      console.log('📧 [DEV] Simulando envio de e-mail:', { nome, email, assunto, mensagem });
      return res.json({
        sucesso: true,
        mensagem: '[DEV] Mensagem simulada com sucesso!',
      });
    }

    res.status(500).json({
      sucesso: false,
      erro: 'Erro ao enviar mensagem. Tente novamente ou entre em contato pelo e-mail diretamente.',
    });
  }
});

module.exports = router;
