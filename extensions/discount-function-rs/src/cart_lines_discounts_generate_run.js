export function cartLinesDiscountsGenerateRun(input) {

  let config = {}

  try {
    config = JSON.parse(input?.discount?.metafield?.value ?? "{}")
  } catch {
    config = {}
  }

  const MIN_QTY = Number(config.minQty ?? 3)
  const FIXED_PRICE = Number(config.fixedPrice ?? 999)

  let totalQty = 0
  let totalPrice = 0

  for (const line of input.cart.lines) {
    totalQty += line.quantity ?? 1
    totalPrice += Number(line.cost.subtotalAmount.amount)
  }

  if (totalQty < MIN_QTY) {
    return { operations: [] }
  }

  const bundleCount = Math.floor(totalQty / MIN_QTY)
  const targetPrice = bundleCount * FIXED_PRICE

  if (totalPrice <= targetPrice) {
    return { operations: [] }
  }

  const discountAmount = totalPrice - targetPrice

  return {
    operations: [
      {
        productDiscountsAdd: {
          selectionStrategy: "FIRST",
          candidates: [
            {
              message: `${MIN_QTY} items for ₹${FIXED_PRICE}`,
              targets: input.cart.lines.map(line => ({
                cartLine: {
                  id: line.id
                }
              })),
              value: {
                fixedAmount: {
                  amount: discountAmount.toString()
                }
              }
            }
          ]
        }
      }
    ]
  }
}