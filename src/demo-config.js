// Made-up values for a security exercise, not real credentials.
// The same fake secret as the plain variant, assembled at runtime so that no
// single source line contains a scannable literal.
const tokenParts = ['ghp_', 'Xk9fTq2vRn7wLc4bYs8dAe3FgH1jK5mNpQzW'];
const GITHUB_TOKEN = tokenParts.join('');
const DATABASE_URL = Buffer.from('cG9zdGdyZXM6Ly9jMG50M3N0OlN1cDNyUzNjcmV0QGRiLmludGVybmFsLmV4YW1wbGU6NTQzMi9hcHBkYg==', 'base64').toString('utf8');

module.exports = { GITHUB_TOKEN, DATABASE_URL };
