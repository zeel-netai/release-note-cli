import { simpleGit } from 'simple-git'
import fs from 'fs'
import chalk from 'chalk'

export const validateGitRepo = async (path: string): Promise<boolean> => {
  if (!fs.existsSync(path) || !fs.lstatSync(path).isDirectory()) {
    console.error(chalk.red(`Error: The path '${path}' does not exist or is not a directory.`))
    return false
  }

  try {
    const git = simpleGit(path)
    const isRepo = await git.checkIsRepo()
    if (!isRepo) {
      console.error(chalk.red(`Error: The directory '${path}' is not a Git repository.`))
      return false
    }
    return true
  } catch (error: any) {
    console.error(chalk.red(`Error: An error occurred while checking the Git repository: ${error.message}`))
    return false
  }
}
