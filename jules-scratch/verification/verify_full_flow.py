import asyncio
from playwright.async_api import async_playwright, expect

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()

        # 1. Go to homepage and verify it loads
        await page.goto("http://localhost:5173")
        await expect(page.get_by_role("heading", name="Latest Products")).to_be_visible(timeout=10000)
        await expect(page.get_by_text("Classic Crewneck T-Shirt")).to_be_visible(timeout=10000)
        print("Homepage verified.")

        # 2. Click on a product
        await page.get_by_role("link", name="Classic Crewneck T-Shirt").click()
        await expect(page.get_by_role("heading", name="Classic Crewneck T-Shirt")).to_be_visible(timeout=10000)
        print("Product detail page verified.")

        # 3. Add the product to the cart
        await page.get_by_role("button", name="Add To Cart").click()
        await expect(page.get_by_role("heading", name="Shopping Cart")).to_be_visible(timeout=10000)
        print("Add to cart verified.")

        # 4. Verify item is in the cart
        await expect(page.get_by_text("Classic Crewneck T-Shirt")).to_be_visible()
        print("Cart screen verified.")

        # 5. Navigate to admin product list
        await page.get_by_role('button', name='Admin').click()
        await page.get_by_role('link', name='Products').click()
        await expect(page.get_by_role("heading", name="Products")).to_be_visible(timeout=10000)
        print("Admin product list verified.")

        # Take a final screenshot
        await page.screenshot(path="jules-scratch/verification/final_verification.png")
        await browser.close()
        print("Final verification screenshot taken successfully.")

if __name__ == "__main__":
    asyncio.run(main())