import { resolve } from 'path'
import { defineConfig } from 'vite'
import { glob } from 'glob'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export default defineConfig({
	build: {
		rollupOptions: {
			input: Object.fromEntries(
				glob.sync('**/*.html', { ignore: ['node_modules/**', 'dist/**'] }).map(file => [
					// Name for the entry (without extension)
					path.relative(
						__dirname,
						file.slice(0, file.length - path.extname(file).length)
					),
					// Absolute path to file
					fileURLToPath(new URL(file, import.meta.url))
				])
			),
			onwarn(warning, warn) {
				// Suppress eval warnings from htmx
				if (warning.code === 'EVAL' && warning.id?.includes('htmx')) return;
				warn(warning);
			}
		}
	},
	plugins: [
		{
			name: 'watch-public-css',
			buildStart() {
				// Add public CSS files to watch list
				const files = glob.sync('public/**/*.css')

				files.forEach(file => {
					this.addWatchFile(file)
				})
			}
		}
	]
})
