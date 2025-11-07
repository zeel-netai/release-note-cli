import chalk from 'chalk'
import { execSync } from 'child_process'

console.log(chalk.blue('Running pre-commit hook...'))

try {
  execSync('npx lint-staged', { stdio: 'inherit' })
  console.log(chalk.green('Pre-commit hook passed!'))
} catch (error) {
  console.error(chalk.red('Pre-commit hook failed.'))
  process.exit(1)
}
