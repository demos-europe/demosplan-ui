/**
 * Fails if the npm package would contain files that are not meant to be published, or miss files that consumers need.
 * Allowed files are listed here in addition to the `files` field in package.json, so that a change to one of them is noticed.
 */
const { execFileSync } = require('node:child_process')
const { dirname, join } = require('node:path')
const packageJson = require('../package.json')

const allowed = [
  /^(CHANGELOG\.md|LICENSE|README\.md|package\.json|tailwind\.config\.js)$/,
  /^dist\/[\w.-]+\.(css|mjs)$/,
  /^src\/(?!.*\.(stories|spec|test)\.)([\w-]+\/)*[\w.-]+\.(js|ts|vue)$/,
  /^styles\/[\w.-]+\.css$/,
  /^tokens\/dist\/(css|js|scss|tailwind)\/[\w.-]+\.(css|js|scss)$/,
  /^tokens\/src\/([\w-]+\/)*[\w.-]+\.json$/,
  /^types\/[\w.-]+\.ts$/,
]

const required = [
  ...Object.values(packageJson.exports).filter(path => !path.includes('*')).map(path => path.replace('./', '')),
  'src/index.js',
  'styles/theme.css',
  'styles/utilities.css',
  'tailwind.config.js',
  'tokens/dist/css/theme.css',
  'tokens/dist/scss/_color.palette.scss',
  'tokens/dist/tailwind/color.js',
  'types/index.ts',
]

// Npm is installed next to the node binary, so it is called by absolute path instead of being looked up in PATH
const npm = join(dirname(process.execPath), 'npm')
const output = execFileSync(npm, ['pack', '--dry-run', '--json', '--ignore-scripts'], {
  cwd: `${__dirname}/..`,
  encoding: 'utf8',
  maxBuffer: 50 * 1024 * 1024,
})
// Npm 12 returns an object with the package name as key, older versions return an array
const [{ files }] = Object.values(JSON.parse(output))
const paths = files.map(({ path }) => path)

const unexpected = paths.filter(path => !allowed.some(pattern => pattern.test(path)))
const missing = required.filter(path => !paths.includes(path))

if (unexpected.length > 0) {
  console.error(`Unexpected files in the npm package:\n  ${unexpected.join('\n  ')}`)
}

if (missing.length > 0) {
  console.error(`Missing files in the npm package:\n  ${missing.join('\n  ')}`)
}

if (unexpected.length > 0 || missing.length > 0) {
  process.exit(1)
}

console.log(`The npm package contains ${paths.length} files, all of them are expected.`)
