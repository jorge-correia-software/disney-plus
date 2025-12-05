# Cypress Tips for Claude

Best practices when using Cypress to view and interact with web pages.

## Page Viewing Best Practices

### 1. Always scroll to see full page content
- After visiting a page, scroll to bottom: `cy.claudeScroll('bottom')`
- Take screenshots at different scroll positions if page is long
- Don't assume you've seen everything from initial viewport
- **Important:** Not all pages have scrollbars - use Claude scroll commands which handle this gracefully:
  - `cy.claudeScroll(pos)` - General scroll (works even if page isn't scrollable)
  - `cy.claudeScrollY(dir)` - Vertical: 'top', 'bottom', 'center'
  - `cy.claudeScrollX(dir)` - Horizontal: 'left', 'right', 'center'
  - `cy.claudeScroll([x, y])` - Exact coordinates like `[500, 300]`
- Never use raw `cy.scrollTo()` - it errors on non-scrollable pages

### 2. Wait for page to fully load
- Use `cy.get('.selector').should('be.visible')` before screenshots
- Wait for dynamic content to render

### 3. Take multiple screenshots for long pages
- Top view: `cy.claudeScreenshot('page-top')`
- Scroll and capture: `cy.scrollTo('bottom')` then `cy.claudeScreenshot('page-bottom')`

## Interaction Best Practices

### 4. Verify actions completed
- After clicking, verify URL changed or element appeared
- Don't assume actions succeeded without verification

### 5. Use descriptive step logging
- `cy.claudeStep(1, 'Fill login form')` for visibility
- Makes it easier for user to follow along

### 6. Handle authentication properly
- Login before accessing protected pages
- Check for redirects to login page

## Screenshot Best Practices

### 7. Name screenshots descriptively
- Use numbered prefixes: `01-login`, `02-dashboard`
- Include page/feature name in screenshot

### 8. Capture before and after states
- Before: `cy.claudeScreenshot('form-empty')`
- After: `cy.claudeScreenshot('form-filled')`

## Cleanup

### 9. Always clean up after tasks
- Kill Cypress process
- Run `npm run clean:tasks` to delete spec and screenshots

## Common Patterns

### View a page completely:
```javascript
cy.visit('/page')
cy.get('.main-content').should('be.visible')
cy.claudeScreenshot('page-top')
cy.claudeScroll('bottom')
cy.wait(300) // Allow scroll to complete
cy.claudeScreenshot('page-bottom')
```

### Login then navigate:
```javascript
cy.visit('/login')
cy.get('#email').type('user@example.com')
cy.get('#password').type('password')
cy.get('#loginBtn').click()
cy.url().should('include', '/dashboard')
```

### Full page inspection pattern:
```javascript
describe('Inspect Page', () => {
  it('should view entire page', () => {
    cy.visit('/page')
    cy.get('body').should('be.visible')

    // Capture top
    cy.claudeScreenshot('page-top')

    // Scroll through page
    cy.claudeScroll('center')
    cy.claudeScreenshot('page-middle')

    cy.claudeScroll('bottom')
    cy.wait(300)
    cy.claudeScreenshot('page-bottom')

    cy.claudeTaskComplete('Page Inspection')
  })
})
```

## Available Custom Commands

| Command | Purpose |
|---------|---------|
| `cy.claudeLog(msg)` | Log with robot emoji |
| `cy.claudeStep(n, desc)` | Numbered step logging |
| `cy.claudeVerify(msg)` | Verification logging |
| `cy.claudeScreenshot(name)` | Viewport screenshot |
| `cy.claudeGetText(sel, label)` | Extract & log text |
| `cy.claudeCount(sel, label)` | Count & log elements |
| `cy.claudeClick(sel, name)` | Click with logging |
| `cy.claudeType(sel, text, name)` | Type with logging |
| `cy.claudeScroll(pos)` | Scroll to position (handles non-scrollable pages) |
| `cy.claudeScrollX(dir)` | Horizontal scroll: left/right/center |
| `cy.claudeScrollY(dir)` | Vertical scroll: top/bottom/center |
| `cy.claudeScrollTo(sel, name)` | Scroll element into view |
| `cy.claudeTaskComplete(name)` | Mark task complete |
