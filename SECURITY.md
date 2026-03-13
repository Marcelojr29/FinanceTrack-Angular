# 🔒 Documentação de Segurança - FinanceTrack

## ⚠️ IMPORTANTE: Sistema de Demonstração

Este projeto usa **autenticação MOCK** para fins de demonstração. Para uso em produção, implementações adicionais de segurança são **OBRIGATÓRIAS**.

---

## ✅ Medidas de Segurança Implementadas

### 1. **Proteção de Rotas**
- ✅ `AuthGuard` protege todas as rotas autenticadas
- ✅ Redirecionamento automático para login
- ✅ Preservação de `returnUrl` após login

### 2. **HTTP Interceptors**
- ✅ `AuthInterceptor`: Adiciona token Bearer em todas as requisições
- ✅ `HttpErrorInterceptor`: Tratamento centralizado de erros HTTP

### 3. **Prevenção de Memory Leaks**
- ✅ Uso de `takeUntil()` em todas as subscriptions de longa duração
- ✅ `ngOnDestroy()` implementado em todos os componentes com observables
- ✅ `take(1)` para operações únicas (login)

### 4. **Validação de Inputs**
- ✅ Validadores reativos em todos os formulários
- ✅ Validadores customizados (data futura, números positivos, decimais)
- ✅ Mensagens de erro específicas para cada campo
- ✅ Sanitização básica de HTML (SafeHtmlPipe)

### 5. **Tratamento de Erros**
- ✅ Try-catch em JSON.parse (AuthService)
- ✅ Feedback visual com MatSnackBar
- ✅ Logging de erros no console (development)

---

## ❌ Vulnerabilidades Conhecidas (Ambiente MOCK)

### 🔴 **CRÍTICO - Corrigir antes de produção:**

1. **Autenticação Mock**
   ```typescript
   // ATUAL (INSEGURO):
   if (credentials.email && credentials.password) {
     // Aceita qualquer email/senha
   }
   
   // PRODUÇÃO (SEGURO):
   return this.http.post('/api/auth/login', credentials);
   ```

2. **Senha em Texto Plano**
   - ❌ Senha não é hasheada no frontend
   - ✅ **Solução**: Use bcrypt/argon2 no backend, envie via HTTPS

3. **Token não expira**
   ```typescript
   // ATUAL:
   const mockToken = 'mock-jwt-token-' + Date.now();
   
   // PRODUÇÃO:
   // JWT com expiração de 15min + Refresh Token
   ```

4. **LocalStorage para Tokens**
   - ⚠️ Vulnerável a XSS
   - ✅ **Solução**: Use HttpOnly Cookies

---

## 🛡️ Checklist de Segurança para Produção

### Backend (API)
- [ ] Implementar autenticação real com bcrypt/argon2
- [ ] Usar JWT com expiração curta (15min)
- [ ] Implementar Refresh Tokens
- [ ] Rate limiting (ex: 5 tentativas de login/min)
- [ ] CORS configurado corretamente
- [ ] Validação de entrada no backend (não confie no frontend)
- [ ] SQL Injection protection (usar ORMs/prepared statements)
- [ ] CSRF protection
- [ ] Headers de segurança (Helmet.js)

### Frontend (Angular)
- [ ] Substituir mock auth por API real
- [ ] Usar HTTPS em todas as requisições
- [ ] Migrar tokens para HttpOnly Cookies
- [ ] Implementar logout automático após inatividade
- [ ] Adicionar 2FA (Two-Factor Authentication)
- [ ] Implementar Content Security Policy (CSP)
- [ ] Sanitizar todos os inputs de usuário
- [ ] Validar arquivos antes de upload
- [ ] Implementar captcha em formulários críticos

### Infraestrutura
- [ ] HTTPS obrigatório (certificado SSL/TLS)
- [ ] Firewall configurado
- [ ] Logs de auditoria
- [ ] Backup automático e criptografado
- [ ] Monitoramento de segurança (SIEM)
- [ ] Testes de penetração regulares

---

## 🔧 Como Implementar Autenticação Real

### 1. Criar endpoint de autenticação no backend

```typescript
// backend/auth.controller.ts (exemplo Node.js)
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  
  // Validar inputs
  if (!email || !password) {
    return res.status(400).json({ error: 'Email e senha obrigatórios' });
  }
  
  // Buscar usuário no banco
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json({ error: 'Credenciais inválidas' });
  }
  
  // Verificar senha
  const validPassword = await bcrypt.compare(password, user.passwordHash);
  if (!validPassword) {
    return res.status(401).json({ error: 'Credenciais inválidas' });
  }
  
  // Gerar JWT
  const token = jwt.sign(
    { userId: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '15m' }
  );
  
  // Gerar Refresh Token
  const refreshToken = jwt.sign(
    { userId: user.id },
    process.env.REFRESH_TOKEN_SECRET,
    { expiresIn: '7d' }
  );
  
  // Salvar refresh token no banco
  await user.update({ refreshToken });
  
  // Enviar tokens em HttpOnly Cookies
  res.cookie('accessToken', token, {
    httpOnly: true,
    secure: true,
    sameSite: 'strict',
    maxAge: 15 * 60 * 1000 // 15min
  });
  
  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: true,
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 dias
  });
  
  res.json({
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role
    }
  });
});
```

### 2. Atualizar Frontend (Angular)

```typescript
// auth.service.ts
loginWithApi(credentials: LoginCredentials): Observable<boolean> {
  return this.http.post<AuthResponse>(
    `${environment.apiUrl}/auth/login`,
    credentials,
    { withCredentials: true } // Importante: envia cookies
  ).pipe(
    tap(response => {
      // Tokens estão em HttpOnly cookies, apenas salvar user
      localStorage.setItem('currentUser', JSON.stringify(response.user));
      this.currentUserSubject.next(response.user);
    }),
    map(() => true),
    catchError(() => of(false))
  );
}
```

---

## 📚 Recursos de Segurança

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Angular Security Guide](https://angular.io/guide/security)
- [JWT Best Practices](https://tools.ietf.org/html/rfc8725)
- [OWASP Cheat Sheet](https://cheatsheetseries.owasp.org/)

---

## 🐛 Reportar Vulnerabilidades

Se você encontrar uma vulnerabilidade de segurança neste projeto, por favor:

1. **NÃO** crie uma issue pública
2. Envie um email detalhado para: [seu-email@exemplo.com]
3. Aguarde resposta em até 48h

---

**Última atualização:** 12/03/2026  
**Status:** ⚠️ DESENVOLVIMENTO - NÃO USAR EM PRODUÇÃO
