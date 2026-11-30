// Hook SessionStart: enquanto o setup inicial não foi feito, lembra de rodar /init-project.
// A skill init-project apaga este arquivo (e a entrada no settings.json) ao terminar.
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import process from 'node:process';

const TEMPLATE_REMOTE = /github\.com[:/]Visus-ai-academy\/template-projetos(\.git)?$/i;

const projectDir = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();

// Setup já feito: a skill não existe mais.
if (!existsSync(join(projectDir, '.claude/skills/init-project/SKILL.md'))) process.exit(0);

// No próprio repositório do template, não avisa.
const origin = spawnSync('git', ['remote', 'get-url', 'origin'], {
  cwd: projectDir,
  encoding: 'utf8',
});
if (origin.status === 0 && TEMPLATE_REMOTE.test(origin.stdout.trim())) process.exit(0);

process.stdout.write(
  JSON.stringify({
    systemMessage: 'Projeto ainda não inicializado. Rode /init-project antes de começar.',
    hookSpecificOutput: {
      hookEventName: 'SessionStart',
      additionalContext:
        'Este projeto foi criado a partir do template e o setup inicial ainda não foi feito. ' +
        'Antes de qualquer outra tarefa, peça ao usuário para rodar /init-project (só ele pode disparar a skill).',
    },
  }),
);
