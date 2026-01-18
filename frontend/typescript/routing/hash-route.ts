import htmx from 'htmx.org'
import { routes } from './routing'

/**
 * Load the ajax component from the backend based on the url hash
 */
export function loadFromHash() {
	const hash = window.location.hash.slice(1) || '/'
	const url = routes[hash]

	if (url) {
		htmx.ajax('get', url, '#content')
	}
}
