import '@shopify/ui-extensions/preact';
import {render} from "preact";

export default async () => {
  render(<Extension />, document.body);
};

function Extension() {

  const totalAmount = shopify.cost.totalAmount.value;

  if (!totalAmount) {
    return (
      <s-banner heading="Loading">
        <s-text>Calculating price...</s-text>
      </s-banner>
    );
  }

  const total = Number(totalAmount.amount);
  const currency = totalAmount.currencyCode;

  const prepaidPrice = (total - total * 0.10).toFixed(2);
  const codPrice = total.toFixed(2);

  return (
    <s-banner heading="Payment Pricing">
      <s-stack gap="base">

        <s-text>
          Prepaid Price: {currency} {prepaidPrice} (10% off)
        </s-text>

        <s-text>
          COD Price: {currency} {codPrice}
        </s-text>

      </s-stack>
    </s-banner>
  );
}