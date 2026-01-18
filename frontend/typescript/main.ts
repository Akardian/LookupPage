
// src/main.ts
import 'htmx.org'
import { loadFromHash } from './routing/hash-route';

// Add the theme class to the document root
document.documentElement.classList.add('dark-theme');

// Add listener for hash loading from url
document.addEventListener('DOMContentLoaded', loadFromHash)
window.addEventListener('hashchange', loadFromHash)







setupLog("#btn1");
setupLog("#btn2");

function setupLog(id: string) {
	const element = document.querySelector<HTMLButtonElement>(id)
	if (null == element) {
		return
	}


	const sayHello = () => {
		console.log("Hello TS")
	}

	element.addEventListener('click', () => sayHello())
}
