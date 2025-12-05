// ***********************************************
// Custom Commands for Claude Code
//
// These commands provide visibility into Claude's
// actions in the Cypress runner UI.
//
// For more comprehensive examples of custom commands:
// https://on.cypress.io/custom-commands
// ***********************************************

// --------------------------------------------------
// Logging Commands
// --------------------------------------------------

/**
 * Log a message with Claude emoji prefix
 * Shows in the Cypress runner left panel
 * @param {string} message - Message to display
 */
Cypress.Commands.add('claudeLog', (message) => {
  cy.log(`🤖 ${message}`)
})

/**
 * Log a task step (numbered for clarity)
 * @param {number} step - Step number
 * @param {string} description - Step description
 */
Cypress.Commands.add('claudeStep', (step, description) => {
  cy.log(`📋 Step ${step}: ${description}`)
})

/**
 * Log a verification/assertion
 * @param {string} message - What is being verified
 */
Cypress.Commands.add('claudeVerify', (message) => {
  cy.log(`✅ Verify: ${message}`)
})

// --------------------------------------------------
// Screenshot Commands
// --------------------------------------------------

/**
 * Take a screenshot with Claude prefix for easy identification
 * @param {string} name - Screenshot name (will be prefixed with 'claude-')
 * @param {object} options - Cypress screenshot options
 */
Cypress.Commands.add('claudeScreenshot', (name, options = {}) => {
  const defaultOptions = {
    capture: 'viewport',
    overwrite: true,
  }
  cy.screenshot(`claude-${name}`, { ...defaultOptions, ...options })
})

/**
 * Take a full page screenshot
 * @param {string} name - Screenshot name
 */
Cypress.Commands.add('claudeScreenshotFullPage', (name) => {
  cy.screenshot(`claude-${name}-full`, {
    capture: 'fullPage',
    overwrite: true,
  })
})

// --------------------------------------------------
// Text/Data Extraction Commands
// --------------------------------------------------

/**
 * Get text content from an element and log it
 * @param {string} selector - CSS selector
 * @param {string} label - Label for the log output
 */
Cypress.Commands.add('claudeGetText', (selector, label = 'Text') => {
  cy.get(selector).first().invoke('text').then((text) => {
    cy.log(`📝 ${label}: ${text.trim()}`)
  })
})

/**
 * Get value from an input element and log it
 * @param {string} selector - CSS selector
 * @param {string} label - Label for the log output
 */
Cypress.Commands.add('claudeGetValue', (selector, label = 'Value') => {
  cy.get(selector).first().invoke('val').then((value) => {
    cy.log(`📝 ${label}: ${value}`)
  })
})

/**
 * Count elements matching a selector and log the count
 * @param {string} selector - CSS selector
 * @param {string} label - Label for the log output
 */
Cypress.Commands.add('claudeCount', (selector, label = 'Count') => {
  cy.get(selector).its('length').then((count) => {
    cy.log(`🔢 ${label}: ${count}`)
  })
})

// --------------------------------------------------
// Interaction Commands with Logging
// --------------------------------------------------

/**
 * Type into a field with logging
 * @param {string} selector - CSS selector
 * @param {string} text - Text to type
 * @param {string} fieldName - Name of the field for logging
 */
Cypress.Commands.add('claudeType', (selector, text, fieldName = 'field') => {
  cy.log(`⌨️ Typing into ${fieldName}`)
  cy.get(selector).clear().type(text)
})

/**
 * Click an element with logging
 * @param {string} selector - CSS selector
 * @param {string} elementName - Name of element for logging
 */
Cypress.Commands.add('claudeClick', (selector, elementName = 'element') => {
  cy.log(`🖱️ Clicking ${elementName}`)
  cy.get(selector).first().click()
})

/**
 * Select an option from a dropdown with logging
 * @param {string} selector - CSS selector for the select element
 * @param {string} value - Value to select
 * @param {string} fieldName - Name of the dropdown for logging
 */
Cypress.Commands.add('claudeSelect', (selector, value, fieldName = 'dropdown') => {
  cy.log(`📋 Selecting "${value}" in ${fieldName}`)
  cy.get(selector).select(value)
})

// --------------------------------------------------
// Wait/Navigation Commands
// --------------------------------------------------

/**
 * Wait for a specific URL pattern
 * @param {string|RegExp} urlPattern - URL or pattern to wait for
 */
Cypress.Commands.add('claudeWaitForUrl', (urlPattern) => {
  cy.log(`⏳ Waiting for URL: ${urlPattern}`)
  cy.url().should('include', urlPattern)
})

/**
 * Wait for an element to be visible
 * @param {string} selector - CSS selector
 * @param {string} elementName - Name for logging
 */
Cypress.Commands.add('claudeWaitFor', (selector, elementName = 'element') => {
  cy.log(`⏳ Waiting for ${elementName} to appear`)
  cy.get(selector, { timeout: 10000 }).should('be.visible')
})

// --------------------------------------------------
// Scroll Commands
// --------------------------------------------------

/**
 * Scroll to an element with logging
 * @param {string} selector - CSS selector
 * @param {string} elementName - Name for logging
 */
Cypress.Commands.add('claudeScrollTo', (selector, elementName = 'element') => {
  cy.log(`📜 Scrolling to ${elementName}`)
  cy.get(selector).scrollIntoView()
})

/**
 * Scroll the page - handles pages with or without scrollbars gracefully
 * @param {string} position - 'top', 'bottom', 'center', 'left', 'right',
 *                           'topLeft', 'topRight', 'bottomLeft', 'bottomRight',
 *                           or [x, y] coordinates like [500, 300]
 */
Cypress.Commands.add('claudeScroll', (position) => {
  cy.log(`📜 Scrolling to ${Array.isArray(position) ? `[${position}]` : position}`)
  cy.scrollTo(position, { ensureScrollable: false })
})

/**
 * Scroll horizontally - handles pages without horizontal scroll gracefully
 * @param {string} direction - 'left', 'right', or 'center'
 */
Cypress.Commands.add('claudeScrollX', (direction) => {
  const positions = { left: 'left', right: 'right', center: 'center' }
  const pos = positions[direction] || direction
  cy.log(`📜 Scrolling horizontally: ${direction}`)
  cy.scrollTo(pos, { ensureScrollable: false })
})

/**
 * Scroll vertically - handles pages without vertical scroll gracefully
 * @param {string} direction - 'top', 'bottom', or 'center'
 */
Cypress.Commands.add('claudeScrollY', (direction) => {
  const positions = { top: 'top', bottom: 'bottom', center: 'center' }
  const pos = positions[direction] || direction
  cy.log(`📜 Scrolling vertically: ${direction}`)
  cy.scrollTo(pos, { ensureScrollable: false })
})

// --------------------------------------------------
// Task Completion Commands
// --------------------------------------------------

/**
 * Mark a task as complete in the logs
 * @param {string} taskName - Name of the completed task
 */
Cypress.Commands.add('claudeTaskComplete', (taskName) => {
  cy.log(`✅ TASK COMPLETE: ${taskName}`)
  cy.claudeScreenshot(`task-complete-${taskName.toLowerCase().replace(/\s+/g, '-')}`)
})

/**
 * Report a task failure
 * @param {string} taskName - Name of the failed task
 * @param {string} reason - Reason for failure
 */
Cypress.Commands.add('claudeTaskFailed', (taskName, reason) => {
  cy.log(`❌ TASK FAILED: ${taskName}`)
  cy.log(`📝 Reason: ${reason}`)
  cy.claudeScreenshot(`task-failed-${taskName.toLowerCase().replace(/\s+/g, '-')}`)
})
