
export async function fetchPrices(mintAddresses) {
   const ids = mintAddresses.join(",")

    const response = await fetch(`/api/price?ids=${ids}`);

    if (!response.ok) {
        throw new Error(`Error fetchPrices: ${response.status}`);
    }

    const data = await response.json();
    return data;
}

//Jupiter fetch token price
export const fetchTokenPrice = async (mintAddresses) => {
  const response = await fetch(`/api/price?mint=${mintAddresses}`);
  const data = await response.json();
  return data[mintAddresses];
};