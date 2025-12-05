// Example Cypress spec demonstrating Claude custom commands
// This spec tests against the Cypress example app

describe('Claude Custom Commands Demo', () => {
  beforeEach(() => {
    // Visit the Cypress Kitchen Sink example app
    cy.visit('https://example.cypress.io')
  })

  it('demonstrates logging commands', () => {
    cy.claudeLog('Starting the demonstration')
    cy.claudeStep(1, 'Navigate to the example page')
    cy.claudeVerify('Page loaded successfully')

    // Take a screenshot for Claude feedback
    cy.claudeScreenshot('01-homepage')
  })

  it('demonstrates text extraction commands', () => {
    cy.claudeStep(1, 'Extract heading text')
    cy.claudeGetText('h1', 'Main Heading')

    cy.claudeStep(2, 'Count navigation links')
    cy.claudeCount('.home-list a', 'Navigation Links')

    cy.claudeScreenshot('02-text-extraction')
  })

  it('demonstrates interaction commands', () => {
    cy.claudeStep(1, 'Click on Querying link')
    cy.claudeClick('.home-list a[href="/commands/querying"]', 'Querying link')

    cy.claudeStep(2, 'Wait for new page')
    cy.claudeWaitForUrl('/commands/querying')

    cy.claudeStep(3, 'Take screenshot of result')
    cy.claudeScreenshot('03-after-click')

    cy.claudeTaskComplete('Navigation Demo')
  })

  it('demonstrates scroll commands', () => {
    cy.claudeStep(1, 'Scroll to bottom of page')
    cy.claudeScroll('bottom')
    cy.claudeScreenshot('04-scrolled-bottom')

    cy.claudeStep(2, 'Scroll back to top')
    cy.claudeScroll('top')
    cy.claudeScreenshot('05-scrolled-top')

    cy.claudeTaskComplete('Scroll Demo')
  })
})
