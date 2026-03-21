import '@/css/base.css'
import '@/css/canvas.css'

import { uiConfig } from '@/config/uiConfig'
import { Engine } from '@/Experience/Engine'

function toBooleanFlag(name, defaultValue = true) {
  const value = import.meta.env[name]

  if (typeof value === 'undefined') {
    return defaultValue
  }

  return ['1', 'true', 'yes', 'on'].includes(String(value).toLowerCase())
}

function setVisibility(element, isVisible) {
  if (element instanceof HTMLElement) {
    element.hidden = !isVisible
  }
}

function setLink(anchor, linkConfig) {
  if (!(anchor instanceof HTMLAnchorElement) || !linkConfig) {
    return
  }

  anchor.textContent = linkConfig.label
  anchor.href = linkConfig.href

  if (linkConfig.target) {
    anchor.target = linkConfig.target
  }
}

function applyUiConfig(config) {
  const showUiLinks = toBooleanFlag('VITE_SHOW_UI_LINKS', true)

  const titlePrefix = document.querySelector('[data-ui="frame-title-prefix"]')
  if (titlePrefix) {
    titlePrefix.textContent = config.frameTitlePrefix
    setVisibility(titlePrefix, showUiLinks)
  }

  const authorLink = document.querySelector('[data-ui="author-link"]')
  setLink(authorLink, config.author)
  setVisibility(authorLink, showUiLinks)

  const articleLink = document.querySelector('[data-ui="article-link"]')
  setLink(articleLink, config.links.article)
  setVisibility(articleLink, showUiLinks)

  const allDemosLink = document.querySelector('[data-ui="all-demos-link"]')
  setLink(allDemosLink, config.links.allDemos)
  setVisibility(allDemosLink, showUiLinks)

  const githubLink = document.querySelector('[data-ui="github-link"]')
  setLink(githubLink, config.links.github)
  setVisibility(githubLink, showUiLinks)

  const tagLinksContainer = document.querySelector('[data-ui="tag-links"]')
  if (tagLinksContainer) {
    tagLinksContainer.innerHTML = ''

    config.tags.forEach((tag) => {
      const anchor = document.createElement('a')
      setLink(anchor, tag)
      tagLinksContainer.append(anchor)
    })

    setVisibility(tagLinksContainer, showUiLinks && config.tags.length > 0)
  }

  const creditPrefix = document.querySelector('[data-ui="credit-prefix"]')
  if (creditPrefix) {
    creditPrefix.textContent = config.credit.prefix
  }

  const creditLink = document.querySelector('[data-ui="credit-link"]')
  setLink(creditLink, config.credit)

  const creditRow = creditLink instanceof HTMLElement ? creditLink.closest('p') : null
  setVisibility(creditRow, showUiLinks)

  const debugMessage = document.querySelector('[data-ui="debug-message"]')
  if (debugMessage) {
    debugMessage.textContent = config.debugMessage
    setVisibility(debugMessage, showUiLinks)
  }

  const creditNav = document.querySelector('.frame__credit')
  setVisibility(creditNav, showUiLinks)
}

applyUiConfig(uiConfig)

const canvas = document.querySelector('.webgl')

if (!(canvas instanceof HTMLCanvasElement)) {
  throw new Error('Missing .webgl canvas element in index.html')
}

const engine = new Engine(canvas)

engine.init().catch((error) => {
  console.error('Engine initialization failed', error)
})
