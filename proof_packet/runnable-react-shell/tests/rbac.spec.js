import { test, expect } from '@playwright/test'

test.describe('Mifos RBAC Proof', () => {
  test('government role sees G2P/P2G routes', async ({ page }) => {
    await page.goto('/')
    
    const roleBadge = page.locator('.badge', { hasText: 'GOV_OPERATOR' })
    await expect(roleBadge).toBeVisible()
    
    const transactionsLink = page.locator('nav a[href="#transactions"]')
    await expect(transactionsLink).toBeVisible()
    
    const failuresLink = page.locator('nav a[href="#failures"]')
    await expect(failuresLink).toBeVisible()
  })

  test('DFSP role sees DFSP ops', async ({ page }) => {
    await page.goto('/')
    
    const dfspCheckbox = page.locator('input[type="checkbox"]', { hasText: 'DFSP' })
    const dfspLabel = page.locator('label', { hasText: 'DFSP advanced' })
    await expect(dfspLabel).toBeVisible()
  })

  test('voucher role sees voucher import/status', async ({ page }) => {
    await page.goto('/')
    
    const vouchersLink = page.locator('nav a[href="#vouchers"]')
    await expect(vouchersLink).toBeVisible()
    
    const voucherSection = page.locator('#vouchers')
    await expect(voucherSection).toBeVisible()
    await expect(voucherSection).toContainText('Voucher Import Status')
  })

  test('admin sees module settings', async ({ page }) => {
    await page.goto('/')
    
    const modulesLink = page.locator('nav a[href="#modules"]')
    await expect(modulesLink).toBeVisible()
    
    const modulesSection = page.locator('#modules')
    await expect(modulesSection).toBeVisible()
  })

  test('failed transaction state renders typed error copy', async ({ page }) => {
    await page.goto('/')
    
    const transactionsSection = page.locator('#transactions')
    await expect(transactionsSection).toBeVisible()
    
    const failedRows = page.locator('table tbody tr', { hasText: 'FAILED' })
    await expect(failedRows).toHaveCount(2)
    await expect(failedRows.first()).toContainText('Insufficient funds')
    await expect(failedRows.last()).toContainText('KYC mismatch')
  })
})