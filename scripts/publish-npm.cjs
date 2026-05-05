const fs = require('fs');
const { spawnSync } = require('child_process');

const tokenFile = '.npm-token';

if (!fs.existsSync(tokenFile)) {
    console.error(`Fichier ${tokenFile} introuvable.`);
    process.exit(1);
}

const token = fs.readFileSync(tokenFile, 'utf8').trim();

if (!token) {
    console.error(`Fichier ${tokenFile} vide.`);
    process.exit(1);
}

const args = process.argv.slice(2);

const result = spawnSync('npm', args, {
    stdio: 'inherit',
    shell: true,
    env: {
        ...process.env,
        NODE_AUTH_TOKEN: token,
    },
});

process.exit(result.status ?? 1);