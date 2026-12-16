// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// La landing vive en src/pages/index.astro; la documentación, bajo /docs/ (src/content/docs/docs).
export default defineConfig({
	site: 'https://coralterm.app',
	integrations: [
		starlight({
			title: 'Coral',
			description: 'Documentación de Coral, la terminal para macOS con bloques, autocompletado e IA opcional.',
			defaultLocale: 'root',
			locales: { root: { label: 'Español', lang: 'es' } },
			logo: { src: './src/assets/coral-mark.svg', alt: 'Coral' },
			favicon: '/favicon.svg',
			social: [{ icon: 'github', label: 'Código de Coral en GitHub', href: 'https://github.com/handark/coral' }],
			head: [
				{ tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
				{ tag: 'meta', attrs: { property: 'og:image', content: 'https://coralterm.app/share.jpg' } },
				{ tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
			],
			components: { Footer: './src/components/DocsFooter.astro' },
			customCss: ['./src/styles/docs.css'],
			lastUpdated: false,
			sidebar: [
				{
					label: 'Empezar',
					items: [
						{ label: 'Introducción', slug: 'docs' },
						{ label: 'Instalación', slug: 'docs/instalacion' },
						{ label: 'Primeros pasos', slug: 'docs/primeros-pasos' },
					],
				},
				{
					label: 'Usar Coral',
					items: [
						{ label: 'Bloques', slug: 'docs/bloques' },
						{ label: 'Editor y autocompletado', slug: 'docs/editor' },
						{ label: 'Historial con Ctrl+R', slug: 'docs/historial' },
						{ label: 'Pestañas y paneles', slug: 'docs/paneles' },
						{ label: 'SSH', slug: 'docs/ssh' },
						{ label: 'IA: elige tu proveedor', slug: 'docs/ia' },
						{ label: 'Temas', slug: 'docs/temas' },
					],
				},
				{
					label: 'Referencia',
					items: [
						{ label: 'Configuración', slug: 'docs/configuracion' },
						{ label: 'Atajos de teclado', slug: 'docs/atajos' },
						{ label: 'Accesibilidad', slug: 'docs/accesibilidad' },
						{ label: 'Preguntas frecuentes', slug: 'docs/preguntas-frecuentes' },
						{ label: 'Licencia', slug: 'docs/licencia' },
					],
				},
			],
		}),
	],
});
