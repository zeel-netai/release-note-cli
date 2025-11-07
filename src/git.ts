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

export const getCommitsSince = async (path: string, since: Date): Promise<number> => {
  try {
    const git = simpleGit(path)
    const log = await git.log({ '--since': since.toISOString() })
    return log.total
  } catch (error: any) {
    console.error(chalk.red(`Error: An error occurred while fetching commits: ${error.message}`))
    return 0
  }
}

export const getCommitMessagesSince = async (path: string, since: Date): Promise<Record<string, string[]>> => {
  try {
    const git = simpleGit(path)
    const log = await git.log({ '--since': since.toISOString() })
    const commitMessages = log.all.reduce(
      (a, c) => {
        const date = c.date.split('T')[0] as string
        a[date] = a[date] ? [...a[date], c.message] : [c.message]
        return a
      },
      {} as Record<string, string[]>
    )
    fs.writeFileSync('commit_messages.json', JSON.stringify(commitMessages))
    return commitMessages
  } catch (error: any) {
    console.error(chalk.red(`Error: An error occurred while fetching commit messages: ${error.message}`))
    return {}
  }
}
